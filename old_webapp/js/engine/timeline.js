/**
 * MotionForge Timeline & Playback Controller
 */

import { soundFX } from './audio-fx.js';

export class TimelineController {
  constructor(options = {}) {
    this.onFrame = options.onFrame || (() => {});
    this.onTimeUpdate = options.onTimeUpdate || (() => {});
    this.duration = options.duration || 4.0;
    this.fps = options.fps || 30;
    this.currentTime = 0;
    this.playing = true;
    this.loop = true;
    this.scrubbing = false;
    this.lastTime = performance.now();
    this.rafId = null;
    this.lastSecondMark = -1;

    this.tick = this.tick.bind(this);
  }

  start() {
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  play() {
    this.playing = true;
  }

  pause() {
    this.playing = false;
  }

  togglePlay() {
    this.playing = !this.playing;
    return this.playing;
  }

  seek(time) {
    this.currentTime = Math.max(0, Math.min(this.duration, time));
    this.onTimeUpdate(this.currentTime, this.duration);
    this.onFrame(this.currentTime);
  }

  stepFrame(direction = 1) {
    const frameTime = 1 / (this.fps || 30);
    this.seek(this.currentTime + direction * frameTime);
    soundFX.playTick(1200, 0.05);
  }

  setDuration(d) {
    this.duration = Math.max(0.5, Math.min(60, d));
    if (this.currentTime > this.duration) {
      this.currentTime = 0;
    }
    this.onTimeUpdate(this.currentTime, this.duration);
  }

  formatTimecode(t, total) {
    const m1 = String(Math.floor(t / 60)).padStart(2, '0');
    const s1 = (t % 60).toFixed(2).padStart(5, '0');
    const m2 = String(Math.floor(total / 60)).padStart(2, '0');
    const s2 = (total % 60).toFixed(2).padStart(5, '0');
    return `${m1}:${s1} / ${m2}:${s2}`;
  }

  tick(now) {
    const dt = Math.min(0.1, (now - this.lastTime) / 1000);
    this.lastTime = now;

    if (this.playing && !this.scrubbing) {
      this.currentTime += dt;
      if (this.currentTime >= this.duration) {
        if (this.loop) {
          this.currentTime = 0;
        } else {
          this.currentTime = this.duration;
          this.playing = false;
        }
      }

      // Procedural audio accents during playback preview
      const currentSec = Math.floor(this.currentTime * 2);
      if (currentSec !== this.lastSecondMark && this.currentTime > 0.3 && this.currentTime < this.duration - 0.5) {
        this.lastSecondMark = currentSec;
        soundFX.playTick(950, 0.03);
      }
    }

    // Always redraw every frame — keeps canvas live when paused and reflects
    // property edits immediately without requiring playback to be resumed
    this.onTimeUpdate(this.currentTime, this.duration);
    this.onFrame(this.currentTime);

    this.rafId = requestAnimationFrame(this.tick);
  }
}
