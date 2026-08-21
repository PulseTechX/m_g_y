/* ============================================
   config.js
   App-wide constants, resolutions, palettes,
   default theme colors and background themes
   ============================================ */

export const APP_CONFIG = {
  name: 'MotionForge Studio',
  defaultFps: 30,
  defaultDuration: 4,
  minDuration: 1,
  maxDuration: 20,
  maxBitsPerSecond: 20_000_000,
  bitrateFactor: 0.12, // width * height * fps * factor
  defaultResolution: '1920x1080'
};

export const RESOLUTIONS = {
  '1920x1080': { label: '1920 × 1080 — YouTube', w: 1920, h: 1080 },
  '1080x1920': { label: '1080 × 1920 — Shorts',  w: 1080, h: 1920 },
  '1280x720':  { label: '1280 × 720 — Light',    w: 1280, h: 720  },
  '1080x1080': { label: '1080 × 1080 — Square',  w: 1080, h: 1080 }
};

export const DEFAULT_ACCENTS = {
  sky:     '#38bdf8',
  indigo:  '#6366f1',
  violet:  '#a78bfa',
  green:   '#22c55e',
  red:     '#ef4444',
  amber:   '#f59e0b'
};

export const PALETTE = [
  '#38bdf8', '#a78bfa', '#22c55e',
  '#f59e0b', '#ef4444', '#06b6d4'
];

export const THEMES = {
  dark: {
    bgGradient: [
      { stop: 0,    color: '#070d17' },
      { stop: 0.55, color: '#0a1424' },
      { stop: 1,    color: '#091020' }
    ],
    glowTopRight:  { cx: 0.82, cy: 0.18, radius: 0.50, alpha: 0.16 },
    glowBottomLeft:{ cx: 0.12, cy: 0.86, radius: 0.38, alpha: 0.08, color: 'rgba(56,189,248,0.08)' },
    gridStep: 80,
    gridAlpha: 0.035
  }
};

// H.264 encoder profiles to try in order
export const H264_CODECS = [
  'avc1.420028',
  'avc1.4d0028',
  'avc1.640028'
];

export const FALLBACK_MIME_TYPES = [
  'video/mp4;codecs="avc1.42E01E"',
  'video/mp4',
  'video/webm;codecs=vp9',
  'video/webm'
];
