/* ============================================
   audio-fx.js
   Procedural Web Audio API synth for UI feedback.
   NEVER used for exported video (video has no audio track).
   ============================================ */

export class AudioFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  enable(v = true) { this.enabled = !!v; }

  _ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      try { this.ctx = new Ctor(); }
      catch { return null; }
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  _tone({ freq = 440, type = 'sine', dur = 0.12, gain = 0.06, attack = 0.005, release = 0.08, detune = 0 } = {}) {
    const ctx = this._ensure();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g   = ctx.createGain();

    osc.type = type;
    osc.frequency.value = freq;
    osc.detune.value = detune;

    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gain, now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur + release);

    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + release + 0.02);
  }

  click()    { this._tone({ freq: 880,  type: 'square', dur: 0.04, gain: 0.025 }); }
  hover()    { this._tone({ freq: 1200, type: 'sine',   dur: 0.02, gain: 0.015 }); }
  success() {
    this._tone({ freq: 660, type: 'triangle', dur: 0.14, gain: 0.05 });
    setTimeout(() => this._tone({ freq: 990, type: 'triangle', dur: 0.22, gain: 0.05 }), 110);
  }
  error()   {
    this._tone({ freq: 220, type: 'sawtooth', dur: 0.18, gain: 0.05, detune: -40 });
    setTimeout(() => this._tone({ freq: 160, type: 'sawtooth', dur: 0.22, gain: 0.05, detune: -40 }), 120);
  }
  start()    { this._tone({ freq: 440, type: 'sine', dur: 0.28, gain: 0.04, release: 0.3 }); }
  done()     { this.success(); }
}
