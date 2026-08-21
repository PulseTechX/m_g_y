/* ============================================
   global-trade.js
   Global Trade, Forex & Geopolitics:
   - DXY Dollar Strength Radar
   - Imported Oil Inflation Tax
   - BRICS vs G7 GDP Share
   - Central Bank Gold Reserves
   - Supply Chain Tariff Impact
   - FII Flows (Inflow / Outflow)
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawSheen, hash01
} from '../engine/renderer.js';

function sparkAlong(ctx, x0, y0, x1, y1, t, color, scale, n = 4) {
  for (let i = 0; i < n; i++) {
    const u = (t * (0.28 + hash01(i * 3.17) * 0.24) + hash01(i * 8.9)) % 1;
    const fade = Math.min(u / 0.1, (1 - u) / 0.12, 1);
    ctx.save();
    ctx.globalAlpha = fade * 0.9;
    ctx.beginPath();
    ctx.arc(
      lerp(x0, x1, u),
      lerp(y0, y1, u) + drift(t, 1.6 * scale, 1.4, i),
      (1.7 + hash01(i + 4) * 2.1) * scale, 0, Math.PI * 2
    );
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }
}

/* ==========================================================
   31. DXY Dollar Strength Radar
   ========================================================== */
export const DXYRadar = {
  id: 'dxy-radar',
  name: 'Dollar Strength Radar',
  icon: '💵',
  category: 'Global Trade',
  duration: 5,
  defaults: {
    dxy: 104.2,
    eurusd: 1.085,
    usdjpy: 154.2,
    usdinr: 83.5,
    gbpusd: 1.265,
    accent: '#22c55e'
  },
  fields: [
    { key: 'dxy',    label: 'DXY Index',   type: 'number' },
    { key: 'eurusd', label: 'EUR/USD',     type: 'number' },
    { key: 'usdjpy', label: 'USD/JPY',     type: 'number' },
    { key: 'usdinr', label: 'USD/INR',     type: 'number' },
    { key: 'gbpusd', label: 'GBP/USD',     type: 'number' },
    { key: 'accent', label: 'Accent Color',type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'US DOLLAR STRENGTH', accent, scale, t, D, 'center');

    // DXY badge
    const dxyP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = dxyP;
    drawPill(ctx, `DXY ${Number(p.dxy || 0).toFixed(1)}`, w / 2, h * 0.22, {
      fontSize: 28 * scale, bg: withAlpha(accent, 0.16),
      color: accent, weight: 800, padX: 24 * scale, padY: 10 * scale
    });
    ctx.restore();

    /* ===== Radar / Spider Chart ===== */
    const cx = w / 2, cy = h * 0.55;
    const radius = Math.min(w, h) * 0.22;

    const currencies = [
      { label: 'EUR', value: Number(p.eurusd || 1), base: 1.10 },
      { label: 'JPY', value: Number(p.usdjpy || 150), base: 150 },
      { label: 'INR', value: Number(p.usdinr || 83), base: 83 },
      { label: 'GBP', value: Number(p.gbpusd || 1.27), base: 1.27 },
      { label: 'CNY', value: 7.2, base: 7.1 }
    ];
    const nAxes = currencies.length;
    const angleStep = (Math.PI * 2) / nAxes;

    // Grid rings
    const ringP = seg(t, D, 0.12, 0.25, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = ringP;
    for (let r = 1; r <= 4; r++) {
      const rr = radius * (r / 4);
      ctx.beginPath();
      for (let i = 0; i <= nAxes; i++) {
        const a = -Math.PI / 2 + i * angleStep;
        const x = cx + Math.cos(a) * rr;
        const y = cy + Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
    }

    // Axis lines + labels
    for (let i = 0; i < nAxes; i++) {
      const a = -Math.PI / 2 + i * angleStep;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1 * scale;
      ctx.stroke();

      // Label
      const lx = cx + Math.cos(a) * (radius + 34 * scale);
      const ly = cy + Math.sin(a) * (radius + 34 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 24 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(currencies[i].label, lx, ly);
    }
    ctx.restore();

    // Data polygon
    const dataP = seg(t, D, 0.25, 0.4, easeOutCubic);
    if (dataP > 0) {
      ctx.save();
      ctx.globalAlpha = dataP;

      ctx.beginPath();
      currencies.forEach((c, i) => {
        const a = -Math.PI / 2 + i * angleStep;
        const strength = clamp(c.value / (c.base * 1.3), 0.2, 1);
        const r = radius * strength * dataP;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = withAlpha(accent, 0.2);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();

      // Data points
      currencies.forEach((c, i) => {
        const a = -Math.PI / 2 + i * angleStep;
        const strength = clamp(c.value / (c.base * 1.3), 0.2, 1);
        const r = radius * strength * dataP;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;

        ctx.beginPath();
        ctx.arc(x, y, 7 * scale, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
      });

      ctx.restore();
    }

    // Central USD node (pulsing)
    const usdP = seg(t, D, 0.3, 0.2, easeOutBack);
    const pulse = 1 + Math.sin(t * 4) * 0.1;
    ctx.save();
    ctx.globalAlpha = usdP;
    ctx.beginPath();
    ctx.arc(cx, cy, 28 * scale * pulse, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.2);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3 * scale;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 26 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('$', cx, cy);
    ctx.restore();

    // Currency values at bottom
    const valP = seg(t, D, 0.6, 0.25, easeOutCubic);
    if (valP > 0) {
      ctx.save();
      ctx.globalAlpha = valP;
      const items = [
        { label: 'EUR/USD', val: Number(p.eurusd).toFixed(3) },
        { label: 'USD/JPY', val: Number(p.usdjpy).toFixed(1) },
        { label: 'USD/INR', val: Number(p.usdinr).toFixed(1) },
        { label: 'GBP/USD', val: Number(p.gbpusd).toFixed(3) }
      ];
      items.forEach((item, i) => {
        const ix = w * 0.14 + i * (w * 0.22);
        drawPill(ctx, `${item.label} ${item.val}`, ix + w * 0.08, h * 0.88, {
          fontSize: 20 * scale, bg: 'rgba(255,255,255,0.06)',
          color: '#cbd5e1', weight: 700, padX: 14 * scale, padY: 7 * scale
        });
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   32. Imported Oil Inflation Tax
   ========================================================== */
export const OilInflationTax = {
  id: 'oil-inflation-tax',
  name: 'Oil Import Squeeze',
  icon: '🛢️',
  category: 'Global Trade',
  duration: 5,
  defaults: {
    country: 'India',
    currency: '₹',
    importDependency: 85,
    oilBill: 190,
    currencyDelta: -3.2,
    forexDrain: 12,
    accent: '#ef4444'
  },
  fields: [
    { key: 'country',          label: 'Country',              type: 'text' },
    { key: 'currency',         label: 'Currency Symbol',      type: 'text' },
    { key: 'importDependency', label: 'Import Dependency %',  type: 'number' },
    { key: 'oilBill',          label: 'Oil Bill ($B)',        type: 'number' },
    { key: 'currencyDelta',    label: 'Currency Delta %',     type: 'number' },
    { key: 'forexDrain',       label: 'Forex Drain ($B/mo)',  type: 'number' },
    { key: 'accent',           label: 'Accent Color',         type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, `${(p.country || '').toUpperCase()} OIL IMPORT SQUEEZE`, accent, scale, t, D, 'left');

    const importDep = Number(p.importDependency || 0);
    const oilBill = Number(p.oilBill || 0);
    const currDelta = Number(p.currencyDelta || 0);
    const fxDrain = Number(p.forexDrain || 0);

    /* ===== Flow diagram: Currency → USD → Oil ===== */
    const flowY = h * 0.36;
    const boxW = w * 0.18;
    const boxH = 100 * scale;
    const boxes = [
      { label: `${p.currency || '₹'} DOMESTIC CURRENCY`, x: w * 0.08, color: '#f59e0b' },
      { label: '💵 USD CONVERSION', x: w * 0.40, color: '#22c55e' },
      { label: '🛢️ OIL PAYMENT', x: w * 0.72, color: '#ef4444' }
    ];

    boxes.forEach((box, i) => {
      const bP = seg(t, D, 0.1 + i * 0.12, 0.25, easeOutCubic);
      if (bP <= 0) return;

      ctx.save();
      popIn(ctx, bP, 20 * scale);
      if (i === 2) {
        const bcx = box.x + boxW / 2, bcy = flowY + boxH / 2;
        ctx.translate(bcx, bcy);
        ctx.scale(slamScale(bP), slamScale(bP));
        ctx.translate(-bcx, -bcy);
      }

      drawPanel(ctx, box.x, flowY, boxW, boxH, 16, scale);
      drawSheen(ctx, box.x, flowY, boxW, boxH, t + i * 0.25, 0.32);
      ctx.fillStyle = box.color;
      roundRect(ctx, box.x, flowY, boxW, 6 * scale, 3 * scale);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 20 * scale);
      ctx.fillStyle = '#e2e8f0';
      const words = box.label.split(' ');
      words.forEach((word, wi) => {
        ctx.fillText(word, box.x + boxW / 2, flowY + 35 * scale + wi * 26 * scale);
      });

      ctx.restore();

      // Arrow to next box
      if (i < boxes.length - 1) {
        const aP = seg(t, D, 0.2 + i * 0.12, 0.15, easeOutCubic);
        if (aP > 0) {
          const nextX = boxes[i + 1].x;
          const fromX = box.x + boxW;
          const midY = flowY + boxH / 2;

          ctx.save();
          ctx.globalAlpha = aP;
          ctx.strokeStyle = withAlpha('#ffffff', 0.3);
          ctx.lineWidth = 3 * scale;
          ctx.beginPath();
          ctx.moveTo(fromX + 8 * scale, midY);
          ctx.lineTo(nextX - 8 * scale, midY);
          ctx.stroke();

          sparkAlong(ctx, fromX + 8 * scale, midY, nextX - 8 * scale, midY, t + i * 0.3, box.color, scale, 4);

          ctx.restore();
        }
      }
    });

    /* ===== FX Reserve Tank (draining) ===== */
    const tankX = w * 0.12, tankY = h * 0.56;
    const tankW = w * 0.22, tankH = h * 0.28;

    const tankP = seg(t, D, 0.35, 0.25, easeOutCubic);
    ctx.save();
    popIn(ctx, tankP, 14 * scale);

    drawPanel(ctx, tankX, tankY, tankW, tankH, 18, scale);
    drawSheen(ctx, tankX, tankY, tankW, tankH, t, 0.26);

    ctx.textAlign = 'center';
    setFont(ctx, 700, 22 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('FX RESERVES', tankX + tankW / 2, tankY + 30 * scale);

    // Draining level
    const drainP = seg(t, D, 0.45, 0.4, easeInOutCubic);
    const level = 1 - drainP * 0.4;
    const fillH = (tankH - 60 * scale) * level;
    const fillY = tankY + tankH - fillH - 10 * scale;

    if (fillH > 0) {
      const fGrad = ctx.createLinearGradient(0, fillY, 0, fillY + fillH);
      fGrad.addColorStop(0, withAlpha('#38bdf8', 0.6 * pulse(t, 1.1, 0.75, 1)));
      fGrad.addColorStop(1, withAlpha('#38bdf8', 0.2));
      roundRect(ctx, tankX + 10 * scale, fillY, tankW - 20 * scale, fillH, 10 * scale);
      ctx.fillStyle = fGrad;
      ctx.fill();
      sparkAlong(ctx, tankX + tankW / 2, tankY + 40 * scale, tankX + tankW / 2, fillY + fillH, t, '#38bdf8', scale, 3);
    }

    // Drain rate label
    setFont(ctx, 800, 28 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText(`-$${fxDrain}B/mo`, tankX + tankW / 2, tankY + tankH - 24 * scale + drift(t, 2 * scale, 0.8));

    ctx.restore();
    drawImpactRing(ctx, boxes[2].x + boxW / 2, flowY + boxH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), '#ef4444', scale);

    /* ===== Metric cards on right ===== */
    const metrics = [
      { label: 'IMPORT DEPENDENCY', value: importDep + '%', color: '#f59e0b' },
      { label: 'ANNUAL OIL BILL', value: '$' + oilBill + 'B', color: '#ef4444' },
      { label: 'CURRENCY MOVE', value: currDelta.toFixed(1) + '%', color: currDelta < 0 ? '#ef4444' : '#22c55e' }
    ];

    metrics.forEach((m, i) => {
      const mP = seg(t, D, 0.4 + i * 0.1, 0.25, easeOutCubic);
      const mx = w * 0.42, my = h * 0.56 + i * 80 * scale;
      const mw = w * 0.46, mh = 66 * scale;

      ctx.save();
      popIn(ctx, mP, 0);
      ctx.translate((1 - mP) * 30 * scale, 0);

      drawPanel(ctx, mx, my, mw, mh, 14, scale);
      drawSheen(ctx, mx, my, mw, mh, t + i * 0.2, 0.3);
      ctx.fillStyle = m.color;
      roundRect(ctx, mx, my, 5 * scale, mh, 3 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(m.label, mx + 22 * scale, my + 24 * scale);

      setFont(ctx, 800, 30 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(m.value, mx + 22 * scale, my + 52 * scale);

      ctx.restore();
    });

    // Verdict
    const verdictP = seg(t, D, 0.75, 0.18, easeOutCubic);
    if (verdictP > 0) {
      ctx.save();
      ctx.globalAlpha = verdictP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx,
        `⚠ ${importDep}% OIL DEPENDENCY = HIDDEN INFLATION TAX`,
        w / 2, h * 0.93 + drift(t, 2 * scale, 0.6), {
          fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.14),
          color: '#ef4444', weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   33. BRICS vs G7 GDP Share
   ========================================================== */
export const BRICSG7 = {
  id: 'brics-g7',
  name: 'BRICS vs G7 GDP',
  icon: '🌐',
  category: 'Global Trade',
  duration: 5,
  defaults: {
    bricsShare: 36,
    g7Share: 30,
    tradeShare: 25,
    popShare: 46,
    crossoverYear: 2020,
    accent: '#f59e0b'
  },
  fields: [
    { key: 'bricsShare',    label: 'BRICS GDP Share %',    type: 'number' },
    { key: 'g7Share',       label: 'G7 GDP Share %',       type: 'number' },
    { key: 'tradeShare',    label: 'BRICS Trade Share %',  type: 'number' },
    { key: 'popShare',      label: 'BRICS Population %',   type: 'number' },
    { key: 'crossoverYear', label: 'Crossover Year',       type: 'number' },
    { key: 'accent',        label: 'Accent Color',         type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'BRICS+ vs G7 — GLOBAL GDP (PPP)', accent, scale, t, D, 'left');

    const bricsNow = Number(p.bricsShare || 0);
    const g7Now = Number(p.g7Share || 0);
    const crossYear = Number(p.crossoverYear || 2020);

    const left = w * 0.12, right = w * 0.88;
    const top = h * 0.30, bottom = h * 0.74;
    const chartW = right - left, chartH = bottom - top;

    // Time axis (2000 to 2035)
    const years = [];
    for (let y = 2000; y <= 2035; y += 5) years.push(y);

    years.forEach((yr, i) => {
      const x = left + (chartW * i) / (years.length - 1);
      ctx.save();
      ctx.textAlign = 'center';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText(String(yr), x, bottom + 30 * scale);
      ctx.restore();
    });

    // Build curves
    const nPts = 50;
    const maxShare = 50;
    const yOf = v => bottom - chartH * clamp(v / maxShare, 0, 1);

    const bricsPts = [], g7Pts = [];
    for (let i = 0; i < nPts; i++) {
      const frac = i / (nPts - 1);
      const year = 2000 + frac * 35;
      const x = left + chartW * frac;

      // BRICS: rising from ~20% to ~40%
      const bricsVal = 20 + (bricsNow - 20) * Math.pow(frac, 0.8) + (year > 2025 ? (year - 2025) * 0.3 : 0);
      // G7: declining from ~45% to ~28%
      const g7Val = 45 - (45 - g7Now) * Math.pow(frac, 0.9) - (year > 2025 ? (year - 2025) * 0.2 : 0);

      bricsPts.push({ x, y: yOf(bricsVal), value: bricsVal });
      g7Pts.push({ x, y: yOf(g7Val), value: g7Val });
    }

    const chartP = seg(t, D, 0.15, 0.55, easeInOutCubic);
    const visCount = Math.max(2, Math.ceil(nPts * chartP));
    drawSheen(ctx, left, top, chartW, chartH, t, 0.16);

    // Find crossover
    let crossIdx = -1;
    for (let i = 0; i < nPts; i++) {
      if (bricsPts[i].value > g7Pts[i].value) { crossIdx = i; break; }
    }

    // BRICS area
    if (visCount > 1) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(bricsPts[0].x, bottom);
      bricsPts.slice(0, visCount).forEach(pt => ctx.lineTo(pt.x, pt.y));
      ctx.lineTo(bricsPts[visCount - 1].x, bottom);
      ctx.closePath();
      ctx.fillStyle = withAlpha('#f59e0b', 0.15);
      ctx.fill();

      ctx.beginPath();
      bricsPts.slice(0, visCount).forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 4 * scale;
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();
      sparkAlong(ctx, bricsPts[0].x, bricsPts[0].y, bricsPts[visCount - 1].x, bricsPts[visCount - 1].y, t, '#f59e0b', scale, 5);
    }

    // G7 area
    if (visCount > 1) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(g7Pts[0].x, bottom);
      g7Pts.slice(0, visCount).forEach(pt => ctx.lineTo(pt.x, pt.y));
      ctx.lineTo(g7Pts[visCount - 1].x, bottom);
      ctx.closePath();
      ctx.fillStyle = withAlpha('#38bdf8', 0.12);
      ctx.fill();

      ctx.beginPath();
      g7Pts.slice(0, visCount).forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4 * scale;
      ctx.stroke();
      ctx.restore();
      sparkAlong(ctx, g7Pts[0].x, g7Pts[0].y, g7Pts[visCount - 1].x, g7Pts[visCount - 1].y, t * 0.85, '#38bdf8', scale, 3);
    }

    // Crossover highlight
    if (crossIdx > 0 && crossIdx < visCount) {
      const crossP = seg(t, D, 0.5, 0.2, easeOutCubic);
      if (crossP > 0) {
        const cpt = bricsPts[crossIdx];
        ctx.save();
        ctx.globalAlpha = crossP;

        ctx.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx.setLineDash([4 * scale, 6 * scale]);
        ctx.lineWidth = 2 * scale;
        ctx.beginPath();
        ctx.moveTo(cpt.x, top);
        ctx.lineTo(cpt.x, bottom);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(cpt.x, cpt.y, 12 * scale * pulse(t, 1.3, 0.9, 1.12), 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        ctx.save();
        ctx.translate(cpt.x, cpt.y);
        ctx.rotate(drift(t, 0.18, 1.5));
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5 * scale;
        ctx.beginPath();
        ctx.moveTo(0, -18 * scale);
        ctx.lineTo(0, 18 * scale);
        ctx.stroke();
        ctx.restore();

        drawImpactRing(ctx, cpt.x, cpt.y, seg(t, D, 0.58, 0.16, easeOutCubic), '#ffffff', scale);
        drawPill(ctx, `CROSSOVER ~${crossYear}`, cpt.x, top + 20 * scale + drift(t, 2 * scale, 0.7), {
          fontSize: 22 * scale, bg: 'rgba(255,255,255,0.12)',
          color: '#ffffff', weight: 800, padX: 18 * scale, padY: 8 * scale
        });

        ctx.restore();
      }
    }

    // Labels
    const labelP = seg(t, D, 0.55, 0.2, easeOutCubic);
    if (labelP > 0 && visCount > 5) {
      ctx.save();
      popIn(ctx, labelP, 8 * scale);
      const lastB = bricsPts[visCount - 1];
      const lastG = g7Pts[visCount - 1];
      const liveB = lastB.value * (labelP >= 1 ? pulse(t, 0.4, 0.997, 1.003) : 1);
      const liveG = lastG.value * (labelP >= 1 ? pulse(t, 0.45, 0.997, 1.003) : 1);

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 26 * scale);
      ctx.fillStyle = '#f59e0b';
      ctx.fillText(`BRICS+ ${liveB.toFixed(0)}%`, w * 0.98, lastB.y + drift(t, 2 * scale, 0.8));
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`G7 ${liveG.toFixed(0)}%`, w * 0.98, lastG.y + drift(t, 2 * scale, 0.7, 1));
      ctx.restore();
    }

    // Bottom metrics
    const metP = seg(t, D, 0.7, 0.22, easeOutCubic);
    if (metP > 0) {
      ctx.save();
      ctx.translate(w * 0.50, h * 0.88);
      ctx.scale(slamScale(metP), slamScale(metP));
      ctx.translate(-w * 0.50, -h * 0.88);
      ctx.globalAlpha = metP * pulse(t, 0.85, 0.88, 1);
      const items = [
        { label: `TRADE ${p.tradeShare}%`, color: '#f59e0b' },
        { label: `POPULATION ${p.popShare}%`, color: '#ef4444' },
        { label: `GDP PPP ${bricsNow}% vs ${g7Now}%`, color: '#22c55e' }
      ];
      items.forEach((item, i) => {
        drawPill(ctx, item.label, w * 0.25 + i * w * 0.25, h * 0.88, {
          fontSize: 22 * scale, bg: withAlpha(item.color, 0.12),
          color: item.color, weight: 700, padX: 18 * scale, padY: 8 * scale
        });
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   34. Central Bank Gold Reserves
   ========================================================== */
export const GoldReserves = {
  id: 'gold-reserves',
  name: 'Central Bank Gold Buy',
  icon: '🥇',
  category: 'Global Trade',
  duration: 5,
  defaults: {
    countries: 'China | 225 | 2262 | 4.9\nTurkey | 148 | 585 | 32.0\nIndia | 78 | 822 | 9.5\nPoland | 65 | 378 | 14.2\nCzech Rep | 42 | 145 | 12.8',
    totalTonnes: 1037,
    accent: '#f59e0b'
  },
  fields: [
    { key: 'countries',   label: 'Rows (Country | Tonnes | Total | %FX)', type: 'textarea' },
    { key: 'totalTonnes', label: 'Total Net Buy (Tonnes)',                 type: 'number' },
    { key: 'accent',      label: 'Accent Color',                           type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'CENTRAL BANK GOLD PURCHASES', accent, scale, t, D, 'left');

    // Total badge
    const totalP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = totalP;
    drawPill(ctx, `🥇 ${formatNumber(p.totalTonnes, '', ' TONNES', 0)} NET`, w * 0.32, h * 0.22, {
      fontSize: 26 * scale, bg: withAlpha(accent, 0.16),
      color: accent, weight: 800, padX: 24 * scale, padY: 9 * scale
    });
    ctx.restore();

    const rows = parseLines(p.countries).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return {
        name: parts[0] || '',
        tonnes: parseFloat(parts[1]) || 0,
        total: parseFloat(parts[2]) || 0,
        fxPct: parseFloat(parts[3]) || 0
      };
    }).slice(0, 6);
    if (!rows.length) return;

    const maxTonnes = Math.max(...rows.map(r => r.tonnes), 1);
    const barX = w * 0.28;
    const barMaxW = w * 0.44;
    const barH = 60 * scale;
    const rowGap = 24 * scale;
    const startY = h * 0.30;

    const flags = { 'China': '🇨🇳', 'Turkey': '🇹🇷', 'India': '🇮🇳', 'Poland': '🇵🇱', 'Czech Rep': '🇨🇿', 'Russia': '🇷🇺', 'Singapore': '🇸🇬' };

    rows.forEach((row, i) => {
      const y = startY + i * (barH + rowGap);
      const delay = 0.12 + i * 0.1;
      const barP = seg(t, D, delay, 0.35, easeOutCubic);
      const countP = seg(t, D, delay + 0.1, 0.3, easeOutExpo);
      const animTonnes = row.tonnes * countP;
      const barW = (row.tonnes / maxTonnes) * barMaxW * barP;

      ctx.save();
      popIn(ctx, barP, 12 * scale);

      // Rank
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 26 * scale);
      ctx.fillStyle = i === 0 ? accent : '#64748b';
      ctx.fillText('#' + (i + 1), w * 0.08, y + barH / 2);

      // Country-code badge + name (consistent on every platform)
      const codes = { 'China': 'CN', 'Turkey': 'TR', 'India': 'IN', 'Poland': 'PL', 'Czech Rep': 'CZ', 'Russia': 'RU', 'Singapore': 'SG' };
      const code = codes[row.name] || String(row.name).slice(0, 2).toUpperCase();
      const nameStr = truncate(row.name, 12);
      const nameX = barX - 18 * scale;

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 26 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(nameStr, nameX, y + barH / 2);

      const nameW = ctx.measureText(nameStr).width;
      const bW2 = 42 * scale, bH2 = 28 * scale;
      const bX2 = nameX - nameW - 12 * scale - bW2;
      roundRect(ctx, bX2, y + barH / 2 - bH2 / 2, bW2, bH2, 7 * scale);
      ctx.fillStyle = withAlpha(accent, 0.15);
      ctx.fill();
      ctx.textAlign = 'center';
      setFont(ctx, 800, 16 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(code, bX2 + bW2 / 2, y + barH / 2);

      // Track
      roundRect(ctx, barX, y, barMaxW, barH, 12 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.fill();

      // Fill
      if (barW > 0) {
        const grad = ctx.createLinearGradient(barX, y, barX + barW, y);
        grad.addColorStop(0, withAlpha(accent, 0.5));
        grad.addColorStop(1, accent);
        roundRect(ctx, barX, y, barW, barH, 12 * scale);
        ctx.fillStyle = grad;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 12 * scale * pulse(t, 1.1 + i * 0.08, 0.5, 1);
        ctx.fill();
        ctx.shadowBlur = 0;
        drawSheen(ctx, barX, y, barW, barH, t + i * 0.2, 0.34);
        sparkAlong(ctx, barX + 6 * scale, y + barH / 2, barX + barW - 6 * scale, y + barH / 2, t + i, '#fde68a', scale, 3);
      }

      // Tonnes label — inside long bars, outside short bars
      const liveT = animTonnes * (countP >= 1 ? pulse(t, 0.45, 0.997, 1.003) : 1);
      const tText = '+' + Math.round(liveT) + 't';
      setFont(ctx, 800, 26 * scale);
      const tW = ctx.measureText(tText).width;
      ctx.textBaseline = 'middle';
      if (barW > tW + 40 * scale) {
        ctx.textAlign = 'right';
        ctx.fillStyle = '#050a12';
        ctx.fillText(tText, barX + barW - 14 * scale, y + barH / 2);
      } else {
        ctx.textAlign = 'left';
        ctx.fillStyle = accent;
        ctx.fillText(tText, barX + barW + 14 * scale, y + barH / 2);
      }

      // FX % badge
      const fxP = seg(t, D, delay + 0.25, 0.15, easeOutCubic);
      ctx.globalAlpha = barP * fxP;
      drawPill(ctx, `${row.fxPct.toFixed(0)}% of FX`, w * 0.90, y + barH / 2, {
        fontSize: 18 * scale, bg: 'rgba(255,255,255,0.06)',
        color: '#94a3b8', weight: 700, padX: 12 * scale, padY: 6 * scale
      });

      ctx.restore();
      if (i === 0) {
        drawImpactRing(ctx, barX + barW, y + barH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
      }
    });

    // Verdict
    const verdictP = seg(t, D, 0.72, 0.2, easeOutCubic);
    if (verdictP > 0) {
      ctx.save();
      ctx.translate(w / 2, h * 0.92 + drift(t, 2 * scale, 0.6));
      ctx.scale(slamScale(verdictP), slamScale(verdictP));
      ctx.globalAlpha = verdictP * pulse(t, 0.85, 0.88, 1);
      drawPill(ctx,
        '🥇 CENTRAL BANKS BUYING GOLD AT RECORD PACE — DEDOLLARIZATION',
        0, 0, {
          fontSize: 24 * scale, bg: withAlpha(accent, 0.14),
          color: accent, weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   35. Supply Chain Tariff Impact
   ========================================================== */
export const TariffImpact = {
  id: 'tariff-impact',
  name: 'Tariff Price Ladder',
  icon: '🪜',
  category: 'Global Trade',
  duration: 5,
  defaults: {
    baseCost: 100,
    tariffPct: 60,
    freight: 15,
    retailMarkup: 40,
    accent: '#ef4444'
  },
  fields: [
    { key: 'baseCost',     label: 'Factory Cost ($)',   type: 'number' },
    { key: 'tariffPct',    label: 'Tariff %',           type: 'number' },
    { key: 'freight',      label: 'Freight Cost ($)',   type: 'number' },
    { key: 'retailMarkup', label: 'Retail Markup ($)',  type: 'number' },
    { key: 'accent',       label: 'Accent Color',       type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'TARIFF PRICE ESCALATION', accent, scale, t, D, 'center');

    const base = Number(p.baseCost || 100);
    const tariffPct = Number(p.tariffPct || 0);
    const freight = Number(p.freight || 0);
    const markup = Number(p.retailMarkup || 0);
    const tariffCost = base * (tariffPct / 100);
    const finalPrice = base + tariffCost + freight + markup;

    const steps = [
      { label: 'FACTORY COST',    value: base,       color: '#94a3b8', icon: '🏭' },
      { label: `TARIFF (${tariffPct}%)`, value: tariffCost, color: '#ef4444', icon: '🛃' },
      { label: 'FREIGHT',         value: freight,    color: '#f59e0b', icon: '🚢' },
      { label: 'RETAIL MARKUP',   value: markup,     color: '#a78bfa', icon: '🏪' }
    ];

    /* ===== Stacked ladder ===== */
    const ladderX = w * 0.16;
    const ladderW = w * 0.30;
    const startY = h * 0.78;
    const maxVal = finalPrice * 1.1;
    const totalH = h * 0.50;

    let runY = startY;
    steps.forEach((step, i) => {
      const delay = 0.12 + i * 0.12;
      const stepP = seg(t, D, delay, 0.3, easeOutCubic);
      if (stepP <= 0) return;

      const stepH = (step.value / maxVal) * totalH * stepP;
      const y = runY - stepH;

      ctx.save();
      popIn(ctx, stepP, 10 * scale);

      // Block
      roundRect(ctx, ladderX, y, ladderW, stepH, 8 * scale);
      const grad = ctx.createLinearGradient(ladderX, y, ladderX, y + stepH);
      grad.addColorStop(0, step.color);
      grad.addColorStop(1, withAlpha(step.color, 0.6));
      ctx.fillStyle = grad;
      ctx.fill();
      if (stepH > 6 * scale) {
        drawSheen(ctx, ladderX, y, ladderW, stepH, t + i * 0.2, 0.3);
        sparkAlong(ctx, ladderX + 8 * scale, y + stepH / 2, ladderX + ladderW - 8 * scale, y + stepH / 2, t + i, '#ffffff', scale, 2);
      }

      // Label inside
      if (stepH > 30 * scale) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 700, 22 * scale);
        ctx.fillStyle = '#050a12';
        ctx.fillText(`${step.icon} $${step.value.toFixed(0)}`, ladderX + ladderW / 2, y + stepH / 2);
      }

      // Side label
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 22 * scale);
      ctx.fillStyle = step.color;
      ctx.fillText(step.label, ladderX + ladderW + 20 * scale, y + stepH / 2);

      ctx.restore();
      runY = y;
    });

    /* ===== Final price on right ===== */
    const priceP = seg(t, D, 0.6, 0.3, easeOutExpo);
    if (priceP > 0) {
      const px = w * 0.62, py = h * 0.38;

      ctx.save();
      popIn(ctx, priceP, 16 * scale);
      const pcx = px + w * 0.14, pcy = py + 130 * scale;
      ctx.translate(pcx, pcy);
      ctx.scale(slamScale(priceP), slamScale(priceP));
      ctx.translate(-pcx, -pcy);

      drawPanel(ctx, px, py, w * 0.28, h * 0.30, 24, scale);
      drawSheen(ctx, px, py, w * 0.28, h * 0.30, t, 0.38);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 26 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('FINAL RETAIL PRICE', px + w * 0.14, py + 50 * scale);

      const animPrice = finalPrice * priceP * (priceP >= 1 ? pulse(t, 0.4, 0.997, 1.003) : 1);
      setFont(ctx, 800, 72 * scale);
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 16 * scale * pulse(t, 1.1, 0.5, 1);
      ctx.fillText('$' + animPrice.toFixed(0), px + w * 0.14, py + 130 * scale + drift(t, 2.5 * scale, 0.65));
      ctx.shadowBlur = 0;

      // Markup percentage
      const markupPct = base > 0 ? ((finalPrice - base) / base * 100) : 0;
      setFont(ctx, 700, 28 * scale);
      ctx.fillStyle = '#f59e0b';
      ctx.fillText(`+${markupPct.toFixed(0)}% MARKUP`, px + w * 0.14, py + 180 * scale);

      ctx.restore();
      drawImpactRing(ctx, px + w * 0.14, py + 130 * scale, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    }

    // Verdict
    const verdictP = seg(t, D, 0.78, 0.15, easeOutCubic);
    if (verdictP > 0) {
      ctx.save();
      ctx.globalAlpha = verdictP * pulse(t, 0.85, 0.88, 1);
      drawPill(ctx,
        `🪜 ${tariffPct}% TARIFF = CONSUMER PAYS $${finalPrice.toFixed(0)} INSTEAD OF $${base.toFixed(0)}`,
        w / 2, h * 0.92 + drift(t, 2 * scale, 0.6), {
          fontSize: 24 * scale, bg: withAlpha(accent, 0.14),
          color: accent, weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   36. FII Flows (Inflow / Outflow)
   ========================================================== */
export const FIIFlows = {
  id: 'fii-flows',
  name: 'FII Flow Tracker',
  icon: '💸',
  category: 'Global Trade',
  duration: 5,
  defaults: {
    market: 'India',
    dailyFlow: -850,
    monthlyCumulative: -4.2,
    ytdCumulative: -12.8,
    accent: '#ef4444'
  },
  fields: [
    { key: 'market',           label: 'Market Name',            type: 'text' },
    { key: 'dailyFlow',        label: 'Daily Net Flow ($M)',    type: 'number' },
    { key: 'monthlyCumulative',label: 'Monthly Cumulative ($B)',type: 'number' },
    { key: 'ytdCumulative',    label: 'YTD Cumulative ($B)',    type: 'number' },
    { key: 'accent',           label: 'Accent Color',           type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const dailyFlow = Number(p.dailyFlow || 0);
    const isOutflow = dailyFlow < 0;
    const accent = isOutflow ? '#ef4444' : '#22c55e';

    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, `FII FLOWS — ${(p.market || '').toUpperCase()}`, accent, scale, t, D, 'center');

    // Market badge
    const mktP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = mktP;
    drawPill(ctx, p.market || 'India', w / 2, h * 0.22, {
      fontSize: 26 * scale, bg: withAlpha(accent, 0.16),
      color: accent, weight: 800, padX: 24 * scale, padY: 9 * scale
    });
    ctx.restore();

    /* ===== Bi-directional bar from central zero axis ===== */
    const zeroX = w / 2;
    const barY = h * 0.42;
    const barH = 80 * scale;
    const maxFlow = 2000; // scale reference
    const barLen = Math.min(Math.abs(dailyFlow) / maxFlow, 1) * w * 0.35;

    const barP = seg(t, D, 0.15, 0.4, easeOutCubic);

    // Zero axis line
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 2 * scale;
    ctx.setLineDash([4 * scale, 6 * scale]);
    ctx.beginPath();
    ctx.moveTo(zeroX, barY - 40 * scale);
    ctx.lineTo(zeroX, barY + barH + 40 * scale);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.textAlign = 'center';
    setFont(ctx, 600, 20 * scale);
    ctx.fillStyle = '#64748b';
    ctx.fillText('$0', zeroX, barY - 50 * scale);
    ctx.restore();

    // Flow bar
    if (barP > 0) {
      ctx.save();
      popIn(ctx, barP, 10 * scale);

      const bx = isOutflow ? zeroX - barLen * barP : zeroX;
      const bw = barLen * barP;

      const grad = ctx.createLinearGradient(bx, 0, bx + bw, 0);
      if (isOutflow) {
        grad.addColorStop(0, withAlpha(accent, 0.4));
        grad.addColorStop(1, accent);
      } else {
        grad.addColorStop(0, accent);
        grad.addColorStop(1, withAlpha(accent, 0.4));
      }

      roundRect(ctx, bx, barY, bw, barH, 12 * scale);
      ctx.fillStyle = grad;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 18 * scale * pulse(t, 1.15, 0.5, 1);
      ctx.fill();
      ctx.shadowBlur = 0;
      drawSheen(ctx, bx, barY, bw, barH, t, 0.4);
      sparkAlong(ctx, bx + 6 * scale, barY + barH / 2, bx + bw - 6 * scale, barY + barH / 2, t, '#ffffff', scale, 4);

      // Direction arrow
      const arrowX = isOutflow ? bx - 30 * scale : bx + bw + 30 * scale;
      ctx.fillStyle = accent;
      ctx.beginPath();
      if (isOutflow) {
        ctx.moveTo(arrowX + 16 * scale, barY + barH / 2 - 14 * scale);
        ctx.lineTo(arrowX, barY + barH / 2);
        ctx.lineTo(arrowX + 16 * scale, barY + barH / 2 + 14 * scale);
      } else {
        ctx.moveTo(arrowX - 16 * scale, barY + barH / 2 - 14 * scale);
        ctx.lineTo(arrowX, barY + barH / 2);
        ctx.lineTo(arrowX - 16 * scale, barY + barH / 2 + 14 * scale);
      }
      ctx.closePath();
      ctx.fill();

      // Value label
      const countP = seg(t, D, 0.25, 0.35, easeOutExpo);
      const animFlow = dailyFlow * countP * (countP >= 1 ? pulse(t, 0.4, 0.997, 1.003) : 1);
      ctx.textAlign = isOutflow ? 'right' : 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 48 * scale);
      ctx.fillStyle = accent;
      const labelX = isOutflow ? bx - 40 * scale : bx + bw + 40 * scale;
      ctx.fillText(`${animFlow >= 0 ? '+' : ''}$${Math.abs(animFlow).toFixed(0)}M`, labelX, barY + barH / 2 + drift(t, 2 * scale, 0.7));

      ctx.save();
      ctx.translate(isOutflow ? bx : bx + bw, barY - 6 * scale);
      ctx.rotate(drift(t, 0.16, 1.5));
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -14 * scale * pulse(t, 1.3, 0.85, 1));
      ctx.stroke();
      ctx.restore();

      ctx.restore();
      drawImpactRing(ctx, isOutflow ? bx : bx + bw, barY + barH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    }

    /* ===== Cumulative counters ===== */
    const metrics = [
      { label: 'DAILY NET', value: dailyFlow, unit: '$M', color: accent },
      { label: 'MONTHLY CUM.', value: Number(p.monthlyCumulative || 0), unit: '$B', color: isOutflow ? '#ef4444' : '#22c55e' },
      { label: 'YTD CUM.', value: Number(p.ytdCumulative || 0), unit: '$B', color: isOutflow ? '#ef4444' : '#22c55e' }
    ];

    metrics.forEach((m, i) => {
      const mP = seg(t, D, 0.5 + i * 0.1, 0.25, easeOutCubic);
      const mx = w * 0.12 + i * (w * 0.28);
      const my = h * 0.66;
      const mw = w * 0.24, mh = 100 * scale;

      ctx.save();
      popIn(ctx, mP, 20 * scale);
      if (i === 0) {
        ctx.translate(mx + mw / 2, my + mh / 2);
        ctx.scale(slamScale(mP), slamScale(mP));
        ctx.translate(-(mx + mw / 2), -(my + mh / 2));
      }

      drawPanel(ctx, mx, my, mw, mh, 16, scale);
      drawSheen(ctx, mx, my, mw, mh, t + i * 0.2, 0.3);
      ctx.fillStyle = m.color;
      roundRect(ctx, mx, my, 5 * scale, mh, 3 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(m.label, mx + 22 * scale, my + 34 * scale);

      const liveM = m.value * (mP >= 1 ? pulse(t, 0.4 + i * 0.05, 0.997, 1.003) : mP);
      const valStr = `${liveM >= 0 ? '+' : ''}$${Math.abs(liveM).toFixed(1)}${m.unit}`;
      setFont(ctx, 800, 36 * scale);
      ctx.fillStyle = m.color;
      ctx.fillText(valStr, mx + 22 * scale, my + 76 * scale + drift(t, 1.6 * scale, 0.7, i));

      ctx.restore();
    });

    // Verdict
    const verdictP = seg(t, D, 0.78, 0.15, easeOutCubic);
    if (verdictP > 0) {
      const monthly = Number(p.monthlyCumulative || 0);
      ctx.save();
      ctx.globalAlpha = verdictP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx,
        isOutflow
          ? `🔴 FOREIGN SELLING: $${Math.abs(monthly).toFixed(1)}B EXITED ${p.market || ''} THIS MONTH`
          : `🟢 FOREIGN BUYING: $${Math.abs(monthly).toFixed(1)}B ENTERED ${p.market || ''} THIS MONTH`,
        w / 2, h * 0.92 + drift(t, 2 * scale, 0.6), {
          fontSize: 24 * scale, bg: withAlpha(accent, 0.14),
          color: accent, weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};
