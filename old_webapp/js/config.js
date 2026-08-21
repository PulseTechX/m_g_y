/**
 * MotionForge Studio Configuration & Constants
 */

export const RESOLUTIONS = {
  '1920x1080': { width: 1920, height: 1080, label: '1920 × 1080 — YouTube 16:9 (Landscape)', aspect: '16:9' },
  '3840x2160': { width: 3840, height: 2160, label: '3840 × 2160 — 4K Ultra HD (Landscape)', aspect: '16:9' },
  '1080x1920': { width: 1080, height: 1920, label: '1080 × 1920 — Shorts / Reels / TikTok (9:16)', aspect: '9:16' },
  '1080x1080': { width: 1080, height: 1080, label: '1080 × 1080 — Square / LinkedIn (1:1)', aspect: '1:1' },
  '1080x1350': { width: 1080, height: 1350, label: '1080 × 1350 — Social Portrait (4:5)', aspect: '4:5' }
};

export const COLOR_PALETTES = [
  { name: 'Emerald Bull', accent: '#22c55e', secondary: '#10b981', glow: 'rgba(34, 197, 94, 0.25)' },
  { name: 'Cyber Blue', accent: '#38bdf8', secondary: '#6366f1', glow: 'rgba(56, 189, 248, 0.25)' },
  { name: 'Crypto Gold', accent: '#f59e0b', secondary: '#eab308', glow: 'rgba(245, 158, 11, 0.25)' },
  { name: 'Crimson Bear', accent: '#ef4444', secondary: '#f43f5e', glow: 'rgba(239, 68, 68, 0.25)' },
  { name: 'Violet Alpha', accent: '#a78bfa', secondary: '#8b5cf6', glow: 'rgba(167, 139, 250, 0.25)' },
  { name: 'Titanium White', accent: '#f8fafc', secondary: '#94a3b8', glow: 'rgba(248, 250, 252, 0.2)' }
];

export const BACKGROUND_THEMES = {
  'mesh-dark': {
    label: 'Deep Mesh Dark (Default)',
    topColor: '#070d17',
    midColor: '#0a1424',
    bottomColor: '#091020',
    gridAlpha: 0.035,
    hasGlow: true
  },
  'bloomberg-blue': {
    label: 'Bloomberg Cyber Blue',
    topColor: '#040b17',
    midColor: '#081a38',
    bottomColor: '#030d22',
    gridAlpha: 0.05,
    hasGlow: true
  },
  'onyx-black': {
    label: 'Onyx Black Minimal',
    topColor: '#050507',
    midColor: '#0a0a0f',
    bottomColor: '#020204',
    gridAlpha: 0.02,
    hasGlow: false
  },
  'transparent': {
    label: 'Transparent (For Video Overlays)',
    topColor: 'transparent',
    midColor: 'transparent',
    bottomColor: 'transparent',
    gridAlpha: 0,
    hasGlow: false
  }
};

export const DEFAULT_SETTINGS = {
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 4,
  theme: 'mesh-dark',
  showLogo: false,
  logoPosition: 'top-right',
  logoOpacity: 0.95,
  logoScale: 1.0,
  showSafeGuides: false,
  enableAudioFX: true
};
