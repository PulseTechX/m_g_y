/* ============================================
   renderer.js
   Core Canvas 2D drawing engine:
   - math & easing
   - color helpers
   - geometry primitives
   - text / number / parsing helpers
   - base scene (background + grid + logo)
   ============================================ */

import { THEMES } from '../config.js';

/* ---------- Math & easing ---------- */

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp  = (a, b, p) => a + (b - a) * p;

export const linear        = p => p;
export const easeOutCubic  = p => 1 - Math.pow(1 - p, 3);
export const easeInOutCubic = p => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
export const easeOutExpo   = p => p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
export const easeInCubic   = p => p * p * p;
export const easeOutQuart  = p => 1 - Math.pow(1 - p, 4);
export const easeOutBack   = p => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
};

/** 0.5+0.5sin wave mapped into [min, max] — for breathing glows / pulses. */
export const pulse = (t, speed = 1, min = 0.7, max = 1) =>
  min + (max - min) * (0.5 + 0.5 * Math.sin(t * speed * Math.PI * 2));

/** Hash a seed to 0..1 (stable per-index particle placement). */
export const hash01 = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Returns an eased progress value (0..1) for a sub-segment of the total duration.
 * @param {number} t   Current time in seconds
 * @param {number} D   Total duration in seconds
 * @param {number} start   Fraction of D at which segment begins (0..1)
 * @param {number} length  Fraction of D segment lasts (0..1)
 * @param {function} ease  Easing fn
 */
export const seg = (t, D, start, length, ease = linear) => {
  const s = start * D;
  const l = Math.max(0.0001, length * D);
  return ease(clamp((t - s) / l, 0, 1));
};

/* ---------- Color ---------- */

