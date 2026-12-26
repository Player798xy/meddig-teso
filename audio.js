(function (root) {
  'use strict';

  const SAMPLE_RATE = 22050;
  const MASTER_GAIN = 0.58;
  const GESTURE_EVENTS = ['click', 'touchend', 'pointerup', 'keydown'];

  let ctx = null;
  let masterGain = null;
  let muted = false;
  let gestureHooksBound = false;
  let useWavFallback = false;
  let lastCheckedAudioTime = null;
  const wavCache = Object.create(null);

  const TEST_NOTES = [
    { freq: 587.33, duration: 0.19, type: 'triangle', gain: 0.42, delay: 0.00, filterHz: 2600, kneeRatio: 0.40 },
    { freq: 739.99, duration: 0.21, type: 'triangle', gain: 0.42, delay: 0.10, filterHz: 2800, kneeRatio: 0.40 },
    { freq: 880.00, duration: 0.34, type: 'sine', gain: 0.46, delay: 0.20, filterHz: 3200, kneeRatio: 0.44 },
    { freq: 1760.00, duration: 0.28, type: 'sine', gain: 0.14, delay: 0.22, filterHz: 3600, kneeRatio: 0.30 }
  ];

  function loadMuteState() {
    try {
      const storage = root.MeddigEngine && root.MeddigEngine.SafeStorage;
      if (storage) {
        muted = storage.getItem('meddig_muted_v1') === '1';
      }
    } catch (_) {}
    return muted;
  }

  function getAudioCtor() {
    if (typeof root.AudioContext === 'function') return root.AudioContext;
    if (typeof root.webkitAudioContext === 'function') return root.webkitAudioContext;
    return null;
  }

  function hasHtmlAudio() {
    return typeof root.Audio === 'function';
  }

  function getOrCreateContext() {
    if (!ctx) {
      const Ctor = getAudioCtor();
      if (!Ctor) return null;
      try {
        ctx = new Ctor();
        masterGain = null;
      } catch (_) {
        return null;
      }
    }
    if (ctx && !masterGain && typeof ctx.createGain === 'function') {
      try {
        const gain = ctx.createGain();
        const t = typeof ctx.currentTime === 'number' ? ctx.currentTime : 0;
        if (gain && gain.gain && typeof gain.gain.setValueAtTime === 'function') {
          gain.gain.setValueAtTime(MASTER_GAIN, t);
        } else if (gain && gain.gain) {
          gain.gain.value = MASTER_GAIN;
        }

        let busNode = gain;
        if (typeof ctx.createBiquadFilter === 'function') {
          try {
            const lp = ctx.createBiquadFilter();
            lp.type = 'lowpass';
            if (lp.frequency) {
              if (typeof lp.frequency.setValueAtTime === 'function') {
                lp.frequency.setValueAtTime(3400, t);
              } else {
                lp.frequency.value = 3400;
              }
            }
            if (lp.Q) {
              if (typeof lp.Q.setValueAtTime === 'function') {
                lp.Q.setValueAtTime(0.65, t);
              } else {
                lp.Q.value = 0.65;
              }
            }
            busNode.connect(lp);
            busNode = lp;
          } catch (_) {}
        }

        if (typeof ctx.createDynamicsCompressor === 'function') {
          try {
            const comp = ctx.createDynamicsCompressor();
            if (comp && comp.threshold) comp.threshold.value = -6;
            if (comp && comp.knee) comp.knee.value = 14;
            if (comp && comp.ratio) comp.ratio.value = 3.5;
            if (comp && comp.attack) comp.attack.value = 0.005;
            if (comp && comp.release) comp.release.value = 0.16;
            busNode.connect(comp);
            comp.connect(ctx.destination);
          } catch (_) {
            busNode.connect(ctx.destination);
          }
        } else {
          busNode.connect(ctx.destination);
        }
        masterGain = gain;
      } catch (_) {
        masterGain = null;
      }
    }
    return ctx;
  }

  function playSilentPrime(ac) {
    if (!ac || typeof ac.createBuffer !== 'function' || typeof ac.createBufferSource !== 'function') {
      return;
    }
    try {
      const buffer = ac.createBuffer(1, 1, SAMPLE_RATE);
      const src = ac.createBufferSource();
      src.buffer = buffer;
      src.connect(ac.destination);
      if (typeof src.start === 'function') {
        src.start(0);
      }
    } catch (_) {}
  }

  function removeGestureListeners() {
    if (!gestureHooksBound || typeof document === 'undefined' || !document.removeEventListener) return;
    gestureHooksBound = false;
    GESTURE_EVENTS.forEach((evt) => {
      document.removeEventListener(evt, onUserActivation, true);
    });
  }

  function onUserActivation() {
    const res = unlock();
    if (ctx && (ctx.state === 'running' || !ctx.state)) {
      removeGestureListeners();
    } else if (res && typeof res.then === 'function') {
      res.then(() => {
        if (ctx && (ctx.state === 'running' || !ctx.state)) {
          removeGestureListeners();
        }
      }).catch(() => {});
    }
  }

  function bindGestureListeners() {
    if (gestureHooksBound || typeof document === 'undefined' || !document.addEventListener) return;
    gestureHooksBound = true;
    GESTURE_EVENTS.forEach((evt) => {
      document.addEventListener(evt, onUserActivation, { capture: true, passive: true });
    });
  }

  function bytesToBase64(bytes) {
    let bin = '';
    const chunk = 0x4000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    if (typeof root.btoa === 'function') {
      return root.btoa(bin);
    }
    if (typeof Buffer === 'function') {
      return Buffer.from(bytes).toString('base64');
    }
    return '';
  }

  function sampleWave(type, phase) {
    const p = phase - Math.floor(phase);
    switch (type) {
      case 'triangle':
        return 1 - 4 * Math.abs(p - 0.5);
      case 'sawtooth':
        return 2 * p - 1;
      case 'square':
        return p < 0.5 ? 1 : -1;
      case 'sine':
      default:
        return Math.sin(p * Math.PI * 2);
    }
  }

  function synthesizeWavDataUri(notes) {
    if (!Array.isArray(notes) || notes.length === 0) return '';
    let maxEnd = 0.08;
    for (let i = 0; i < notes.length; i++) {
      const end = (notes[i].delay || 0) + (notes[i].duration || 0.1);
      if (end > maxEnd) maxEnd = end;
    }
    const totalSec = Math.min(2.6, maxEnd + 0.04);
    const numSamples = Math.max(1, Math.floor(totalSec * SAMPLE_RATE));
    const mix = new Float32Array(numSamples);

    for (let nIdx = 0; nIdx < notes.length; nIdx++) {
      const n = notes[nIdx];
      const dur = Math.max(0.02, n.duration || 0.1);
      const startSample = Math.max(0, Math.floor((n.delay || 0) * SAMPLE_RATE));
      const lenSamples = Math.max(1, Math.floor(dur * SAMPLE_RATE));
      const detuneRatio = n.detune ? Math.pow(2, n.detune / 1200) : 1;
      const f0 = Math.max(40, (n.freq || 440) * detuneRatio);
      const f1 = n.endFreq && n.endFreq > 0 ? (n.endFreq * detuneRatio) : f0;
      const amp = Math.min(0.95, Math.max(0.02, n.gain || 0.36)) * MASTER_GAIN;
      const attackSec = Math.min(0.008, dur * 0.14);
      const kneeSec = attackSec + (dur - attackSec) * 0.30;
      const kneeRatio = typeof n.kneeRatio === 'number' ? Math.max(0.05, Math.min(0.95, n.kneeRatio)) : 0.42;
      const waveType = n.type || 'sine';
      const cutoffHz = Math.max(220, Math.min(9000, n.filterHz || 3200));
      const rc = 1 / (2 * Math.PI * cutoffHz);
      const dt = 1 / SAMPLE_RATE;
      const alpha = dt / (rc + dt);

      let phase = 0;
      let lpState = 0;
      for (let k = 0; k < lenSamples; k++) {
        const idx = startSample + k;
        if (idx >= numSamples) break;
        const t = k / SAMPLE_RATE;
        const progress = k / lenSamples;
        const freq = f1 === f0 ? f0 : f0 * Math.pow(f1 / f0, progress);
        phase += freq / SAMPLE_RATE;

        let env;
        if (t < attackSec) {
          env = attackSec > 0 ? (t / attackSec) : 1;
        } else if (t < kneeSec) {
          const span = Math.max(0.0001, kneeSec - attackSec);
          env = 1 - (1 - kneeRatio) * ((t - attackSec) / span);
        } else {
          const relSpan = Math.max(0.0001, dur - kneeSec);
          env = kneeRatio * Math.max(0, 1 - (t - kneeSec) / relSpan);
        }

        const raw = sampleWave(waveType, phase);
        lpState += alpha * (raw - lpState);
        mix[idx] += lpState * env * amp;
      }
    }

    const headerBytes = 44;
    const dataBytes = numSamples * 2;
    const out = new Uint8Array(headerBytes + dataBytes);
    const view = new DataView(out.buffer);

    function writeAscii(offset, str) {
      for (let i = 0; i < str.length; i++) {
        out[offset + i] = str.charCodeAt(i);
      }
    }

    writeAscii(0, 'RIFF');
    view.setUint32(4, 36 + dataBytes, true);
    writeAscii(8, 'WAVE');
    writeAscii(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // Mono
    view.setUint32(24, SAMPLE_RATE, true);
    view.setUint32(28, SAMPLE_RATE * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeAscii(36, 'data');
    view.setUint32(40, dataBytes, true);

    for (let i = 0; i < numSamples; i++) {
      const clamped = Math.max(-1, Math.min(1, mix[i]));
      const pcm = clamped < 0 ? Math.round(clamped * 32768) : Math.round(clamped * 32767);
      view.setInt16(headerBytes + i * 2, pcm, true);
    }

    const b64 = bytesToBase64(out);
    return b64 ? 'data:audio/wav;base64,' + b64 : '';
  }

  function getWavUri(cacheKey, notes) {
    if (cacheKey && wavCache[cacheKey]) {
      return wavCache[cacheKey];
    }
    const uri = synthesizeWavDataUri(notes);
    if (cacheKey && uri) {
      wavCache[cacheKey] = uri;
    }
    return uri;
  }

  function playViaHtmlAudio(cacheKey, notes) {
    if (muted || !hasHtmlAudio()) return false;
    try {
      const uri = getWavUri(cacheKey, notes);
      if (!uri) return false;
      const el = new root.Audio(uri);
      el.volume = 1;
      if (typeof el.play === 'function') {
        const res = el.play();
        if (res && typeof res.catch === 'function') {
          res.catch(() => {});
        }
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  function unlock() {
    const ac = getOrCreateContext();
    if (!ac) return Promise.resolve(false);
    playSilentPrime(ac);
    if (ac.state === 'suspended' || ac.state === 'interrupted') {
      if (typeof ac.resume === 'function') {
        try {
          const p = ac.resume();
          if (p && typeof p.then === 'function') {
            return p.then(() => {
              if (ctx && (ctx.state === 'running' || !ctx.state)) {
                removeGestureListeners();
                return true;
              }
              return false;
            }).catch(() => false);
          }
        } catch (_) {
          return Promise.resolve(false);
        }
      }
      return Promise.resolve(false);
    }
    if (ac.state === 'running' || !ac.state) {
      removeGestureListeners();
      return Promise.resolve(true);
    }
    return Promise.resolve(false);
  }

  function getOutputNode(ac) {
    return masterGain || ac.destination;
  }

  function toneOn(ac, note, baseOverride = null) {
    if (!ac || !note || typeof ac.createOscillator !== 'function' || typeof ac.createGain !== 'function') {
      return;
    }
    try {
      const acTime = typeof ac.currentTime === 'number' ? ac.currentTime : 0;
      const startBase = baseOverride !== null
        ? baseOverride
        : (acTime < 0.08 ? acTime + 0.03 : acTime + 0.005);
      const freq = Math.max(40, note.freq || 440);
      const endFreq = note.endFreq && note.endFreq > 0 ? note.endFreq : null;
      const dur = Math.max(0.03, note.duration || 0.1);
      const now = startBase + (note.delay || 0);
      const safeGain = Math.min(0.9, Math.max(0.02, note.gain || 0.36));
      const kneeRatio = typeof note.kneeRatio === 'number' ? Math.max(0.05, Math.min(0.95, note.kneeRatio)) : 0.42;
      const osc = ac.createOscillator();
      const gain = ac.createGain();

      osc.type = note.type || 'sine';
      if (osc.frequency && typeof osc.frequency.setValueAtTime === 'function') {
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq && typeof osc.frequency.exponentialRampToValueAtTime === 'function') {
          osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
        }
      }
      if (note.detune && osc.detune && typeof osc.detune.setValueAtTime === 'function') {
        osc.detune.setValueAtTime(note.detune, now);
      }

      if (gain.gain && typeof gain.gain.setValueAtTime === 'function') {
        const attack = Math.min(0.008, dur * 0.14);
        const kneeTime = now + attack + (dur - attack) * 0.30;
        gain.gain.setValueAtTime(0.0005, now);
        if (typeof gain.gain.linearRampToValueAtTime === 'function') {
          gain.gain.linearRampToValueAtTime(safeGain, now + attack);
          gain.gain.linearRampToValueAtTime(safeGain * kneeRatio, kneeTime);
          gain.gain.linearRampToValueAtTime(0.0001, now + dur);
        } else if (typeof gain.gain.exponentialRampToValueAtTime === 'function') {
          gain.gain.exponentialRampToValueAtTime(safeGain, now + attack);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        }
      }

      let sourceNode = osc;
      if (note.filterHz && typeof ac.createBiquadFilter === 'function') {
        try {
          const lp = ac.createBiquadFilter();
          lp.type = 'lowpass';
          if (lp.frequency && typeof lp.frequency.setValueAtTime === 'function') {
            lp.frequency.setValueAtTime(Math.max(180, note.filterHz), now);
          } else if (lp.frequency) {
            lp.frequency.value = Math.max(180, note.filterHz);
          }
          if (lp.Q && typeof lp.Q.setValueAtTime === 'function') {
            lp.Q.setValueAtTime(0.7, now);
          } else if (lp.Q) {
            lp.Q.value = 0.7;
          }
          sourceNode.connect(lp);
          sourceNode = lp;
        } catch (_) {}
      }

      sourceNode.connect(gain);
      gain.connect(getOutputNode(ac));
      osc.start(now);
      osc.stop(now + dur + 0.03);
    } catch (_) {}
  }

  function renderNotesOnContext(ac, notes) {
    const acTime = typeof ac.currentTime === 'number' ? ac.currentTime : 0;
    const startBase = acTime < 0.08 ? acTime + 0.03 : acTime + 0.005;
    for (let i = 0; i < notes.length; i++) {
      toneOn(ac, notes[i], startBase);
    }
  }

  function playNotes(cacheKey, notes) {
    if (muted) return 'muted';
    if (useWavFallback && hasHtmlAudio()) {
      playViaHtmlAudio(cacheKey, notes);
      return 'wav';
    }

    const ac = getOrCreateContext();
    if (!ac) {
      return playViaHtmlAudio(cacheKey, notes) ? 'wav' : 'none';
    }

    if (ac.state === 'suspended' || ac.state === 'interrupted') {
      let handled = false;
      let timer = null;
      if (hasHtmlAudio() && typeof setTimeout === 'function') {
        timer = setTimeout(() => {
          timer = null;
          if (!handled && (!ctx || ctx.state !== 'running')) {
            handled = true;
            playViaHtmlAudio(cacheKey, notes);
          }
        }, 120);
      }

      if (typeof ac.resume === 'function') {
        try {
          const p = ac.resume();
          if (p && typeof p.then === 'function') {
            p.then(() => {
              if (timer && typeof clearTimeout === 'function') {
                clearTimeout(timer);
                timer = null;
              }
              if (!handled && !muted && ctx && (ctx.state === 'running' || !ctx.state)) {
                handled = true;
                renderNotesOnContext(ctx, notes);
              } else if (!handled && !muted) {
                handled = true;
                playViaHtmlAudio(cacheKey, notes);
              }
            }).catch(() => {
              if (timer && typeof clearTimeout === 'function') {
                clearTimeout(timer);
                timer = null;
              }
              if (!handled) {
                handled = true;
                playViaHtmlAudio(cacheKey, notes);
              }
            });
            return 'resuming';
          }
        } catch (_) {}
      }

      if (!handled) {
        handled = true;
        if (timer && typeof clearTimeout === 'function') clearTimeout(timer);
        return playViaHtmlAudio(cacheKey, notes) ? 'wav' : 'suspended';
      }
      return 'resuming';
    }

    if (ac.state && ac.state !== 'running') {
      return playViaHtmlAudio(cacheKey, notes) ? 'wav' : 'none';
    }

    const tBefore = typeof ac.currentTime === 'number' ? ac.currentTime : 0;
    renderNotesOnContext(ac, notes);

    // Watchdog in real browsers: if AudioContext reports 'running' but clock stays stuck, fall back to WAV
    if (hasHtmlAudio() && lastCheckedAudioTime === null && typeof setTimeout === 'function') {
      lastCheckedAudioTime = tBefore;
      setTimeout(() => {
        if (ctx && ctx.state === 'running' && typeof ctx.currentTime === 'number') {
          if (ctx.currentTime <= lastCheckedAudioTime + 0.0005) {
            useWavFallback = true;
            playViaHtmlAudio(cacheKey, notes);
          }
        }
        lastCheckedAudioTime = null;
      }, 95);
    }

    return 'webaudio';
  }

  function makeChordNotes(freqs, duration, type = 'sine', gain = 0.28, delay = 0, stagger = 0.024, opts = {}) {
    return freqs.map((f, idx) => ({
      freq: f,
      duration,
      type,
      gain,
      delay: delay + idx * stagger,
      filterHz: opts.filterHz,
      detune: opts.detuneByIndex ? opts.detuneByIndex[idx] : opts.detune,
      kneeRatio: opts.kneeRatio
    }));
  }

  const TRAVEL_NOTE_MAP = {
    // 1: Gyalog — light 2-step marimba pluck
    1: [
      { freq: 261.63, endFreq: 293.66, duration: 0.12, type: 'triangle', gain: 0.36, delay: 0.00, filterHz: 1400, kneeRatio: 0.35 },
      { freq: 392.00, duration: 0.18, type: 'triangle', gain: 0.38, delay: 0.11, filterHz: 1400, kneeRatio: 0.38 }
    ],
    // 2: Városi bringa — crisp bicycle bell double-ring
    2: [
      { freq: 1318.51, duration: 0.22, type: 'sine', gain: 0.30, delay: 0.00, kneeRatio: 0.36 },
      { freq: 2637.02, duration: 0.15, type: 'sine', gain: 0.10, delay: 0.00, kneeRatio: 0.28 },
      { freq: 1975.53, duration: 0.28, type: 'sine', gain: 0.28, delay: 0.09, kneeRatio: 0.36 },
      { freq: 2637.02, duration: 0.16, type: 'sine', gain: 0.09, delay: 0.09, kneeRatio: 0.25 }
    ],
    // 3: Személyvonat — warm 3-note rail chime
    3: [
      { freq: 587.33, duration: 0.22, type: 'triangle', gain: 0.38, delay: 0.00, filterHz: 2200, kneeRatio: 0.42 },
      { freq: 440.00, duration: 0.24, type: 'triangle', gain: 0.36, delay: 0.14, filterHz: 2200, kneeRatio: 0.42 },
      { freq: 739.99, duration: 0.36, type: 'sine', gain: 0.40, delay: 0.28, filterHz: 2400, kneeRatio: 0.46 }
    ],
    // 4: Távolsági busz — confident warm C-major roll
    4: [
      { freq: 261.63, duration: 0.28, type: 'triangle', gain: 0.30, delay: 0.00, filterHz: 1400, kneeRatio: 0.44 },
      { freq: 392.00, duration: 0.20, type: 'triangle', gain: 0.36, delay: 0.06, filterHz: 1800, kneeRatio: 0.40 },
      { freq: 523.25, duration: 0.22, type: 'triangle', gain: 0.38, delay: 0.14, filterHz: 1800, kneeRatio: 0.40 },
      { freq: 659.25, duration: 0.34, type: 'sine', gain: 0.42, delay: 0.22, filterHz: 2200, kneeRatio: 0.44 }
    ],
    // 5: Villogó fehér furgon — energetic 4-note express arpeggio
    5: [
      { freq: 587.33, duration: 0.16, type: 'triangle', gain: 0.36, delay: 0.00, filterHz: 2400, kneeRatio: 0.38 },
      { freq: 739.99, duration: 0.18, type: 'triangle', gain: 0.38, delay: 0.075, filterHz: 2500, kneeRatio: 0.38 },
      { freq: 880.00, duration: 0.20, type: 'sine', gain: 0.40, delay: 0.15, filterHz: 2800, kneeRatio: 0.40 },
      { freq: 1174.66, duration: 0.34, type: 'sine', gain: 0.42, delay: 0.225, filterHz: 3000, kneeRatio: 0.46 }
    ],
    // 6: Fapados repülő — airy 4-note takeoff chime + shimmer
    6: [
      { freq: 659.25, duration: 0.20, type: 'sine', gain: 0.36, delay: 0.00, filterHz: 2800, kneeRatio: 0.42 },
      { freq: 830.61, duration: 0.22, type: 'sine', gain: 0.38, delay: 0.09, filterHz: 3000, kneeRatio: 0.42 },
      { freq: 987.77, duration: 0.24, type: 'sine', gain: 0.38, delay: 0.18, filterHz: 3200, kneeRatio: 0.44 },
      { freq: 1318.51, duration: 0.42, type: 'sine', gain: 0.42, delay: 0.27, filterHz: 3400, kneeRatio: 0.48 },
      { freq: 1975.53, duration: 0.34, type: 'sine', gain: 0.12, delay: 0.29, filterHz: 3600, kneeRatio: 0.30 }
    ],
    // 7: VIP magánjet — lush 8-note golden Cmaj9 fanfare
    7: [
      { freq: 261.63, duration: 0.42, type: 'triangle', gain: 0.30, delay: 0.00, filterHz: 1800, kneeRatio: 0.48 },
      { freq: 392.00, duration: 0.24, type: 'triangle', gain: 0.32, delay: 0.06, filterHz: 2400, kneeRatio: 0.42 },
      { freq: 523.25, duration: 0.24, type: 'triangle', gain: 0.34, delay: 0.12, filterHz: 2600, kneeRatio: 0.42 },
      { freq: 659.25, duration: 0.26, type: 'sine', gain: 0.36, delay: 0.18, filterHz: 2800, kneeRatio: 0.44 },
      { freq: 783.99, duration: 0.28, type: 'sine', gain: 0.38, delay: 0.24, filterHz: 3000, kneeRatio: 0.44 },
      ...makeChordNotes([1046.50, 1174.66, 1567.98], 0.56, 'sine', 0.26, 0.31, 0.022, {
        filterHz: 3000,
        detuneByIndex: [-5, 0, 5],
        kneeRatio: 0.48
      })
    ]
  };

  const MeddigAudio = {
    init() {
      const m = loadMuteState();
      bindGestureListeners();
      return m;
    },
    unlock() {
      return unlock();
    },
    isMuted() {
      return muted;
    },
    setMuted(val) {
      muted = Boolean(val);
      try {
        const storage = root.MeddigEngine && root.MeddigEngine.SafeStorage;
        if (storage) storage.setItem('meddig_muted_v1', muted ? '1' : '0');
      } catch (_) {}
      if (!muted) unlock();
      return muted;
    },
    toggleMute() {
      return this.setMuted(!muted);
    },
    getStatus() {
      return {
        muted,
        state: ctx ? (ctx.state || 'running') : 'uninitialized',
        hasAudioContext: Boolean(getAudioCtor()),
        hasHtmlAudio: hasHtmlAudio(),
        usingFallback: useWavFallback
      };
    },
    playTest() {
      if (muted) return { ok: false, engine: 'muted', state: 'muted' };
      const engine = playNotes('test', TEST_NOTES);
      // If Web Audio isn't immediately running, also trigger synchronous WAV playback on this user gesture
      if (engine !== 'webaudio' && engine !== 'wav' && hasHtmlAudio()) {
        playViaHtmlAudio('test', TEST_NOTES);
      }
      return {
        ok: engine !== 'none',
        engine,
        state: ctx ? (ctx.state || 'running') : 'no-context'
      };
    },
    playUnmute() {
      return playNotes('unmute', [
        { freq: 440.00, duration: 0.14, type: 'triangle', gain: 0.34, delay: 0.00, filterHz: 2200, kneeRatio: 0.40 },
        { freq: 659.25, duration: 0.24, type: 'sine', gain: 0.38, delay: 0.08, filterHz: 2800, kneeRatio: 0.44 }
      ]);
    },
    playUiClick() {
      return playNotes('uiclick', [
        { freq: 540, endFreq: 680, duration: 0.038, type: 'sine', gain: 0.17, delay: 0, filterHz: 2400, kneeRatio: 0.35 }
      ]);
    },
    playStart() {
      return playNotes('start', [
        { freq: 587.33, duration: 0.14, type: 'triangle', gain: 0.34, delay: 0.00, filterHz: 2400, kneeRatio: 0.38 },
        { freq: 739.99, duration: 0.15, type: 'triangle', gain: 0.36, delay: 0.075, filterHz: 2400, kneeRatio: 0.38 },
        { freq: 880.00, duration: 0.26, type: 'sine', gain: 0.40, delay: 0.15, filterHz: 2600, kneeRatio: 0.44 }
      ]);
    },
    playTick(urgent) {
      if (urgent) {
        return playNotes('tick_urgent', [
          { freq: 783.99, duration: 0.058, type: 'triangle', gain: 0.28, delay: 0.00, filterHz: 2200, kneeRatio: 0.32 },
          { freq: 1174.66, duration: 0.050, type: 'sine', gain: 0.15, delay: 0.008, filterHz: 2600, kneeRatio: 0.28 }
        ]);
      }
      return playNotes('tick_soft', [
        { freq: 460, endFreq: 390, duration: 0.042, type: 'triangle', gain: 0.17, delay: 0, filterHz: 1100, kneeRatio: 0.28 }
      ]);
    },
    playInvalid() {
      return playNotes('invalid', [
        { freq: 196.00, endFreq: 164.81, duration: 0.085, type: 'triangle', gain: 0.30, delay: 0.00, filterHz: 620, kneeRatio: 0.36 },
        { freq: 155.56, endFreq: 130.81, duration: 0.110, type: 'triangle', gain: 0.30, delay: 0.085, filterHz: 620, kneeRatio: 0.32 }
      ]);
    },
    playSuggest() {
      return playNotes('suggest', [
        { freq: 659.25, duration: 0.13, type: 'sine', gain: 0.34, delay: 0.00, filterHz: 2600, kneeRatio: 0.38 },
        { freq: 880.00, duration: 0.20, type: 'sine', gain: 0.38, delay: 0.07, filterHz: 2800, kneeRatio: 0.42 }
      ]);
    },
    playTrafficJam() {
      return playNotes('jam', [
        { freq: 329.63, endFreq: 311.13, duration: 0.16, type: 'triangle', gain: 0.30, delay: 0.00, filterHz: 850, kneeRatio: 0.42 },
        { freq: 293.66, endFreq: 220.00, duration: 0.26, type: 'triangle', gain: 0.30, delay: 0.14, filterHz: 850, kneeRatio: 0.40 },
        { freq: 146.83, endFreq: 130.81, duration: 0.28, type: 'sine', gain: 0.24, delay: 0.15, filterHz: 520, kneeRatio: 0.42 }
      ]);
    },
    playMilestone() {
      return playNotes('milestone', [
        { freq: 880.00, duration: 0.18, type: 'sine', gain: 0.32, delay: 0.00, filterHz: 3200, kneeRatio: 0.40 },
        { freq: 1108.73, duration: 0.22, type: 'sine', gain: 0.34, delay: 0.085, filterHz: 3200, kneeRatio: 0.42 },
        { freq: 1318.51, duration: 0.32, type: 'sine', gain: 0.36, delay: 0.17, filterHz: 3400, kneeRatio: 0.46 },
        { freq: 1760.00, duration: 0.28, type: 'sine', gain: 0.11, delay: 0.19, filterHz: 3600, kneeRatio: 0.28 }
      ]);
    },
    playTravel(tier) {
      if (muted) return 'muted';
      if (tier <= 0) {
        return this.playTrafficJam();
      }
      const key = tier >= 7 ? 7 : Math.max(1, Math.round(tier));
      const notes = TRAVEL_NOTE_MAP[key] || TRAVEL_NOTE_MAP[7];
      return playNotes('travel_' + key, notes);
    },
    playFinish(reachedSopron) {
      if (reachedSopron) {
        return playNotes('finish_win', [
          { freq: 587.33, duration: 0.20, type: 'triangle', gain: 0.34, delay: 0.00, filterHz: 2600, kneeRatio: 0.44 },
          { freq: 739.99, duration: 0.22, type: 'triangle', gain: 0.34, delay: 0.09, filterHz: 2800, kneeRatio: 0.44 },
          { freq: 880.00, duration: 0.26, type: 'sine', gain: 0.36, delay: 0.18, filterHz: 3000, kneeRatio: 0.46 },
          ...makeChordNotes([1174.66, 1479.98, 1760.00, 1108.73], 0.58, 'sine', 0.22, 0.27, 0.024, {
            filterHz: 3200,
            detuneByIndex: [-4, 2, 4, -2],
            kneeRatio: 0.48
          })
        ]);
      }
      return playNotes('finish_end', [
        { freq: 440.00, duration: 0.22, type: 'triangle', gain: 0.30, delay: 0.00, filterHz: 2200, kneeRatio: 0.44 },
        { freq: 554.37, duration: 0.24, type: 'triangle', gain: 0.30, delay: 0.10, filterHz: 2300, kneeRatio: 0.44 },
        { freq: 659.25, duration: 0.30, type: 'sine', gain: 0.32, delay: 0.20, filterHz: 2600, kneeRatio: 0.46 },
        { freq: 830.61, duration: 0.44, type: 'sine', gain: 0.30, delay: 0.30, filterHz: 2800, kneeRatio: 0.48 }
      ]);
    },
    _synthesizeWavDataUri: synthesizeWavDataUri
  };

  root.MeddigAudio = MeddigAudio;
})(typeof globalThis !== 'undefined' ? globalThis : window);
