/**
 * MotionForge Canvas 2D Motion Graphics & Math Engine
 */

import { BACKGROUND_THEMES } from '../config.js';

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a, b, p) => a + (b - a) * p;

// Easing Functions
export const linear = p => p;
export const easeOutCubic = p => 1 - Math.pow(1 - p, 3);
export const easeInOutCubic = p => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
export const easeOutExpo = p => p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
export const easeOutBack = (p, s = 1.70158) => 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2);

/**
 * Segment animation helper: Returns progress [0..1] of a sub-clip inside [0..D] seconds
 */
export function seg(t, D, start, length, ease = linear) {
  const s = start * D;
  const l = Math.max(0.0001, length * D);
  return ease(clamp((t - s) / l, 0, 1));
}

/**
 * Parses Hex color and returns rgba() string
 */
export function withAlpha(color, alpha = 1) {
  const a = clamp(alpha, 0, 1);
  let hex = String(color || '').replace('#', '').trim();
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return `rgba(148, 163, 184, ${a})`;
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

/**
 * Canvas font configuration
 */
export function setFont(ctx, weight, size, family = 'Inter, sans-serif') {
  ctx.font = `${weight} ${Math.max(1, Math.round(size))}px ${family}`;
}

/**
 * Draw rounded rectangle path
 */
export function roundRect(ctx, x, y, w, h, r) {
  if (w <= 0 || h <= 0) return;
  const radius = Math.min(Math.max(0, r), w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/**
 * Draw animated pill badge with background and text
 */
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
  ctx.fillStyle = opts.bg || 'rgba(255, 255, 255, 0.12)';
  ctx.fill();
  if (opts.border) {
    ctx.strokeStyle = opts.border;
    ctx.lineWidth = opts.borderWidth || 2;
    ctx.stroke();
  }
  ctx.fillStyle = opts.color || '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, centerX, centerY + fontSize * 0.04);
  ctx.restore();
  return w;
}

/**
 * Text wrapper for multi-line layout
 */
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

/**
 * Format numbers with prefix, suffix, and localized comma grouping
 */
export function formatNumber(num, prefix = '', suffix = '', decimals = 0) {
  const n = Number(num) || 0;
  const d = Math.max(0, Math.min(10, Number(decimals) || 0));
  return prefix + new Intl.NumberFormat('en-US', {
    minimumFractionDigits: d,
    maximumFractionDigits: d
  }).format(n) + suffix;
}

/**
 * String parsing utilities
 */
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
      label: parts[0] || '',
      value: parseFloat(String(parts[1] || '').replace(/[^0-9.-]/g, '')) || 0,
      prefix: parts[2] || '',
      suffix: parts[3] || ''
    };
  }).slice(0, 4);
}

export function truncate(text, max) {
  const s = String(text || '');
  return s.length > max ? s.slice(0, max - 1) + '…' : s;
}

/**
 * Render Studio Background, Grid & Branding Watermark
 */
export function drawBase(ctx, w, h, accent, t, logoImage, settings = {}) {
  const scale = Math.min(w, h) / 1080;
  const themeKey = settings.theme || 'mesh-dark';
  const theme = BACKGROUND_THEMES[themeKey] || BACKGROUND_THEMES['mesh-dark'];

  // 1. Background Fill
  if (themeKey === 'transparent') {
    ctx.clearRect(0, 0, w, h);
  } else {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, theme.topColor);
    bg.addColorStop(0.55, theme.midColor);
    bg.addColorStop(1, theme.bottomColor);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Ambient glow accents
    if (theme.hasGlow) {
      const glow1 = ctx.createRadialGradient(w * 0.82, h * 0.18, 0, w * 0.82, h * 0.18, Math.max(w, h) * 0.52);
      glow1.addColorStop(0, withAlpha(accent, 0.18));
      glow1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, w, h);

      const glow2 = ctx.createRadialGradient(w * 0.12, h * 0.86, 0, w * 0.12, h * 0.86, Math.max(w, h) * 0.42);
      glow2.addColorStop(0, 'rgba(56, 189, 248, 0.09)');
      glow2.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, w, h);
    }

    // Perspective / subtle studio grid
    if (theme.gridAlpha > 0) {
      ctx.save();
      ctx.strokeStyle = `rgba(255, 255, 255, ${theme.gridAlpha})`;
      ctx.lineWidth = 1;
      const step = 80 * scale;
      for (let x = 0; x <= w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // 2. Custom Logo / Watermark
  if (settings.showLogo && logoImage && logoImage.complete && logoImage.naturalWidth) {
    const logoScale = (settings.logoScale || 1.0) * scale;
    const logoH = 54 * logoScale;
    const logoW = (logoImage.naturalWidth / logoImage.naturalHeight) * logoH;
    const pad = 44 * scale;
    const pos = settings.logoPosition || 'top-right';

    let x = w - pad - logoW;
    let y = pad;
    if (pos === 'top-left') {
      x = pad;
      y = pad;
    } else if (pos === 'bottom-left') {
      x = pad;
      y = h - pad - logoH;
    } else if (pos === 'bottom-right') {
      x = w - pad - logoW;
      y = h - pad - logoH;
    }

    ctx.save();
    ctx.globalAlpha = settings.logoOpacity ?? 0.95;
    ctx.drawImage(logoImage, x, y, logoW, logoH);
    ctx.restore();
  }

  // 3. Optional Safe Area Guides
  if (settings.showSafeGuides) {
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    // 90% Action Safe
    ctx.strokeRect(w * 0.05, h * 0.05, w * 0.9, h * 0.9);
    // 80% Title Safe
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
    ctx.strokeRect(w * 0.1, h * 0.1, w * 0.8, h * 0.8);
    ctx.restore();
  }
}