export function withAlpha(color, alpha = 1) {
  const a = clamp(alpha, 0, 1);
  let hex = String(color || '').replace('#', '').trim();
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return `rgba(148,163,184,${a})`;
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

export function deltaColor(delta) {
  const n = parseFloat(String(delta || '').replace(/[^0-9.-]/g, '')) || 0;
  return n < 0 ? '#ef4444' : '#22c55e';
}

/* ---------- Geometry ---------- */

export function roundRect(ctx, x, y, w, h, r) {
  if (w <= 0 || h <= 0) return;
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function drawPanel(ctx, x, y, w, h, r, scale) {
  ctx.save();
  roundRect(ctx, x, y, w, h, r * scale);
  ctx.fillStyle = 'rgba(8,15,30,0.82)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2 * scale;
  ctx.stroke();
  ctx.restore();
}

export function setFont(ctx, weight, size) {
  ctx.font = `${weight} ${Math.max(1, Math.round(size))}px Inter, system-ui, sans-serif`;
}

/* ---------- Text & data ---------- */

export function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').split(' ').filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function formatNumber(num, prefix = '', suffix = '', decimals = 0) {
  const n = Number(num) || 0;
  const d = Math.max(0, Math.min(10, Number(decimals) || 0));
  return prefix + new Intl.NumberFormat('en-US', {
    minimumFractionDigits: d,
    maximumFractionDigits: d
  }).format(n) + suffix;
}

export function truncate(text, max) {
  const s = String(text || '');
  return s.length > max ? s.slice(0, max - 1) + '…' : s;
}

export function parseLabels(input) {
  return String(input || '').split(',').map(s => s.trim()).filter(Boolean);
}

export function parseNumbers(input) {
  return String(input || '')
    .split(',')
    .map(s => parseFloat(String(s).replace(/[^0-9.-]/g, '')))
    .filter(n => !isNaN(n));
}

export function parseLines(input) {
  return String(input || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
}

export function parseStats(input) {
  return parseLines(input).map(line => {
    const parts = line.split('|').map(s => s.trim());
    return {
      label:  parts[0] || '',
      value:  parseFloat(String(parts[1] || '').replace(/[^0-9.-]/g, '')) || 0,
      prefix: parts[2] || '',
      suffix: parts[3] || ''
    };
  }).slice(0, 3);
}

export function parseRows(input) {
  return parseLines(input)
    .map(line => line.split('|').map(s => s.trim()))
    .slice(0, 6);
}

/* ---------- Reusable UI primitives ---------- */

export function drawPill(ctx, text, centerX, centerY, opts = {}) {
  const fontSize = opts.fontSize || 30;
  setFont(ctx, opts.weight || 700, fontSize);
  const metrics = ctx.measureText(text);
  const padX = opts.padX ?? fontSize * 0.72;
  const padY = opts.padY ?? fontSize * 0.38;
  const w = metrics.width + padX * 2;
  const h = fontSize * 1.25 + padY * 2;
  const x = centerX - w / 2;
  const y = centerY - h / 2;

  ctx.save();
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = opts.bg || 'rgba(255,255,255,0.12)';
  ctx.fill();
  if (opts.border) {
    ctx.strokeStyle = opts.border;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.fillStyle = opts.color || '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, centerX, centerY + fontSize * 0.05);
  ctx.restore();
  return w;
}

export function drawHeading(ctx, w, h, title, accent, scale, t, D, align = 'left') {
  const p = seg(t, D, 0.05, 0.22, easeOutCubic);
  ctx.save();
  ctx.globalAlpha = p;
  ctx.textBaseline = 'alphabetic';
  const maxW = align === 'center' ? w * 0.86 : w * 0.76;
  fitFont(ctx, 800, 56 * scale, title || '', maxW);

  if (align === 'center') {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(title || '', w / 2, h * 0.13);
    ctx.fillStyle = accent;
    roundRect(ctx, w / 2 - 60 * scale * p, h * 0.155, 120 * scale * p, 7 * scale, 3 * scale);
    ctx.fill();
  } else {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(title || '', w * 0.12, h * 0.13);
    ctx.fillStyle = accent;
    roundRect(ctx, w * 0.12, h * 0.155, 120 * scale * p, 7 * scale, 3 * scale);
    ctx.fill();
  }
  ctx.restore();
}

/* ---------- Base scene (background + grid + logo) ---------- */

export function drawBase(ctx, w, h, accent, t, logoImage, showLogo) {
  const theme = THEMES.dark;
  const scale = Math.min(w, h) / 1080;

  // Gradient background
  const bg = ctx.createLinearGradient(0, 0, w, h);
  theme.bgGradient.forEach(s => bg.addColorStop(s.stop, s.color));
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Top-right accent glow — breathes so every template has living light
  const g = theme.glowTopRight;
  const breathe = pulse(t, 0.22, 0.82, 1.18);
  const glow = ctx.createRadialGradient(
    w * g.cx, h * g.cy, 0,
    w * g.cx, h * g.cy, Math.max(w, h) * g.radius * (0.96 + 0.04 * breathe)
  );
  glow.addColorStop(0, withAlpha(accent, g.alpha * breathe));
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Bottom-left secondary glow (out of phase)
  const g2 = theme.glowBottomLeft;
  const breathe2 = pulse(t + 1.7, 0.18, 0.75, 1.15);
  const glow2 = ctx.createRadialGradient(
    w * g2.cx, h * g2.cy, 0,
    w * g2.cx, h * g2.cy, Math.max(w, h) * g2.radius * breathe2
  );
  glow2.addColorStop(0, g2.color);
  glow2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, w, h);

  // Subtle grid
  ctx.save();
  ctx.strokeStyle = `rgba(255,255,255,${theme.gridAlpha})`;
  ctx.lineWidth = 1;
  const step = theme.gridStep * scale;
  for (let x = 0; x <= w; x += step) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 0; y <= h; y += step) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  ctx.restore();

  // Slow horizontal scan highlight
  const scanY = ((t * 28 * scale) % (h + 80 * scale)) - 40 * scale;
  const scan = ctx.createLinearGradient(0, scanY - 18 * scale, 0, scanY + 18 * scale);
  scan.addColorStop(0, 'rgba(255,255,255,0)');
  scan.addColorStop(0.5, 'rgba(255,255,255,0.018)');
  scan.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = scan;
  ctx.fillRect(0, scanY - 18 * scale, w, 36 * scale);

  // Fine dust motes drifting through the scene
  drawDust(ctx, w, h, t, accent, 14);

  // Logo watermark
  if (showLogo && logoImage && logoImage.complete && logoImage.naturalWidth) {
    const logoH = 56 * scale;
    const logoW = (logoImage.naturalWidth / logoImage.naturalHeight) * logoH;
    const pad = 40 * scale;
    ctx.save();
    ctx.globalAlpha = 0.96;
    ctx.drawImage(logoImage, w - pad - logoW, pad, logoW, logoH);
    ctx.restore();
  }
}

/**
 * Shrinks the font so `text` fits within maxWidth.
 * Sets the font on ctx and returns the size used.
 */
export function fitFont(ctx, weight, desiredSize, text, maxWidth) {
  setFont(ctx, weight, desiredSize);
  const tw = ctx.measureText(text).width;
  if (tw <= maxWidth || tw <= 0) return desiredSize;
  const fitted = Math.max(12, desiredSize * (maxWidth / tw));
  setFont(ctx, weight, fitted);
  return fitted;
}

/* ---------- Cinematic motion helpers ---------- */

/** Apply fade + lift. Call inside ctx.save()/restore(). */
export function popIn(ctx, p, lift = 28) {
  ctx.globalAlpha *= clamp(p, 0, 1);
  ctx.translate(0, (1 - p) * lift);
}

/** Scale-from-center slam. Call after translating to the element's center. */
export function slamScale(p) {
  return 0.72 + 0.28 * p + (p < 1 ? (1 - p) * 0.08 : 0);
}

/** Drift a value with a sine so hold-frames never freeze. */
export function drift(t, amp, speed = 0.7, phase = 0) {
  return Math.sin(t * speed + phase) * amp;
}

/** Tiny accent dust. Cheap, deterministic, loops with t. */
export function drawDust(ctx, w, h, t, accent, count = 16) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const seed = i * 17.13;
    const x = hash01(seed) * w;
    const y = ((hash01(seed + 3.7) * h) + t * (8 + hash01(seed + 1) * 18)) % h;
    const r = 0.8 + hash01(seed + 9) * 1.8;
    ctx.globalAlpha = 0.08 + hash01(seed + 5) * 0.14;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = i % 3 === 0 ? accent : '#ffffff';
    ctx.fill();
  }
  ctx.restore();
}

