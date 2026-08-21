/* ============================================
   energy-commodities.js
   Energy, commodities & supply chain templates:
   - Crude Oil Barrel Breakdown
   - Maritime Chokepoint Tracker
   - Uranium Nuclear Squeeze
   - Gold vs Dollar Balance Scale
   - Strategic Petroleum Reserve Gauge
   - Clean Energy Power Density
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate,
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
   7. Crude Oil Barrel Breakdown
   ========================================================== */
export const CrudeOilBarrel = {
  id: 'crude-oil-barrel',
  name: 'Oil Barrel Breakdown',
  icon: '🛢️',
  category: 'Energy & Commodities',
  duration: 5,
  defaults: {
    crudePrice: 91.50, refining: 12.40, distribution: 8.20,
    taxes: 14.80, drillingMargin: 18.10, benchmark: 'BRENT', accent: '#f59e0b'
  },
  fields: [
    { key: 'benchmark',      label: 'Benchmark (BRENT/WTI)', type: 'text' },
    { key: 'crudePrice',     label: 'Crude Price $/bbl',     type: 'number' },
    { key: 'refining',       label: 'Refining Cost $/bbl',   type: 'number' },
    { key: 'distribution',   label: 'Distribution $/bbl',   type: 'number' },
    { key: 'taxes',          label: 'Taxes $/bbl',          type: 'number' },
    { key: 'drillingMargin', label: 'Drilling Margin $/bbl',type: 'number' },
    { key: 'accent',         label: 'Accent Color',         type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, 'WHERE DOES THE PRICE GO?', accent, scale, t, D, 'left');

    const priceP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = priceP;
    drawPill(ctx, `${p.benchmark || 'BRENT'}  ${formatNumber(p.crudePrice, '$', '/bbl', 2)}`,
      horizontal ? w * 0.35 : w * 0.40, h * 0.22, {
        fontSize: 28 * scale, bg: withAlpha('#f59e0b', 0.18), color: '#f59e0b',
        weight: 800, padX: 24 * scale, padY: 9 * scale
      });
    ctx.restore();

    const crude = Number(p.crudePrice || 0);
    const components = [
      { label: 'Crude Oil',       value: crude,                        color: '#1e293b' },
      { label: 'Drilling Margin', value: Number(p.drillingMargin || 0), color: '#f59e0b' },
      { label: 'Refining',        value: Number(p.refining || 0),      color: '#ef4444' },
      { label: 'Distribution',    value: Number(p.distribution || 0),  color: '#38bdf8' },
      { label: 'Taxes',           value: Number(p.taxes || 0),         color: '#a78bfa' }
    ];
    const totalCost = components.reduce((s, c) => s + c.value, 0) || 1;

    let barrelW, barrelH, barrelX, barrelY, labelX;
    if (horizontal) {
      barrelW = Math.min(w * 0.26, 360 * scale);
      barrelH = h * 0.50; barrelX = w * 0.14; barrelY = h * 0.34;
      labelX = barrelX + barrelW + 50 * scale;
    } else {
      barrelW = w * 0.38;
      barrelH = h * 0.46; barrelX = w * 0.08; barrelY = h * 0.30;
      labelX = barrelX + barrelW + 30 * scale;
    }
    const ellipseH = 26 * scale;

    // Slices
    let yOff = barrelY;
    const slices = components.map((c, i) => {
      const sliceP = seg(t, D, 0.15 + i * 0.1, 0.3, easeOutCubic);
      const sliceH = (c.value / totalCost) * barrelH * sliceP;
      const explodeP = seg(t, D, 0.4 + i * 0.08, 0.3, easeOutBack);
      const offset = explodeP * (i - (components.length - 1) / 2) * 8 * scale;
      const y = yOff + offset;
      yOff += sliceH;
      return { ...c, i, sliceP, sliceH, y };
    });

    slices.forEach(s => {
      if (s.sliceH <= 0) return;
      const midY = s.y + s.sliceH / 2;

      // Readable label colors (Crude Oil slice is dark → use light text)
      const isDark = s.i === 0;
      const labelColor = isDark ? '#cbd5e1' : s.color;
      const labelBg = withAlpha(isDark ? '#94a3b8' : s.color, 0.14);

      ctx.save();
      popIn(ctx, s.sliceP, 10 * scale);

      // Slice body
      const grad = ctx.createLinearGradient(barrelX, s.y, barrelX + barrelW, s.y);
      grad.addColorStop(0, withAlpha(s.color, 0.85));
      grad.addColorStop(0.5, s.color);
      grad.addColorStop(1, withAlpha(s.color, 0.7));
      roundRect(ctx, barrelX, s.y, barrelW, s.sliceH, 6 * scale);
      ctx.fillStyle = grad;
      ctx.fill();
      if (s.sliceH > 6 * scale) drawSheen(ctx, barrelX, s.y, barrelW, s.sliceH, t + s.i * 0.2, 0.28);
      sparkAlong(ctx, barrelX + 10 * scale, midY, barrelX + barrelW - 10 * scale, midY, t + s.i, '#ffffff', scale, 2);

      ctx.fillStyle = withAlpha('#ffffff', 0.08);
      ctx.fillRect(barrelX + 6 * scale, s.y + 3 * scale, 8 * scale, Math.max(0, s.sliceH - 6 * scale));

      if (s.sliceH > 26 * scale) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 700, Math.min(22 * scale, s.sliceH * 0.4));
        ctx.fillStyle = isDark ? '#94a3b8' : '#ffffff';
        ctx.fillText(truncate(s.label, 14), barrelX + barrelW / 2, midY);
      }

      // Callout line
      const labelP = seg(t, D, 0.35 + s.i * 0.08, 0.2, easeOutCubic);
      ctx.globalAlpha = s.sliceP * labelP;
      ctx.strokeStyle = withAlpha(s.color, 0.6);
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(barrelX + barrelW + 6 * scale, midY);
      ctx.lineTo(labelX - 10 * scale, midY);
      ctx.stroke();

      // LEFT-ALIGNED pill (never overlaps the barrel)
      const pillText = `${s.label}  $${s.value.toFixed(2)}  (${((s.value / totalCost) * 100).toFixed(1)}%)`;
      const fs = 20 * scale;
      setFont(ctx, 700, fs);
      const tw = ctx.measureText(pillText).width;
      const padX = 14 * scale, padY = 7 * scale;
      const pillW = tw + padX * 2;
      const pillH = fs * 1.25 + padY * 2;

      roundRect(ctx, labelX, midY - pillH / 2, pillW, pillH, pillH / 2);
      ctx.fillStyle = labelBg;
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = labelColor;
      ctx.fillText(pillText, labelX + padX, midY);

      ctx.restore();
    });

    // Barrel outline
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.moveTo(barrelX, barrelY); ctx.lineTo(barrelX, barrelY + barrelH);
    ctx.moveTo(barrelX + barrelW, barrelY); ctx.lineTo(barrelX + barrelW, barrelY + barrelH);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(barrelX + barrelW / 2, barrelY, barrelW / 2, ellipseH, 0, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(barrelX + barrelW / 2, barrelY + barrelH, barrelW / 2, ellipseH, 0, 0, Math.PI);
    ctx.stroke();
    ctx.restore();

    // Oscillating lid needle + hoop sparks
    const lidX = barrelX + barrelW / 2;
    const lidY = barrelY + drift(t, 3 * scale, 1.1);
    ctx.save();
    ctx.translate(lidX, lidY);
    ctx.rotate(drift(t, 0.12, 1.4));
    ctx.strokeStyle = withAlpha(accent, pulse(t, 1.2, 0.45, 0.9));
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.moveTo(0, -ellipseH);
    ctx.lineTo(0, -ellipseH - 18 * scale);
    ctx.stroke();
    ctx.restore();
    sparkAlong(ctx, barrelX, barrelY + barrelH * 0.2, barrelX, barrelY + barrelH * 0.85, t, accent, scale, 3);
    drawImpactRing(ctx, lidX, barrelY + barrelH * 0.35, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    // Total cost
    const totalP = seg(t, D, 0.75, 0.2, easeOutCubic);
    if (totalP > 0) {
      ctx.save();
      ctx.translate(w / 2, (horizontal ? h * 0.90 : h * 0.92) + drift(t, 2 * scale, 0.6));
      const ts = slamScale(totalP);
      ctx.scale(ts, ts);
      ctx.globalAlpha = totalP * pulse(t, 0.85, 0.88, 1);
      drawPill(ctx, `TOTAL: ${formatNumber(totalCost * (totalP >= 1 ? pulse(t, 0.4, 0.997, 1.003) : totalP), '$', '', 2)}`,
        0, 0, {
          fontSize: 24 * scale, bg: withAlpha(accent, 0.14), color: accent,
          weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   8. Maritime Chokepoint Tracker
   ========================================================== */
export const MaritimeChokepoint = {
  id: 'maritime-chokepoint',
  name: 'Maritime Chokepoint',
  icon: '🚢',
  category: 'Energy & Commodities',
  duration: 5,
  defaults: {
    chokepointName: 'Strait of Hormuz',
    dailyFlow: 20.5,
    globalOilPct: 21,
    insuranceSpike: 340,
    transitDelay: 12,
    region: 'Middle East',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'chokepointName', label: 'Chokepoint Name',      type: 'text' },
    { key: 'dailyFlow',      label: 'Daily Flow (Mbpd)',    type: 'number' },
    { key: 'globalOilPct',   label: '% of Global Oil',      type: 'number' },
    { key: 'insuranceSpike', label: 'Insurance Spike %',    type: 'number' },
    { key: 'transitDelay',   label: 'Transit Delay (days)', type: 'number' },
    { key: 'region',         label: 'Region',               type: 'text' },
    { key: 'accent',         label: 'Accent Color',         type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'MARITIME CHOKEPOINT ALERT', accent, scale, t, D, 'left');

    // Region + name pills
    const nameP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = nameP;
    drawPill(ctx, p.region || 'Middle East', w * 0.30, h * 0.22, {
      fontSize: 24 * scale,
      bg: 'rgba(255,255,255,0.06)',
      color: '#94a3b8',
      weight: 700,
      padX: 20 * scale,
      padY: 8 * scale
    });
    ctx.restore();

    /* ===== Schematic Map Area ===== */
    const mapX = w * 0.08;
    const mapY = h * 0.28;
    const mapW = w * 0.58;
    const mapH = h * 0.52;

    // Map panel
    ctx.save();
    roundRect(ctx, mapX, mapY, mapW, mapH, 24 * scale);
    ctx.fillStyle = 'rgba(6,12,24,0.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.clip();

    // Ocean grid
    ctx.strokeStyle = 'rgba(56,189,248,0.04)';
    ctx.lineWidth = 1 * scale;
    for (let gx = 0; gx < mapW; gx += 40 * scale) {
      ctx.beginPath();
      ctx.moveTo(mapX + gx, mapY);
      ctx.lineTo(mapX + gx, mapY + mapH);
      ctx.stroke();
    }
    for (let gy = 0; gy < mapH; gy += 40 * scale) {
      ctx.beginPath();
      ctx.moveTo(mapX, mapY + gy);
      ctx.lineTo(mapX + mapW, mapY + gy);
      ctx.stroke();
    }

    // Abstract landmasses (two blobs forming a strait)
    const straitCX = mapX + mapW * 0.45;
    const straitCY = mapY + mapH * 0.5;
    const straitGap = 44 * scale;

    // Left landmass
    ctx.beginPath();
    ctx.ellipse(straitCX - straitGap - 80 * scale, straitCY, 180 * scale, 120 * scale, 0.2, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(148,163,184,0.12)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148,163,184,0.2)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    // Right landmass
    ctx.beginPath();
    ctx.ellipse(straitCX + straitGap + 90 * scale, straitCY + 20 * scale, 200 * scale, 140 * scale, -0.15, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(148,163,184,0.10)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148,163,184,0.18)';
    ctx.stroke();

    // Strait gap highlight
    ctx.save();
    ctx.strokeStyle = withAlpha(accent, 0.35);
    ctx.setLineDash([6 * scale, 6 * scale]);
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(straitCX - straitGap, mapY + 20 * scale);
    ctx.lineTo(straitCX - straitGap, mapY + mapH - 20 * scale);
    ctx.moveTo(straitCX + straitGap, mapY + 20 * scale);
    ctx.lineTo(straitCX + straitGap, mapY + mapH - 20 * scale);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    /* ===== Radar rings on strait ===== */
    const radarP = seg(t, D, 0.2, 0.3, easeOutCubic);
    if (radarP > 0) {
      const ringCount = 3;
      for (let r = 0; r < ringCount; r++) {
        const ringPhase = ((t * 0.8 + r * 0.33) % 1);
        const ringR = ringPhase * 120 * scale;
        const ringAlpha = (1 - ringPhase) * 0.5 * radarP;
        if (ringAlpha <= 0) continue;

        ctx.beginPath();
        ctx.arc(straitCX, straitCY, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha('#ef4444', ringAlpha);
        ctx.lineWidth = 2.5 * scale;
        ctx.stroke();
      }

      // Center dot
      ctx.beginPath();
      ctx.arc(straitCX, straitCY, 8 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ef4444';
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 16 * scale;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Chokepoint name label
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 26 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(truncate(p.chokepointName || '', 24), straitCX, straitCY - 36 * scale);
    }

    /* ===== Ship dots flowing through strait ===== */
    const shipP = seg(t, D, 0.35, 0.3, easeOutCubic);
    if (shipP > 0) {
      for (let s = 0; s < 8; s++) {
        const shipT = ((t * 0.4 + s * 0.125) % 1);
        const sy = mapY + mapH * 0.15 + shipT * mapH * 0.7;
        const sx = straitCX + Math.sin(shipT * Math.PI * 2 + s) * straitGap * 0.5;

        ctx.save();
        ctx.globalAlpha = shipP * 0.8;
        ctx.beginPath();
        ctx.moveTo(sx, sy - 6 * scale);
        ctx.lineTo(sx + 4 * scale, sy);
        ctx.lineTo(sx, sy + 6 * scale);
        ctx.lineTo(sx - 4 * scale, sy);
        ctx.closePath();
        ctx.fillStyle = withAlpha(accent, 0.9);
        ctx.fill();
        ctx.restore();
      }
    }

    ctx.restore(); // end map clip

    /* ===== Metric cards on right side ===== */
    const metricX = w * 0.70;
    const metricW = w * 0.24;
    const metrics = [
      { label: 'DAILY FLOW',       value: formatNumber(p.dailyFlow, '', ' Mbpd', 1), color: accent },
      { label: 'GLOBAL OIL SHARE', value: formatNumber(p.globalOilPct, '', '%', 0),   color: '#f59e0b' },
      { label: 'INSURANCE SPIKE',  value: formatNumber(p.insuranceSpike, '+', '%', 0), color: '#ef4444' },
      { label: 'TRANSIT DELAY',    value: formatNumber(p.transitDelay, '+', ' days', 0), color: '#a78bfa' }
    ];

    metrics.forEach((m, i) => {
      const mP = seg(t, D, 0.25 + i * 0.09, 0.25, easeOutCubic);
      const mY = mapY + i * (mapH / metrics.length);
      const mH = (mapH / metrics.length) - 14 * scale;

      ctx.save();
      ctx.globalAlpha = mP;
      ctx.translate((1 - mP) * 40 * scale, 0);

      drawPanel(ctx, metricX, mY, metricW, mH, 16, scale);

      ctx.fillStyle = m.color;
      roundRect(ctx, metricX, mY, 6 * scale, mH, 3 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 22 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(m.label, metricX + 24 * scale, mY + 36 * scale);

      setFont(ctx, 800, 42 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(m.value, metricX + 24 * scale, mY + mH - 28 * scale);

      ctx.restore();
    });

    /* ===== Alert banner ===== */
    const alertP = seg(t, D, 0.7, 0.22, easeOutCubic);
    if (alertP > 0) {
      ctx.save();
      ctx.globalAlpha = alertP;
      const pulse = 0.6 + Math.sin(t * 4) * 0.4;
      drawPill(ctx,
        `⚠ HIGH RISK  •  ${p.chokepointName || ''}`,
        w * 0.40, h * 0.92,
        {
          fontSize: 26 * scale,
          bg: withAlpha('#ef4444', 0.14 + 0.06 * pulse),
          color: '#ef4444',
          weight: 800,
          padX: 26 * scale,
          padY: 10 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   9. Uranium Nuclear Squeeze (Supply Deficit Gap)
   ========================================================== */
export const UraniumSqueeze = {
  id: 'uranium-squeeze',
  name: 'Uranium Supply Deficit',
  icon: '☢️',
  category: 'Energy & Commodities',
  duration: 5,
  defaults: {
    spotPrice: 82.50,
    annualDemand: 180,
    minedSupply: 140,
    secondarySupply: 25,
    accent: '#facc15'
  },
  fields: [
    { key: 'spotPrice',       label: 'Spot Price ($/lb)',     type: 'number' },
    { key: 'annualDemand',    label: 'Annual Demand (M lbs)', type: 'number' },
    { key: 'minedSupply',     label: 'Mined Supply (M lbs)',  type: 'number' },
    { key: 'secondarySupply', label: 'Secondary (M lbs)',     type: 'number' },
    { key: 'accent',          label: 'Accent Color',          type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#facc15';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'URANIUM SUPPLY SQUEEZE', accent, scale, t, D, 'left');

    // Spot price badge
    const priceP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = priceP;
    drawPill(ctx, `SPOT  ${formatNumber(p.spotPrice, '$', '/lb', 2)}`, w * 0.30, h * 0.22, {
      fontSize: 28 * scale,
      bg: withAlpha(accent, 0.16),
      color: accent,
      weight: 800,
      padX: 24 * scale,
      padY: 10 * scale
    });
    ctx.restore();

    const demand    = Number(p.annualDemand || 0);
    const mined     = Number(p.minedSupply || 0);
    const secondary = Number(p.secondarySupply || 0);
    const totalSupply = mined + secondary;
    const deficit = demand - totalSupply;
    const deficitPct = demand > 0 ? (deficit / demand) * 100 : 0;

    // Chart area
    const left = w * 0.12, right = w * 0.88;
    const top = h * 0.30, bottom = h * 0.78;
    const chartW = right - left, chartH = bottom - top;

    const maxV = Math.max(demand, totalSupply, 1) * 1.2;
    const yOf = v => bottom - chartH * (v / maxV);

    // Y-axis
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1.5 * scale;
    setFont(ctx, 500, 22 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= 4; i++) {
      const val = (maxV * i) / 4;
      const y = yOf(val);
      ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
      ctx.fillText(Math.round(val) + 'M', left - 14 * scale, y);
    }
    ctx.restore();

    // X labels
    const years = ['2020', '2022', '2024', '2026', '2028', '2030'];
    years.forEach((yr, i) => {
      const x = left + (chartW * i) / (years.length - 1);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 22 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(yr, x, bottom + 34 * scale);
      ctx.restore();
    });

    // Build supply and demand curves (projected forward)
    const nPts = 24;
    const supplyPts = [];
    const demandPts = [];

    for (let i = 0; i < nPts; i++) {
      const frac = i / (nPts - 1);
      const x = left + chartW * frac;

      // Demand grows
      const dVal = demand * (0.85 + 0.15 * frac) * (1 + 0.2 * frac);
      // Supply grows slower
      const sVal = totalSupply * (0.9 + 0.1 * frac) * (1 + 0.05 * frac);

      demandPts.push({ x, y: yOf(dVal), value: dVal });
      supplyPts.push({ x, y: yOf(sVal), value: sVal });
    }

    // Animation progress
    const chartP = seg(t, D, 0.15, 0.55, easeInOutCubic);
    const visibleCount = Math.max(2, Math.ceil(nPts * chartP));
    const visSupply = supplyPts.slice(0, visibleCount);
    const visDemand = demandPts.slice(0, visibleCount);

    // Find crossover point (where demand crosses supply)
    let crossoverIdx = -1;
    for (let i = 0; i < nPts; i++) {
      if (demandPts[i].value > supplyPts[i].value) {
        crossoverIdx = i;
        break;
      }
    }

    // Draw supply line (green)
    ctx.save();
    ctx.beginPath();
    visSupply.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 5 * scale;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // Draw demand line (yellow/gold)
    ctx.save();
    ctx.beginPath();
    visDemand.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5 * scale;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale * pulse(t, 1.1, 0.5, 1);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();

    if (visibleCount > 3) {
      const dHead = visDemand[visDemand.length - 1];
      const sHead = visSupply[visSupply.length - 1];
      sparkAlong(ctx, visDemand[0].x, visDemand[0].y, dHead.x, dHead.y, t, accent, scale, 5);
      sparkAlong(ctx, visSupply[0].x, visSupply[0].y, sHead.x, sHead.y, t * 0.8, '#22c55e', scale, 3);
      drawSheen(ctx, left, top, chartW, chartH, t, 0.18);
    }

    // Shaded deficit gap between lines (after crossover)
    if (crossoverIdx > 0 && crossoverIdx < visibleCount) {
      const gapP = seg(t, D, 0.4, 0.3, easeOutCubic);
      if (gapP > 0) {
        ctx.save();
        ctx.globalAlpha = gapP * 0.5;
        ctx.beginPath();
        for (let i = crossoverIdx; i < visibleCount; i++) {
          const pt = demandPts[i];
          if (i === crossoverIdx) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        for (let i = visibleCount - 1; i >= crossoverIdx; i--) {
          ctx.lineTo(supplyPts[i].x, supplyPts[i].y);
        }
        ctx.closePath();
        const gapGrad = ctx.createLinearGradient(0, top, 0, bottom);
        gapGrad.addColorStop(0, withAlpha(accent, 0.45));
        gapGrad.addColorStop(1, withAlpha(accent, 0.08));
        ctx.fillStyle = gapGrad;
        ctx.fill();
        ctx.restore();

        // Deficit label
        const labelIdx = Math.min(crossoverIdx + Math.floor((visibleCount - crossoverIdx) / 2), visibleCount - 1);
        const labelX = demandPts[labelIdx].x;
        const labelY = (demandPts[labelIdx].y + supplyPts[labelIdx].y) / 2;

        ctx.save();
        ctx.globalAlpha = gapP;
        drawPill(ctx, `DEFICIT ${formatNumber(deficit, '-', 'M lbs', 0)}`, labelX, labelY + drift(t, 2 * scale, 0.8), {
          fontSize: 24 * scale,
          bg: withAlpha('#ef4444', 0.22 * pulse(t, 1.3, 0.7, 1)),
          color: '#ef4444',
          weight: 800,
          padX: 20 * scale,
          padY: 8 * scale
        });
        drawImpactRing(ctx, labelX, labelY, seg(t, D, 0.58, 0.16, easeOutCubic), '#ef4444', scale);
        ctx.restore();
      }
    }

    const lastDemand = visDemand[visDemand.length - 1] || demandPts[0];
    const lastSupply = visSupply[visSupply.length - 1] || supplyPts[0];

    [
      { pt: lastDemand, color: accent, label: 'DEMAND' },
      { pt: lastSupply, color: '#22c55e', label: 'SUPPLY' }
    ].forEach(({ pt, color, label }, i) => {
      ctx.save();
      popIn(ctx, chartP, 6 * scale);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 9 * scale * pulse(t, 1.3 + i * 0.2, 0.9, 1.12), 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      const ang = -Math.PI / 2 + drift(t, 0.16, 1.5, i);
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(ang);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -12 * scale);
      ctx.stroke();
      ctx.restore();

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 24 * scale);
      ctx.fillStyle = color;
      ctx.fillText(label, w * 0.98, pt.y + drift(t, 2 * scale, 0.7, i));
      ctx.restore();
    });

    // Legend + summary at bottom
    const summaryP = seg(t, D, 0.72, 0.22, easeOutCubic);
    if (summaryP > 0) {
      ctx.save();
      ctx.translate(w / 2, h * 0.92);
      const ss = slamScale(summaryP);
      ctx.scale(ss, ss);
      ctx.globalAlpha = summaryP * pulse(t, 0.9, 0.88, 1);
      const liveDef = deficitPct * (summaryP >= 1 ? pulse(t, 0.45, 0.997, 1.003) : 1);
      const summaryText = deficit > 0
        ? `⚠ STRUCTURAL DEFICIT: ${liveDef.toFixed(1)}% of demand unmet`
        : '✓ Supply currently meets demand';
      drawPill(ctx, summaryText, 0, 0, {
        fontSize: 26 * scale,
        bg: deficit > 0 ? withAlpha('#ef4444', 0.14) : withAlpha('#22c55e', 0.14),
        color: deficit > 0 ? '#ef4444' : '#22c55e',
        weight: 800,
        padX: 26 * scale,
        padY: 10 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   10. Gold vs Dollar Balance Scale
   ========================================================== */
export const GoldDollarScale = {
  id: 'gold-dollar-scale',
  name: 'Gold vs Dollar Scale',
  icon: '⚖️',
  category: 'Energy & Commodities',
  duration: 5,
  defaults: {
    goldPrice: 2340, dxy: 104.2, goldMove: 1.8, dxyMove: -0.4, realYield: 1.2, accent: '#f59e0b'
  },
  fields: [
    { key: 'goldPrice', label: 'Gold Spot $/oz',    type: 'number' },
    { key: 'dxy',       label: 'Dollar Index DXY',  type: 'number' },
    { key: 'goldMove',  label: 'Gold Daily Move %', type: 'number' },
    { key: 'dxyMove',   label: 'DXY Daily Move %',  type: 'number' },
    { key: 'realYield', label: 'Real Yield %',      type: 'number' },
    { key: 'accent',    label: 'Accent Color',      type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'SAFE HAVEN BALANCE', accent, scale, t, D, 'center');

    const goldPrice = Number(p.goldPrice || 0);
    const dxy = Number(p.dxy || 0);
    const goldMove = Number(p.goldMove || 0);
    const dxyMove = Number(p.dxyMove || 0);
    const realYield = Number(p.realYield || 0);

    // ---- Counters BELOW the heading (no title overlap) ----
    const countP = seg(t, D, 0.35, 0.35, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    setFont(ctx, 600, 22 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('GOLD / OZ', w * 0.26, h * 0.21);
    const gGrad = ctx.createLinearGradient(w * 0.26 - 90 * scale, 0, w * 0.26 + 90 * scale, 0);
    gGrad.addColorStop(0, '#d4a017'); gGrad.addColorStop(0.5, '#f5d442'); gGrad.addColorStop(1, '#d4a017');
    setFont(ctx, 800, 50 * scale);
    ctx.fillStyle = gGrad;
    ctx.shadowColor = '#f5d442'; ctx.shadowBlur = 14 * scale;
    ctx.fillText(formatNumber(goldPrice * countP, '$', '', 0), w * 0.26, h * 0.25);
    ctx.shadowBlur = 0;
    setFont(ctx, 800, 24 * scale);
    ctx.fillStyle = goldMove >= 0 ? '#22c55e' : '#ef4444';
    ctx.fillText(`${goldMove >= 0 ? '▲' : '▼'} ${Math.abs(goldMove).toFixed(1)}%`, w * 0.26, h * 0.29);

    setFont(ctx, 600, 22 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('DXY INDEX', w * 0.74, h * 0.21);
    setFont(ctx, 800, 50 * scale);
    ctx.fillStyle = '#38bdf8';
    ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 14 * scale;
    ctx.fillText(formatNumber(dxy * countP, '', '', 1), w * 0.74, h * 0.25);
    ctx.shadowBlur = 0;
    setFont(ctx, 800, 24 * scale);
    ctx.fillStyle = dxyMove >= 0 ? '#22c55e' : '#ef4444';
    ctx.fillText(`${dxyMove >= 0 ? '▲' : '▼'} ${Math.abs(dxyMove).toFixed(1)}%`, w * 0.74, h * 0.29);
    ctx.restore();

    // ---- Scale (gold-heavy => gold side goes DOWN) ----
    const netScore = goldMove + (-dxyMove);
    const maxTilt = 0.20;
    const tilt = clamp(netScore / 4, -1, 1) * maxTilt * seg(t, D, 0.2, 0.5, easeOutCubic);

    const pivotX = w / 2;
    const pivotY = h * 0.56;
    const beamLen = Math.min(w * 0.32, 500 * scale);

    const leftX = pivotX - Math.cos(tilt) * beamLen;
    const leftY = pivotY + Math.sin(tilt) * beamLen;   // gold DOWN when winning
    const rightX = pivotX + Math.cos(tilt) * beamLen;
    const rightY = pivotY - Math.sin(tilt) * beamLen;

    // Pedestal
    const pedP = seg(t, D, 0.1, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = pedP;
    ctx.beginPath();
    ctx.moveTo(pivotX - 110 * scale, h * 0.82);
    ctx.lineTo(pivotX + 110 * scale, h * 0.82);
    ctx.lineTo(pivotX + 70 * scale, pivotY + 20 * scale);
    ctx.lineTo(pivotX - 70 * scale, pivotY + 20 * scale);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    roundRect(ctx, pivotX - 10 * scale, pivotY - 10 * scale, 20 * scale, h * 0.82 - pivotY + 10 * scale, 6 * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.fill();
    ctx.restore();

    // Beam
    const beamP = seg(t, D, 0.15, 0.25, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = beamP;
    ctx.beginPath();
    ctx.moveTo(leftX, leftY);
    ctx.lineTo(rightX, rightY);
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 12 * scale;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // Pivot knob
    ctx.save();
    ctx.globalAlpha = beamP;
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, 18 * scale, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.restore();

    // Pans (strings attach AT the beam end — no detachment)
    function drawPan(x, y, label, sub, color, value) {
      const panP = seg(t, D, 0.3, 0.25, easeOutCubic);
      const drop = 80 * scale;
      const panW = 160 * scale;
      const panY = y + drop;

      ctx.save();
      ctx.globalAlpha = beamP * panP;

      // Strings from suspension point to rim
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - panW * 0.45, panY);
      ctx.moveTo(x, y);
      ctx.lineTo(x + panW * 0.45, panY);
      ctx.stroke();

      // Pan
      ctx.beginPath();
      ctx.ellipse(x, panY, panW / 2, 14 * scale, 0, 0, Math.PI);
      ctx.fillStyle = withAlpha(color, 0.25);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();

      // Content
      ctx.beginPath();
      ctx.ellipse(x, panY - 6 * scale, panW * 0.32, 14 * scale, 0, 0, 2 * Math.PI);
      ctx.fillStyle = withAlpha(color, 0.4);
      ctx.fill();

      // Labels
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 28 * scale);
      ctx.fillStyle = color;
      ctx.fillText(label, x, panY + 40 * scale);
      setFont(ctx, 600, 22 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(sub, x, panY + 68 * scale);
      setFont(ctx, 800, 32 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(value, x, panY + 102 * scale);

      ctx.restore();
    }

    drawPan(leftX, leftY, 'GOLD', 'XAU/USD', '#f59e0b', formatNumber(goldPrice, '$', '', 0));
    drawPan(rightX, rightY, 'DOLLAR', 'DXY', '#38bdf8', formatNumber(dxy, '', '', 1));

    // Verdict
    const bottomP = seg(t, D, 0.65, 0.25, easeOutCubic);
    if (bottomP > 0) {
      const goldWins = netScore > 0;
      ctx.save();
      ctx.globalAlpha = bottomP;
      drawPill(ctx,
        `REAL YIELD ${realYield.toFixed(1)}%  •  ${goldWins ? '🥇 GOLD DOMINANT' : '💵 DOLLAR STRONG'}`,
        w / 2, h * 0.94, {
          fontSize: 24 * scale,
          bg: goldWins ? withAlpha('#f59e0b', 0.14) : withAlpha('#38bdf8', 0.14),
          color: goldWins ? '#f59e0b' : '#38bdf8',
          weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   11. Strategic Petroleum Reserve Gauge
   ========================================================== */
export const SPRGauge = {
  id: 'spr-gauge',
  name: 'US SPR Capacity',
  icon: '🏗️',
  category: 'Macro Policy',
  duration: 5,
  defaults: {
    currentSPR: 347,
    maxCapacity: 714,
    histAvg: 600,
    accent: '#ef4444'
  },
  fields: [
    { key: 'currentSPR',  label: 'Current SPR (M bbls)',  type: 'number' },
    { key: 'maxCapacity', label: 'Max Capacity (M bbls)', type: 'number' },
    { key: 'histAvg',     label: '40yr Avg (M bbls)',     type: 'number' },
    { key: 'accent',      label: 'Accent Color',          type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    // Local auto-fit helper (no extra imports needed)
    const fit = (weight, size, text, maxW) => {
      setFont(ctx, weight, size);
      const tw = ctx.measureText(text).width;
      if (tw > maxW && tw > 0) setFont(ctx, weight, Math.max(12, size * (maxW / tw)));
    };

    drawHeading(ctx, w, h, 'US STRATEGIC PETROLEUM RESERVE', accent, scale, t, D, 'left');

    const current = Number(p.currentSPR || 0);
    const maxCap = Math.max(Number(p.maxCapacity || 714), 1);
    const histAvg = Number(p.histAvg || 600);
    const fillFrac = clamp(current / maxCap, 0, 1);
    const histFrac = clamp(histAvg / maxCap, 0, 1);
    const belowAvg = current < histAvg;
    const statusColor = belowAvg ? '#ef4444' : '#22c55e';

    /* ===== Salt cavern ===== */
    const cavW = Math.min(w * 0.44, 620 * scale);
    const cavH = h * 0.42;
    const cavX = (w - cavW) / 2 - w * 0.06;
    const cavY = h * 0.26;
    const cornerR = 40 * scale;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cavX, cavY);
    ctx.lineTo(cavX, cavY + cavH - cornerR);
    ctx.quadraticCurveTo(cavX, cavY + cavH, cavX + cornerR, cavY + cavH);
    ctx.lineTo(cavX + cavW - cornerR, cavY + cavH);
    ctx.quadraticCurveTo(cavX + cavW, cavY + cavH, cavX + cavW, cavY + cavH - cornerR);
    ctx.lineTo(cavX + cavW, cavY);
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 4 * scale;
    ctx.stroke();

    // Fluid fill
    const fillP = seg(t, D, 0.15, 0.5, easeInOutCubic);
    const animatedFill = fillFrac * fillP;
    const fillH = cavH * animatedFill;
    const fillY = cavY + cavH - fillH;

    if (animatedFill > 0.001) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(cavX + 2 * scale, fillY, cavW - 4 * scale, fillH);
      ctx.clip();

      const oilGrad = ctx.createLinearGradient(0, fillY, 0, cavY + cavH);
      oilGrad.addColorStop(0, '#1a1a2e');
      oilGrad.addColorStop(1, '#050508');
      ctx.fillStyle = oilGrad;
      ctx.fillRect(cavX, fillY, cavW, fillH);

      ctx.fillStyle = withAlpha(accent, 0.15);
      ctx.fillRect(cavX, fillY, cavW, 4 * scale);

      // Red warning stripes when below historical average
      if (belowAvg) {
        ctx.strokeStyle = 'rgba(239,68,68,0.12)';
        ctx.lineWidth = 8 * scale;
        for (let sx = cavX - cavH; sx < cavX + cavW + cavH; sx += 30 * scale) {
          ctx.beginPath();
          ctx.moveTo(sx, cavY + cavH);
          ctx.lineTo(sx + cavH, cavY);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Surface wave
      ctx.beginPath();
      ctx.moveTo(cavX, fillY);
      for (let x = 0; x <= cavW; x += 6 * scale) {
        ctx.lineTo(cavX + x, fillY + Math.sin((x / cavW) * Math.PI * 6 + t * 2.5) * 3 * scale);
      }
      ctx.strokeStyle = withAlpha(accent, 0.5);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
    }
    ctx.restore();

    /* ===== MAX capacity line ===== */
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.setLineDash([4 * scale, 6 * scale]);
    ctx.lineWidth = 1.5 * scale;
    ctx.beginPath();
    ctx.moveTo(cavX - 40 * scale, cavY);
    ctx.lineTo(cavX + cavW + 40 * scale, cavY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 500, 20 * scale);
    ctx.fillStyle = '#64748b';
    ctx.fillText('MAX ' + maxCap + 'M', cavX + cavW + 50 * scale, cavY);
    ctx.restore();

    /* ===== 40-yr average line ===== */
    const avgY = cavY + cavH * (1 - histFrac);
    const avgP = seg(t, D, 0.4, 0.25, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = avgP;
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.setLineDash([6 * scale, 8 * scale]);
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(cavX - 40 * scale, avgY);
    ctx.lineTo(cavX + cavW + 40 * scale, avgY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 600, 20 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('40-YR AVG ' + histAvg + 'M', cavX + cavW + 50 * scale, avgY);
    ctx.restore();

    /* ===== Big % readout (right side, clear zone) ===== */
    const levelP = seg(t, D, 0.3, 0.3, easeOutExpo);
    const pctX = w * 0.76;
    const pctY = h * 0.56;

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 110 * scale);
    ctx.fillStyle = statusColor;
    ctx.shadowColor = statusColor;
    ctx.shadowBlur = 24 * scale;
    ctx.fillText(Math.round(fillFrac * 100 * levelP) + '%', pctX, pctY);
    ctx.shadowBlur = 0;

    setFont(ctx, 600, 26 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('CAPACITY FULL', pctX, pctY + 62 * scale);

    const statusP = seg(t, D, 0.55, 0.2, easeOutCubic);
    ctx.globalAlpha = statusP;
    drawPill(ctx, belowAvg ? '⚠ BELOW HISTORICAL AVG' : '✓ NORMAL LEVELS', pctX, pctY + 120 * scale, {
      fontSize: 22 * scale,
      bg: withAlpha(statusColor, 0.16),
      color: statusColor,
      weight: 800,
      padX: 20 * scale,
      padY: 8 * scale
    });
    ctx.restore();

    /* ===== Bottom metric cards ===== */
    const bottomP = seg(t, D, 0.6, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = bottomP;

    const cards = [
      { label: 'CURRENT LEVEL', value: current + 'M bbls',        color: statusColor },
      { label: 'MAX CAPACITY',  value: maxCap + 'M bbls',         color: '#94a3b8' },
      { label: '40-YR AVERAGE', value: histAvg + 'M bbls',        color: '#f59e0b' },
      { label: 'HEADROOM',      value: (maxCap - current) + 'M bbls', color: accent }
    ];
    const cardGap = 20 * scale;
    const cardW = (w * 0.88 - cardGap * 3) / 4;
    const cardH = 96 * scale;
    const cardY = h * 0.78;

    cards.forEach((c, i) => {
      const cx = w * 0.06 + i * (cardW + cardGap);
      drawPanel(ctx, cx, cardY, cardW, cardH, 14, scale);

      ctx.fillStyle = c.color;
      roundRect(ctx, cx, cardY, 6 * scale, cardH, 3 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 18 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(c.label, cx + 22 * scale, cardY + 34 * scale);

      fit(800, 30 * scale, c.value, cardW - 44 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(c.value, cx + 22 * scale, cardY + cardH - 24 * scale);
    });
    ctx.restore();
  }
};

/* ==========================================================
   12. Clean Energy Power Density (Capacity Factor)
   ========================================================== */
export const CleanEnergyDensity = {
  id: 'clean-energy-density',
  name: 'Energy Capacity Factor',
  icon: '⚡',
  category: 'Energy & Commodities',
  duration: 5,
  defaults: {
    nuclear: 92.5,
    gas: 56,
    wind: 35,
    solar: 24,
    powerOutput: 1400,
    context: 'AI Data Center Demand',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'nuclear',     label: 'Nuclear Uptime %',    type: 'number' },
    { key: 'gas',         label: 'Natural Gas %',       type: 'number' },
    { key: 'wind',        label: 'Wind %',              type: 'number' },
    { key: 'solar',       label: 'Solar %',             type: 'number' },
    { key: 'powerOutput', label: 'Plant Output (MW)',   type: 'number' },
    { key: 'context',     label: 'Context Label',       type: 'text' },
    { key: 'accent',      label: 'Accent Color',        type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'BASELOAD POWER COMPARISON', accent, scale, t, D, 'left');

    // Context + output badges
    const ctxP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = ctxP;
    drawPill(ctx, p.context || 'AI Data Center Demand', w * 0.34, h * 0.22, {
      fontSize: 24 * scale,
      bg: 'rgba(255,255,255,0.06)',
      color: '#94a3b8',
      weight: 700,
      padX: 20 * scale,
      padY: 8 * scale
    });
    drawPill(ctx, `${formatNumber(p.powerOutput, '', ' MW', 0)} PLANT`, w * 0.62, h * 0.22, {
      fontSize: 24 * scale,
      bg: withAlpha(accent, 0.14),
      color: accent,
      weight: 800,
      padX: 20 * scale,
      padY: 8 * scale
    });
    ctx.restore();

    /* ===== Horizontal capacity factor bars ===== */
    const sources = [
      { label: 'Nuclear',      value: Number(p.nuclear || 0), color: '#f59e0b', icon: '☢️', baseload: true  },
      { label: 'Natural Gas',  value: Number(p.gas     || 0), color: '#94a3b8', icon: '🔥', baseload: false },
      { label: 'Wind',         value: Number(p.wind    || 0), color: '#38bdf8', icon: '💨', baseload: false },
      { label: 'Solar',        value: Number(p.solar   || 0), color: '#facc15', icon: '☀️', baseload: false }
    ];

    const barX = w * 0.24;
    const barMaxW = w * 0.56;
    const barH = 68 * scale;
    const rowGap = 30 * scale;
    const startY = h * 0.34;

    sources.forEach((src, i) => {
      const y = startY + i * (barH + rowGap);
      const delay = 0.15 + i * 0.12;
      const barP = seg(t, D, delay, 0.35, easeOutCubic);
      const countP = seg(t, D, delay + 0.1, 0.35, easeOutExpo);
      const animatedValue = src.value * countP;
      const barW = (src.value / 100) * barMaxW * barP;

      ctx.save();
      popIn(ctx, barP, 12 * scale);

      // Label on left
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 30 * scale);
      ctx.fillStyle = src.color;
      ctx.fillText(src.label, barX - 24 * scale, y + barH / 2);

      // Track
      roundRect(ctx, barX, y, barMaxW, barH, 14 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fill();

      // Fill
      if (barW > 0) {
        const grad = ctx.createLinearGradient(barX, y, barX + barW, y);
        grad.addColorStop(0, withAlpha(src.color, 0.7));
        grad.addColorStop(1, src.color);
        roundRect(ctx, barX, y, barW, barH, 14 * scale);
        ctx.fillStyle = grad;

        // Glow for nuclear (baseload winner)
        if (src.baseload) {
          ctx.shadowColor = src.color;
          ctx.shadowBlur = 20 * scale * pulse(t, 1.15, 0.5, 1);
        }
        ctx.fill();
        ctx.shadowBlur = 0;
        drawSheen(ctx, barX, y, barW, barH, t + i * 0.2, 0.34);
        sparkAlong(ctx, barX + 8 * scale, y + barH / 2, barX + barW - 8 * scale, y + barH / 2, t + i, '#ffffff', scale, 3);

        // Shimmer highlight
        ctx.fillStyle = withAlpha('#ffffff', 0.1);
        roundRect(ctx, barX, y, barW, barH * 0.35, 14 * scale);
        ctx.fill();
      }

      // Percentage inside bar
      const liveVal = animatedValue * (countP >= 1 ? pulse(t, 0.45, 0.997, 1.003) : 1);
      if (barW > 90 * scale) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, 30 * scale);
        ctx.fillStyle = '#050a12';
        ctx.fillText(liveVal.toFixed(1) + '%', barX + barW / 2, y + barH / 2);
      } else {
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, 30 * scale);
        ctx.fillStyle = src.color;
        ctx.fillText(liveVal.toFixed(1) + '%', barX + barW + 18 * scale, y + barH / 2);
      }

      // Right tag column — same X for every row
      const tagX = barX + barMaxW + 30 * scale;
      if (src.baseload) {
        const badgeP = seg(t, D, delay + 0.3, 0.2, easeOutCubic);
        ctx.globalAlpha = barP * badgeP;
        const bText = '24/7 BASELOAD';
        setFont(ctx, 800, 20 * scale);
        const bW = ctx.measureText(bText).width;
        const padX = 14 * scale, padY = 6 * scale;
        const pH = 20 * scale * 1.25 + padY * 2;
        roundRect(ctx, tagX, y + barH / 2 - pH / 2, bW + padX * 2, pH, pH / 2);
        ctx.fillStyle = withAlpha(src.color, 0.18);
        ctx.fill();
        ctx.fillStyle = src.color;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(bText, tagX + padX, y + barH / 2);
      } else {
        const tagP = seg(t, D, delay + 0.3, 0.2, easeOutCubic);
        ctx.globalAlpha = barP * tagP;
        setFont(ctx, 600, 20 * scale);
        ctx.fillStyle = '#64748b';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('INTERMITTENT', tagX, y + barH / 2);
      }

      ctx.restore();
      if (src.baseload) {
        drawImpactRing(ctx, barX + barW, y + barH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), src.color, scale);
      }
    });

    /* ===== Summary verdict ===== */
    const summaryP = seg(t, D, 0.75, 0.2, easeOutCubic);
    if (summaryP > 0) {
      const nuclearVal = Number(p.nuclear || 0);
      const solarVal = Number(p.solar || 0);
      const multiplier = solarVal > 0 ? (nuclearVal / solarVal).toFixed(1) : '∞';

      ctx.save();
      ctx.translate(w / 2, h * 0.90 + drift(t, 2 * scale, 0.6));
      const ss = slamScale(summaryP);
      ctx.scale(ss, ss);
      ctx.globalAlpha = summaryP * pulse(t, 0.85, 0.88, 1);
      drawPill(ctx,
        `☢️ NUCLEAR DELIVERS ${multiplier}× MORE RELIABLE POWER THAN SOLAR`,
        0, 0,
        {
          fontSize: 26 * scale,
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
