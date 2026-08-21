/* ============================================
   macro-kinetic.js — Suite E3 (20 templates)
   Macroeconomics & Sovereign Debt (15)
   + High-Impact Kinetic Slams (5)
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawGrowLine, drawSheen,
  drawMotionBlurText, easeInCubic, easeOutQuart
} from '../engine/renderer.js';

function wrapText(ctx, text, maxW) {
  const words = String(text).split(' ');
  const lines = [];
  let cur = '';
  words.forEach(w => {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; }
    else cur = test;
  });
  if (cur) lines.push(cur);
  return lines.slice(0, 5);
}

/* ==========================================================
   1. DEBT-TO-GDP COMPOUNDER
   ========================================================== */
export const DebtToGdpCompounder = {
  id: 'debt-to-gdp-compounder',
  name: 'Debt-to-GDP Compounder',
  icon: '📈',
  category: 'Macro & Sovereign Debt',
  duration: 6,
  defaults: { threshold: 130, accent: '#ef4444' },
  fields: [
    { key: 'threshold', label: 'Danger Threshold %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'DEBT-TO-GDP — THE EXPONENTIAL TRAP', accent, scale, t, D, 'center');

    const thr = Number(p.threshold || 130);
    const nYears = 8;
    const startRatio = Math.min(82, thr * 0.62);
    const endRatio = thr * 1.18;
    const gdpCol = '#22c55e';
    const floorY = h * 0.78;
    const maxH = h * 0.46;
    const gdpX = w * 0.22;
    const debtX = w * 0.74;
    const colW = Math.min(100 * scale, w * 0.18);
    const gdpMaxH = maxH * 0.52;
    const debtMaxH = maxH * 0.96;
    const depth = 14 * scale;

    const growth = 1.22;
    const rawH = [];
    let rawSum = 0;
    for (let i = 0; i < nYears; i++) {
      const rh = Math.pow(growth, i);
      rawH.push(rh);
      rawSum += rh;
    }
    const blocks = [];
    let acc = 0;
    for (let i = 0; i < nYears; i++) {
      const bh = Math.max(10 * scale, (rawH[i] / rawSum) * debtMaxH);
      blocks.push({ i, h: bh, y: floorY - acc - bh });
      acc += bh;
    }

    const thrY = floorY - (thr / endRatio) * debtMaxH;
    const rP = seg(t, D, 0.14, 0.52, easeOutExpo);
    const shownRatio = lerp(startRatio, endRatio, rP);
    const gP = seg(t, D, 0.10, 0.50, easeOutCubic);
    const gdpH = Math.max(10 * scale, gdpMaxH * gP);

    const flP = seg(t, D, 0.06, 0.16, easeOutCubic);
    if (flP > 0) {
      ctx.save();
      ctx.globalAlpha = flP * 0.85;
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.08, floorY);
      ctx.lineTo(w * 0.92, floorY);
      ctx.stroke();
      ctx.setLineDash([5 * scale, 5 * scale]);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1 * scale;
      for (let k = 1; k <= 4; k++) {
        const y = floorY - maxH * (k / 4);
        ctx.beginPath();
        ctx.moveTo(w * 0.10, y);
        ctx.lineTo(w * 0.90, y);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.restore();
    }

    const drawColumn = (x, y, bw, bh, col, shineT, windows) => {
      ctx.beginPath();
      ctx.moveTo(x + bw, y);
      ctx.lineTo(x + bw + depth, y - depth * 0.55);
      ctx.lineTo(x + bw + depth, y + bh - depth * 0.55);
      ctx.lineTo(x + bw, y + bh);
      ctx.closePath();
      ctx.fillStyle = withAlpha(col, 0.32);
      ctx.fill();
      roundRect(ctx, x, y, bw, bh, 4 * scale);
      ctx.fillStyle = withAlpha(col, 0.58);
      ctx.fill();
      ctx.save();
      roundRect(ctx, x, y, bw, bh, 4 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, bw, bh, shineT, 0.34);
      if (windows) {
        ctx.fillStyle = 'rgba(15,23,42,0.42)';
        for (let wy = y + 10 * scale; wy < y + bh - 8 * scale; wy += 14 * scale) {
          for (let wx = x + 10 * scale; wx < x + bw - 8 * scale; wx += 16 * scale) {
            roundRect(ctx, wx, wy, 7 * scale, 8 * scale, 1 * scale);
            ctx.fill();
          }
        }
      }
      ctx.restore();
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + bw, y);
      ctx.lineTo(x + bw + depth, y - depth * 0.55);
      ctx.lineTo(x + depth, y - depth * 0.55);
      ctx.closePath();
      ctx.fillStyle = withAlpha('#ffffff', 0.16);
      ctx.fill();
      ctx.strokeStyle = withAlpha(col, 0.85);
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
    };

    if (gP > 0) {
      const gy = floorY - gdpH;
      ctx.save();
      ctx.globalAlpha = Math.min(1, gP * 1.25);
      ctx.translate(gdpX, gy + gdpH / 2);
      ctx.scale(slamScale(Math.min(1, gP * 1.1)), slamScale(Math.min(1, gP * 1.1)));
      ctx.translate(-gdpX, -(gy + gdpH / 2));
      drawColumn(gdpX - colW / 2, gy + drift(t, 2 * scale, 0.55, 0.2), colW, gdpH, gdpCol, t, true);
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = gP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 18 * scale);
      ctx.fillStyle = gdpCol;
      ctx.fillText(`GDP ${Math.round(lerp(100, 118, gP))}`, gdpX, gy - 18 * scale);
      setFont(ctx, 700, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('LINEAR', gdpX, floorY + 22 * scale);
      ctx.restore();
    }

    const thrP = seg(t, D, 0.22, 0.18, easeOutCubic);
    if (thrP > 0) {
      ctx.save();
      ctx.globalAlpha = thrP * 0.9;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2 * scale;
      ctx.setLineDash([8 * scale, 6 * scale]);
      ctx.lineDashOffset = -t * 22 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.10, thrY);
      ctx.lineTo(w * 0.90, thrY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`${thr}% DANGER`, w * 0.10, thrY - 8 * scale);
      ctx.restore();
    }

    let crossIdx = nYears - 1;
    let cumH = 0;
    const thrH = (thr / endRatio) * debtMaxH;
    for (let i = 0; i < nYears; i++) {
      cumH += blocks[i].h;
      if (cumH >= thrH) { crossIdx = i; break; }
    }

    const blkW0 = colW * 0.78;
    blocks.forEach((b, i) => {
      const delay = 0.12 + i * 0.07;
      const bP = seg(t, D, delay, 0.16, easeOutBack);
      if (bP <= 0) return;
      const bw = blkW0 + i * 3.5 * scale;
      const isCross = i === crossIdx;
      const breath = isCross && bP > 0.9 ? pulse(t, 0.9, 0.96, 1.06) : 1;
      const y = b.y + drift(t, 2.2 * scale, 0.7, i * 0.4) * bP;

      ctx.save();
      ctx.globalAlpha = Math.min(1, bP * 1.3);
      ctx.translate(debtX, y + b.h / 2);
      ctx.scale(slamScale(bP) * breath, slamScale(bP) * breath);
      ctx.translate(-debtX, -(y + b.h / 2));
      drawColumn(debtX - bw / 2, y, bw, b.h, accent, t + i * 0.35, false);
      if (b.h > 18 * scale) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, Math.min(14 * scale, b.h * 0.55));
        ctx.fillStyle = '#ffffff';
        ctx.fillText(`Y${i + 1}`, debtX, y + b.h / 2);
      }
      ctx.restore();
    });

    ctx.save();
    ctx.globalAlpha = Math.min(1, rP * 1.2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('DEBT / GDP', w / 2, h * 0.30);
    setFont(ctx, 900, 64 * scale);
    ctx.fillStyle = shownRatio >= thr ? accent : '#ffffff';
    ctx.shadowColor = shownRatio >= thr ? accent : 'transparent';
    ctx.shadowBlur = shownRatio >= thr ? 16 * scale * pulse(t, 0.85, 0.55, 1) : 0;
    ctx.fillText(`${shownRatio.toFixed(0)}%`, w / 2, h * 0.40);
    ctx.shadowBlur = 0;
    setFont(ctx, 800, 14 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('COMPOUND', debtX, floorY + 22 * scale);
    ctx.restore();

    const slamP = seg(t, D, 0.56, 0.14, easeOutCubic);
    if (slamP > 0) {
      const focal = blocks[crossIdx];
      drawImpactRing(ctx, debtX, focal.y + focal.h / 2, slamP, accent, scale);
    }

    const vP = seg(t, D, 0.74, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      ctx.translate(w / 2, h * 0.92);
      const s = slamScale(vP);
      ctx.scale(s, s);
      drawPill(ctx, 'DEBT GROWS FASTER THAN GDP — TRAP SEALED', 0, 0, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   2. QUANTITATIVE TIGHTENING CLOCK
   ========================================================== */
export const QuantitativeTighteningClock = {
  id: 'quantitative-tightening-clock',
  name: 'QT Balance Sheet Clock',
  icon: '🕐',
  category: 'Macro & Sovereign Debt',
  duration: 6,
  defaults: { startBS: 8.9, rate: 95, accent: '#38bdf8' },
  fields: [
    { key: 'startBS', label: 'Start Balance Sheet ($T)', type: 'number' },
    { key: 'rate', label: 'Monthly Runoff ($B)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'QUANTITATIVE TIGHTENING — BALANCE SHRINK', accent, scale, t, D, 'center');

    const startBS = Number(p.startBS || 8.9);
    const rate = Number(p.rate || 95);
    const months = 12;
    const removed = rate * months / 1000;
    const cx = w / 2, cy = h * 0.50;
    const R = Math.min(w * 0.28, h * 0.22, 240 * scale);
    const clockP = seg(t, D, 0.08, 0.18, easeOutBack);
    const drainP = seg(t, D, 0.18, 0.52, easeInOutCubic);
    const currentBS = startBS - removed * drainP;
    const monthsElapsed = months * drainP;
    const fill = lerp(0.90, 0.28, drainP);

    if (clockP > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, clockP * 1.3);
      ctx.translate(cx, cy + drift(t, 3 * scale, 0.45, 0.1));
      const ss = slamScale(clockP);
      ctx.scale(ss, ss);

      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(8,15,30,0.92)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.85);
      ctx.lineWidth = 6 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.88, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.82, 0, Math.PI * 2);
      ctx.clip();
      const levelY = R * 0.82 - fill * R * 1.64;
      ctx.beginPath();
      ctx.moveTo(-R, levelY);
      for (let i = 0; i <= 24; i++) {
        const x = lerp(-R, R, i / 24);
        ctx.lineTo(x, levelY + Math.sin(x * 0.045 + t * 3.4) * 5 * scale);
      }
      ctx.lineTo(R, R);
      ctx.lineTo(-R, R);
      ctx.closePath();
      const lg = ctx.createLinearGradient(0, levelY, 0, R);
      lg.addColorStop(0, withAlpha(accent, 0.55));
      lg.addColorStop(1, withAlpha(accent, 0.18));
      ctx.fillStyle = lg;
      ctx.fill();
      drawSheen(ctx, -R, -R, R * 2, R * 2, t, 0.28);
      ctx.restore();

      for (let i = 0; i < months; i++) {
        const a = -Math.PI / 2 + (i / months) * Math.PI * 2;
        const inner = i % 3 === 0 ? R * 0.72 : R * 0.78;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
        ctx.lineTo(Math.cos(a) * R * 0.84, Math.sin(a) * R * 0.84);
        ctx.strokeStyle = i <= monthsElapsed ? accent : 'rgba(255,255,255,0.28)';
        ctx.lineWidth = (i % 3 === 0 ? 3 : 1.5) * scale;
        ctx.stroke();
      }

      const handA = -Math.PI / 2 + (monthsElapsed / months) * Math.PI * 2;
      ctx.save();
      ctx.rotate(handA);
      ctx.beginPath();
      ctx.moveTo(0, 12 * scale);
      ctx.lineTo(0, -R * 0.62);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3.5 * scale;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 8 * scale);
      ctx.lineTo(0, -R * 0.42);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(0, 0, 8 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.globalAlpha = clockP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 36 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale * pulse(t, 0.7, 0.5, 1);
    ctx.fillText(`$${currentBS.toFixed(1)}T`, cx, cy + drift(t, 2 * scale, 0.6, 0.4));
    ctx.shadowBlur = 0;
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('BALANCE SHEET', cx, cy + 28 * scale);
    ctx.restore();

    if (drainP > 0) {
      for (let i = 0; i < 9; i++) {
        const u = (t * 0.42 + i * 0.11) % 1;
        const dx = cx + Math.sin(i * 1.7 + t * 0.8) * 18 * scale;
        const dy = cy + R * 0.92 + u * h * 0.12;
        ctx.save();
        ctx.globalAlpha = (1 - u) * 0.55 * drainP;
        ctx.beginPath();
        ctx.ellipse(dx, dy, 4.5 * scale, 7 * scale, 0, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.restore();
      }
    }

    const mP = seg(t, D, 0.28, 0.20, easeOutCubic);
    if (mP > 0) {
      ctx.save();
      ctx.globalAlpha = mP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 16 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(`−$${rate}B / MONTH`, cx, cy + R + 36 * scale);
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`${monthsElapsed.toFixed(0)} / ${months} MONTHS  ·  NO REINVESTMENT`, cx, cy + R + 58 * scale);
      ctx.restore();
    }

    const slamP = seg(t, D, 0.56, 0.14, easeOutCubic);
    drawImpactRing(ctx, cx, cy, slamP, accent, scale);

    const vP = seg(t, D, 0.74, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      ctx.translate(cx, h * 0.92);
      const s = slamScale(vP);
      ctx.scale(s, s);
      drawPill(ctx, `${months} MONTHS: −$${removed.toFixed(1)}T LIQUIDITY REMOVED`, 0, 0, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   3. PETRODOLLAR RECYCLING LOOP
   ========================================================== */
export const PetrodollarRecyclingLoop = {
  id: 'petrodollar-recycling-loop',
  name: 'Petrodollar Recycling Loop',
  icon: '🛢️',
  category: 'Macro & Sovereign Debt',
  duration: 6,
  defaults: { accent: '#22c55e' },
  fields: [{ key: 'accent', label: 'Accent Color', type: 'color' }],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'PETRODOLLAR RECYCLING — THE LOOP', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.52;
    const R = Math.min(w, h) * 0.22;

    const nodes = [
      { label: '🛢️ OIL\nSOLD IN USD', ang: -Math.PI / 2 },
      { label: '💵 USD\nSURPLUS', ang: 0 },
      { label: '🏦 REINVESTED\nIN TREASURIES', ang: Math.PI / 2 },
      { label: '🇺🇸 FUNDS US\nDEFICIT', ang: Math.PI }
    ];

    const trP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = trP * 0.3;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3 * scale;
    ctx.setLineDash([10 * scale, 8 * scale]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    nodes.forEach((n, i) => {
      const delay = 0.15 + i * 0.1;
      const nP = seg(t, D, delay, 0.2, easeOutBack);
      if (nP <= 0) return;
      const nx = cx + Math.cos(n.ang) * R;
      const ny = cy + Math.sin(n.ang) * R;

      ctx.save();
      ctx.globalAlpha = nP;
      ctx.beginPath();
      ctx.arc(nx, ny, 42 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15,23,42,0.9)';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#ffffff';
      n.label.split('\n').forEach((ln, li) => ctx.fillText(ln, nx, ny - 7 * scale + li * 15 * scale));
      ctx.restore();
    });

    // Orbiting dollar
    const orbAng = (t * 0.4) % (Math.PI * 2);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx + Math.cos(orbAng) * R, cy + Math.sin(orbAng) * R, 10 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 15 * scale;
    ctx.fill();
    ctx.restore();

    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, '🔄 OIL → DOLLARS → TREASURIES → US DEFICIT FUNDED', cx, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   4. TAYLOR RULE GAUGE
   ========================================================== */
export const TaylorRuleGauge = {
  id: 'taylor-rule-gauge',
  name: 'Taylor Rule Gauge',
  icon: '🎯',
  category: 'Macro & Sovereign Debt',
  duration: 5,
  defaults: { actual: 5.25, taylor: 6.8, accent: '#f59e0b' },
  fields: [
    { key: 'actual', label: 'Actual Fed Funds Rate %', type: 'number' },
    { key: 'taylor', label: 'Taylor Rule Target %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'TAYLOR RULE — BEHIND THE CURVE?', accent, scale, t, D, 'center');

    const actual = Number(p.actual || 5.25);
    const taylor = Number(p.taylor || 6.8);
    const behind = taylor > actual;
    const cx = w / 2, cy = h * 0.55;
    const R = Math.min(w, h) * 0.24;

    const nP = seg(t, D, 0.2, 0.5, easeOutBack);
    const maxRate = 10;

    // Gauge arc
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, Math.PI, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 30 * scale;
    ctx.stroke();
    ctx.restore();

    // Actual needle
    const actualAng = Math.PI + (actual / maxRate) * Math.PI;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(actualAng * nP);
    ctx.beginPath();
    ctx.moveTo(-10 * scale, 0);
    ctx.lineTo(0, -6 * scale);
    ctx.lineTo(R - 40 * scale, 0);
    ctx.lineTo(0, 6 * scale);
    ctx.closePath();
    ctx.fillStyle = '#38bdf8';
    ctx.fill();
    ctx.restore();

    // Taylor target marker
    const taylorAng = Math.PI + (taylor / maxRate) * Math.PI;
    const tP = seg(t, D, 0.5, 0.2, easeOutBack);
    if (tP > 0) {
      ctx.save();
      ctx.globalAlpha = tP;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(taylorAng) * (R - 25 * scale), cy + Math.sin(taylorAng) * (R - 25 * scale));
      ctx.lineTo(cx + Math.cos(taylorAng) * (R + 25 * scale), cy + Math.sin(taylorAng) * (R + 25 * scale));
      ctx.stroke();
      ctx.textAlign = 'center';
      setFont(ctx, 800, 16 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(`TAYLOR: ${taylor}%`, cx + Math.cos(taylorAng) * (R + 45 * scale), cy + Math.sin(taylorAng) * (R + 45 * scale));
      ctx.restore();
    }

    const cP = seg(t, D, 0.4, 0.3, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    setFont(ctx, 900, 48 * scale);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`${(actual * cP).toFixed(2)}%`, cx, cy + 50 * scale);
    setFont(ctx, 700, 18 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('ACTUAL FED FUNDS', cx, cy + 80 * scale);
    ctx.restore();

    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      const gap = (taylor - actual).toFixed(1);
      drawPill(ctx, behind ? `⚠ BEHIND THE CURVE BY ${gap}%` : '✓ AHEAD OF CURVE', cx, h * 0.92, {
        fontSize: 22 * scale, bg: withAlpha(behind ? '#ef4444' : '#22c55e', 0.16), color: behind ? '#ef4444' : '#22c55e',
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   5. INFLATION COMPONENTS BASKET
   ========================================================== */
export const InflationComponentsBasket = {
  id: 'inflation-components-basket',
  name: 'Inflation Components Basket',
  icon: '🧺',
  category: 'Macro & Sovereign Debt',
  duration: 6,
  defaults: { components: 'Shelter|+2.4\nFood|+0.8\nEnergy|-0.3\nUsed Cars|-0.5\nSupercore|+1.2', accent: '#f59e0b' },
  fields: [
    { key: 'components', label: 'Components (Name|Contribution)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'CPI BREAKDOWN — WHAT\'S DRIVING INFLATION', accent, scale, t, D, 'center');

    const items = parseLines(p.components).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { name: a[0] || '', val: parseFloat(a[1]) || 0 };
    }).slice(0, 5);
    const n = items.length;
    const maxAbs = Math.max(3, ...items.map(it => Math.abs(it.val)));
    const maxPosIdx = items.reduce((best, it, i) => (it.val > (items[best] ? items[best].val : -Infinity) ? i : best), 0);

    const zeroX = w * 0.46;
    const barMaxW = w * 0.26;
    const startY = h * 0.28;
    const rowH = n ? Math.min(h * 0.11, h * 0.50 / n) : h * 0.11;

    // Faint shopping-basket wireframe behind the diverging bars
    const bskP = seg(t, D, 0.05, 0.22, easeOutCubic);
    if (bskP > 0) {
      ctx.save();
      ctx.globalAlpha = bskP * 0.20;
      const bx = w * 0.50, by = h * 0.56;
      const bw = w * 0.46, bh = h * 0.42;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.moveTo(bx - bw * 0.42, by - bh * 0.32);
      ctx.lineTo(bx + bw * 0.42, by - bh * 0.32);
      ctx.lineTo(bx + bw * 0.30, by + bh * 0.44);
      ctx.lineTo(bx - bw * 0.30, by + bh * 0.44);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(bx, by - bh * 0.32, bw * 0.20, Math.PI, 0, false);
      ctx.stroke();
      for (let i = 0; i < 5; i++) {
        const u = (i + 0.5) / 5;
        ctx.beginPath();
        ctx.moveTo(lerp(bx - bw * 0.42, bx + bw * 0.42, u), by - bh * 0.32);
        ctx.lineTo(lerp(bx - bw * 0.30, bx + bw * 0.30, u), by + bh * 0.44);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Zero-line with a traveling tick
    const zP = seg(t, D, 0.08, 0.16, easeOutCubic);
    if (zP > 0) {
      const lineTop = startY - 6 * scale;
      const lineBot = startY + n * rowH + 4 * scale;
      ctx.save();
      ctx.globalAlpha = zP * 0.85;
      ctx.strokeStyle = 'rgba(255,255,255,0.38)';
      ctx.lineWidth = 2 * scale;
      ctx.setLineDash([5 * scale, 5 * scale]);
      ctx.beginPath();
      ctx.moveTo(zeroX, lineTop);
      ctx.lineTo(zeroX, lineBot);
      ctx.stroke();
      ctx.setLineDash([]);
      const tickU = (t * 0.35) % 1;
      ctx.beginPath();
      ctx.arc(zeroX, lerp(lineTop, lineBot, tickU), 3.5 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('0', zeroX, lineTop - 8 * scale);
      ctx.restore();
    }

    items.forEach((item, i) => {
      const delay = 0.14 + i * 0.09;
      const bP = seg(t, D, delay, 0.28, easeOutExpo);
      if (bP <= 0) return;
      const y = startY + i * rowH;
      const midY = y + rowH * 0.48;
      const shown = lerp(0, item.val, bP);
      const barW = Math.max(2 * scale, (Math.abs(shown) / maxAbs) * barMaxW);
      const positive = item.val >= 0;
      const isBiggest = i === maxPosIdx && item.val > 0;
      const breath = isBiggest ? pulse(t, 0.95, 0.88, 1.12) : 1;
      const barH = rowH * 0.46 * breath;
      const barY = midY - barH / 2;
      const barX = positive ? zeroX + 3 * scale : zeroX - 3 * scale - barW;
      const col = positive ? '#ef4444' : '#22c55e';

      ctx.save();
      popIn(ctx, bP, 14 * scale);

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 16 * scale);
      ctx.fillStyle = '#e2e8f0';
      const nameLines = wrapText(ctx, item.name, w * 0.18);
      nameLines.forEach((ln, li) => {
        ctx.fillText(ln, zeroX - barMaxW - 16 * scale, midY + (li - (nameLines.length - 1) / 2) * 16 * scale);
      });

      if (isBiggest) {
        ctx.shadowColor = col;
        ctx.shadowBlur = 16 * scale * breath;
      }
      roundRect(ctx, barX, barY, barW, barH, 4 * scale);
      ctx.fillStyle = withAlpha(col, isBiggest ? pulse(t, 0.95, 0.50, 0.85) : 0.62);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.save();
      roundRect(ctx, barX, barY, barW, barH, 4 * scale);
      ctx.clip();
      drawSheen(ctx, barX, barY, barW, barH, t + i * 0.4, 0.42);
      ctx.restore();

      const valStr = `${shown > 0.02 ? '+' : ''}${shown.toFixed(1)}`;
      ctx.textAlign = positive ? 'left' : 'right';
      setFont(ctx, 900, 20 * scale);
      ctx.fillStyle = col;
      ctx.fillText(valStr, positive ? barX + barW + 12 * scale : barX - 12 * scale, midY);
      ctx.restore();
    });

    const vP = seg(t, D, 0.72, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      ctx.translate(w / 2, h * 0.92);
      const s = slamScale(vP);
      ctx.scale(s, s);
      drawPill(ctx, 'WHAT\'S DRIVING CPI', 0, 0, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale);
    }
  }
};

/* ==========================================================
   6-15: Remaining Macro templates (condensed for file size)
   ========================================================== */
export const SeigniorageMoneyPrinter = {
  id: 'seigniorage-money-printer',
  name: 'Seigniorage Money Printer',
  icon: '🖨️',
  category: 'Macro & Sovereign Debt',
  duration: 5,
  defaults: { cost: 0.17, face: 100, accent: '#22c55e' },
  fields: [
    { key: 'cost', label: 'Print Cost ($)', type: 'number' },
    { key: 'face', label: 'Face Value ($)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SEIGNIORAGE — THE PROFIT OF PRINTING', accent, scale, t, D, 'center');

    const cost = Number(p.cost || 0.17);
    const face = Number(p.face || 100);
    const profit = face - cost;
    const pressX = w * 0.20;
    const pressY = h * 0.48;
    const slotX = pressX + 78 * scale;
    const pressP = seg(t, D, 0.06, 0.20, easeOutCubic);

    // Printing press body + rotating rollers
    ctx.save();
    ctx.globalAlpha = pressP;
    roundRect(ctx, pressX - 96 * scale, pressY - 96 * scale, 172 * scale, 192 * scale, 12 * scale);
    ctx.fillStyle = 'rgba(15,23,42,0.90)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, pressX - 96 * scale, pressY - 96 * scale, 172 * scale, 192 * scale, 12 * scale);
    ctx.clip();
    drawSheen(ctx, pressX - 96 * scale, pressY - 96 * scale, 172 * scale, 192 * scale, t, 0.28);
    ctx.restore();

    for (let i = 0; i < 2; i++) {
      const rx = pressX - 16 * scale;
      const ry = pressY - 42 * scale + i * 84 * scale;
      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(t * 2.6 + i * Math.PI * 0.5);
      ctx.beginPath();
      ctx.arc(0, 0, 30 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#334155';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-30 * scale, 0);
      ctx.lineTo(30 * scale, 0);
      ctx.moveTo(0, -30 * scale);
      ctx.lineTo(0, 30 * scale);
      ctx.strokeStyle = withAlpha(accent, 0.75);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.restore();
    }

    roundRect(ctx, pressX + 58 * scale, pressY - 30 * scale, 16 * scale, 60 * scale, 3 * scale);
    ctx.fillStyle = '#020617';
    ctx.fill();
    ctx.restore();

    // Bills shooting out of the slot and stacking right
    const billW = 90 * scale, billH = 50 * scale;
    const billCount = 6;
    for (let i = 0; i < billCount; i++) {
      const delay = 0.16 + i * 0.07;
      const bP = seg(t, D, delay, 0.30, easeOutQuart);
      if (bP <= 0) continue;
      const bx = lerp(slotX, w * 0.40 + i * 20 * scale, bP);
      const by = pressY + drift(t, 7 * scale, 1.15, i * 0.85) + Math.sin(i * 1.7) * 12 * scale;
      const rot = lerp(-0.18, 0.07 * (i % 3 - 1), bP) + drift(t, 0.035, 0.85, i);

      ctx.save();
      ctx.globalAlpha = Math.min(1, bP * 1.35);
      ctx.translate(bx, by);
      ctx.rotate(rot);
      const ss = slamScale(Math.min(1, bP * 1.15));
      ctx.scale(ss, ss);
      roundRect(ctx, -billW / 2, -billH / 2, billW, billH, 6 * scale);
      ctx.fillStyle = withAlpha(accent, 0.88);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.38)';
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      roundRect(ctx, -billW / 2 + 6 * scale, -billH / 2 + 6 * scale, billW - 12 * scale, billH - 12 * scale, 4 * scale);
      ctx.strokeStyle = withAlpha('#052e16', 0.4);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 18 * scale);
      ctx.fillStyle = '#052e16';
      ctx.fillText(`$${formatNumber(face)}`, 0, 0);
      ctx.restore();
    }

    // Cost / face / profit count-up
    const nP = seg(t, D, 0.32, 0.36, easeOutExpo);
    ctx.save();
    ctx.globalAlpha = Math.min(1, nP * 1.2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    const statsY = h * 0.78;
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('COST', w * 0.38, statsY - 38 * scale);
    ctx.fillText('FACE', w * 0.56, statsY - 38 * scale);
    ctx.fillText('PROFIT', w * 0.76, statsY - 38 * scale);
    setFont(ctx, 900, 26 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`$${lerp(0, cost, nP).toFixed(2)}`, w * 0.38, statsY);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`$${Math.round(lerp(0, face, nP))}`, w * 0.56, statsY);
    setFont(ctx, 900, 44 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 14 * scale * pulse(t, 0.85, 0.55, 1);
    ctx.fillText(`$${lerp(0, profit, nP).toFixed(0)}`, w * 0.76, statsY);
    ctx.shadowBlur = 0;
    ctx.restore();

    const vP = seg(t, D, 0.68, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, '🖨️ INFINITE MARGIN — THE ULTIMATE BUSINESS MODEL', w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale);
    }
  }
};

export const GreshamsLawDisplacement = {
  id: 'greshams-law-displacement',
  name: 'Gresham\'s Law Displacement',
  icon: '🪙',
  category: 'Macro & Sovereign Debt',
  duration: 6,
  defaults: { accent: '#f59e0b' },
  fields: [{ key: 'accent', label: 'Accent Color', type: 'color' }],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'GRESHAM\'S LAW — BAD DRIVES OUT GOOD', accent, scale, t, D, 'center');

    const goldX = w * 0.32;
    const fiatX = w * 0.68;

    // Gold coin sinks and spins; continuous bob at the bottom
    const gP = seg(t, D, 0.10, 0.40, easeInOutCubic);
    const goldY = lerp(h * 0.36, h * 0.64, gP) + drift(t, 8 * scale, 0.9, 0.4);
    ctx.save();
    ctx.globalAlpha = Math.max(0.2, gP);
    ctx.translate(goldX, goldY);
    ctx.rotate(t * 1.15 + gP * 2.1);
    const gR = 50 * scale;
    ctx.beginPath();
    ctx.arc(0, 0, gR, 0, Math.PI * 2);
    const gg = ctx.createRadialGradient(-gR * 0.28, -gR * 0.28, 3 * scale, 0, 0, gR);
    gg.addColorStop(0, '#fde68a');
    gg.addColorStop(0.55, '#f59e0b');
    gg.addColorStop(1, '#b45309');
    ctx.fillStyle = gg;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, gR * 0.74, 0, Math.PI * 2);
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2.5 * scale;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, gR * 0.90, 0, Math.PI * 2);
    ctx.strokeStyle = withAlpha('#fef3c7', 0.55);
    ctx.lineWidth = 1.5 * scale;
    ctx.stroke();
    ctx.rotate(-(t * 1.15 + gP * 2.1));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 16 * scale);
    ctx.fillStyle = '#78350f';
    ctx.fillText('AU', 0, 0);
    ctx.restore();

    const gLab = seg(t, D, 0.28, 0.18, easeOutCubic);
    if (gLab > 0) {
      ctx.save();
      ctx.globalAlpha = gLab;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 18 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('HOARDED', goldX, goldY + 72 * scale + drift(t, 3 * scale, 0.7, 1));
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('GOOD MONEY SINKS', goldX, goldY + 92 * scale);
      ctx.restore();
    }

    // Fiat notes multiply and float upward with a continuous bob
    const noteCount = 5;
    for (let i = 0; i < noteCount; i++) {
      const delay = 0.16 + i * 0.07;
      const fP = seg(t, D, delay, 0.30, easeOutBack);
      if (fP <= 0) continue;
      const nx = fiatX + (i - 2) * 16 * scale;
      const ny = lerp(h * 0.64, h * 0.38 - i * 16 * scale, fP) + drift(t, 7 * scale, 1.15, i);
      const rot = (i - 2) * 0.09 + drift(t, 0.05, 0.9, i);
      ctx.save();
      ctx.globalAlpha = fP;
      ctx.translate(nx, ny);
      ctx.rotate(rot);
      const nw = 80 * scale, nh = 44 * scale;
      roundRect(ctx, -nw / 2, -nh / 2, nw, nh, 5 * scale);
      ctx.fillStyle = withAlpha('#22c55e', 0.72 + i * 0.04);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.32)';
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 14 * scale);
      ctx.fillStyle = '#052e16';
      ctx.fillText('FIAT', 0, 0);
      ctx.restore();
    }

    const fLab = seg(t, D, 0.34, 0.18, easeOutCubic);
    if (fLab > 0) {
      ctx.save();
      ctx.globalAlpha = fLab;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 18 * scale);
      ctx.fillStyle = '#22c55e';
      ctx.fillText('CIRCULATES', fiatX, h * 0.74 + drift(t, 3 * scale, 0.8, 2));
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('BAD MONEY MULTIPLIES', fiatX, h * 0.74 + 20 * scale);
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'BAD MONEY DRIVES OUT GOOD', w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, w / 2, h * 0.90, vP, accent, scale);
    }
  }
};

export const SovereignDefaultHaircutMeter = {
  id: 'sovereign-default-haircut-meter',
  name: 'Sovereign Default Haircut',
  icon: '💀',
  category: 'Macro & Sovereign Debt',
  duration: 6,
  defaults: { cases: 'Argentina 2001|70\nGreece 2012|53\nRussia 1998|50\nLebanon 2020|65', accent: '#ef4444' },
  fields: [
    { key: 'cases', label: 'Cases (Country Year|Haircut %)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SOVEREIGN DEFAULT — INVESTOR HAIRCUTS', accent, scale, t, D, 'center');

    const cases = parseLines(p.cases).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { name: a[0] || '', hc: parseFloat(a[1]) || 0 };
    }).slice(0, 4);
    const worstIdx = cases.length
      ? cases.reduce((best, c, i) => (c.hc > cases[best].hc ? i : best), 0)
      : 0;
    const startY = h * 0.26;
    const rowH = h * 0.135;

    cases.forEach((c, i) => {
      const delay = 0.10 + i * 0.12;
      const bP = seg(t, D, delay, 0.28, easeOutExpo);
      if (bP <= 0) return;
      const y = startY + i * rowH;
      const cardX = w * 0.08, cardW = w * 0.40, cardH = rowH * 0.78;
      const isWorst = i === worstIdx;
      const breath = isWorst ? pulse(t, 1.05, 0.96, 1.05) : 1;
      const shownHc = lerp(0, c.hc, bP);

      ctx.save();
      popIn(ctx, bP, 12 * scale);
      ctx.translate(cardX + cardW / 2, y + cardH / 2);
      ctx.scale(breath, breath);
      ctx.translate(-(cardX + cardW / 2), -(y + cardH / 2));

      roundRect(ctx, cardX, y, cardW, cardH, 8 * scale);
      ctx.fillStyle = 'rgba(248,250,252,0.07)';
      ctx.fill();
      ctx.strokeStyle = isWorst ? withAlpha(accent, 0.55) : 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, cardX, y, cardW, cardH, 8 * scale);
      ctx.clip();
      drawSheen(ctx, cardX, y, cardW, cardH, t + i * 0.3, 0.32);
      ctx.restore();

      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1 * scale;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        ctx.moveTo(cardX + 14 * scale, y + cardH * 0.42 + k * 10 * scale);
        ctx.lineTo(cardX + cardW * 0.52, y + cardH * 0.42 + k * 10 * scale);
        ctx.stroke();
      }

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 16 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(truncate(c.name, 22), cardX + 14 * scale, y + 16 * scale);
      setFont(ctx, 700, 10 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('SOVEREIGN BOND', cardX + cardW * 0.58, y + 16 * scale);

      // Growing red diagonal cut
      const cutP = seg(t, D, delay + 0.10, 0.22, easeInCubic);
      if (cutP > 0) {
        ctx.save();
        roundRect(ctx, cardX, y, cardW, cardH, 8 * scale);
        ctx.clip();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cardX + 12 * scale, y + cardH * 0.22);
        ctx.lineTo(
          cardX + 12 * scale + (cardW - 24 * scale) * cutP,
          y + cardH * 0.22 + cardH * 0.55 * cutP
        );
        ctx.stroke();
        ctx.restore();
      }

      // Scissor blades tracking the cut tip
      if (cutP > 0.12) {
        const tipX = cardX + 12 * scale + (cardW - 24 * scale) * cutP;
        const tipY = y + cardH * 0.22 + cardH * 0.55 * cutP;
        const open = 0.22 + 0.10 * Math.sin(t * 8);
        ctx.save();
        ctx.translate(tipX, tipY);
        ctx.rotate(0.55);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2.4 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(24 * scale, -10 * scale - open * 18 * scale);
        ctx.moveTo(0, 0);
        ctx.lineTo(24 * scale, 10 * scale + open * 18 * scale);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(3 * scale, 0, 4 * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#94a3b8';
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // Haircut count-up + gauge
      ctx.save();
      ctx.globalAlpha = bP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 34 * scale);
      ctx.fillStyle = isWorst ? accent : '#ffffff';
      if (isWorst) {
        ctx.shadowColor = accent;
        ctx.shadowBlur = 14 * scale * pulse(t, 1.1, 0.5, 1);
      }
      ctx.fillText(`-${shownHc.toFixed(0)}%`, w * 0.52, y + cardH / 2);
      ctx.shadowBlur = 0;
      setFont(ctx, 700, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('HAIRCUT', w * 0.52, y + cardH / 2 + 22 * scale);

      const gW = w * 0.20, gH = 10 * scale;
      const gX = w * 0.72, gY = y + cardH / 2 - gH / 2;
      roundRect(ctx, gX, gY, gW, gH, 5 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      roundRect(ctx, gX, gY, Math.max(2 * scale, gW * (shownHc / 100)), gH, 5 * scale);
      ctx.fillStyle = withAlpha(accent, isWorst ? pulse(t, 1, 0.5, 0.9) : 0.72);
      ctx.fill();
      ctx.restore();
    });

    const vP = seg(t, D, 0.74, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      ctx.translate(w / 2, h * 0.92);
      const s = slamScale(vP);
      ctx.scale(s, s);
      drawPill(ctx, 'INVESTORS TAKE THE CUT', 0, 0, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale);
    }
  }
};

export const RealYieldAnchor = {
  id: 'real-yield-anchor',
  name: 'Real Yield Anchor',
  icon: '⚓',
  category: 'Macro & Sovereign Debt',
  duration: 5,
  defaults: { nominal: 4.5, inflation: 3.2, accent: '#38bdf8' },
  fields: [
    { key: 'nominal', label: 'Nominal Yield %', type: 'number' },
    { key: 'inflation', label: 'Expected Inflation %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'REAL YIELD — NOMINAL MINUS INFLATION', accent, scale, t, D, 'center');

    const nominal = Number(p.nominal || 4.5);
    const infl = Number(p.inflation || 3.2);
    const real = nominal - infl;
    const waterY = h * 0.48;
    const pxPerPct = h * 0.048;
    const nP = seg(t, D, 0.16, 0.46, easeOutExpo);
    const shownReal = lerp(0, real, nP);
    const chainX = w * 0.38 + drift(t, 3 * scale, 0.55, 0.2);
    const anchorY = waterY + shownReal * pxPerPct + drift(t, 6 * scale, 0.85, 0);
    const realCol = real >= 0 ? '#22c55e' : '#ef4444';

    // Water body with a sine surface
    const waterP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = waterP * 0.9;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 8 * scale) {
      const wy = waterY + Math.sin(x * 0.018 + t * 2.4) * 6 * scale
        + Math.sin(x * 0.04 + t * 1.3) * 2.5 * scale;
      if (x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    const wg = ctx.createLinearGradient(0, waterY, 0, h);
    wg.addColorStop(0, withAlpha(accent, 0.18));
    wg.addColorStop(1, withAlpha(accent, 0.04));
    ctx.fillStyle = wg;
    ctx.fill();
    ctx.beginPath();
    for (let x = 0; x <= w; x += 8 * scale) {
      const wy = waterY + Math.sin(x * 0.018 + t * 2.4) * 6 * scale;
      if (x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
    }
    ctx.strokeStyle = withAlpha('#ffffff', 0.35);
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.restore();

    // Waterline label (nominal)
    const labP = seg(t, D, 0.14, 0.18, easeOutCubic);
    if (labP > 0) {
      ctx.save();
      ctx.globalAlpha = labP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 14 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`NOMINAL  ${lerp(0, nominal, labP).toFixed(1)}%`, w * 0.62, waterY - 18 * scale);
      drawGrowLine(ctx, w * 0.78, waterY + 8 * scale, w * 0.22, labP, 'rgba(255,255,255,0.25)', scale, 2);
      ctx.restore();
    }

    // Buoy at the surface
    ctx.save();
    ctx.globalAlpha = waterP;
    ctx.translate(chainX, waterY + Math.sin(t * 2.1) * 3 * scale);
    ctx.beginPath();
    ctx.ellipse(0, 0, 16 * scale, 7 * scale, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#f59e0b';
    ctx.fill();
    ctx.restore();

    // Chain links from buoy to anchor
    const chainP = seg(t, D, 0.18, 0.30, easeOutCubic);
    const topY = waterY;
    const linkH = 15 * scale;
    const nLinks = Math.max(2, Math.round(Math.abs(anchorY - topY) / linkH));
    ctx.save();
    ctx.globalAlpha = chainP;
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2.4 * scale;
    for (let i = 0; i < nLinks; i++) {
      const u = nLinks <= 1 ? 1 : i / (nLinks - 1);
      const ly = lerp(topY, anchorY - 28 * scale, u);
      const lx = chainX + Math.sin(i * 0.7 + t * 1.4) * 2.5 * scale;
      ctx.beginPath();
      ctx.ellipse(lx, ly, 5.5 * scale, linkH * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Anchor: ring + shank + flukes
    const aP = seg(t, D, 0.20, 0.35, easeOutBack);
    if (aP > 0) {
      const s = 46 * scale * slamScale(aP);
      ctx.save();
      ctx.globalAlpha = aP;
      ctx.translate(chainX, anchorY);
      ctx.rotate(drift(t, 0.08, 0.9, 0.5));
      ctx.strokeStyle = realCol;
      ctx.lineWidth = 5 * scale;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.arc(0, -s * 0.52, s * 0.16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.36);
      ctx.lineTo(0, s * 0.22);
      ctx.moveTo(-s * 0.30, -s * 0.18);
      ctx.lineTo(s * 0.30, -s * 0.18);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, s * 0.16, s * 0.40, 0.12 * Math.PI, 0.88 * Math.PI, false);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-s * 0.36, s * 0.30);
      ctx.lineTo(-s * 0.50, s * 0.04);
      ctx.moveTo(s * 0.36, s * 0.30);
      ctx.lineTo(s * 0.50, s * 0.04);
      ctx.stroke();
      ctx.restore();
    }

    // Count-up readout
    ctx.save();
    ctx.globalAlpha = nP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 56 * scale);
    ctx.fillStyle = realCol;
    ctx.shadowColor = realCol;
    ctx.shadowBlur = 16 * scale * pulse(t, 0.8, 0.5, 1);
    ctx.fillText(`${shownReal >= 0 ? '+' : ''}${shownReal.toFixed(1)}%`, w * 0.72, h * 0.64);
    ctx.shadowBlur = 0;
    setFont(ctx, 700, 16 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('REAL YIELD', w * 0.72, h * 0.64 + 28 * scale);
    setFont(ctx, 700, 14 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText(`INFLATION EATS  ${lerp(0, infl, nP).toFixed(1)}%`, w * 0.72, h * 0.64 + 52 * scale);
    ctx.restore();

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'REAL YIELD = NOMINAL − INFLATION', w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale);
    }
  }
};

export const ForeignExchangeReservePie = {
  id: 'foreign-exchange-reserve-pie',
  name: 'FX Reserve Composition',
  icon: '🌐',
  category: 'Macro & Sovereign Debt',
  duration: 6,
  defaults: { usd: 57, eur: 20, gold: 12, cny: 5, accent: '#38bdf8' },
  fields: [
    { key: 'usd', label: 'USD %', type: 'number' },
    { key: 'eur', label: 'EUR %', type: 'number' },
    { key: 'gold', label: 'Gold %', type: 'number' },
    { key: 'cny', label: 'CNY %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'GLOBAL RESERVE COMPOSITION — USD DECLINE', accent, scale, t, D, 'center');

    const usd = Number(p.usd || 57);
    const eur = Number(p.eur || 20);
    const gold = Number(p.gold || 12);
    const cny = Number(p.cny || 5);
    const slices = [
      { label: 'USD', val: usd, c: '#38bdf8' },
      { label: 'EUR', val: eur, c: '#a78bfa' },
      { label: 'GOLD', val: gold, c: '#f59e0b' },
      { label: 'CNY', val: cny, c: '#ef4444' },
      { label: 'OTHER', val: Math.max(0, 100 - usd - eur - gold - cny), c: '#64748b' }
    ];
    const total = slices.reduce((s, sl) => s + sl.val, 0) || 1;
    const cx = w * 0.38, cy = h * 0.52;
    const R = Math.min(w, h) * 0.22;
    const hole = R * 0.46;
    const pP = seg(t, D, 0.12, 0.42, easeOutCubic);
    const explode = seg(t, D, 0.40, 0.22, easeOutBack);

    let startAngle = -Math.PI / 2;
    slices.forEach((s, i) => {
      const sliceAngle = (s.val / total) * Math.PI * 2 * pP;
      const mid = startAngle + sliceAngle / 2;
      const isUsd = s.label === 'USD';
      const extra = isUsd ? pulse(t, 0.7, 0, 6 * scale) : 0;
      const off = (10 * scale * explode + extra);
      const sx = cx + Math.cos(mid) * off;
      const sy = cy + Math.sin(mid) * off;
      const r = R + (isUsd ? pulse(t, 0.7, 0, 4 * scale) : 0);

      ctx.save();
      ctx.beginPath();
      ctx.arc(sx, sy, r, startAngle, startAngle + sliceAngle);
      ctx.arc(sx, sy, hole, startAngle + sliceAngle, startAngle, true);
      ctx.closePath();
      ctx.fillStyle = withAlpha(s.c, isUsd ? pulse(t, 0.7, 0.62, 0.88) : 0.72);
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.restore();
      startAngle += sliceAngle;
    });

    // Traveling tick on the circumference
    const tickAng = -Math.PI / 2 + (t * 0.55) % (Math.PI * 2);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx + Math.cos(tickAng) * (R + 8 * scale), cy + Math.sin(tickAng) * (R + 8 * scale), 5 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale;
    ctx.fill();
    ctx.restore();

    // Inner hole readout
    const holeP = seg(t, D, 0.30, 0.25, easeOutExpo);
    ctx.save();
    ctx.globalAlpha = holeP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 28 * scale);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`${lerp(0, usd, holeP).toFixed(0)}%`, cx, cy - 8 * scale);
    setFont(ctx, 700, 12 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('USD SHARE', cx, cy + 16 * scale);
    ctx.restore();

    // Legend on the right, staggered
    slices.forEach((s, i) => {
      const lP = seg(t, D, 0.32 + i * 0.07, 0.18, easeOutCubic);
      if (lP <= 0) return;
      const ly = h * 0.32 + i * h * 0.08;
      const lx = w * 0.68;
      ctx.save();
      popIn(ctx, lP, 10 * scale);
      roundRect(ctx, lx, ly - 10 * scale, 18 * scale, 18 * scale, 4 * scale);
      ctx.fillStyle = s.c;
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 16 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(s.label, lx + 28 * scale, ly);
      setFont(ctx, 900, 20 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`${lerp(0, s.val, lP).toFixed(0)}%`, lx + 110 * scale, ly);
      ctx.restore();
    });

    const vP = seg(t, D, 0.72, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'USD STILL DOMINATES — FOR NOW', w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale);
    }
  }
};

export const LiquidityMultiplierFunnel = {
  id: 'liquidity-multiplier-funnel',
  name: 'Liquidity Multiplier Funnel',
  icon: '🔻',
  category: 'Macro & Sovereign Debt',
  duration: 5,
  defaults: { base: 1, multiplier: 10, accent: '#22c55e' },
  fields: [
    { key: 'base', label: 'Base Money ($)', type: 'number' },
    { key: 'multiplier', label: 'Money Multiplier', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'MONEY MULTIPLIER — BASE TO M2', accent, scale, t, D, 'center');

    const cx = w / 2;
    const base = Number(p.base || 1);
    const mult = Number(p.multiplier || 10);
    const m2 = base * mult;
    const topY = h * 0.28;
    const botY = h * 0.70;
    const topW = 36 * scale;
    const botW = w * 0.34;
    const fP = seg(t, D, 0.10, 0.28, easeOutCubic);

    // Funnel walls
    ctx.save();
    ctx.globalAlpha = fP;
    ctx.beginPath();
    ctx.moveTo(cx - topW, topY);
    ctx.lineTo(cx + topW, topY);
    ctx.lineTo(cx + botW, botY);
    ctx.lineTo(cx - botW, botY);
    ctx.closePath();
    const fg = ctx.createLinearGradient(cx, topY, cx, botY);
    fg.addColorStop(0, withAlpha(accent, 0.08));
    fg.addColorStop(1, withAlpha(accent, 0.22));
    ctx.fillStyle = fg;
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5 * scale;
    ctx.stroke();
    ctx.restore();

    // Coins fall in at the neck and duplicate as they drop
    const nPart = 16;
    for (let i = 0; i < nPart; i++) {
      const spawn = seg(t, D, 0.14 + (i % 6) * 0.04, 0.55, easeInCubic);
      if (spawn <= 0) continue;
      const u = (spawn * 0.85 + (t * 0.22 + i * 0.17) % 0.15) % 1;
      const y = lerp(topY - 8 * scale, botY + 10 * scale, u);
      const spread = lerp(topW * 0.35, botW * 0.78, u * u);
      const x = cx + Math.sin(i * 2.15 + t * 0.55) * spread;
      const copies = 1 + Math.floor(u * Math.max(0, mult - 1));
      const r = lerp(3.5, 6.5, u) * scale;
      for (let k = 0; k < Math.min(copies, 6); k++) {
        const ox = (k - (copies - 1) / 2) * 9 * scale * u;
        ctx.save();
        ctx.globalAlpha = 0.55 + 0.35 * u;
        ctx.beginPath();
        ctx.arc(x + ox, y, r, 0, Math.PI * 2);
        ctx.fillStyle = k === 0 ? '#f59e0b' : withAlpha(accent, 0.85);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 1 * scale;
        ctx.stroke();
        ctx.restore();
      }
    }

    // Base-money label at the neck
    const bP = seg(t, D, 0.12, 0.20, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = bP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 22 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`$${formatNumber(base)} BASE`, cx, topY - 18 * scale);
    ctx.restore();

    // M2 pool at the bottom
    const poolP = seg(t, D, 0.28, 0.40, easeOutExpo);
    ctx.save();
    ctx.globalAlpha = poolP;
    ctx.translate(cx, botY + 28 * scale);
    ctx.scale(1 + pulse(t, 0.6, 0, 0.04), 1);
    ctx.beginPath();
    ctx.ellipse(0, 0, botW * 0.95 * poolP, 28 * scale, 0, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.28);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = poolP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 48 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 14 * scale * pulse(t, 0.8, 0.5, 1);
    ctx.fillText(`$${lerp(0, m2, poolP).toFixed(0)} M2`, cx, botY + 78 * scale);
    ctx.shadowBlur = 0;
    ctx.restore();

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `×${mult} MULTIPLIER — CREDIT CREATION`, w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale);
    }
  }
};

export const WagePriceSpiralStaircase = {
  id: 'wage-price-spiral-staircase',
  name: 'Wage-Price Spiral Staircase',
  icon: '🪜',
  category: 'Macro & Sovereign Debt',
  duration: 6,
  defaults: { accent: '#ef4444' },
  fields: [{ key: 'accent', label: 'Accent Color', type: 'color' }],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'WAGE-PRICE SPIRAL — THE STAIRCASE', accent, scale, t, D, 'center');

    const steps = [
      { label: 'PRICES RISE', sub: 'CPI' },
      { label: 'WAGES FOLLOW', sub: 'LABOR' },
      { label: 'COSTS CLIMB', sub: 'FIRMS' },
      { label: 'PRICES AGAIN', sub: 'SPIRAL' }
    ];
    const n = steps.length;
    const startX = w * 0.14;
    const startY = h * 0.70;
    const stepW = 148 * scale;
    const stepH = 26 * scale;
    const rise = 52 * scale;
    const run = 120 * scale;
    const depth = 16 * scale;
    const pts = steps.map((_, i) => ({
      x: startX + i * run,
      y: startY - i * rise
    }));

    steps.forEach((s, i) => {
      const delay = 0.10 + i * 0.12;
      const sP = seg(t, D, delay, 0.22, easeOutBack);
      if (sP <= 0) return;
      const x = pts[i].x;
      const y = pts[i].y;
      const ss = slamScale(sP);

      ctx.save();
      ctx.globalAlpha = sP;
      ctx.translate(x + stepW / 2, y);
      ctx.scale(ss, ss);
      ctx.translate(-(x + stepW / 2), -y);

      // Side face
      ctx.beginPath();
      ctx.moveTo(x + stepW, y);
      ctx.lineTo(x + stepW + depth, y - depth * 0.6);
      ctx.lineTo(x + stepW + depth, y + stepH - depth * 0.6);
      ctx.lineTo(x + stepW, y + stepH);
      ctx.closePath();
      ctx.fillStyle = withAlpha(accent, 0.28 + i * 0.08);
      ctx.fill();

      // Front riser
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + stepW, y);
      ctx.lineTo(x + stepW, y + stepH);
      ctx.lineTo(x, y + stepH);
      ctx.closePath();
      ctx.fillStyle = withAlpha(accent, 0.18 + i * 0.06);
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.7);
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();

      // Top tread
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + stepW, y);
      ctx.lineTo(x + stepW + depth, y - depth * 0.6);
      ctx.lineTo(x + depth, y - depth * 0.6);
      ctx.closePath();
      ctx.fillStyle = withAlpha('#ffffff', 0.10 + i * 0.03);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#ffffff';
      const lines = wrapText(ctx, s.label, stepW - 8 * scale);
      lines.forEach((ln, li) => ctx.fillText(ln, x + stepW / 2, y - 18 * scale - (lines.length - 1 - li) * 14 * scale));
      setFont(ctx, 700, 10 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(s.sub, x + stepW / 2, y + stepH / 2);
      ctx.restore();
    });

    // Looping arrow from last step back to first (the spiral)
    const loopP = seg(t, D, 0.58, 0.22, easeInOutCubic);
    if (loopP > 0) {
      const last = pts[n - 1];
      const first = pts[0];
      ctx.save();
      ctx.globalAlpha = loopP * 0.9;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.lineCap = 'round';
      ctx.setLineDash([10 * scale, 8 * scale]);
      ctx.lineDashOffset = -t * 48 * scale;
      ctx.beginPath();
      ctx.moveTo(last.x + stepW + 8 * scale, last.y);
      ctx.bezierCurveTo(
        last.x + stepW + 80 * scale, last.y - 30 * scale,
        first.x - 80 * scale, first.y + 40 * scale,
        first.x - 8 * scale, first.y + stepH / 2
      );
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.translate(first.x - 8 * scale, first.y + stepH / 2);
      ctx.beginPath();
      ctx.moveTo(8 * scale, 0);
      ctx.lineTo(-6 * scale, -7 * scale);
      ctx.lineTo(-6 * scale, 7 * scale);
      ctx.closePath();
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    // Climber continuously walks the stairs once the first tread is in
    const climbShow = seg(t, D, 0.22, 0.12, easeOutCubic);
    if (climbShow > 0) {
      const climbU = (t * 0.28) % 1;
      const fi = climbU * (n - 0.001);
      const i0 = Math.min(n - 2, Math.floor(fi));
      const u = fi - i0;
      const cx = lerp(pts[i0].x + stepW * 0.5, pts[i0 + 1].x + stepW * 0.5, u);
      const cy = lerp(pts[i0].y - 8 * scale, pts[i0 + 1].y - 8 * scale, u) + Math.sin(t * 10) * 2 * scale;
      ctx.save();
      ctx.globalAlpha = climbShow;
      ctx.translate(cx, cy);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, -10 * scale, 5 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -4 * scale);
      ctx.lineTo(0, 8 * scale);
      ctx.moveTo(0, 0);
      ctx.lineTo(-6 * scale, 6 * scale);
      ctx.moveTo(0, 0);
      ctx.lineTo(6 * scale, 6 * scale);
      ctx.moveTo(0, 8 * scale);
      ctx.lineTo(-5 * scale, 16 * scale);
      ctx.moveTo(0, 8 * scale);
      ctx.lineTo(5 * scale, 16 * scale);
      ctx.stroke();
      ctx.restore();
    }

    const vP = seg(t, D, 0.72, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'THE SPIRAL FEEDS ITSELF', w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale);
    }
  }
};