/** Expanding impact ring at (x, y). p is 0..1. */
export function drawImpactRing(ctx, x, y, p, color, scale = 1) {
  if (p <= 0 || p >= 1) return;
  ctx.save();
  ctx.globalAlpha = (1 - p) * 0.55;
  ctx.beginPath();
  ctx.arc(x, y, (18 + 140 * p) * scale, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, (4 - 3 * p) * scale);
  ctx.stroke();
  ctx.restore();
}

/** Animated underline that grows from center. */
export function drawGrowLine(ctx, cx, y, width, p, color, scale = 1, thickness = 5) {
  if (p <= 0) return;
  ctx.save();
  ctx.fillStyle = color;
  roundRect(ctx, cx - (width * p) / 2, y, width * p, thickness * scale, (thickness * scale) / 2);
  ctx.fill();
  ctx.restore();
}

/** Soft vertical sheen sweeping across a panel. */
export function drawSheen(ctx, x, y, w, h, t, speed = 0.35) {
  const u = (t * speed) % 1.6 - 0.3;
  const sx = x + u * w;
  ctx.save();
  const g = ctx.createLinearGradient(sx - 40, y, sx + 40, y);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.07)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

/** Ghost copies behind a slamming word (motion blur). */
export function drawMotionBlurText(ctx, text, x, y, p, color, offset) {
  if (p >= 0.85) return;
  ctx.save();
  ctx.globalAlpha = (1 - p) * 0.22;
  ctx.fillStyle = color;
  ctx.fillText(text, x, y - offset);
  ctx.fillText(text, x, y + offset * 0.4);
  ctx.restore();
}
