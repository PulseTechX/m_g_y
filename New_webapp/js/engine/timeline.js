/* ============================================
   timeline.js
   Frame ticker, scrubber and timecode sync.
   Manages play state, current time, and rAF loop.
   ============================================ */

export class Timeline {
  constructor({ onTick, onFrame } = {}) {
    this.playing = true;
    this.scrubbing = false;
    this.currentTime = 0;
    this.duration = 4;
    this._lastTime = performance.now();
    this._scrubTimer = null;
    this.onTick = onTick || (() => {});
    this.onFrame = onFrame || (() => {});
    this._running = false;
  }

  setDuration(d) {
    this.duration = Math.max(0.001, d);
    if (this.currentTime > this.duration) this.currentTime = 0;
  }

  play()  { this.playing = true;  }
  pause() { this.playing = false; }
  toggle(){ this.playing = !this.playing; return this.playing; }

  start() {
    if (this._running) return;
    this._running = true;
    this._lastTime = performance.now();
    requestAnimationFrame(this._loop.bind(this));
  }

  stop() { this._running = false; }

  seek(t) {
    this.currentTime = Math.max(0, Math.min(this.duration, t));
  }

  // Set from a 0..1000 slider value
  setFromSlider(value, duration = this.duration) {
    this.scrubbing = true;
    this.currentTime = (value / 1000) * duration;
    clearTimeout(this._scrubTimer);
    this._scrubTimer = setTimeout(() => { this.scrubbing = false; }, 700);
  }

  toSliderValue(duration = this.duration) {
    return Math.round((this.currentTime / (duration || 1)) * 1000);
  }

  _loop = (now) => {
    const dt = Math.min(0.1, (now - this._lastTime) / 1000);
    this._lastTime = now;

    if (this.playing && !this.scrubbing) {
      this.currentTime += dt;
      if (this.currentTime > this.duration) this.currentTime = 0;
    }

    this.onFrame(this.currentTime, this.duration);
    this.onTick(this.currentTime, this.duration);

    if (this._running) requestAnimationFrame(this._loop);
  }
}