export const InterestExpenseBudgetTakeover = {
  id: 'interest-expense-budget-takeover',
  name: 'Interest Expense Takeover',
  icon: '💳',
  category: 'Macro & Sovereign Debt',
  duration: 6,
  defaults: { interest: 1.1, defense: 0.85, medicare: 0.9, accent: '#ef4444' },
  fields: [
    { key: 'interest', label: 'Interest ($T)', type: 'number' },
    { key: 'defense', label: 'Defense ($T)', type: 'number' },
    { key: 'medicare', label: 'Medicare ($T)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'FEDERAL BUDGET — INTEREST OVERTAKES ALL', accent, scale, t, D, 'center');

    const items = [
      { label: 'DEFENSE', val: Number(p.defense || 0.85), c: '#f59e0b', delay: 0.10, len: 0.32, ease: easeOutCubic },
      { label: 'MEDICARE', val: Number(p.medicare || 0.9), c: '#38bdf8', delay: 0.16, len: 0.32, ease: easeOutCubic },
      { label: 'INTEREST', val: Number(p.interest || 1.1), c: '#ef4444', delay: 0.14, len: 0.55, ease: easeInCubic }
    ];
    const maxVal = Math.max(...items.map(it => it.val), 0.01);
    const barMaxH = h * 0.38;
    const barW = w * 0.14;
    const startX = w * 0.18;
    const baseY = h * 0.74;
    const maxY = baseY - barMaxH;

    // Gridline at the max
    const gP = seg(t, D, 0.12, 0.18, easeOutCubic);
    if (gP > 0) {
      ctx.save();
      ctx.globalAlpha = gP * 0.7;
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1.5 * scale;
      ctx.setLineDash([6 * scale, 5 * scale]);
      ctx.beginPath();
      ctx.moveTo(w * 0.12, maxY);
      ctx.lineTo(w * 0.88, maxY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('MAX', w * 0.12, maxY - 8 * scale);
      ctx.restore();
    }

    items.forEach((item, i) => {
      const bP = seg(t, D, item.delay, item.len, item.ease);
      if (bP <= 0) return;
      const x = startX + i * (barW + w * 0.10);
      const shown = lerp(0, item.val, bP);
      const barH = Math.max(8 * scale, (shown / maxVal) * barMaxH);
      const y = baseY - barH;
      const isInt = item.label === 'INTEREST';
      const wins = isInt && bP > 0.72 && item.val >= maxVal - 1e-6;

      ctx.save();
      ctx.globalAlpha = Math.min(1, bP * 1.2);

      // Pediment
      ctx.beginPath();
      ctx.moveTo(x - 8 * scale, y);
      ctx.lineTo(x + barW / 2, y - 20 * scale);
      ctx.lineTo(x + barW + 8 * scale, y);
      ctx.closePath();
      ctx.fillStyle = withAlpha(item.c, 0.85);
      ctx.fill();

      // Building body
      roundRect(ctx, x, y, barW, barH, 4 * scale);
      ctx.fillStyle = withAlpha(item.c, isInt ? pulse(t, 0.9, 0.50, 0.78) : 0.58);
      ctx.fill();
      ctx.save();
      roundRect(ctx, x, y, barW, barH, 4 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, barW, barH, t + i * 0.5, 0.30);
      // Windows
      ctx.fillStyle = 'rgba(15,23,42,0.45)';
      for (let wy = y + 10 * scale; wy < y + barH - 10 * scale; wy += 14 * scale) {
        for (let wx = x + 10 * scale; wx < x + barW - 8 * scale; wx += 14 * scale) {
          roundRect(ctx, wx, wy, 7 * scale, 8 * scale, 1 * scale);
          ctx.fill();
        }
      }
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`$${shown.toFixed(2)}T`, x + barW / 2, y - 28 * scale);
      setFont(ctx, 800, 15 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(item.label, x + barW / 2, baseY + 28 * scale);
      ctx.restore();

      // Crown / stamp when Interest wins
      if (wins) {
        const stP = seg(t, D, 0.70, 0.14, easeOutBack);
        if (stP > 0) {
          ctx.save();
          ctx.globalAlpha = stP;
          ctx.translate(x + barW / 2, y - 78 * scale);
          const ss = slamScale(stP);
          ctx.scale(ss, ss);
          ctx.beginPath();
          ctx.moveTo(-22 * scale, 8 * scale);
          ctx.lineTo(-14 * scale, -12 * scale);
          ctx.lineTo(-4 * scale, 2 * scale);
          ctx.lineTo(0, -16 * scale);
          ctx.lineTo(4 * scale, 2 * scale);
          ctx.lineTo(14 * scale, -12 * scale);
          ctx.lineTo(22 * scale, 8 * scale);
          ctx.closePath();
          ctx.fillStyle = '#f59e0b';
          ctx.fill();
          ctx.restore();
          drawImpactRing(ctx, x + barW / 2, y - 70 * scale, stP, accent, scale);
        }
      }
    });

    const vP = seg(t, D, 0.72, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      ctx.translate(w / 2, h * 0.92);
      const s = slamScale(vP);
      ctx.scale(s, s);
      drawPill(ctx, 'LARGEST LINE ITEM', 0, 0, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.18), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

export const GoldRepatriationFlight = {
  id: 'gold-repatriation-flight',
  name: 'Gold Repatriation Flight',
  icon: '🥇',
  category: 'Macro & Sovereign Debt',
  duration: 6,
  defaults: { tons: 650, accent: '#f59e0b' },
  fields: [
    { key: 'tons', label: 'Tons Repatriated', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'GOLD REPATRIATION — FLIGHT HOME', accent, scale, t, D, 'center');

    const fromX = w * 0.7, toX = w * 0.3, y = h * 0.48;

    // Vaults
    const vP = seg(t, D, 0.1, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = vP;
    [[fromX, 'NY FED / BOE'], [toX, 'DOMESTIC VAULT']].forEach(([x, label]) => {
      roundRect(ctx, x - 50 * scale, y - 40 * scale, 100 * scale, 80 * scale, 8 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      setFont(ctx, 700, 14 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(label, x, y + 56 * scale);
    });
    ctx.restore();

    // Flying gold
    const fP = seg(t, D, 0.3, 0.4, easeInOutCubic);
    for (let i = 0; i < 5; i++) {
      const u = (t * 0.2 + i * 0.2) % 1;
      const gx = lerp(fromX, toX, u * fP);
      const gy = y - Math.sin(u * Math.PI) * 60 * scale;
      ctx.save();
      ctx.beginPath();
      ctx.arc(gx, gy, 12 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#f59e0b';
      ctx.fill();
      ctx.restore();
    }

    const vP2 = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP2 > 0) {
      ctx.save();
      ctx.globalAlpha = vP2;
      drawPill(ctx, `🥇 ${Number(p.tons || 650)} TONS MOVING HOME`, w / 2, h * 0.88, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

export const FiscalDominanceScale = {
  id: 'fiscal-dominance-scale',
  name: 'Fiscal Dominance Scale',
  icon: '⚖️',
  category: 'Macro & Sovereign Debt',
  duration: 5,
  defaults: { deficit: 6.5, ratePower: 3.0, accent: '#ef4444' },
  fields: [
    { key: 'deficit', label: 'Deficit (% GDP)', type: 'number' },
    { key: 'ratePower', label: 'Rate Tool Power', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'FISCAL DOMINANCE — RATES POWERLESS', accent, scale, t, D, 'center');

    const cx = w / 2, fulcrumY = h * 0.44;
    const deficit = Number(p.deficit || 6.5);
    const rate = Number(p.ratePower || 3.0);
    const tilt = clamp((deficit - rate) / 6, -0.32, 0.38);
    const tP = seg(t, D, 0.16, 0.42, easeOutCubic);
    const ang = -tilt * tP + drift(t, 0.012, 0.9, 0.2);
    const beamLen = Math.min(w * 0.32, 280 * scale);
    const chainLen = 72 * scale;
    const panW = Math.min(70 * scale, w * 0.12);
    const fiscalN = 5;
    const monetaryN = 2;
    const shownDef = lerp(0, deficit, tP);
    const shownRate = lerp(0, rate, tP);

    const baseP = seg(t, D, 0.06, 0.16, easeOutCubic);
    if (baseP > 0) {
      ctx.save();
      ctx.globalAlpha = baseP;
      roundRect(ctx, cx - 56 * scale, fulcrumY + 10 * scale, 112 * scale, 16 * scale, 5 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.10)';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - 18 * scale, fulcrumY + 12 * scale);
      ctx.lineTo(cx, fulcrumY - 22 * scale);
      ctx.lineTo(cx + 18 * scale, fulcrumY + 12 * scale);
      ctx.closePath();
      ctx.fillStyle = withAlpha(accent, 0.85);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.globalAlpha = Math.min(1, tP * 1.25);
    ctx.translate(cx, fulcrumY);
    ctx.rotate(ang);

    ctx.beginPath();
    ctx.moveTo(-beamLen, 0);
    ctx.lineTo(beamLen, 0);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 8 * scale;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 9 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    const drawPan = (side, nWeights, col, label, value, suffix, delay) => {
      ctx.save();
      ctx.translate(side * beamLen, 0);
      ctx.rotate(-ang);
      const hang = chainLen + drift(t, 4 * scale, 1.1, side);

      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(-10 * scale, 0);
      ctx.lineTo(-8 * scale, hang);
      ctx.moveTo(10 * scale, 0);
      ctx.lineTo(8 * scale, hang);
      ctx.stroke();
      for (let k = 1; k <= 3; k++) {
        ctx.beginPath();
        ctx.arc(0, (hang / 4) * k, 3.2 * scale, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(0, hang);
      ctx.beginPath();
      ctx.moveTo(-panW, 0);
      ctx.quadraticCurveTo(0, 28 * scale, panW, 0);
      ctx.lineTo(panW + 6 * scale, 10 * scale);
      ctx.quadraticCurveTo(0, 38 * scale, -panW - 6 * scale, 10 * scale);
      ctx.closePath();
      ctx.fillStyle = 'rgba(15,23,42,0.88)';
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.5 * scale;
      ctx.stroke();
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-panW, 0);
      ctx.quadraticCurveTo(0, 28 * scale, panW, 0);
      ctx.lineTo(panW + 6 * scale, 10 * scale);
      ctx.quadraticCurveTo(0, 38 * scale, -panW - 6 * scale, 10 * scale);
      ctx.closePath();
      ctx.clip();
      drawSheen(ctx, -panW - 8 * scale, -4 * scale, panW * 2 + 16 * scale, 44 * scale, t + side, 0.4);
      ctx.restore();

      const bw = 22 * scale, bh = 14 * scale;
      for (let i = 0; i < nWeights; i++) {
        const wP = seg(t, D, delay + i * 0.05, 0.14, easeOutBack);
        if (wP <= 0) continue;
        const colN = Math.min(3, nWeights);
        const row = Math.floor(i / colN);
        const colI = i % colN;
        const wx = (colI - (Math.min(nWeights - row * colN, colN) - 1) / 2) * (bw + 4 * scale);
        const wy = -8 * scale - row * (bh + 3 * scale);
        ctx.save();
        ctx.translate(wx, wy);
        ctx.scale(slamScale(wP), slamScale(wP));
        roundRect(ctx, -bw / 2, -bh, bw, bh, 3 * scale);
        ctx.fillStyle = withAlpha(col, 0.85);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 1 * scale;
        ctx.stroke();
        ctx.restore();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(label, 0, 54 * scale);
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = col;
      ctx.fillText(`${value.toFixed(1)}${suffix}`, 0, 78 * scale);
      ctx.restore();
      ctx.restore();
    };

    drawPan(-1, fiscalN, accent, 'FISCAL', shownDef, '%', 0.22);
    drawPan(1, monetaryN, '#38bdf8', 'MONETARY', shownRate, '', 0.28);
    ctx.restore();

    const slamP = seg(t, D, 0.54, 0.16, easeOutCubic);
    if (slamP > 0) {
      const panY = fulcrumY + Math.sin(ang) * -beamLen + chainLen + 16 * scale;
      const panX = cx + Math.cos(ang) * -beamLen;
      drawImpactRing(ctx, panX, panY, slamP, accent, scale);
    }

    const vP = seg(t, D, 0.72, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      ctx.translate(w / 2, h * 0.92);
      const s = slamScale(vP);
      ctx.scale(s, s);
      drawPill(ctx, 'FISCAL WINS — RATE TOOL POWERLESS', 0, 0, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   16-20: KINETIC SLAMS & WORD RHYTHM
   ========================================================== */
export const SingleWordImpactPulse = {
  id: 'single-word-impact-pulse',
  name: 'Single Word Impact Pulse',
  icon: '💥',
  category: 'Kinetic Slams',
  duration: 4,
  defaults: { word: 'INSOLVENCY', accent: '#ef4444' },
  fields: [
    { key: 'word', label: 'Impact Word', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const word = p.word || 'IMPACT';
    const sP = seg(t, D, 0.12, 0.16, easeOutBack);
    if (sP <= 0) return;

    const slamT = 0.12 * D;
    const decay = Math.exp(-Math.max(0, t - slamT) * 3.2);
    const beat = (t / 0.8) % 1;
    const onBeat = beat < 0.14;
    const beatAmt = onBeat ? 1 - beat / 0.14 : 0;
    const shake = decay * 10 * scale * Math.sin(t * 48) + beatAmt * 3.5 * scale * Math.sin(t * 70);
    const cx = w / 2 + shake;
    const cy = h / 2 + shake * 0.35;
    const breath = pulse(t, 0.42, 0.96, 1.07);
    const sc = slamScale(sP) * breath;

    // Repeating shockwave rings — hold frames never freeze
    const ringA = (t * 0.55) % 1;
    const ringB = (t * 0.55 + 0.5) % 1;
    drawImpactRing(ctx, cx, cy, ringA, accent, scale * 1.5);
    drawImpactRing(ctx, cx, cy, ringB, accent, scale * 1.15);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);
    ctx.globalAlpha = Math.min(1, sP * 1.4);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 92 * scale);
    const maxW = w * 0.86;
    const tw = ctx.measureText(word).width;
    if (tw > maxW && tw > 0) setFont(ctx, 900, 92 * scale * (maxW / tw));
    drawMotionBlurText(ctx, word, 0, 0, sP, '#ffffff', 22 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 30 * scale * pulse(t, 0.7, 0.7, 1.25);
    ctx.fillText(word, 0, 0);
    ctx.shadowBlur = 0;

    // Chromatic aberration on the slam and every ~0.8s beat
    if (onBeat || (sP > 0.7 && sP < 1)) {
      const ca = onBeat ? beatAmt * 0.4 : (1 - sP) * 1.2;
      ctx.globalAlpha = clamp(ca, 0, 0.45);
      ctx.fillStyle = '#ff0033';
      ctx.fillText(word, -5 * scale, 0);
      ctx.fillStyle = '#3366ff';
      ctx.fillText(word, 5 * scale, 0);
    }
    ctx.restore();
  }
};

export const StaggeredKineticStaircase = {
  id: 'staggered-kinetic-staircase',
  name: 'Staggered Kinetic Staircase',
  icon: '📶',
  category: 'Kinetic Slams',
  duration: 5,
  defaults: { words: 'NO\nONE\nIS\nBUYING\nBONDS', accent: '#ef4444' },
  fields: [
    { key: 'words', label: 'Words (one per line)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const words = parseLines(p.words).slice(0, 6);
    const n = words.length;
    if (!n) return;
    const startY = h * 0.28;
    const rowH = Math.min(h * 0.11, (h * 0.54) / n);
    const restX = (i) => w * 0.16 + i * w * 0.07;
    const fontSize = clamp(52 * scale, 28 * scale, (rowH * 0.72));

    words.forEach((word, i) => {
      const delay = 0.08 + i * 0.12;
      const wP = seg(t, D, delay, 0.18, easeOutBack);
      if (wP <= 0) return;
      const y = startY + i * rowH;
      const x = lerp(-w * 0.25, restX(i), wP);
      const isLast = i === n - 1;
      const col = isLast ? accent : '#ffffff';

      ctx.save();
      ctx.globalAlpha = Math.min(1, wP * 1.3);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, fontSize);
      drawMotionBlurText(ctx, word, x, y, wP, col, 22 * scale);
      if (isLast) {
        ctx.shadowColor = accent;
        ctx.shadowBlur = 18 * scale * pulse(t, 0.9, 0.55, 1.25);
      }
      ctx.fillStyle = col;
      ctx.fillText(word, x, y);
      ctx.shadowBlur = 0;
      ctx.restore();

      if (isLast && wP > 0) {
        setFont(ctx, 900, fontSize);
        const tw = ctx.measureText(word).width;
        drawImpactRing(ctx, restX(i) + tw * 0.45, y, wP, accent, scale);
      }
    });

    // Climbing underline staircase after all words land
    const uP = seg(t, D, 0.10 + n * 0.12, 0.28, easeInOutCubic);
    if (uP > 0) {
      words.forEach((word, i) => {
        const gP = clamp(uP * n - i, 0, 1);
        if (gP <= 0) return;
        setFont(ctx, 900, fontSize);
        const tw = ctx.measureText(word).width;
        const y = startY + i * rowH + fontSize * 0.55;
        const x = restX(i);
        drawGrowLine(ctx, x + tw / 2, y, tw, gP, i === n - 1 ? accent : 'rgba(255,255,255,0.40)', scale, 4);
      });

      ctx.save();
      ctx.strokeStyle = withAlpha(accent, 0.55);
      ctx.lineWidth = 3 * scale;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.setLineDash([8 * scale, 6 * scale]);
      ctx.lineDashOffset = -t * 36 * scale;
      ctx.beginPath();
      words.forEach((word, i) => {
        const x = restX(i) - 16 * scale;
        const y = startY + i * rowH;
        if (i === 0) ctx.moveTo(x, y);
        else {
          const prevX = restX(i - 1) - 16 * scale;
          const prevY = startY + (i - 1) * rowH;
          const local = clamp(uP * n - (i - 1), 0, 1);
          if (local > 0) {
            ctx.lineTo(prevX, lerp(prevY, y, Math.min(1, local * 2)));
            if (local > 0.5) ctx.lineTo(lerp(prevX, x, (local - 0.5) * 2), y);
          }
        }
      });
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
  }
};

export const WordStrikeReplacement = {
  id: 'word-strike-replacement',
  name: 'Word Strike Replacement',
  icon: '❌',
  category: 'Kinetic Slams',
  duration: 5,
  defaults: { myth: 'TRANSITORY INFLATION', truth: 'STRUCTURAL SUPPLY SHOCK', accent: '#f59e0b' },
  fields: [
    { key: 'myth', label: 'Misconception', type: 'text' },
    { key: 'truth', label: 'Reality', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2;
    const myth = (p.myth || 'MYTH').toUpperCase();
    const truth = (p.truth || 'REALITY').toUpperCase();
    const maxW = w * 0.82;
    const mythY = h * 0.40;
    const truthY = h * 0.58;
    const mythFont = 42 * scale;
    const truthFont = 48 * scale;

    const mP = seg(t, D, 0.08, 0.18, easeOutCubic);
    setFont(ctx, 800, mythFont);
    const mythLines = wrapText(ctx, myth, maxW);
    const mythLineH = 48 * scale;
    let mythTw = 0;
    mythLines.forEach(ln => { mythTw = Math.max(mythTw, ctx.measureText(ln).width); });
    let mythSize = mythFont;
    if (mythTw > maxW && mythTw > 0) {
      mythSize = mythFont * (maxW / mythTw);
      mythTw = maxW;
    }

    const fade = 1 - seg(t, D, 0.48, 0.18, easeInCubic) * 0.72;
    const drop = seg(t, D, 0.48, 0.18, easeInCubic) * 18 * scale;
    if (mP > 0) {
      ctx.save();
      ctx.translate(cx, mythY + drop);
      popIn(ctx, mP * fade, 16 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, mythSize);
      ctx.fillStyle = '#94a3b8';
      mythLines.forEach((ln, i) => {
        ctx.fillText(ln, 0, (i - (mythLines.length - 1) / 2) * mythLineH);
      });
      ctx.restore();
    }

    const strikeP = seg(t, D, 0.30, 0.16, easeOutCubic);
    if (strikeP > 0 && mP > 0) {
      const n = mythLines.length;
      const y0 = mythY - ((n - 1) / 2) * mythLineH + drop;
      ctx.save();
      ctx.globalAlpha = strikeP * fade;
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 6 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - mythTw / 2, y0 - mythLineH * 0.28);
      ctx.lineTo(cx - mythTw / 2 + (mythTw + 8 * scale) * strikeP, y0 + (n - 0.2) * mythLineH);
      ctx.stroke();
      drawGrowLine(ctx, cx, mythY + drop, mythTw * 1.02, strikeP, '#ef4444', scale, 5);
      ctx.restore();
    }

    const xP = seg(t, D, 0.42, 0.12, easeOutBack);
    if (xP > 0) {
      ctx.save();
      ctx.globalAlpha = xP * 0.9 * fade;
      ctx.translate(cx + mythTw * 0.46, mythY - mythLineH * 0.55);
      const ss = slamScale(xP);
      ctx.scale(ss, ss);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 5 * scale;
      ctx.lineCap = 'round';
      const arm = 16 * scale;
      ctx.beginPath();
      ctx.moveTo(-arm, -arm);
      ctx.lineTo(arm, arm);
      ctx.moveTo(arm, -arm);
      ctx.lineTo(-arm, arm);
      ctx.stroke();
      ctx.restore();
    }

    const tP = seg(t, D, 0.52, 0.18, easeOutBack);
    if (tP > 0) {
      setFont(ctx, 900, truthFont);
      const truthLines = wrapText(ctx, truth, maxW);
      const truthLineH = 54 * scale;
      ctx.save();
      ctx.globalAlpha = Math.min(1, tP * 1.3);
      ctx.translate(cx, truthY + drift(t, 3 * scale, 0.7, 0.3));
      ctx.scale(slamScale(tP) * pulse(t, 0.55, 0.98, 1.04), slamScale(tP) * pulse(t, 0.55, 0.98, 1.04));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, truthFont);
      truthLines.forEach((ln, i) => {
        const ly = (i - (truthLines.length - 1) / 2) * truthLineH;
        drawMotionBlurText(ctx, ln, 0, ly, tP, accent, 18 * scale);
        ctx.fillStyle = accent;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 18 * scale * pulse(t, 0.8, 0.5, 1);
        ctx.fillText(ln, 0, ly);
        ctx.shadowBlur = 0;
      });
      ctx.restore();

      setFont(ctx, 900, truthFont);
      let truthTw = 0;
      truthLines.forEach(ln => { truthTw = Math.max(truthTw, ctx.measureText(ln).width); });
      drawGrowLine(ctx, cx, truthY + truthLines.length * truthLineH * 0.42, Math.min(truthTw, maxW), tP, accent, scale, 5);
    }

    const slamP = seg(t, D, 0.56, 0.14, easeOutCubic);
    drawImpactRing(ctx, cx, truthY, slamP, accent, scale);
  }
};

export const SpeedReaderRSVP = {
  id: 'speed-reader-rsvp',
  name: 'Speed Reader RSVP',
  icon: '⚡',
  category: 'Kinetic Slams',
  duration: 5,
  defaults: { words: 'THE|MARKET|IS|NOT|PRICING|THE|REAL|RISK|OF|REFINANCING|WALL', punchline: 'IT\'S A TRAP', accent: '#ef4444' },
  fields: [
    { key: 'words', label: 'Speed Words (| separated)', type: 'text' },
    { key: 'punchline', label: 'Final Punchline', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const words = (p.words || '').split('|').map(s => s.trim()).filter(Boolean);
    const n = Math.max(words.length, 1);
    const punch = (p.punchline || 'BOOM').toUpperCase();
    const cx = w / 2, cy = h * 0.50;
    const streamStart = 0.08;
    const streamEnd = 0.50;
    const u = clamp((t / D - streamStart) / Math.max(0.001, streamEnd - streamStart), 0, 1);
    const idx = t / D >= streamEnd ? n - 1 : Math.min(n - 1, Math.floor(u * n));
    const local = t / D >= streamEnd ? 1 : (u * n - idx);
    const showPunch = t / D >= 0.56;
    const maxW = w * 0.86;

    ctx.save();
    ctx.globalAlpha = showPunch ? 0.12 : 0.35;
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(cx - 18 * scale, cy);
    ctx.lineTo(cx - 6 * scale, cy);
    ctx.moveTo(cx + 6 * scale, cy);
    ctx.lineTo(cx + 18 * scale, cy);
    ctx.moveTo(cx, cy - 14 * scale);
    ctx.lineTo(cx, cy - 6 * scale);
    ctx.moveTo(cx, cy + 6 * scale);
    ctx.lineTo(cx, cy + 14 * scale);
    ctx.stroke();
    ctx.restore();

    const pipY = cy + 86 * scale;
    words.forEach((_, i) => {
      const px = cx - ((n - 1) / 2) * 16 * scale + i * 16 * scale;
      ctx.beginPath();
      ctx.arc(px, pipY, 4 * scale, 0, Math.PI * 2);
      ctx.fillStyle = i <= idx && !showPunch ? accent : 'rgba(255,255,255,0.18)';
      ctx.fill();
    });

    if (!showPunch) {
      const word = (words[idx] || '').toUpperCase();
      const pop = slamScale(easeOutBack(clamp(local / 0.28, 0, 1)));
      let fontSize = 56 * scale;
      setFont(ctx, 900, fontSize);
      const tw0 = ctx.measureText(word).width;
      if (tw0 > maxW && tw0 > 0) {
        fontSize = fontSize * (maxW / tw0);
        setFont(ctx, 900, fontSize);
      }
      const orp = Math.max(0, Math.ceil(word.length / 2) - 1);
      const left = word.slice(0, orp);
      const mid = word[orp] || '';
      const right = word.slice(orp + 1);
      const leftW = ctx.measureText(left).width;
      const midW = ctx.measureText(mid).width;
      const total = leftW + midW + ctx.measureText(right).width;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(pop, pop);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, fontSize);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(left, -total / 2, 0);
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale;
      ctx.fillText(mid, -total / 2 + leftW, 0);
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(right, -total / 2 + leftW + midW, 0);
      ctx.restore();

      const holdLast = idx === n - 1 && t / D >= streamEnd;
      if (holdLast) {
        ctx.save();
        ctx.globalAlpha = pulse(t, 1.1, 0.35, 0.7);
        drawGrowLine(ctx, cx, cy + fontSize * 0.62, Math.min(total, maxW), 1, accent, scale, 4);
        ctx.restore();
      }
    } else {
      const pP = seg(t, D, 0.56, 0.16, easeOutBack);
      let fontSize = 72 * scale;
      setFont(ctx, 900, fontSize);
      const punchLines = wrapText(ctx, punch, maxW);
      let tw = 0;
      punchLines.forEach(ln => { tw = Math.max(tw, ctx.measureText(ln).width); });
      if (tw > maxW && tw > 0) {
        fontSize = fontSize * (maxW / tw);
        setFont(ctx, 900, fontSize);
      }
      const lineH = fontSize * 1.12;
      ctx.save();
      ctx.globalAlpha = Math.min(1, pP * 1.3);
      ctx.translate(cx, cy + drift(t, 3 * scale, 0.65, 0.2));
      ctx.scale(slamScale(pP) * pulse(t, 0.5, 0.97, 1.05), slamScale(pP) * pulse(t, 0.5, 0.97, 1.05));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, fontSize);
      punchLines.forEach((ln, i) => {
        const ly = (i - (punchLines.length - 1) / 2) * lineH;
        drawMotionBlurText(ctx, ln, 0, ly, pP, accent, 22 * scale);
        ctx.fillStyle = accent;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 24 * scale * pulse(t, 0.8, 0.55, 1);
        ctx.fillText(ln, 0, ly);
        ctx.shadowBlur = 0;
      });
      ctx.restore();
    }

    const slamP = seg(t, D, 0.56, 0.14, easeOutCubic);
    drawImpactRing(ctx, cx, cy, slamP, accent, scale);
  }
};

export const KineticSplitScreenClash = {
  id: 'kinetic-split-screen-clash',
  name: 'Kinetic Split Screen Clash',
  icon: '⚔️',
  category: 'Kinetic Slams',
  duration: 5,
  defaults: { left: 'KEYNESIAN\nSTIMULUS', right: 'AUSTRIAN\nLIQUIDATION', accent: '#f59e0b' },
  fields: [
    { key: 'left', label: 'Left Side', type: 'textarea' },
    { key: 'right', label: 'Right Side', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2, cy = h * 0.50;
    const leftCol = '#38bdf8';
    const rightCol = '#ef4444';
    const leftLines = parseLines(p.left).slice(0, 4);
    const rightLines = parseLines(p.right).slice(0, 4);
    const lP = seg(t, D, 0.08, 0.22, easeOutCubic);
    const rP = seg(t, D, 0.14, 0.22, easeOutCubic);
    const cP = seg(t, D, 0.40, 0.18, easeOutBack);
    const slamP = seg(t, D, 0.54, 0.16, easeOutCubic);
    const decay = Math.exp(-Math.max(0, t - 0.54 * D) * 3.4);
    const shake = decay * 7 * scale * Math.sin(t * 52);
    const kick = Math.sin(cP * Math.PI) * w * 0.03;
    const restL = w * 0.26;
    const restR = w * 0.74;
    const leftX = lerp(-w * 0.28, restL, lP) + kick + shake;
    const rightX = lerp(w * 1.22, restR, rP) - kick + shake * 0.4;
    const maxSideW = w * 0.36;
    const fontSize = 36 * scale;
    const lineH = 44 * scale;

    const splitP = seg(t, D, 0.04, 0.16, easeOutCubic);
    if (splitP > 0) {
      ctx.save();
      ctx.globalAlpha = splitP * 0.22;
      ctx.fillStyle = leftCol;
      ctx.fillRect(0, h * 0.18, cx + shake, h * 0.64);
      ctx.fillStyle = rightCol;
      ctx.fillRect(cx + shake, h * 0.18, w - cx, h * 0.64);
      ctx.restore();
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, h * 0.18, cx + shake, h * 0.64);
      ctx.clip();
      drawSheen(ctx, 0, h * 0.18, cx, h * 0.64, t, 0.22);
      ctx.restore();
      ctx.save();
      ctx.beginPath();
      ctx.rect(cx + shake, h * 0.18, w - cx, h * 0.64);
      ctx.clip();
      drawSheen(ctx, cx, h * 0.18, w - cx, h * 0.64, t + 0.4, 0.22);
      ctx.restore();
    }

    const drawSide = (lines, x, prog, col, fromLeft) => {
      if (prog <= 0 || !lines.length) return;
      ctx.save();
      ctx.globalAlpha = Math.min(1, prog * 1.3);
      ctx.translate(x, cy);
      ctx.scale(slamScale(prog), slamScale(prog));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, fontSize);
      lines.forEach((raw, i) => {
        const ln = String(raw).toUpperCase();
        const wrapped = wrapText(ctx, ln, maxSideW);
        const ly = (i - (lines.length - 1) / 2) * lineH;
        wrapped.forEach((wl, wi) => {
          const yy = ly + (wi - (wrapped.length - 1) / 2) * (lineH * 0.72);
          drawMotionBlurText(ctx, wl, fromLeft ? -22 * scale * (1 - prog) : 22 * scale * (1 - prog), yy, prog, col, 16 * scale);
          ctx.fillStyle = col;
          ctx.shadowColor = col;
          ctx.shadowBlur = 10 * scale * pulse(t, 0.7, 0.4, 1);
          ctx.fillText(wl, 0, yy);
          ctx.shadowBlur = 0;
        });
      });
      ctx.restore();
    };

    drawSide(leftLines, leftX, lP, leftCol, true);
    drawSide(rightLines, rightX, rP, rightCol, false);

    if (cP > 0) {
      ctx.save();
      ctx.globalAlpha = cP;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 22 * scale * pulse(t, 0.9, 0.6, 1.2);
      ctx.beginPath();
      ctx.moveTo(cx + shake, h * 0.20);
      ctx.lineTo(cx + shake, h * 0.80);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.setLineDash([8 * scale, 6 * scale]);
      ctx.lineDashOffset = -t * 40 * scale;
      ctx.strokeStyle = withAlpha('#ffffff', 0.35);
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(cx + shake, h * 0.22);
      ctx.lineTo(cx + shake, h * 0.78);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = cP;
      ctx.translate(cx + shake, cy);
      const ss = slamScale(cP) * pulse(t, 0.8, 0.96, 1.06);
      ctx.scale(ss, ss);
      ctx.beginPath();
      ctx.arc(0, 0, 28 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(8,15,30,0.92)';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 16 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('VS', 0, 1 * scale);
      ctx.restore();
    }

    drawImpactRing(ctx, cx, cy, slamP, accent, scale);
  }
};
