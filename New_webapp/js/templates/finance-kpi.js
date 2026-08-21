/* ============================================
   finance-kpi.js
   - KPI Counter (big animated number)
   - Dual KPI Cards (side-by-side metrics)
   - Target Milestone (ring progress to goal)
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, easeOutCubic, easeOutExpo,
  pulse, drawSheen, drawImpactRing, popIn
} from '../engine/renderer.js';

export const KpiCounter = {
  id: 'kpi-counter',
  name: 'KPI Counter',
  icon: '📈',
  category: 'Finance KPI',
  duration: 4,
  defaults: {
    title: 'Total Revenue',
    value: 1250000,
    prefix: '$',
    suffix: '',
    decimals: 0,
    growth: '+24.8% vs Q1',
    accent: '#22c55e'
  },
  fields: [
    { key: 'title',    label: 'Title',        type: 'text'   },
    { key: 'value',    label: 'Value',        type: 'number' },
    { key: 'prefix',   label: 'Prefix',       type: 'text'   },
    { key: 'suffix',   label: 'Suffix',       type: 'text'   },
    { key: 'decimals', label: 'Decimals',     type: 'number' },
    { key: 'growth',   label: 'Growth Label', type: 'text'   },
    { key: 'accent',   label: 'Accent Color', type: 'color'  }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const cx = w / 2, cy = h / 2;

    const titleP = seg(t, D, 0.04, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = titleP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 600, 42 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(String(p.title || '').toUpperCase(), cx, cy - 155 * scale + (1 - titleP) * 30 * scale);

    const lineP = seg(t, D, 0.12, 0.3, easeOutCubic);
    ctx.fillStyle = withAlpha(accent, 0.9);
    roundRect(ctx, cx - 120 * scale * lineP, cy - 126 * scale, 240 * scale * lineP, 6 * scale, 3 * scale);
    ctx.fill();
    if (lineP > 0.85) drawSheen(ctx, cx - 120 * scale, cy - 126 * scale, 240 * scale, 6 * scale, t, 0.45);
    ctx.restore();

    const countP = seg(t, D, 0.15, 0.55, easeOutExpo);
    const value = lerp(0, Number(p.value || 0), countP);
    const holdGlow = countP > 0.92 ? pulse(t, 1.2, 0.82, 1) : 1;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 142 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = withAlpha(accent, 0.25 * holdGlow);
    ctx.shadowBlur = 40 * scale * holdGlow;
    ctx.fillText(formatNumber(value, p.prefix || '', p.suffix || '', p.decimals), cx, cy + 20 * scale);
    ctx.restore();
    drawImpactRing(ctx, cx, cy + 20 * scale, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);

    const growthP = seg(t, D, 0.55, 0.22, easeOutCubic);
    if (p.growth) {
      ctx.save();
      ctx.globalAlpha = growthP * (growthP > 0.9 ? pulse(t, 1.15, 0.8, 1) : 1);
      drawPill(ctx, p.growth, cx, cy + 138 * scale, {
        fontSize: 40 * scale,
        bg: withAlpha(accent, 0.16),
        color: accent,
        weight: 800,
        padX: 34 * scale,
        padY: 15 * scale
      });
      ctx.restore();
    }
  }
};

export const DualKpi = {
  id: 'dual-kpi',
  name: 'Dual KPI Cards',
  icon: '📊',
  category: 'Finance KPI',
  duration: 5,
  defaults: {
    title: 'Performance Snapshot',
    label1: 'Revenue',     value1: 128,  prefix1: '$', suffix1: 'M', delta1: '+18%',
    label2: 'Net Margin',  value2: 32,   prefix2: '',  suffix2: '%', delta2: '+4.2%',
    decimals: 0,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',    label: 'Title',        type: 'text' },
    { key: 'label1',   label: 'Left Label',   type: 'text' },
    { key: 'value1',   label: 'Left Value',   type: 'number' },
    { key: 'prefix1',  label: 'Left Prefix',  type: 'text' },
    { key: 'suffix1',  label: 'Left Suffix',  type: 'text' },
    { key: 'delta1',   label: 'Left Delta',   type: 'text' },
    { key: 'label2',   label: 'Right Label',  type: 'text' },
    { key: 'value2',   label: 'Right Value',  type: 'number' },
    { key: 'prefix2',  label: 'Right Prefix', type: 'text' },
    { key: 'suffix2',  label: 'Right Suffix', type: 'text' },
    { key: 'delta2',   label: 'Right Delta',  type: 'text' },
    { key: 'decimals', label: 'Decimals',     type: 'number' },
    { key: 'accent',   label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'center');

    const horizontal = w >= h;
    const stats = [
      { label: p.label1, value: Number(p.value1) || 0, prefix: p.prefix1 || '', suffix: p.suffix1 || '', delta: p.delta1 },
      { label: p.label2, value: Number(p.value2) || 0, prefix: p.prefix2 || '', suffix: p.suffix2 || '', delta: p.delta2 }
    ];
    let focal = null;

    stats.forEach((stat, i) => {
      let x, y, cardW, cardH;
      if (horizontal) {
        cardW = w * 0.34; cardH = h * 0.36;
        x = w * 0.12 + i * (cardW + w * 0.06);
        y = h * 0.32;
      } else {
        cardW = w * 0.72; cardH = h * 0.2;
        x = w * 0.14;
        y = h * 0.28 + i * (cardH + h * 0.04);
      }

      const cardP = seg(t, D, 0.14 + i * 0.12, 0.3, easeOutCubic);
      const countP = seg(t, D, 0.22 + i * 0.12, 0.5, easeOutExpo);
      const value = lerp(0, stat.value, countP);
      const dColor = stat.delta ? (parseFloat(String(stat.delta).replace(/[^0-9.-]/g, '')) < 0 ? '#ef4444' : '#22c55e') : '#22c55e';
      if (i === 0) focal = { x: x + cardW / 2, y: y + cardH / 2 };

      ctx.save();
      popIn(ctx, cardP, 36 * scale);
      drawPanel(ctx, x, y, cardW, cardH, 26, scale);
      ctx.save();
      roundRect(ctx, x, y, cardW, cardH, 26 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, cardW, cardH, t + i * 0.25, 0.4);
      ctx.restore();

      ctx.fillStyle = accent;
      roundRect(ctx, x + 34 * scale, y + 30 * scale, 56 * scale, 8 * scale, 4 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 36 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(stat.label || '', x + 34 * scale, y + 88 * scale);

      setFont(ctx, 800, 84 * scale);
      const holdGlow = countP > 0.92 ? pulse(t, 1.2, 0.82, 1) : 1;
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = withAlpha(accent, 0.22 * holdGlow);
      ctx.shadowBlur = 24 * scale * holdGlow;
      ctx.fillText(formatNumber(value, stat.prefix, stat.suffix, p.decimals), x + 34 * scale, y + cardH - 66 * scale);
      ctx.shadowBlur = 0;

      if (stat.delta) {
        ctx.globalAlpha = cardP * seg(t, D, 0.45 + i * 0.12, 0.2, easeOutCubic);
        drawPill(ctx, stat.delta, x + cardW - 110 * scale, y + cardH - 46 * scale, {
          fontSize: 34 * scale,
          bg: withAlpha(dColor, 0.16),
          color: dColor,
          weight: 800,
          padX: 22 * scale,
          padY: 10 * scale
        });
      }
      ctx.restore();
    });
    if (focal) drawImpactRing(ctx, focal.x, focal.y, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

export const TargetMilestone = {
  id: 'target-milestone',
  name: 'Target Milestone',
  icon: '🎯',
  category: 'Finance KPI',
  duration: 5,
  defaults: {
    title: 'ARR Goal Progress',
    current: 780000,
    target: 1000000,
    prefix: '$',
    suffix: '',
    decimals: 0,
    label: 'Milestone unlocked',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',    label: 'Title',        type: 'text' },
    { key: 'current',  label: 'Current',      type: 'number' },
    { key: 'target',   label: 'Target',       type: 'number' },
    { key: 'prefix',   label: 'Prefix',       type: 'text' },
    { key: 'suffix',   label: 'Suffix',       type: 'text' },
    { key: 'decimals', label: 'Decimals',     type: 'number' },
    { key: 'label',    label: 'Milestone Label', type: 'text' },
    { key: 'accent',   label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const cx = w / 2, cy = h / 2;

    const titleP = seg(t, D, 0.05, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = titleP;
    ctx.textAlign = 'center';
    setFont(ctx, 700, 42 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.title || '', cx, h * 0.17);
    ctx.restore();

    const current = Number(p.current) || 0;
    const target  = Number(p.target)  || 1;
    const pct = clamp(current / target, 0, 1);
    const progressP = seg(t, D, 0.2, 0.6, easeOutExpo);
    const animatedPct = pct * progressP;

    const radius = Math.min(w, h) * 0.22;
    const strokeW = radius * 0.22;

    ctx.save();
    ctx.lineCap = 'round';
    // Track
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = strokeW;
    ctx.stroke();

    // Progress
    const ringGlow = progressP > 0.92 ? pulse(t, 1.15, 0.82, 1) : 1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * animatedPct);
    const grad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    grad.addColorStop(0, accent);
    grad.addColorStop(1, withAlpha(accent, 0.55));
    ctx.strokeStyle = grad;
    ctx.lineWidth = strokeW * ringGlow;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 18 * scale * ringGlow;
    ctx.stroke();
    ctx.restore();
    drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);

    // Percentage in center
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 92 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = withAlpha(accent, 0.22 * ringGlow);
    ctx.shadowBlur = 20 * scale * ringGlow;
    ctx.fillText(Math.round(animatedPct * 100) + '%', cx, cy - 14 * scale);
    ctx.shadowBlur = 0;
    setFont(ctx, 500, 30 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('OF TARGET', cx, cy + 52 * scale);
    ctx.restore();

    // Current and target values
    const valueP = seg(t, D, 0.45, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = valueP;
    drawPill(ctx,
      `${formatNumber(current * progressP, p.prefix, p.suffix, p.decimals)} / ${formatNumber(target, p.prefix, p.suffix, p.decimals)}`,
      cx, h * 0.82,
      {
        fontSize: 34 * scale,
        bg: 'rgba(255,255,255,0.06)',
        color: '#ffffff',
        weight: 700,
        padX: 30 * scale,
        padY: 12 * scale
      }
    );
    ctx.restore();

    if (animatedPct >= 1 && p.label) {
      const hitP = seg(t, D, 0.85, 0.12, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = hitP;
      drawPill(ctx, '🏆 ' + p.label, cx, h * 0.92, {
        fontSize: 30 * scale,
        bg: withAlpha(accent, 0.18),
        color: accent,
        weight: 800,
        padX: 26 * scale,
        padY: 10 * scale
      });
      ctx.restore();
    }
  }
};
