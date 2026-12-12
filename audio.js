(function (root) {
  let ctx = null;
  let muted = false;

  function loadMuteState() {
    try {
      const storage = root.MeddigEngine && root.MeddigEngine.SafeStorage;
      if (storage) {
        muted = storage.getItem('meddig_muted_v1') === '1';
      }
    } catch (_) {}
    return muted;
  }

  function ensureContext() {
    if (muted) return null;
    if (!ctx && typeof root.AudioContext !== 'undefined') {
      try {
        ctx = new root.AudioContext();
      } catch (_) {}
    } else if (!ctx && typeof root.webkitAudioContext !== 'undefined') {
      try {
        ctx = new root.webkitAudioContext();
      } catch (_) {}
    }
    if (ctx && ctx.state === 'suspended') {
      try {
        ctx.resume();
      } catch (_) {}
    }
    return ctx;
  }

  function tone(freq, duration, type = 'sine', gainVal = 0.12, delay = 0, endFreq = null) {
    const ac = ensureContext();
    if (!ac) return;
    try {
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq && endFreq > 0) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {}
  }

  const MeddigAudio = {
    init() {
      return loadMuteState();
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
      return muted;
    },
    toggleMute() {
      return this.setMuted(!muted);
    },
    playTick(urgent) {
      if (muted) return;
      tone(urgent ? 920 : 620, 0.045, 'triangle', urgent ? 0.08 : 0.045);
    },
    playInvalid() {
      if (muted) return;
      tone(220, 0.09, 'sawtooth', 0.08, 0, 170);
      tone(165, 0.12, 'sawtooth', 0.07, 0.09, 130);
    },
    playSuggest() {
      if (muted) return;
      tone(523.25, 0.08, 'sine', 0.08, 0);
      tone(659.25, 0.12, 'sine', 0.08, 0.06);
    },
    playTrafficJam() {
      if (muted) return;
      // Comical descending horn/trombone slide
      tone(310, 0.18, 'sawtooth', 0.09, 0, 275);
      tone(270, 0.28, 'sawtooth', 0.09, 0.17, 155);
    },
    playTravel(tier) {
      if (muted) return;
      if (tier <= 0) {
        this.playTrafficJam();
        return;
      }
      switch (tier) {
        case 1: // Gyalog
          tone(280, 0.07, 'triangle', 0.09, 0);
          tone(340, 0.08, 'triangle', 0.09, 0.11);
          break;
        case 2: // MOL Bubi (bike bell)
          tone(1320, 0.14, 'sine', 0.11, 0);
          tone(1560, 0.22, 'sine', 0.11, 0.09);
          break;
        case 3: // MÁV station chime
          tone(587.33, 0.18, 'triangle', 0.11, 0);
          tone(440.0, 0.18, 'triangle', 0.10, 0.14);
          tone(659.25, 0.26, 'triangle', 0.11, 0.28);
          break;
        case 4: // Ikarus / Volánbusz
          tone(220, 0.12, 'sawtooth', 0.07, 0);
          tone(330, 0.14, 'triangle', 0.10, 0.08);
          tone(440, 0.24, 'triangle', 0.11, 0.18);
          break;
        case 5: // Villogó fehér furgon
          tone(360, 0.12, 'triangle', 0.10, 0, 540);
          tone(523.25, 0.12, 'sine', 0.11, 0.09);
          tone(659.25, 0.16, 'sine', 0.11, 0.18);
          tone(783.99, 0.24, 'sine', 0.12, 0.26);
          break;
        case 6: // Wizz Air chime
          tone(523.25, 0.14, 'sine', 0.11, 0);
          tone(659.25, 0.14, 'sine', 0.11, 0.10);
          tone(783.99, 0.16, 'sine', 0.12, 0.20);
          tone(1046.5, 0.30, 'sine', 0.12, 0.30);
          break;
        case 7: // Kormányzati helikopter
        default:
          for (let i = 0; i < 4; i++) {
            tone(130 + i * 18, 0.055, 'sawtooth', 0.06, i * 0.06);
          }
          tone(523.25, 0.18, 'triangle', 0.12, 0.24);
          tone(659.25, 0.18, 'triangle', 0.12, 0.32);
          tone(783.99, 0.20, 'triangle', 0.12, 0.40);
          tone(1046.5, 0.38, 'sine', 0.14, 0.48);
          break;
      }
    },
    playFinish(reachedSopron) {
      if (muted) return;
      if (reachedSopron) {
        tone(523.25, 0.14, 'triangle', 0.12, 0);
        tone(659.25, 0.14, 'triangle', 0.12, 0.10);
        tone(783.99, 0.14, 'triangle', 0.12, 0.20);
        tone(1046.5, 0.42, 'sine', 0.15, 0.30);
      } else {
        tone(440, 0.14, 'triangle', 0.10, 0);
        tone(554.37, 0.14, 'triangle', 0.10, 0.11);
        tone(659.25, 0.30, 'triangle', 0.11, 0.22);
      }
    }
  };

  root.MeddigAudio = MeddigAudio;
})(typeof globalThis !== 'undefined' ? globalThis : window);
