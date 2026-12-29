// Web Audio API Synthesizer untuk Game Edukasi PKn SD
// 100% procedural tanpa file audio eksternal

const SoundFX = (() => {
  let ctx = null;
  let enabled = true;

  function getContext() {
    if (!ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, type = 'sine', duration = 0.12, delay = 0, volume = 0.14) {
    if (!enabled) return;
    try {
      const audio = getContext();
      if (!audio) return;
      const start = audio.currentTime + delay;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(volume, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(start);
      osc.stop(start + duration);
    } catch (_) {}
  }

  return {
    isEnabled() {
      return enabled;
    },
    setEnabled(val) {
      enabled = Boolean(val);
    },
    toggle() {
      enabled = !enabled;
      if (enabled) this.click();
      return enabled;
    },
    click() {
      tone(740, 'sine', 0.055, 0, 0.1);
    },
    correct(combo = 1) {
      const shift = Math.min(combo - 1, 4) * 35;
      tone(523.25 + shift, 'triangle', 0.11, 0, 0.15);
      tone(659.25 + shift, 'triangle', 0.11, 0.07, 0.15);
      tone(783.99 + shift, 'triangle', 0.14, 0.14, 0.15);
      tone(1046.5 + shift, 'sine', 0.28, 0.21, 0.16);
    },
    wrong() {
      tone(240, 'sawtooth', 0.16, 0, 0.09);
      tone(185, 'sawtooth', 0.24, 0.13, 0.09);
    },
    tick() {
      tone(920, 'square', 0.04, 0, 0.05);
    },
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        tone(n, 'triangle', 0.24, idx * 0.13, 0.16);
      });
    }
  };
})();
