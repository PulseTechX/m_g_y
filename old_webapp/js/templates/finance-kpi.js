/**
 * Finance KPI & Milestone Templates
 */

import {
  clamp, lerp, seg, easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  withAlpha, setFont, roundRect, drawPill, formatNumber, drawBase
} from '../engine/renderer.js';

/**
 * 1. KPI Counter Template
 */
export const kpiCounterTemplate = {
  id: 'kpi-counter',
  name: 'KPI Counter & Growth',
  icon: '📈',
  category: 'Finance',
  duration: 4,
  defaults: {
    title: 'Total Revenue (TTM)',
    value: 12500000,
    prefix: '$',
    suffix: '',
    decimals: 0,
    growth: '+28.4% YoY',
    accent: '#22c55e',
    subtitle: 'Surpassed Annual Forecast by $1.8M'
  },
  fields: [
    { key: 'title', label: 'Metric Title', type: 'text' },
    { key: 'value', label: 'Metric Value', type: 'number' },
    { key: 'prefix', label: 'Prefix (e.g. $, €)', type: 'text' },
    { key: 'suffix', label: 'Suffix (e.g. M, B, %)', type: 'text' },
    { key: 'decimals', label: 'Decimals', type: 'number' },
    { key: 'growth', label: 'Growth Badge Text', type: 'text' },
    { key: 'subtitle', label: 'Subtitle / Note', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;
    const cx = w / 2;
    const cy = h / 2;

    // Title Entrance
    const titleP = seg(t, D, 0.04, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = titleP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 38 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(String(p.title || '').toUpperCase(), cx, cy - 160 * scale + (1 - titleP) * 30 * scale);

    // Accent line reveal
    const lineP = seg(t, D, 0.12, 0.28, easeOutCubic);
    ctx.fillStyle = withAlpha(accent, 0.9);
    roundRect(ctx, cx - 120 * scale * lineP, cy - 130 * scale, 240 * scale * lineP, 6 * scale, 3 * scale);
    ctx.fill();
    ctx.restore();

    // Value Counter Animation
    const countP = seg(t, D, 0.14, 0.55, easeOutExpo);
    const value = lerp(0, Number(p.value || 0), countP);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 136 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = withAlpha(accent, 0.35);
    ctx.shadowBlur = 45 * scale;
    ctx.fillText(formatNumber(value, p.prefix || '', p.suffix || '', p.decimals), cx, cy + 15 * scale);
    ctx.restore();

    // Growth Badge Entrance
    const growthP = seg(t, D, 0.5, 0.24, easeOutBack);
    if (p.growth && growthP > 0) {
      ctx.save();
      ctx.globalAlpha = clamp(growthP, 0, 1);
      ctx.translate(cx, cy + 140 * scale);
      ctx.scale(growthP, growthP);
      drawPill(ctx, p.growth, 0, 0, {
        fontSize: 38 * scale,
        bg: withAlpha(accent, 0.16),
        color: accent,
        border: withAlpha(accent, 0.35),
        weight: 800,
        padX: 32 * scale,
        padY: 14 * scale
      });
      ctx.restore();
    }

    // Subtitle Note
    if (p.subtitle) {
      const subP = seg(t, D, 0.6, 0.25, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = subP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 500, 30 * scale);
      ctx.fillStyle = 'rgba(203, 213, 225, 0.7)';
      ctx.fillText(p.subtitle, cx, cy + 225 * scale + (1 - subP) * 20 * scale);
      ctx.restore();
    }
  }
};

/**
 * 2. Target Progress & Milestone Template
 */
export const targetProgressTemplate = {
  id: 'target-progress',
  name: 'Target Milestone Progress',
  icon: '🎯',
  category: 'Finance',
  duration: 4.5,
  defaults: {
    title: 'Q3 Funding Milestone',
    current: 4200000,
    target: 5000000,
    prefix: '$',
    suffix: '',
    badge: '84% FUNDED',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title', label: 'Milestone Title', type: 'text' },
    { key: 'current', label: 'Current Amount', type: 'number' },
    { key: 'target', label: 'Target Goal Amount', type: 'number' },
    { key: 'prefix', label: 'Prefix (e.g. $)', type: 'text' },
    { key: 'suffix', label: 'Suffix', type: 'text' },
    { key: 'badge', label: 'Status Badge', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;
    const cx = w / 2;
    const cy = h / 2;

    const currentVal = Number(p.current) || 0;
    const targetVal = Number(p.target) || 1;
    const pct = clamp(currentVal / targetVal, 0, 1);

    // Title Card
    const titleP = seg(t, D, 0.05, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = titleP;
    ctx.textAlign = 'center';
    setFont(ctx, 800, 52 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.title || '', cx, cy - 160 * scale);
    ctx.restore();

    // Progress Bar Container
    const barW = Math.min(w * 0.78, 1100 * scale);
    const barH = 44 * scale;
    const barX = cx - barW / 2;
    const barY = cy - 20 * scale;

    const progressAnim = seg(t, D, 0.16, 0.58, easeInOutCubic);
    const currentProgress = progressAnim * pct;

    // Background track
    ctx.save();
    roundRect(ctx, barX, barY, barW, barH, barH / 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    // Filled progress gradient
    if (currentProgress > 0) {
      const fillW = Math.max(barH, barW * currentProgress);
      roundRect(ctx, barX, barY, fillW, barH, barH / 2);
      const grad = ctx.createLinearGradient(barX, 0, barX + fillW, 0);
      grad.addColorStop(0, accent);
      grad.addColorStop(1, '#a855f7');
      ctx.fillStyle = grad;
      ctx.shadowColor = withAlpha(accent, 0.4);
      ctx.shadowBlur = 24 * scale;
      ctx.fill();
    }
    ctx.restore();

    // Counter and Target Labels
    const countP = seg(t, D, 0.16, 0.55, easeOutExpo);
    const animVal = lerp(0, currentVal, countP);

    ctx.save();
    ctx.textAlign = 'left';
    setFont(ctx, 800, 68 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(formatNumber(animVal, p.prefix || '', p.suffix || '', 0), barX, barY - 30 * scale);

    ctx.textAlign = 'right';
    setFont(ctx, 600, 36 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`Target: ${formatNumber(targetVal, p.prefix || '', p.suffix || '', 0)}`, barX + barW, barY - 30 * scale);
    ctx.restore();

    // Percentage Badge
    const badgeP = seg(t, D, 0.45, 0.25, easeOutBack);
    if (badgeP > 0) {
      const percentageText = `${Math.round(currentProgress * 100)}% FUNDED`;
      ctx.save();
      ctx.globalAlpha = clamp(badgeP, 0, 1);
      drawPill(ctx, p.badge || percentageText, cx, barY + 110 * scale, {
        fontSize: 36 * scale,
        bg: withAlpha(accent, 0.15),
        color: accent,
        border: withAlpha(accent, 0.35),
        weight: 800,
        padX: 30 * scale,
        padY: 12 * scale
      });
      ctx.restore();
    }
  }
};
