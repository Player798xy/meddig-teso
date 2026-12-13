(function (root) {
  'use strict';

  const SAMPLE_RATE = 22050;
  const MASTER_GAIN = 0.92;
  const GESTURE_EVENTS = ['click', 'touchend', 'pointerup', 'keydown'];

  let ctx = null;
  let masterGain = null;
  let muted = false;
  let gestureHooksBound = false;
  let useWavFallback = false;
  let lastCheckedAudioTime = null;
  const wavCache = Object.create(null);

  const TEST_NOTES = [
    { freq: 523.25, duration: 0.14, type: 'triangle', gain: 0.50, delay: 0 },
    { freq: 659.25, duration: 0.14, type: 'triangle', gain: 0.50, delay: 0.11 },
    { freq: 783.99, duration: 0.28, type: 'sine', gain: 0.54, delay: 0.22 }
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
        if (typeof ctx.createDynamicsCompressor === 'function') {
          try {
            const comp = ctx.createDynamicsCompressor();
            if (comp && comp.threshold) comp.threshold.value = -3;
            if (comp && comp.knee) comp.knee.value = 12;
            if (comp && comp.ratio) comp.ratio.value = 4;
            if (comp && comp.attack) comp.attack.value = 0.004;
            if (comp && comp.release) comp.release.value = 0.12;
            gain.connect(comp);
            comp.connect(ctx.destination);
          } catch (_) {
            gain.connect(ctx.destination);
          }
        } else {
          gain.connect(ctx.destination);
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
    const totalSec = Math.min(2.6, maxEnd + 0.03);
    const numSamples = Math.max(1, Math.floor(totalSec * SAMPLE_RATE));
    const mix = new Float32Array(numSamples);

    for (let nIdx = 0; nIdx < notes.length; nIdx++) {
      const n = notes[nIdx];
      const dur = Math.max(0.02, n.duration || 0.1);
      const startSample = Math.max(0, Math.floor((n.delay || 0) * SAMPLE_RATE));
      const lenSamples = Math.max(1, Math.floor(dur * SAMPLE_RATE));
      const f0 = Math.max(40, n.freq || 440);
      const f1 = n.endFreq && n.endFreq > 0 ? n.endFreq : f0;
      const amp = Math.min(0.95, Math.max(0.02, n.gain || 0.4)) * MASTER_GAIN;
      const attackSec = Math.min(0.008, dur * 0.18);
      const sustainEndSec = Math.max(attackSec, dur * 0.68);
      const waveType = n.type || 'sine';

      let phase = 0;
      for (let k = 0; k < lenSamples; k++) {
        const idx = startSample + k;
        if (idx >= numSamples) break;
        const t = k / SAMPLE_RATE;
        const progress = k / lenSamples;
        const freq = f1 === f0 ? f0 : f0 * Math.pow(f1 / f0, progress);
        phase += freq / SAMPLE_RATE;

        let env;
        if (t < attackSec) {
          env = attackSec > 0 ? t / attackSec : 1;
        } else if (t < sustainEndSec) {
          const sustainSpan = Math.max(0.0001, sustainEndSec - attackSec);
          env = 1 - 0.12 * ((t - attackSec) / sustainSpan);
        } else {
          const relSpan = Math.max(0.0001, dur - sustainEndSec);
          env = 0.88 * Math.max(0, 1 - (t - sustainEndSec) / relSpan);
        }
        mix[idx] += sampleWave(waveType, phase) * env * amp;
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

  function toneOn(ac, freq, duration, type = 'sine', gainVal = 0.42, delay = 0, endFreq = null, baseOverride = null) {
    if (!ac || typeof ac.createOscillator !== 'function' || typeof ac.createGain !== 'function') {
      return;
    }
    try {
      const acTime = typeof ac.currentTime === 'number' ? ac.currentTime : 0;
      const startBase = baseOverride !== null
        ? baseOverride
        : (acTime < 0.08 ? acTime + 0.03 : acTime + 0.005);
      const dur = Math.max(0.03, duration || 0.1);
      const now = startBase + (delay || 0);
      const safeGain = Math.min(0.9, Math.max(0.02, gainVal || 0.4));
      const osc = ac.createOscillator();
      const gain = ac.createGain();

      osc.type = type || 'sine';
      if (osc.frequency && typeof osc.frequency.setValueAtTime === 'function') {
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq && endFreq > 0 && typeof osc.frequency.exponentialRampToValueAtTime === 'function') {
          osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
        }
      }

      if (gain.gain && typeof gain.gain.setValueAtTime === 'function') {
        const attack = Math.min(0.01, dur * 0.18);
        const sustainEnd = Math.max(attack + 0.005, dur * 0.68);
        gain.gain.setValueAtTime(0.001, now);
        if (typeof gain.gain.linearRampToValueAtTime === 'function') {
          gain.gain.linearRampToValueAtTime(safeGain, now + attack);
          if (sustainEnd < dur) {
            gain.gain.setValueAtTime(safeGain * 0.88, now + sustainEnd);
          }
          gain.gain.linearRampToValueAtTime(0.0001, now + dur);
        } else if (typeof gain.gain.exponentialRampToValueAtTime === 'function') {
          gain.gain.exponentialRampToValueAtTime(safeGain, now + attack);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        }
      }

      osc.connect(gain);
      gain.connect(getOutputNode(ac));
      osc.start(now);
      osc.stop(now + dur + 0.025);
    } catch (_) {}
  }

  function renderNotesOnContext(ac, notes) {
    const acTime = typeof ac.currentTime === 'number' ? ac.currentTime : 0;
    const startBase = acTime < 0.08 ? acTime + 0.03 : acTime + 0.005;
    for (let i = 0; i < notes.length; i++) {
      const n = notes[i];
      toneOn(ac, n.freq, n.duration, n.type, n.gain, n.delay || 0, n.endFreq || null, startBase);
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

  function makeChordNotes(freqs, duration, type = 'triangle', gain = 0.36, delay = 0, stagger = 0.025) {
    return freqs.map((f, idx) => ({
      freq: f,
      duration,
      type,
      gain,
      delay: delay + idx * stagger
    }));
  }

  const TRAVEL_NOTE_MAP = {
    1: [
      { freq: 290, endFreq: 330, duration: 0.11, type: 'triangle', gain: 0.44, delay: 0 },
      { freq: 360, endFreq: 400, duration: 0.13, type: 'triangle', gain: 0.44, delay: 0.12 }
    ],
    2: [
      { freq: 1320, duration: 0.18, type: 'sine', gain: 0.44, delay: 0 },
      { freq: 1560, duration: 0.26, type: 'sine', gain: 0.46, delay: 0.09 },
      { freq: 2640, duration: 0.14, type: 'sine', gain: 0.16, delay: 0.02 }
    ],
    3: [
      { freq: 587.33, duration: 0.19, type: 'triangle', gain: 0.46, delay: 0 },
      { freq: 440.0, duration: 0.19, type: 'triangle', gain: 0.44, delay: 0.15 },
      { freq: 659.25, duration: 0.30, type: 'sine', gain: 0.48, delay: 0.30 }
    ],
    4: [
      { freq: 220, endFreq: 260, duration: 0.15, type: 'sawtooth', gain: 0.34, delay: 0 },
      { freq: 330, duration: 0.16, type: 'triangle', gain: 0.46, delay: 0.10 },
      { freq: 440, duration: 0.28, type: 'triangle', gain: 0.48, delay: 0.20 }
    ],
    5: [
      { freq: 360, endFreq: 560, duration: 0.14, type: 'triangle', gain: 0.42, delay: 0 },
      { freq: 523.25, duration: 0.14, type: 'sine', gain: 0.46, delay: 0.10 },
      { freq: 659.25, duration: 0.17, type: 'sine', gain: 0.46, delay: 0.19 },
      { freq: 783.99, duration: 0.28, type: 'sine', gain: 0.50, delay: 0.28 }
    ],
    6: [
      { freq: 523.25, duration: 0.16, type: 'sine', gain: 0.46, delay: 0 },
      { freq: 659.25, duration: 0.16, type: 'sine', gain: 0.46, delay: 0.11 },
      { freq: 783.99, duration: 0.19, type: 'sine', gain: 0.48, delay: 0.22 },
      { freq: 1046.5, duration: 0.36, type: 'sine', gain: 0.52, delay: 0.32 }
    ],
    7: [
      { freq: 130, endFreq: 190, duration: 0.08, type: 'sawtooth', gain: 0.28, delay: 0.00 },
      { freq: 152, endFreq: 218, duration: 0.08, type: 'sawtooth', gain: 0.28, delay: 0.055 },
      { freq: 174, endFreq: 246, duration: 0.08, type: 'sawtooth', gain: 0.28, delay: 0.11 },
      { freq: 196, endFreq: 274, duration: 0.08, type: 'sawtooth', gain: 0.28, delay: 0.165 },
      { freq: 523.25, duration: 0.19, type: 'triangle', gain: 0.48, delay: 0.23 },
      { freq: 659.25, duration: 0.19, type: 'triangle', gain: 0.48, delay: 0.31 },
      { freq: 783.99, duration: 0.23, type: 'triangle', gain: 0.50, delay: 0.39 },
      ...makeChordNotes([1046.5, 1318.51, 1567.98], 0.46, 'sine', 0.36, 0.47, 0.02)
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
        { freq: 587.33, duration: 0.11, type: 'triangle', gain: 0.48, delay: 0 },
        { freq: 880, duration: 0.20, type: 'sine', gain: 0.52, delay: 0.08 }
      ]);
    },
    playUiClick() {
      return playNotes('uiclick', [
        { freq: 640, endFreq: 760, duration: 0.06, type: 'sine', gain: 0.34, delay: 0 }
      ]);
    },
    playStart() {
      return playNotes('start', [
        { freq: 440, duration: 0.11, type: 'triangle', gain: 0.44, delay: 0 },
        { freq: 554.37, duration: 0.12, type: 'triangle', gain: 0.44, delay: 0.075 },
        { freq: 659.25, duration: 0.20, type: 'sine', gain: 0.48, delay: 0.15 }
      ]);
    },
    playTick(urgent) {
      if (urgent) {
        return playNotes('tick_urgent', [
          { freq: 960, duration: 0.075, type: 'triangle', gain: 0.46, delay: 0 },
          { freq: 480, duration: 0.065, type: 'sine', gain: 0.24, delay: 0.01 }
        ]);
      }
      return playNotes('tick_soft', [
        { freq: 640, duration: 0.065, type: 'triangle', gain: 0.32, delay: 0 }
      ]);
    },
    playInvalid() {
      return playNotes('invalid', [
        { freq: 230, endFreq: 175, duration: 0.12, type: 'sawtooth', gain: 0.38, delay: 0 },
        { freq: 170, endFreq: 128, duration: 0.16, type: 'sawtooth', gain: 0.34, delay: 0.10 }
      ]);
    },
    playSuggest() {
      return playNotes('suggest', [
        { freq: 523.25, duration: 0.11, type: 'sine', gain: 0.44, delay: 0 },
        { freq: 659.25, duration: 0.16, type: 'sine', gain: 0.48, delay: 0.07 }
      ]);
    },
    playTrafficJam() {
      return playNotes('jam', [
        { freq: 315, endFreq: 275, duration: 0.19, type: 'sawtooth', gain: 0.38, delay: 0 },
        { freq: 270, endFreq: 150, duration: 0.32, type: 'sawtooth', gain: 0.38, delay: 0.17 },
        { freq: 155, endFreq: 115, duration: 0.24, type: 'triangle', gain: 0.30, delay: 0.20 }
      ]);
    },
    playMilestone() {
      return playNotes('milestone', [
        { freq: 880, duration: 0.15, type: 'sine', gain: 0.40, delay: 0 },
        { freq: 1174.66, duration: 0.23, type: 'sine', gain: 0.44, delay: 0.09 },
        { freq: 1318.51, duration: 0.28, type: 'triangle', gain: 0.36, delay: 0.18 }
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
          { freq: 523.25, duration: 0.16, type: 'triangle', gain: 0.46, delay: 0 },
          { freq: 659.25, duration: 0.16, type: 'triangle', gain: 0.46, delay: 0.10 },
          { freq: 783.99, duration: 0.18, type: 'triangle', gain: 0.48, delay: 0.20 },
          ...makeChordNotes([1046.5, 1318.51, 1567.98], 0.50, 'sine', 0.38, 0.30, 0.02)
        ]);
      }
      return playNotes('finish_end', [
        { freq: 440, duration: 0.16, type: 'triangle', gain: 0.44, delay: 0 },
        { freq: 554.37, duration: 0.16, type: 'triangle', gain: 0.44, delay: 0.11 },
        { freq: 659.25, duration: 0.34, type: 'sine', gain: 0.48, delay: 0.22 }
      ]);
    },
    _synthesizeWavDataUri: synthesizeWavDataUri
  };

  root.MeddigAudio = MeddigAudio;
})(typeof globalThis !== 'undefined' ? globalThis : window);
