/**
 * Comparison & Side-by-Side Financial Templates
 */

import {
  clamp, lerp, seg, easeOutCubic,
  withAlpha, setFont, roundRect, formatNumber, truncate, drawBase
} from '../engine/renderer.js';

export const comparisonTemplate = {
  id: 'comparison-card',
  name: 'Comparison & Benchmarks',
  icon: '⚖️',
  category: 'Finance',
  duration: 5,
  defaults: {
    title: 'Operating Margin vs Industry Benchmark',
    leftTitle: 'Traditional Industry Average',
    leftValue: 18.5,
    rightTitle: 'Modern AI-First Model',
    rightValue: 46.2,
    prefix: '',
    suffix: '%',
    decimals: 1,
    leftColor: '#f59e0b',
    rightColor: '#22c55e',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title', label: 'Comparison Header', type: 'text' },
    { key: 'leftTitle', label: 'Left Entity Title', type: 'text' },
    { key: 'leftValue', label: 'Left Metric Value', type: 'number' },
    { key: 'rightTitle', label: 'Right Entity Title', type: 'text' },
    { key: 'rightValue', label: 'Right Metric Value', type: 'number' },
    { key: 'prefix', label: 'Prefix', type: 'text' },
    { key: 'suffix', label: 'Suffix', type: 'text' },
    { key: 'decimals', label: 'Decimals', type: 'number' },
    { key: 'leftColor', label: 'Left Card Color', type: 'color' },
    { key: 'rightColor', label: 'Right Card Color', type: 'color' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;

    // Header Title
    const titleP = seg(t, D, 0.05, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = titleP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 56 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.title || '', w / 2, h * 0.14);
    ctx.restore();

    const horizontal = w >= h;
    const leftValue = Number(p.leftValue) || 0;
    const rightValue = Number(p.rightValue) || 0;
    const max = Math.max(leftValue, rightValue, 1);

    function drawCard(x, y, cardW, cardH, title, value, color, delay) {
      const cardP = seg(t, D, delay, 0.28, easeOutCubic);
      const barP = seg(t, D, delay + 0.1, 0.42, easeOutCubic);
      const animatedValue = lerp(0, value, barP);
      const targetBarW = Math.max(0, (value / max) * (cardW - 100 * scale));
      const barW = targetBarW * barP;

      ctx.save();
      ctx.globalAlpha = cardP;
      ctx.translate(0, (1 - cardP) * 34 * scale);

      // Card Background
      roundRect(ctx, x, y, cardW, cardH, 26 * scale);
      ctx.fillStyle = 'rgba(8, 15, 30, 0.84)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      // Top color indicator bar
      ctx.fillStyle = color;
      roundRect(ctx, x, y, cardW, 10 * scale, 5 * scale);
      ctx.fill();

      // Entity Title
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 36 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(truncate(title || '', 24), x + 48 * scale, y + 72 * scale);

      // Value text
      setFont(ctx, 800, 76 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(formatNumber(animatedValue, p.prefix || '', p.suffix || '', p.decimals), x + 48 * scale, y + cardH * 0.54);

      // Progress Bar Track & Fill
      const barY = y + cardH - 54 * scale;
      roundRect(ctx, x + 48 * scale, barY, cardW - 96 * scale, 16 * scale, 8 * scale);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.fill();

      if (barW > 0) {
        roundRect(ctx, x + 48 * scale, barY, barW, 16 * scale, 8 * scale);
        ctx.fillStyle = color;
        ctx.shadowColor = withAlpha(color, 0.4);
        ctx.shadowBlur = 15 * scale;
        ctx.fill();
      }

      ctx.restore();
    }

    if (horizontal) {
      const cardW = w * 0.36;
      const cardH = h * 0.38;
      drawCard(w * 0.09, h * 0.35, cardW, cardH, p.leftTitle, leftValue, p.leftColor || '#f59e0b', 0.14);
      drawCard(w * 0.55, h * 0.35, cardW, cardH, p.rightTitle, rightValue, p.rightColor || '#22c55e', 0.22);
    } else {
      const cardW = w * 0.76;
      const cardH = h * 0.24;
      drawCard(w * 0.12, h * 0.26, cardW, cardH, p.leftTitle, leftValue, p.leftColor || '#f59e0b', 0.14);
      drawCard(w * 0.12, h * 0.56, cardW, cardH, p.rightTitle, rightValue, p.rightColor || '#22c55e', 0.22);
    }

    // VS Central Circle Badge
    const vsP = seg(t, D, 0.35, 0.25, easeOutCubic);
    if (vsP > 0) {
      const cx = w / 2;
      const cy = horizontal ? h * 0.54 : h * 0.53;
      ctx.save();
      ctx.globalAlpha = vsP;
      ctx.beginPath();
      ctx.arc(cx, cy, 42 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 26 * scale);
      ctx.fillText('VS', cx, cy);
      ctx.restore();
    }
  }
};
