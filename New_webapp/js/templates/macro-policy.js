/* ============================================
   macro-policy.js
   Central bank & macro monetary policy templates:
   - FOMC Rate Probability Gauge
   - Yield Curve (2Y vs 10Y spread)
   - CPI Inflation Breakdown
   - US Debt Clock
   - Fed Balance Sheet Liquidity Tank
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, fitFont,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, drawSheen, drawImpactRing
} from '../engine/renderer.js';

/* ==========================================================
   1. FOMC Rate Probability Gauge
   ========================================================== */
export const FedRateGauge = {
  id: 'fed-rate-gauge',
  name: 'FOMC Rate Probability',
  icon: '🏛️',
  category: 'Macro Policy',
  duration: 5,
  defaults: {
    meetingDate: 'SEP 2026', probCut: 85, probPause: 12, probHike: 3,
    currentRate: 5.25, expectedMove: '-25 bps', accent: '#22c55e'
  },
  fields: [
    { key: 'meetingDate',  label: 'Meeting Date',   type: 'text' },
    { key: 'probCut',      label: 'Prob. Cut %',    type: 'number' },
    { key: 'probPause',    label: 'Prob. Pause %',  type: 'number' },
    { key: 'probHike',     label: 'Prob. Hike %',   type: 'number' },
    { key: 'currentRate',  label: 'Current Rate %', type: 'number' },
    { key: 'expectedMove', label: 'Expected Move',  type: 'text' },
    { key: 'accent',       label: 'Accent Color',   type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const score = clamp(Number(p.probCut || 0), 0, 100);
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'FOMC RATE PROBABILITY', accent, scale, t, D, 'center');

    // Gauge geometry — pushed DOWN so the meeting pill clears the arc
    const cx = w / 2;
    const cy = h * 0.52;
    const radius = Math.min(w, h) * 0.24;
    const startAngle = Math.PI;
    const endAngle = 2 * Math.PI;
    const totalAngle = Math.PI;

    // Meeting pill ABOVE the arc (no overlap)
    const dateP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = dateP;
    drawPill(ctx, p.meetingDate || 'SEP 2026', cx, cy - radius - 56 * scale, {
      fontSize: 28 * scale, bg: withAlpha(accent, 0.16), color: accent,
      weight: 800, padX: 24 * scale, padY: 10 * scale
    });
    ctx.restore();

    // Track
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 34 * scale;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // Gradient fill arc
    const arcP = seg(t, D, 0.1, 0.35, easeOutCubic);
    const fillAngle = startAngle + totalAngle * (score / 100) * arcP;
    if (fillAngle > startAngle + 0.01) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startAngle, fillAngle);
      const arcGrad = ctx.createLinearGradient(cx - radius, cy, cx + radius, cy);
      arcGrad.addColorStop(0, '#ef4444');
      arcGrad.addColorStop(0.5, '#f59e0b');
      arcGrad.addColorStop(1, '#22c55e');
      ctx.strokeStyle = arcGrad;
      ctx.lineWidth = 34 * scale;
      ctx.lineCap = 'round';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 22 * scale;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.restore();
    }

    // Ticks + numbers
    for (let i = 0; i <= 20; i++) {
      const a = startAngle + totalAngle * (i / 20);
      const isMajor = i % 5 === 0;
      const tickP = seg(t, D, 0.15 + i * 0.01, 0.1, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = tickP;
      const innerR = radius - (isMajor ? 48 : 36) * scale;
      const outerR = radius - 24 * scale;
      ctx.strokeStyle = isMajor ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.15)';
      ctx.lineWidth = isMajor ? 3 * scale : 1.5 * scale;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * innerR, cy + Math.sin(a) * innerR);
      ctx.lineTo(cx + Math.cos(a) * outerR, cy + Math.sin(a) * outerR);
      ctx.stroke();

      if (isMajor) {
        const labelR = radius - 66 * scale;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 600, 20 * scale);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(String(i * 5), cx + Math.cos(a) * labelR, cy + Math.sin(a) * labelR);
      }
      ctx.restore();
    }

    // Needle (hub stays SMALL at center; number moves BELOW)
    const needleP = seg(t, D, 0.3, 0.5, easeOutBack);
    const needleAngle = startAngle + totalAngle * ((score / 100) * needleP);
    const needleLen = radius - 12 * scale;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(needleAngle);
    ctx.beginPath();
    ctx.moveTo(-14 * scale, 0);
    ctx.lineTo(0, -7 * scale);
    ctx.lineTo(needleLen, 0);
    ctx.lineTo(0, 7 * scale);
    ctx.closePath();
    const nGrad = ctx.createLinearGradient(0, 0, needleLen, 0);
    nGrad.addColorStop(0, 'rgba(255,255,255,0.3)');
    nGrad.addColorStop(1, '#ffffff');
    ctx.fillStyle = nGrad;
    ctx.shadowColor = '#ffffff';
    ctx.shadowBlur = 10 * scale;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.rotate(-needleAngle);

    // Small hub (does NOT cover the number anymore)
    ctx.beginPath();
    ctx.arc(0, 0, 14 * scale, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, 7 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#0a1424';
    ctx.fill();
    ctx.restore();

    // Number BELOW the hub
    const countP = seg(t, D, 0.35, 0.4, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 96 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 22 * scale;
    ctx.fillText(Math.round(score * countP) + '%', cx, cy + 78 * scale);
    ctx.shadowBlur = 0;
    setFont(ctx, 600, 26 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('PROBABILITY OF ' + String(p.expectedMove || '-25 bps').toUpperCase(), cx, cy + 132 * scale);
    ctx.restore();

    // ---- Bottom stacked bar (labels only if they FIT) ----
    const breakdown = [
      { label: 'CUT',   value: Number(p.probCut || 0),   color: '#22c55e' },
      { label: 'PAUSE', value: Number(p.probPause || 0), color: '#f59e0b' },
      { label: 'HIKE',  value: Number(p.probHike || 0),  color: '#ef4444' }
    ];
    const barY = h * 0.80;
    const barW = Math.min(w * 0.7, 1100 * scale);
    const barH = 50 * scale;
    const barX = (w - barW) / 2;
    const barP = seg(t, D, 0.45, 0.35, easeOutCubic);

    ctx.save();
    ctx.globalAlpha = barP;
    roundRect(ctx, barX, barY, barW, barH, barH / 2);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fill();

    const total = breakdown.reduce((s, b) => s + b.value, 0) || 1;
    let xOff = barX;
    breakdown.forEach((b, i) => {
      const segP = seg(t, D, 0.5 + i * 0.08, 0.3, easeOutCubic);
      const segW = (b.value / total) * barW * segP;
      if (segW <= 0) { xOff += segW; return; }

      roundRect(ctx, xOff, barY, segW, barH, barH / 2);
      ctx.fillStyle = b.color;
      ctx.fill();

      // Inside label ONLY when it fits
      const inText = `${b.label} ${Math.round(b.value)}%`;
      setFont(ctx, 800, 22 * scale);
      const tw = ctx.measureText(inText).width;
      if (segW > tw + 28 * scale) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#050a12';
        ctx.fillText(inText, xOff + segW / 2, barY + barH / 2);
      }
      xOff += segW;
    });
    ctx.restore();

    // Legend row below the bar (always readable)
    const legP = seg(t, D, 0.65, 0.2, easeOutCubic);
    if (legP > 0) {
      ctx.save();
      ctx.globalAlpha = legP;
      const legW = barW;
      const legX = barX;
      breakdown.forEach((b, i) => {
        const lx = legX + (i + 0.5) * (legW / 3);
        ctx.beginPath();
        ctx.arc(lx - 60 * scale, barY + barH + 34 * scale, 8 * scale, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        setFont(ctx, 700, 22 * scale);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(`${b.label} ${Math.round(b.value)}%`, lx - 44 * scale, barY + barH + 34 * scale);
      });
      ctx.restore();
    }

    // Current rate badge
    const rateP = seg(t, D, 0.7, 0.22, easeOutCubic);
    if (rateP > 0) {
      ctx.save();
      ctx.globalAlpha = rateP;
      drawPill(ctx, `CURRENT: ${formatNumber(p.currentRate, '', '%', 2)}`, cx, h * 0.94, {
        fontSize: 24 * scale, bg: 'rgba(255,255,255,0.06)', color: '#cbd5e1',
        weight: 700, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   2. Yield Curve Inversion (2Y vs 10Y spread)
   ========================================================== */
export const YieldCurveInversion = {
  id: 'yield-curve-inversion',
  name: 'Yield Curve 2Y/10Y',
  icon: '📉',
  category: 'Macro Policy',
  duration: 5,
  defaults: {
    title: 'US Treasury Yield Curve',
    y1M: 5.30, y3M: 5.28, y6M: 5.20, y1Y: 5.05,
    y2Y: 4.85, y5Y: 4.55, y10Y: 4.40, y30Y: 4.55,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title', label: 'Title',             type: 'text' },
    { key: 'y1M',   label: '1M Yield %',        type: 'number' },
    { key: 'y3M',   label: '3M Yield %',        type: 'number' },
    { key: 'y6M',   label: '6M Yield %',        type: 'number' },
    { key: 'y1Y',   label: '1Y Yield %',        type: 'number' },
    { key: 'y2Y',   label: '2Y Yield %',        type: 'number' },
    { key: 'y5Y',   label: '5Y Yield %',        type: 'number' },
    { key: 'y10Y',  label: '10Y Yield %',       type: 'number' },
    { key: 'y30Y',  label: '30Y Yield %',       type: 'number' },
    { key: 'accent',label: 'Accent Color',      type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, p.title || 'US Treasury Yield Curve', accent, scale, t, D, 'left');

    // Define maturities & values
    const maturities = [
      { label: '1M',  value: Number(p.y1M  || 0) },
      { label: '3M',  value: Number(p.y3M  || 0) },
      { label: '6M',  value: Number(p.y6M  || 0) },
      { label: '1Y',  value: Number(p.y1Y  || 0) },
      { label: '2Y',  value: Number(p.y2Y  || 0) },
      { label: '5Y',  value: Number(p.y5Y  || 0) },
      { label: '10Y', value: Number(p.y10Y || 0) },
      { label: '30Y', value: Number(p.y30Y || 0) }
    ];

    const values = maturities.map(m => m.value);
    const minV = Math.min(...values) - 0.3;
    const maxV = Math.max(...values) + 0.3;
    const range = maxV - minV || 1;

    const left   = w * 0.14;
    const right  = w * 0.88;
    const top    = h * 0.26;
    const bottom = h * 0.76;
    const chartW = right - left;
    const chartH = bottom - top;

    // Y-axis grid lines
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1.5 * scale;
    setFont(ctx, 500, 22 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= 5; i++) {
      const y = top + (chartH * i) / 5;
      const val = maxV - (range * i) / 5;
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
      ctx.fillText(val.toFixed(2) + '%', left - 16 * scale, y);
    }
    ctx.restore();

    // Zero line (reference)
    const zeroY = top + chartH * ((maxV - 0) / range);
    if (zeroY > top && zeroY < bottom) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.setLineDash([4 * scale, 6 * scale]);
      ctx.lineWidth = 1.5 * scale;
      ctx.beginPath();
      ctx.moveTo(left, zeroY);
      ctx.lineTo(right, zeroY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Build points
    const points = maturities.map((m, i) => ({
      x: left + (chartW * i) / (maturities.length - 1),
      y: top + chartH * ((maxV - m.value) / range),
      label: m.label,
      value: m.value
    }));

    const curveP = seg(t, D, 0.12, 0.55, easeInOutCubic);
    const visibleCount = Math.ceil(points.length * curveP);

    // Smooth curve using Catmull-Rom-like spline
    const drawCurve = (pts) => {
      if (pts.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);

      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[Math.max(0, i - 1)];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[Math.min(pts.length - 1, i + 2)];

        for (let s = 1; s <= 10; s++) {
          const tt = s / 10;
          const tt2 = tt * tt;
          const tt3 = tt2 * tt;
          const x = 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * tt +
                           (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * tt2 +
                           (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * tt3);
          const y = 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * tt +
                           (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * tt2 +
                           (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * tt3);
          ctx.lineTo(x, y);
        }
      }
    };

    // Fill area under curve
    if (visibleCount > 1) {
      const visPts = points.slice(0, visibleCount);
      ctx.save();
      drawCurve(visPts);
      ctx.lineTo(visPts[visPts.length - 1].x, bottom);
      ctx.lineTo(visPts[0].x, bottom);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, top, 0, bottom);
      grad.addColorStop(0, withAlpha(accent, 0.28));
      grad.addColorStop(1, withAlpha(accent, 0.02));
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      // Line stroke
      ctx.save();
      drawCurve(visPts);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5 * scale;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 16 * scale;
      ctx.stroke();
      ctx.restore();

      // Traveling particle along the curve
      const trav = (t * 0.22) % 1;
      const last = visPts.length - 1;
      const u = trav * last;
      const ti = Math.min(last - 1, Math.floor(u));
      const tf = u - ti;
      const px = lerp(visPts[ti].x, visPts[ti + 1].x, tf);
      const py = lerp(visPts[ti].y, visPts[ti + 1].y, tf);
      ctx.save();
      ctx.beginPath();
      ctx.arc(px, py, 6 * scale * pulse(t, 1.6, 0.85, 1.18), 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 16 * scale;
      ctx.fill();
      ctx.restore();
    }

    // Highlight 2Y / 10Y inversion
    const y2Y = values[4], y10Y = values[6];
    const isInv = y2Y > y10Y;
    const spreadBps = Math.round((y2Y - y10Y) * 100);

    const highlightP = seg(t, D, 0.55, 0.25, easeOutCubic);
    if (highlightP > 0) {
      const p2 = points[4];
      const p10 = points[6];
      ctx.save();
      ctx.globalAlpha = highlightP * (isInv ? pulse(t, 1.2, 0.78, 1) : 1);

      // Fill between 2Y and 10Y
      ctx.beginPath();
      ctx.moveTo(p2.x, p2.y);
      // curve between indices 4..6
      for (let i = 4; i <= 6; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.lineTo(p10.x, bottom);
      ctx.lineTo(p2.x, bottom);
      ctx.closePath();
      ctx.fillStyle = isInv
        ? withAlpha('#ef4444', 0.16 + 0.12 * pulse(t, 1.35, 0, 1))
        : 'rgba(34,197,94,0.15)';
      ctx.fill();

      // Dashed vertical lines
      ctx.strokeStyle = isInv ? '#ef4444' : '#22c55e';
      ctx.setLineDash([6 * scale, 6 * scale]);
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(p2.x, top); ctx.lineTo(p2.x, bottom);
      ctx.moveTo(p10.x, top); ctx.lineTo(p10.x, bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      // Spread label between them
      const midX = (p2.x + p10.x) / 2;
      const labelY = top + 40 * scale + drift(t, 2.5 * scale, 0.7);
      const spreadColor = isInv ? '#ef4444' : '#22c55e';
      drawPill(ctx,
        `${isInv ? '⚠ INVERTED' : '✓ NORMAL'}  ${spreadBps > 0 ? '+' : ''}${spreadBps} bps`,
        midX, labelY,
        {
          fontSize: 28 * scale,
          bg: withAlpha(spreadColor, isInv ? 0.14 + 0.10 * pulse(t, 1.2, 0, 1) : 0.18),
          color: spreadColor,
          weight: 800,
          padX: 22 * scale,
          padY: 10 * scale
        });
      ctx.restore();
      drawImpactRing(ctx, p2.x, p2.y, seg(t, D, 0.58, 0.16, easeOutCubic), spreadColor, scale);
    }

    // Data points and labels
    points.forEach((pt, i) => {
      const dotP = seg(t, D, 0.18 + i * 0.06, 0.18, easeOutBack);
      if (dotP <= 0) return;

      const isKey = i === 4 || i === 6;
      const keyPulse = isKey ? pulse(t, 1.45, 0.9, 1.14) : 1;
      ctx.save();
      ctx.globalAlpha = dotP;

      // Dot
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, (isKey ? 10 : 7) * scale * dotP * keyPulse, 0, Math.PI * 2);
      ctx.fillStyle = isKey ? (isInv ? '#ef4444' : accent) : accent;
      ctx.fill();
      if (isKey) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 18 * scale * dotP * keyPulse, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(isInv ? '#ef4444' : accent, 0.28 + 0.18 * pulse(t, 1.3, 0, 1));
        ctx.lineWidth = 2 * scale;
        ctx.stroke();
      }

      // Maturity label
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 26 * scale);
      ctx.fillStyle = isKey ? '#ffffff' : '#94a3b8';
      ctx.fillText(pt.label, pt.x, bottom + 34 * scale);

      // Value label
      setFont(ctx, 600, 22 * scale);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(pt.value.toFixed(2) + '%', pt.x, bottom + 62 * scale);

      ctx.restore();
    });

    // Current status card (bottom-right)
    const cardP = seg(t, D, 0.7, 0.25, easeOutCubic);
    if (cardP > 0) {
      const cw = 380 * scale, ch = 96 * scale;
      const cx = right - cw;
      const cy = h * 0.88 - ch;
      ctx.save();
      ctx.globalAlpha = cardP;
      drawPanel(ctx, cx, cy, cw, ch, 16, scale);
      ctx.save();
      roundRect(ctx, cx, cy, cw, ch, 16 * scale);
      ctx.clip();
      drawSheen(ctx, cx, cy, cw, ch, t, 0.32);
      ctx.restore();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 24 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('2Y – 10Y SPREAD', cx + 24 * scale, cy + 34 * scale);

      setFont(ctx, 800, 34 * scale);
      ctx.fillStyle = isInv ? '#ef4444' : '#22c55e';
      ctx.globalAlpha = cardP * (isInv ? pulse(t, 1.15, 0.82, 1) : 1);
      ctx.fillText(`${spreadBps > 0 ? '+' : ''}${spreadBps} bps`, cx + 24 * scale, cy + 68 * scale);
      ctx.restore();
    }
  }
};

/* ==========================================================
   3. CPI Inflation Breakdown
   ========================================================== */
export const CPIInflationBreakdown = {
  id: 'cpi-inflation-breakdown',
  name: 'CPI Inflation Breakdown',
  icon: '🔥',
  category: 'Macro Policy',
  duration: 5,
  defaults: {
    headline: 3.7,
    core: 4.1,
    shelter: 2.1,
    services: 0.9,
    food: 0.3,
    energy: 0.2,
    goods: 0.2,
    month: 'AUG 2026',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'month',   label: 'Month Label',  type: 'text' },
    { key: 'headline',label: 'Headline CPI %', type: 'number' },
    { key: 'core',    label: 'Core CPI %',     type: 'number' },
    { key: 'shelter', label: 'Shelter (pts)',  type: 'number' },
    { key: 'services',label: 'Services (pts)', type: 'number' },
    { key: 'food',    label: 'Food (pts)',     type: 'number' },
    { key: 'energy',  label: 'Energy (pts)',   type: 'number' },
    { key: 'goods',   label: 'Goods (pts)',    type: 'number' },
    { key: 'accent',  label: 'Accent Color',   type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'CPI INFLATION BREAKDOWN', accent, scale, t, D, 'left');

    // Month + headline/core badges
    const headP = seg(t, D, 0.1, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = headP;
    drawPill(ctx, p.month || 'AUG 2026', w * 0.12, h * 0.22, {
      fontSize: 26 * scale,
      bg: withAlpha(accent, 0.16),
      color: accent,
      weight: 800,
      padX: 22 * scale,
      padY: 8 * scale
    });

    drawPill(ctx, `HEADLINE ${formatNumber(p.headline, '', '%', 1)}`, w * 0.30, h * 0.22, {
      fontSize: 26 * scale,
      bg: 'rgba(255,255,255,0.06)',
      color: '#ffffff',
      weight: 800,
      padX: 22 * scale,
      padY: 8 * scale
    });

    drawPill(ctx, `CORE ${formatNumber(p.core, '', '%', 1)}`, w * 0.52, h * 0.22, {
      fontSize: 26 * scale,
      bg: 'rgba(255,255,255,0.06)',
      color: '#cbd5e1',
      weight: 800,
      padX: 22 * scale,
      padY: 8 * scale
    });
    ctx.restore();

    // Component waterfall bar
    const components = [
      { label: 'Shelter',  value: Number(p.shelter  || 0), color: '#ef4444' },
      { label: 'Services', value: Number(p.services || 0), color: '#f59e0b' },
      { label: 'Food',     value: Number(p.food     || 0), color: '#a78bfa' },
      { label: 'Energy',   value: Number(p.energy   || 0), color: '#38bdf8' },
      { label: 'Goods',    value: Number(p.goods    || 0), color: '#22c55e' }
    ];

    const total = components.reduce((s, c) => s + c.value, 0) || 1;
    const maxIdx = components.reduce((best, c, i) => c.value > components[best].value ? i : best, 0);

    const barX = w * 0.12;
    const barY = h * 0.52;
    const barW = w * 0.76;
    const barH = 110 * scale;
    let focusX = barX + barW / 2, focusY = barY + barH / 2;

    // Track
    ctx.save();
    roundRect(ctx, barX, barY, barW, barH, 20 * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fill();
    ctx.restore();

    let xOff = barX;
    components.forEach((c, i) => {
      const segP = seg(t, D, 0.2 + i * 0.1, 0.3, easeOutCubic);
      const segW = (c.value / total) * barW * segP;
      if (segW <= 0) return;

      ctx.save();
      // Rounded leading/trailing edge
      const isFirst = i === 0;
      const isLast = i === components.length - 1;
      const rL = isFirst ? 20 * scale : 0;
      const rR = isLast  ? 20 * scale : 0;

      // custom rounded rect
      ctx.beginPath();
      const x = xOff, y = barY, w_ = segW, h_ = barH;
      ctx.moveTo(x + rL, y);
      ctx.lineTo(x + w_ - rR, y);
      ctx.quadraticCurveTo(x + w_, y, x + w_, y + rR);
      ctx.lineTo(x + w_, y + h_ - rR);
      ctx.quadraticCurveTo(x + w_, y + h_, x + w_ - rR, y + h_);
      ctx.lineTo(x + rL, y + h_);
      ctx.quadraticCurveTo(x, y + h_, x, y + h_ - rR);
      ctx.lineTo(x, y + rL);
      ctx.quadraticCurveTo(x, y, x + rL, y);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, barY, 0, barY + barH);
      grad.addColorStop(0, c.color);
      grad.addColorStop(1, withAlpha(c.color, 0.65));
      ctx.fillStyle = grad;
      const isBiggest = i === maxIdx;
      if (isBiggest) {
        ctx.shadowColor = c.color;
        ctx.shadowBlur = 18 * scale * pulse(t, 1.1, 0.4, 1);
      }
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.save();
      ctx.clip();
      drawSheen(ctx, x, y, w_, h_, t + i * 0.35, 0.42);
      ctx.restore();

      // Segment label inside
      if (segW > 90 * scale && segP > 0.7) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, 24 * scale);
        ctx.fillStyle = '#050a12';
        ctx.fillText(c.label.toUpperCase(), xOff + segW / 2, barY + barH / 2);
      }
      ctx.restore();

      if (isBiggest) { focusX = xOff + segW / 2; focusY = barY + barH / 2; }
      xOff += segW;
    });

    // Callout labels above each segment
    xOff = barX;
    components.forEach((c, i) => {
      const segP = seg(t, D, 0.2 + i * 0.1, 0.3, easeOutCubic);
      const segW = (c.value / total) * barW * segP;
      if (segW <= 0) return;

      const tagP = seg(t, D, 0.35 + i * 0.08, 0.2, easeOutCubic);
      if (tagP > 0) {
        const tagX = xOff + segW / 2;
        const tagY = barY - 42 * scale + drift(t, 1.6 * scale, 0.85, i);
        const shown = c.value + (tagP >= 0.99 ? drift(t, 0.018, 1.5, i) : 0);

        ctx.save();
        ctx.globalAlpha = tagP * pulse(t - i * 0.28, 0.95, 0.82, 1);

        // Connecting line
        ctx.strokeStyle = withAlpha(c.color, 0.4);
        ctx.lineWidth = 2 * scale;
        ctx.beginPath();
        ctx.moveTo(tagX, tagY + 18 * scale);
        ctx.lineTo(tagX, barY);
        ctx.stroke();

        // Pill
        drawPill(ctx, `${shown >= 0 ? '+' : ''}${shown.toFixed(1)} pp`, tagX, tagY, {
          fontSize: 24 * scale,
          bg: withAlpha(c.color, i === maxIdx ? 0.16 + 0.12 * pulse(t, 1.2, 0, 1) : 0.22),
          color: c.color,
          weight: 800,
          padX: 18 * scale,
          padY: 8 * scale
        });
        ctx.restore();
      }
      xOff += segW;
    });

    drawImpactRing(ctx, focusX, focusY, seg(t, D, 0.58, 0.16, easeOutCubic), components[maxIdx].color, scale);

    // Legend row below
    const legendY = h * 0.76;
    const legendW = barW;
    const legendX = barX;
    const colW = legendW / components.length;

    components.forEach((c, i) => {
      const legP = seg(t, D, 0.5 + i * 0.06, 0.2, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = legP;

      const lx = legendX + i * colW + colW / 2;
      const dotR = 10 * scale * (i === maxIdx ? pulse(t, 1.4, 0.86, 1.18) : 1);
      ctx.beginPath();
      ctx.arc(lx - 60 * scale, legendY, dotR, 0, Math.PI * 2);
      ctx.fillStyle = c.color;
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 26 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(c.label, lx - 42 * scale, legendY);

      ctx.restore();
    });

    // YoY summary at bottom
    const sumP = seg(t, D, 0.72, 0.2, easeOutCubic);
    if (sumP > 0) {
      ctx.save();
      ctx.globalAlpha = sumP;
      drawPill(ctx,
        `TOTAL YoY CONTRIBUTION: ${formatNumber(total, '', '%', 1)}`,
        w / 2, h * 0.88,
        {
          fontSize: 28 * scale,
          bg: withAlpha(accent, 0.14),
          color: accent,
          weight: 800,
          padX: 26 * scale,
          padY: 10 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   4. US Debt Clock Live
   ========================================================== */
export const USDebtClock = {
  id: 'us-debt-clock',
  name: 'US Debt Clock',
  icon: '💸',
  category: 'Macro Policy',
  duration: 5,
  defaults: { totalDebt: 35.2, debtToGdp: 124, interestExpense: 1020, perCitizen: 105800, accent: '#f59e0b' },
  fields: [
    { key: 'totalDebt',       label: 'Total Debt ($T)',      type: 'number' },
    { key: 'debtToGdp',       label: 'Debt-to-GDP %',        type: 'number' },
    { key: 'interestExpense', label: 'Annual Interest ($B)', type: 'number' },
    { key: 'perCitizen',      label: 'Per Citizen ($)',      type: 'number' },
    { key: 'accent',          label: 'Accent Color',         type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'UNITED STATES NATIONAL DEBT', accent, scale, t, D, 'center');

    const panelW = Math.min(w * 0.88, 1500 * scale);
    const panelH = h * 0.50;
    const panelX = (w - panelW) / 2;
    const panelY = h * 0.24;

    const panelP = seg(t, D, 0.1, 0.25, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = panelP;
    roundRect(ctx, panelX, panelY, panelW, panelH, 28 * scale);
    const bg = ctx.createLinearGradient(0, panelY, 0, panelY + panelH);
    bg.addColorStop(0, 'rgba(8,15,30,0.92)');
    bg.addColorStop(1, 'rgba(4,8,16,0.92)');
    ctx.fillStyle = bg; ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.3);
    ctx.lineWidth = 2 * scale; ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.012)';
    for (let i = 0; i < panelH; i += 4 * scale)
      ctx.fillRect(panelX, panelY + i, panelW, 1 * scale);

    const pulse = 0.6 + Math.sin(t * 4) * 0.4;
    [[panelX + 28 * scale, panelY + 28 * scale], [panelX + panelW - 28 * scale, panelY + 28 * scale]]
      .forEach(([x, y]) => {
        ctx.beginPath(); ctx.arc(x, y, 8 * scale, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha('#ef4444', pulse);
        ctx.shadowColor = '#ef4444'; ctx.shadowBlur = 12 * scale;
        ctx.fill(); ctx.shadowBlur = 0;
      });

    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    setFont(ctx, 700, 26 * scale); ctx.fillStyle = '#94a3b8';
    ctx.fillText('● LIVE', panelX + 52 * scale, panelY + 34 * scale);
    ctx.textAlign = 'right';
    setFont(ctx, 600, 22 * scale); ctx.fillStyle = '#64748b';
    ctx.fillText('U.S. TREASURY', panelX + panelW - 52 * scale, panelY + 34 * scale);
    ctx.restore();

    // ---- Main number with AUTO-FIT (never spills) ----
    const targetDebt = Number(p.totalDebt || 0);
    const countP = seg(t, D, 0.25, 0.55, easeOutExpo);
    const tick = countP >= 1 ? Math.sin(t * 3) * 0.002 : 0;
    const mainStr = (targetDebt * countP + tick).toFixed(3);

    const maxW = panelW - 90 * scale;
    let mainSize = 170 * scale, dollarSize = 100 * scale, unitSize = 60 * scale;
    setFont(ctx, 800, mainSize);   const mw0 = ctx.measureText(mainStr).width;
    setFont(ctx, 800, dollarSize); const dw0 = ctx.measureText('$').width;
    setFont(ctx, 800, unitSize);   const uw0 = ctx.measureText('TRILLION').width;
    const total0 = dw0 + 16 * scale + mw0 + 16 * scale + uw0;
    if (total0 > maxW) {
      const f = maxW / total0;
      mainSize *= f; dollarSize *= f; unitSize *= f;
    }
    setFont(ctx, 800, mainSize);   const mw = ctx.measureText(mainStr).width;
    setFont(ctx, 800, dollarSize); const dw = ctx.measureText('$').width;
    setFont(ctx, 800, unitSize);   const uw = ctx.measureText('TRILLION').width;
    const totalW = dw + 16 * scale + mw + 16 * scale + uw;
    const startX = panelX + panelW / 2 - totalW / 2;
    const numY = panelY + panelH * 0.42;

    ctx.save();
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.shadowColor = withAlpha(accent, 0.7); ctx.shadowBlur = 28 * scale;
    setFont(ctx, 800, dollarSize); ctx.fillStyle = accent;
    ctx.fillText('$', startX, numY);
    setFont(ctx, 800, mainSize); ctx.fillStyle = '#ffffff';
    ctx.fillText(mainStr, startX + dw + 16 * scale, numY);
    setFont(ctx, 800, unitSize); ctx.fillStyle = '#94a3b8';
    ctx.fillText('TRILLION', startX + dw + 16 * scale + mw + 16 * scale, numY);
    ctx.shadowBlur = 0;

    ctx.textAlign = 'center';
    setFont(ctx, 600, 24 * scale); ctx.fillStyle = '#64748b';
    ctx.fillText('GROSS FEDERAL DEBT', panelX + panelW / 2, panelY + panelH * 0.62);
    ctx.restore();

    // ---- Interest strip (auto-fit) ----
    const stripP = seg(t, D, 0.55, 0.2, easeOutCubic);
    if (stripP > 0) {
      ctx.save();
      ctx.globalAlpha = stripP;
      const stripY = panelY + panelH * 0.76;
      const stripH = 54 * scale;
      roundRect(ctx, panelX + 40 * scale, stripY, panelW - 80 * scale, stripH, 12 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill();

      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      setFont(ctx, 600, 22 * scale); ctx.fillStyle = '#94a3b8';
      ctx.fillText('ANNUAL INTEREST', panelX + 64 * scale, stripY + stripH / 2);

      const intText = formatNumber(p.interestExpense, '$', 'B', 0);
      ctx.textAlign = 'right';
      fitFont(ctx, 800, 28 * scale, intText, panelW - 320 * scale);
      ctx.fillStyle = '#ef4444';
      ctx.fillText(intText, panelX + panelW - 64 * scale, stripY + stripH / 2);
      ctx.restore();
    }

    // ---- Bottom cards (auto-fit values) ----
    const bottomP = seg(t, D, 0.65, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = bottomP;
    const cardW = (panelW - 40 * scale) / 2;
    const cardH = 120 * scale;
    const cardY = panelY + panelH + 30 * scale;

    function drawMetricCard(x, y, cw, ch, label, value, color) {
      drawPanel(ctx, x, y, cw, ch, 18, scale);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 22 * scale); ctx.fillStyle = '#94a3b8';
      ctx.fillText(label, x + 26 * scale, y + 42 * scale);
      fitFont(ctx, 800, 52 * scale, value, cw - 52 * scale);
      ctx.fillStyle = color;
      ctx.fillText(value, x + 26 * scale, y + ch - 26 * scale);

      const barY = y + ch - 16 * scale;
      roundRect(ctx, x + 26 * scale, barY, cw - 52 * scale, 6 * scale, 3 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    }

    drawMetricCard(panelX, cardY, cardW, cardH, 'DEBT-TO-GDP',
      `${Math.round(Number(p.debtToGdp) * bottomP)}%`, '#f59e0b');
    const gdpPct = clamp(Number(p.debtToGdp) / 150, 0, 1);
    roundRect(ctx, panelX + 26 * scale, cardY + cardH - 16 * scale,
      (cardW - 52 * scale) * gdpPct * bottomP, 6 * scale, 3 * scale);
    ctx.fillStyle = '#f59e0b'; ctx.fill();

    drawMetricCard(panelX + cardW + 40 * scale, cardY, cardW, cardH, 'PER CITIZEN',
      '$' + Math.round(Number(p.perCitizen || 0) * bottomP).toLocaleString(), '#ef4444');
    ctx.restore();
  }
};

/* ==========================================================
   5. Fed Balance Sheet Liquidity Tank
   ========================================================== */
export const LiquidityTank = {
  id: 'liquidity-tank',
  name: 'Fed Balance Sheet Tank',
  icon: '🛢️',
  category: 'Macro Policy',
  duration: 5,
  defaults: {
    totalAssets: 7.4, peakAssets: 8.9, runoffRate: 60,
    reverseRepo: 380, bankReserves: 3.2, status: 'QT', accent: '#38bdf8'
  },
  fields: [
    { key: 'totalAssets',  label: 'Total Assets ($T)',   type: 'number' },
    { key: 'peakAssets',   label: 'Peak Assets ($T)',    type: 'number' },
    { key: 'runoffRate',   label: 'Monthly Runoff ($B)', type: 'number' },
    { key: 'reverseRepo',  label: 'Overnight RRP ($B)',  type: 'number' },
    { key: 'bankReserves', label: 'Bank Reserves ($T)',  type: 'number' },
    { key: 'status',       label: 'Status (QT / QE)',    type: 'text' },
    { key: 'accent',       label: 'Accent Color',        type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    const isQT = String(p.status || '').toUpperCase().includes('QT');
    const tankColor = isQT ? '#ef4444' : '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, 'FED BALANCE SHEET LIQUIDITY', accent, scale, t, D, 'left');

    const statusP = seg(t, D, 0.1, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = statusP;
    drawPill(ctx, (isQT ? '⬇ QT' : '⬆ QE') + ' MODE', horizontal ? w * 0.30 : w * 0.34, h * 0.22, {
      fontSize: 24 * scale, bg: withAlpha(tankColor, 0.18), color: tankColor,
      weight: 800, padX: 20 * scale, padY: 8 * scale
    });
    ctx.restore();

    // ---- Responsive tank placement ----
    let tankW, tankX, tankY, tankH;
    if (horizontal) {
      tankW = Math.min(w * 0.42, 600 * scale);
      tankX = (w - tankW) / 2 - w * 0.06;
      tankY = h * 0.30; tankH = h * 0.52;
    } else {
      tankW = w * 0.52;
      tankX = (w - tankW) / 2;
      tankY = h * 0.26; tankH = h * 0.34;
    }
    const ellipseH = 36 * scale;

    const targetLevel = clamp(Number(p.totalAssets || 0) / (Number(p.peakAssets || 1) || 1), 0, 1);
    const levelP = seg(t, D, 0.2, 0.55, easeInOutCubic);
    const level = targetLevel * levelP;

    ctx.save();
    // Body sides
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(tankX, tankY); ctx.lineTo(tankX, tankY + tankH);
    ctx.moveTo(tankX + tankW, tankY); ctx.lineTo(tankX + tankW, tankY + tankH);
    ctx.stroke();

    // Fluid
    const fluidTopY = tankY + tankH * (1 - level);
    if (level > 0.001) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(tankX + 2 * scale, fluidTopY, tankW - 4 * scale, tankY + tankH - fluidTopY);
      ctx.clip();

      ctx.beginPath();
      ctx.moveTo(tankX, tankY + tankH);
      ctx.lineTo(tankX, fluidTopY);
      for (let x = 0; x <= tankW; x += 8 * scale) {
        const wave = Math.sin((x / tankW) * Math.PI * 4 + t * 3) * 5 * scale;
        ctx.lineTo(tankX + x, fluidTopY + wave);
      }
      ctx.lineTo(tankX + tankW, tankY + tankH);
      ctx.closePath();
      const fluidGrad = ctx.createLinearGradient(0, fluidTopY, 0, tankY + tankH);
      fluidGrad.addColorStop(0, withAlpha(accent, 0.85));
      fluidGrad.addColorStop(1, withAlpha(accent, 0.25));
      ctx.fillStyle = fluidGrad; ctx.fill();

      ctx.fillStyle = withAlpha('#ffffff', 0.08);
      ctx.fillRect(tankX + 12 * scale, fluidTopY + 10 * scale, 8 * scale, tankY + tankH - fluidTopY - 20 * scale);
      ctx.restore();

      // Bubbles
      for (let i = 0; i < 12; i++) {
        const seed = i * 137.5;
        const bx = tankX + ((seed * 7.1) % tankW);
        const by = tankY + tankH - ((t * 60 * scale + seed * 3) % (tankH * level));
        if (by < fluidTopY || by > tankY + tankH) continue;
        ctx.beginPath();
        ctx.arc(bx, by, (3 + (i % 4) * 2) * scale, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha('#ffffff', 0.35 + (i % 3) * 0.1);
        ctx.fill();
      }
    }

    // Top + bottom ellipses
    ctx.beginPath();
    ctx.ellipse(tankX + tankW / 2, tankY, tankW / 2, ellipseH, 0, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 3 * scale; ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(tankX + tankW / 2, tankY + tankH, tankW / 2, ellipseH, 0, 0, Math.PI);
    ctx.stroke();

    // Level indicator (right of tank, clamped on-screen)
    const indP = seg(t, D, 0.4, 0.3, easeOutCubic);
    ctx.globalAlpha = indP;
    ctx.strokeStyle = withAlpha(tankColor, 0.9);
    ctx.setLineDash([4 * scale, 4 * scale]);
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(tankX + tankW + 12 * scale, fluidTopY);
    ctx.lineTo(tankX + tankW + 60 * scale, fluidTopY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    setFont(ctx, 800, 28 * scale);
    ctx.fillStyle = tankColor;
    ctx.fillText(`${Math.round(level * 100)}%`, tankX + tankW + 68 * scale, fluidTopY);
    ctx.restore();

    // Peak marker (left in landscape, above in portrait)
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.setLineDash([4 * scale, 6 * scale]);
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(tankX - 40 * scale, tankY);
    ctx.lineTo(tankX + tankW + 40 * scale, tankY);
    ctx.stroke();
    ctx.setLineDash([]);
    setFont(ctx, 600, 20 * scale);
    ctx.fillStyle = '#94a3b8';
    if (horizontal) {
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(`PEAK ${formatNumber(p.peakAssets, '$', 'T', 1)}`, tankX - 14 * scale, tankY);
    } else {
      ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(`PEAK ${formatNumber(p.peakAssets, '$', 'T', 1)}`, tankX + tankW / 2, tankY - 12 * scale);
    }
    ctx.restore();

    // ---- Metrics (right column in landscape, 2x2 grid in portrait) ----
    const metrics = [
      { label: 'TOTAL ASSETS',  value: formatNumber(p.totalAssets, '$', 'T', 2),  color: accent },
      { label: 'RUNOFF / MO',   value: formatNumber(p.runoffRate, '-', '$B', 0),  color: '#ef4444' },
      { label: 'ON RRP',        value: formatNumber(p.reverseRepo, '$', 'B', 0),  color: '#a78bfa' },
      { label: 'BANK RESERVES', value: formatNumber(p.bankReserves, '$', 'T', 2), color: '#22c55e' }
    ];

    metrics.forEach((m, i) => {
      const mP = seg(t, D, 0.4 + i * 0.08, 0.25, easeOutCubic);
      let mx, my, mW, mH;
      if (horizontal) {
        mW = w * 0.26; mH = tankH / 4 - 14 * scale;
        mx = w * 0.66; my = tankY + i * (tankH / 4);
      } else {
        mW = (w * 0.84 - 20 * scale) / 2; mH = 92 * scale;
        mx = w * 0.08 + (i % 2) * (mW + 20 * scale);
        my = tankY + tankH + 60 * scale + Math.floor(i / 2) * (mH + 20 * scale);
      }

      ctx.save();
      ctx.globalAlpha = mP;
      ctx.translate((1 - mP) * 30 * scale, 0);
      drawPanel(ctx, mx, my, mW, mH, 14, scale);
      ctx.fillStyle = m.color;
      roundRect(ctx, mx, my, 6 * scale, mH, 3 * scale); ctx.fill();

      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 20 * scale); ctx.fillStyle = '#94a3b8';
      ctx.fillText(m.label, mx + 22 * scale, my + 32 * scale);
      fitFont(ctx, 800, 36 * scale, m.value, mW - 44 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(m.value, mx + 22 * scale, my + mH - 22 * scale);
      ctx.restore();
    });

    // Drain badge
    const drainP = seg(t, D, 0.75, 0.2, easeOutCubic);
    if (drainP > 0) {
      ctx.save();
      ctx.globalAlpha = drainP;
      drawPill(ctx,
        isQT ? `⬇ DRAINING $${Math.round(p.runoffRate)}B/MO` : `⬆ ADDING $${Math.round(p.runoffRate)}B/MO`,
        w / 2, horizontal ? h * 0.90 : h * 0.93, {
          fontSize: 24 * scale, bg: withAlpha(tankColor, 0.16), color: tankColor,
          weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};
