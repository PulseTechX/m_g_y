/* ============================================
   documentary-batch2.js — Batch D2 (10 templates)
   Sponge Saturation, T-Account, Seniority Stack,
   Margin-Call Cascade, Settlement Chokepoint,
   Monopoly Node Radar, Sanctions Curtain,
   Subsea Cable, Energy Pipeline, Tariff Ladder
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines, wrapText,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawSheen, hash01
} from '../engine/renderer.js';

function fitText(ctx, weight, size, text, maxW) {
  setFont(ctx, weight, size);
  const tw = ctx.measureText(text).width;
  if (tw > maxW && tw > 0) setFont(ctx, weight, Math.max(12, size * (maxW / tw)));
}

function rightPill(ctx, text, rightX, cy, opts = {}) {
  const fs = opts.fontSize || 22;
  setFont(ctx, opts.weight || 800, fs);
  const tw = ctx.measureText(text).width;
  const padX = opts.padX ?? fs * 0.7;
  const padY = opts.padY ?? fs * 0.38;
  const w = tw + padX * 2;
  const h = fs * 1.25 + padY * 2;
  roundRect(ctx, rightX - w, cy - h / 2, w, h, h / 2);
  ctx.fillStyle = opts.bg || 'rgba(255,255,255,0.08)';
  ctx.fill();
  ctx.fillStyle = opts.color || '#fff';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, rightX - w + padX, cy);
  return w;
}

function qPoint(p0, p1, p2, u) {
  const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u;
  return { x: a * p0.x + b * p1.x + c * p2.x, y: a * p0.y + b * p1.y + c * p2.y };
}

/* ==========================================================
   1. SPONGE SATURATION TANK
   ========================================================== */
export const SpongeSaturation = {
  id: 'sponge-saturation',
  name: 'Sponge Saturation Tank',
  icon: '🧽',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: {
    label: 'DEALER TREASURY SPONGE',
    absorbed: 5.8, capacity: 6.5,
    accent: '#f59e0b'
  },
  fields: [
    { key: 'label',    label: 'Tank Label', type: 'text' },
    { key: 'absorbed', label: 'Absorbed ($T)', type: 'number' },
    { key: 'capacity', label: 'Capacity ($T)', type: 'number' },
    { key: 'accent',   label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'DEBT ABSORPTION — SPONGE MODEL', accent, scale, t, D, 'left');

    const frac = clamp(Number(p.absorbed || 0) / Math.max(Number(p.capacity || 1), 0.01), 0, 1);
    const saturated = frac > 0.85;

    const tankX = w * 0.14, tankW = w * 0.30;
    const tankY = h * 0.26, tankH = h * 0.52;

    // Tank shell
    const tP = seg(t, D, 0.08, 0.25, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = tP;
    roundRect(ctx, tankX, tankY, tankW, tankH, 20 * scale);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 4 * scale;
    ctx.stroke();

    // Sponge body (porous)
    const spX = tankX + 16 * scale, spW = tankW - 32 * scale;
    const spY = tankY + 16 * scale, spH = tankH - 32 * scale;
    roundRect(ctx, spX, spY, spW, spH, 24 * scale);
    ctx.fillStyle = withAlpha(accent, 0.30);
    ctx.fill();
    // Pores
    for (let i = 0; i < 14; i++) {
      const px = spX + ((i * 97.3) % spW);
      const py = spY + ((i * 61.7) % spH);
      ctx.beginPath();
      ctx.arc(px, py, (6 + (i % 3) * 4) * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha('#050a12', 0.35);
      ctx.fill();
    }

    // Saturation fill rising
    const fillP = seg(t, D, 0.2, 0.5, easeInOutCubic);
    const levelH = spH * frac * fillP;
    const levelY = spY + spH - levelH;
    if (levelH > 0) {
      ctx.save();
      roundRect(ctx, spX, spY, spW, spH, 24 * scale);
      ctx.clip();
      const fg = ctx.createLinearGradient(0, levelY, 0, spY + spH);
      fg.addColorStop(0, withAlpha('#38bdf8', 0.75));
      fg.addColorStop(1, withAlpha('#38bdf8', 0.35));
      ctx.fillStyle = fg;
      ctx.fillRect(spX, levelY, spW, levelH);
      // Wave top
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      for (let x = 0; x <= spW; x += 8 * scale) {
        ctx.lineTo(spX + x, levelY + Math.sin(x / (40 * scale) + t * 3) * 4 * scale);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Saturation threshold line
    ctx.strokeStyle = 'rgba(239,68,68,0.7)';
    ctx.setLineDash([6 * scale, 6 * scale]);
    ctx.lineWidth = 2.5 * scale;
    const thY = spY + spH * 0.15;
    ctx.beginPath();
    ctx.moveTo(tankX - 20 * scale, thY);
    ctx.lineTo(tankX + tankW + 20 * scale, thY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 700, 18 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText('SATURATION', tankX + tankW + 26 * scale, thY);

    // Leaking droplets when saturated
    if (saturated && fillP > 0.9) {
      for (let i = 0; i < 3; i++) {
        const du = (t * 0.8 + i * 0.33) % 1;
        const dx = tankX + tankW * (0.3 + i * 0.2);
        const dy = tankY + tankH + du * 90 * scale;
        ctx.beginPath();
        ctx.arc(dx, dy, 7 * scale, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha('#38bdf8', 1 - du);
        ctx.fill();
      }
    }
    ctx.restore();

    // Right-side readout
    const rP = seg(t, D, 0.35, 0.3, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 90 * scale);
    ctx.fillStyle = saturated ? '#ef4444' : accent;
    ctx.shadowColor = saturated ? '#ef4444' : accent;
    ctx.shadowBlur = 20 * scale;
    ctx.fillText(Math.round(frac * 100 * rP) + '%', w * 0.56, h * 0.42);
    ctx.shadowBlur = 0;
    setFont(ctx, 700, 26 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.label || '', w * 0.56, h * 0.50);

    const sP = seg(t, D, 0.55, 0.2, easeOutBack);
    ctx.globalAlpha = sP;
    drawPill(ctx, saturated ? '💧 SATURATED — LEAKING INTO PRICES' : '🧽 ABSORBING SUPPLY', w * 0.70, h * 0.60, {
      fontSize: 24 * scale,
      bg: saturated ? withAlpha('#ef4444', 0.16) : withAlpha('#22c55e', 0.14),
      color: saturated ? '#ef4444' : '#22c55e',
      weight: 900, padX: 22 * scale, padY: 9 * scale
    });
    drawPill(ctx, `$${Number(p.absorbed || 0).toFixed(1)}T / $${Number(p.capacity || 0).toFixed(1)}T`, w * 0.70, h * 0.68, {
      fontSize: 22 * scale, bg: 'rgba(255,255,255,0.06)', color: '#e2e8f0',
      weight: 700, padX: 18 * scale, padY: 8 * scale
    });
    ctx.restore();
  }
};

/* ==========================================================
   2. BALANCE SHEET T-ACCOUNT
   ========================================================== */
export const TAccount = {
  id: 't-account',
  name: 'Balance Sheet T-Account',
  icon: '🧾',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: {
    title: 'FED BALANCE SHEET ($T)',
    assets: 'Treasury | 4.6\nMBS | 2.3\nLoans | 0.4',
    liabs: 'Bank reserves | 3.2\nTGA | 0.8\nCapital | 3.3',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',  label: 'Title', type: 'text' },
    { key: 'assets', label: 'Assets (Name | Value)', type: 'textarea' },
    { key: 'liabs',  label: 'Liabilities (Name | Value)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const A = parseLines(p.assets).map(l => { const a = l.split('|').map(s => s.trim()); return { n: a[0] || '', v: parseFloat(a[1]) || 0 }; }).slice(0, 4);
    const L = parseLines(p.liabs).map(l => { const a = l.split('|').map(s => s.trim()); return { n: a[0] || '', v: parseFloat(a[1]) || 0 }; }).slice(0, 4);
    const totA = A.reduce((s, x) => s + x.v, 0);
    const totL = L.reduce((s, x) => s + x.v, 0);

    // Title bar
    const hP = seg(t, D, 0.06, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = hP * pulse(t, 0.8, 0.88, 1);
    drawPill(ctx, p.title || 'BALANCE SHEET', w / 2, h * 0.16, {
      fontSize: 28 * scale, bg: withAlpha(accent, 0.9), color: '#050a12',
      weight: 900, padX: 26 * scale, padY: 11 * scale
    });
    ctx.restore();

    const tX = w * 0.10, tW = w * 0.80, tY = h * 0.24;
    const rows = Math.max(A.length, L.length);
    const rowH = 64 * scale;
    const tH = 90 * scale + rows * rowH + 80 * scale;

    // T frame
    const fP = seg(t, D, 0.12, 0.25, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = fP;
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(tX, tY); ctx.lineTo(tX + tW, tY);           // top bar
    ctx.moveTo(w / 2, tY); ctx.lineTo(w / 2, tY + tH);     // center stem
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.rect(tX, tY, tW, tH);
    ctx.clip();
    drawSheen(ctx, tX, tY, tW, tH, t, 0.3);
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 30 * scale);
    ctx.fillStyle = '#22c55e';
    ctx.fillText('ASSETS', tX + tW * 0.25, tY + 50 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText('LIABILITIES + EQUITY', tX + tW * 0.75, tY + 50 * scale);
    ctx.restore();

    // Rows
    function side(list, cx, delayBase) {
      list.forEach((r, i) => {
        const rP = seg(t, D, delayBase + i * 0.1, 0.22, easeOutCubic);
        if (rP <= 0) return;
        const y = tY + 90 * scale + i * rowH + rowH / 2 + drift(t, 1.4 * scale, 0.8, i);
        ctx.save();
        popIn(ctx, rP, 8 * scale);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        const leftSide = cx < w / 2;
        if (leftSide) {
          fitText(ctx, 700, 26 * scale, r.n, tW * 0.30);
          ctx.fillStyle = '#e2e8f0';
          ctx.fillText(r.n, tX + 30 * scale, y);
          ctx.textAlign = 'right';
          setFont(ctx, 800, 26 * scale);
          ctx.fillStyle = accent;
          ctx.fillText((r.v * rP).toFixed(1), w / 2 - 40 * scale, y);
        } else {
          fitText(ctx, 700, 26 * scale, r.n, tW * 0.30);
          ctx.fillStyle = '#e2e8f0';
          ctx.fillText(r.n, w / 2 + 40 * scale, y);
          ctx.textAlign = 'right';
          setFont(ctx, 800, 26 * scale);
          ctx.fillStyle = accent;
          ctx.fillText((r.v * rP).toFixed(1), tX + tW - 30 * scale, y);
        }
        ctx.restore();
      });
    }
    side(A, tX + tW * 0.25, 0.25);
    side(L, tX + tW * 0.75, 0.35);

    // Totals + balance check
    const totP = seg(t, D, 0.65, 0.25, easeOutExpo);
    if (totP > 0) {
      const yT = tY + 90 * scale + rows * rowH + 30 * scale;
      ctx.save();
      ctx.globalAlpha = totP;
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(tX + 30 * scale, yT - 26 * scale); ctx.lineTo(w / 2 - 40 * scale, yT - 26 * scale);
      ctx.moveTo(w / 2 + 40 * scale, yT - 26 * scale); ctx.lineTo(tX + tW - 30 * scale, yT - 26 * scale);
      ctx.stroke();

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 30 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText((totA * totP).toFixed(1), w / 2 - 40 * scale, yT);
      ctx.fillText((totL * totP).toFixed(1), tX + tW - 30 * scale, yT);

      const balanced = Math.abs(totA - totL) < 0.05;
      ctx.globalAlpha = totP * pulse(t, 1.15, 0.78, 1);
      drawPill(ctx, balanced ? '✓ BALANCED' : `⚠ GAP $${Math.abs(totA - totL).toFixed(1)}T`, w / 2, yT + 50 * scale, {
        fontSize: 24 * scale,
        bg: balanced ? withAlpha('#22c55e', 0.16) : withAlpha('#f59e0b', 0.16),
        color: balanced ? '#22c55e' : '#f59e0b',
        weight: 900, padX: 20 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, w / 2, tY, ringP, accent, scale);
  }
};

/* ==========================================================
   3. WATERFALL SENIORITY STACK
   ========================================================== */
export const SeniorityStack = {
  id: 'seniority-stack',
  name: 'Liquidation Seniority Stack',
  icon: '🪜',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: {
    rows: 'Senior Debt | 500 | 100\nMezzanine | 200 | 60\nPreferred | 100 | 10\nCommon Equity | 150 | 0',
    assetsAvail: 750,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'rows', label: 'Rows (Tranche | $M | Recovery ¢)', type: 'textarea' },
    { key: 'assetsAvail', label: 'Assets Available ($M)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'WHO GETS PAID FIRST — LIQUIDATION WATERFALL', accent, scale, t, D, 'left');

    const rows = parseLines(p.rows).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { n: a[0] || '', v: parseFloat(a[1]) || 0, rec: parseFloat(a[2]) || 0 };
    }).slice(0, 5);
    if (!rows.length) return;

    const totalV = rows.reduce((s, r) => s + r.v, 0);
    const stackX = w * 0.16, stackW = w * 0.40;
    const stackY = h * 0.26, stackH = h * 0.56;

    let yCursor = stackY;
    rows.forEach((r, i) => {
      const bH = (r.v / totalV) * stackH;
      const bP = seg(t, D, 0.12 + i * 0.12, 0.25, easeOutCubic);
      if (bP <= 0) return;

      const color = r.rec >= 80 ? '#22c55e' : r.rec >= 30 ? '#f59e0b' : r.rec > 0 ? '#ef4444' : '#64748b';

      ctx.save();
      popIn(ctx, bP, 8 * scale);

      roundRect(ctx, stackX, yCursor, stackW * bP, bH - 6 * scale, 10 * scale);
      ctx.fillStyle = withAlpha(color, 0.25);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, stackX, yCursor, stackW * bP, bH - 6 * scale, 10 * scale);
      ctx.clip();
      drawSheen(ctx, stackX, yCursor, stackW, bH, t + i * 0.15, 0.35);
      ctx.restore();

      // Recovery fill (portion of block actually paid)
      if (r.rec > 0) {
        roundRect(ctx, stackX, yCursor, stackW * bP * (r.rec / 100), bH - 6 * scale, 10 * scale);
        ctx.fillStyle = withAlpha(color, 0.55 + 0.15 * pulse(t, 1.1, 0.4, 1));
        ctx.fill();
      }

      for (let k = 0; k < 3; k++) {
        const u = (t * 0.22 + hash01(i * 7 + k) + k * 0.28) % 1;
        ctx.beginPath();
        ctx.arc(stackX + 16 * scale + u * (stackW * bP - 32 * scale), yCursor + (bH - 6 * scale) * (0.3 + 0.4 * hash01(i + k + 2)), 2.4 * scale, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha('#ffffff', 0.25 + 0.35 * pulse(t, 1.8, 0.4, 1));
        ctx.fill();
      }

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      fitText(ctx, 800, 26 * scale, r.n, stackW * 0.55);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(r.n, stackX + 20 * scale, yCursor + bH / 2);

      // Right pill: recovery
      rightPill(ctx, `${r.rec}¢ / $1`, stackX + stackW + 190 * scale, yCursor + bH / 2, {
        fontSize: 22 * scale, bg: withAlpha(color, 0.16), color,
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });

      // Priority number
      ctx.textAlign = 'right';
      setFont(ctx, 900, 26 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText('#' + (i + 1), stackX - 20 * scale, yCursor + bH / 2);

      ctx.restore();
      yCursor += bH;
    });

    // Assets-available marker
    const aP = seg(t, D, 0.6, 0.25, easeOutCubic);
    if (aP > 0) {
      const depth = clamp(Number(p.assetsAvail || 0) / totalV, 0, 1);
      const ay = stackY + stackH * depth;
      ctx.save();
      ctx.globalAlpha = aP * pulse(t, 1.1, 0.78, 1);
      ctx.strokeStyle = '#38bdf8';
      ctx.setLineDash([8 * scale, 6 * scale]);
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(stackX - 30 * scale, ay + drift(t, 2 * scale, 0.9));
      ctx.lineTo(stackX + stackW + 30 * scale, ay + drift(t, 2 * scale, 0.9));
      ctx.stroke();
      ctx.setLineDash([]);
      drawPill(ctx, `ASSETS $${Number(p.assetsAvail || 0)}M`, stackX + stackW + 200 * scale, ay, {
        fontSize: 20 * scale, bg: 'rgba(56,189,248,0.9)', color: '#050a12',
        weight: 900, padX: 14 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, stackX + stackW * 0.5, stackY, ringP, accent, scale);
  }
};

/* ==========================================================
   4. MARGIN CALL CASCADE
   ========================================================== */
export const MarginCallCascade = {
  id: 'margin-call-cascade',
  name: 'Margin Call Cascade',
  icon: '⚠️',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: {
    drop: -20, forced: 42, haircut: 35,
    accent: '#ef4444'
  },
  fields: [
    { key: 'drop',    label: 'Initial Drop %', type: 'number' },
    { key: 'forced',  label: 'Forced Selling ($B)', type: 'number' },
    { key: 'haircut', label: 'Collateral Haircut %', type: 'number' },
    { key: 'accent',  label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'MARGIN CALL CASCADE', accent, scale, t, D, 'left');

    // Falling price steps
    const left = w * 0.08, right = w * 0.62;
    const top = h * 0.30, bottom = h * 0.62;
    const steps = [1.0, 0.8, 0.62, 0.45];

    const drawP = seg(t, D, 0.1, 0.5, easeInOutCubic);
    ctx.save();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5 * scale;
    ctx.lineJoin = 'round';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale;
    ctx.beginPath();
    const nSeg = (steps.length - 1);
    const upto = drawP * nSeg;
    ctx.moveTo(left, top);
    for (let i = 1; i < steps.length; i++) {
      const frac = clamp(upto - (i - 1), 0, 1);
      if (frac <= 0) break;
      const x1 = left + ((right - left) * (i - 1)) / nSeg;
      const x2 = left + ((right - left) * i) / nSeg;
      const y1 = top + (bottom - top) * (1 - steps[i - 1]);
      const y2 = top + (bottom - top) * (1 - steps[i]);
      ctx.lineTo(lerp(x1, x2, frac), y1);
      if (frac >= 1) ctx.lineTo(x2, y2);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();

    for (let k = 0; k < 4; k++) {
      const u = (t * 0.18 + k * 0.22) % 1;
      if (u > drawP) continue;
      const nSeg = (steps.length - 1);
      const segI = Math.min(Math.floor(u * nSeg), nSeg - 1);
      const frac = u * nSeg - segI;
      const x1 = left + ((right - left) * segI) / nSeg;
      const x2 = left + ((right - left) * (segI + 1)) / nSeg;
      const y1 = top + (bottom - top) * (1 - steps[segI]);
      const y2 = top + (bottom - top) * (1 - steps[segI + 1]);
      ctx.beginPath();
      ctx.arc(lerp(x1, x2, frac), lerp(y1, y2, frac), 3.2 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha('#ffffff', 0.4 + 0.4 * pulse(t, 1.8, 0.4, 1));
      ctx.fill();
    }

    // Margin call flags at each step
    for (let i = 1; i < steps.length; i++) {
      const fP = seg(t, D, 0.1 + (i / nSeg) * 0.5, 0.15, easeOutBack);
      if (fP <= 0) continue;
      const x = left + ((right - left) * i) / nSeg;
      const y = top + (bottom - top) * (1 - steps[i]);
      ctx.save();
      ctx.globalAlpha = fP * pulse(t, 1.3, 0.78, 1);
      ctx.translate(0, drift(t, 2 * scale, 1.1, i));
      // Flag pole + banner
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - 46 * scale);
      ctx.stroke();
      roundRect(ctx, x, y - 70 * scale, 130 * scale, 30 * scale, 6 * scale);
      ctx.fillStyle = withAlpha(accent, 0.9);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 16 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('MARGIN CALL ' + i, x + 65 * scale, y - 55 * scale);
      ctx.restore();
    }

    // Forced selling bars (right)
    const bars = [0.33, 0.66, 1.0];
    const bX = w * 0.68, bW = w * 0.26;
    bars.forEach((b, i) => {
      const bP = seg(t, D, 0.35 + i * 0.12, 0.25, easeOutCubic);
      if (bP <= 0) return;
      const y = h * 0.32 + i * 64 * scale;
      ctx.save();
      ctx.globalAlpha = bP;
      roundRect(ctx, bX, y, bW, 34 * scale, 10 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      const bw = bW * b * easeOutCubic(bP);
      roundRect(ctx, bX, y, bw, 34 * scale, 10 * scale);
      ctx.fillStyle = withAlpha(accent, 0.4 + i * 0.25);
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 20 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`FORCED SELLING $${Math.round(Number(p.forced || 0) * b)}B`, bX, y - 14 * scale);
      ctx.restore();
    });

    // Haircut pill
    const hP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (hP > 0) {
      ctx.save();
      ctx.globalAlpha = hP * pulse(t, 1.2, 0.78, 1);
      drawPill(ctx, `✂️ COLLATERAL HAIRCUT +${Number(p.haircut || 0)}%`, w * 0.80, h * 0.72, {
        fontSize: 24 * scale, bg: withAlpha('#f59e0b', 0.16), color: '#f59e0b',
        weight: 900, padX: 20 * scale, padY: 9 * scale
      });
      drawPill(ctx, `⚡ INITIAL SHOCK ${Number(p.drop || 0)}%`, w * 0.30, h * 0.78, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, right, bottom, ringP, accent, scale);
  }
};

/* ==========================================================
   5. SETTLEMENT CHOKEPOINT
   ========================================================== */
export const SettlementChokepoint = {
  id: 'settlement-chokepoint',
  name: 'Settlement Chokepoint',
  icon: '🏦',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: {
    node: 'DTCC', volIn: '5.2M trades/day', backlog: 120,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'node',    label: 'Clearinghouse', type: 'text' },
    { key: 'volIn',   label: 'Inflow Volume', type: 'text' },
    { key: 'backlog', label: 'Backlog (index)', type: 'number' },
    { key: 'accent',  label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'SETTLEMENT CHOKEPOINT — SYSTEMIC FRICTION', accent, scale, t, D, 'left');

    const cx = w / 2, cy = h * 0.52;
    const boxW = 170 * scale, boxH = 130 * scale;

    // Inflow particles converging
    for (let i = 0; i < 10; i++) {
      const u = (t * 0.35 + i * 0.1) % 1;
      const sy = h * 0.30 + (i % 5) * h * 0.10;
      const px = lerp(w * 0.06, cx - boxW / 2 - 20 * scale, u);
      const py = lerp(sy, cy + ((i % 3) - 1) * 20 * scale, u);
      ctx.beginPath();
      ctx.arc(px, py, 6 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.3 + u * 0.6);
      ctx.fill();
    }

    // Queue buildup before the box
    const backlog = Number(p.backlog || 0);
    const qCount = Math.min(Math.round(backlog / 10), 12);
    for (let q = 0; q < qCount; q++) {
      const qx = cx - boxW / 2 - 30 * scale - q * 16 * scale;
      const blink = 0.5 + Math.sin(t * 6 + q) * 0.5;
      ctx.beginPath();
      ctx.arc(qx, cy, 7 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha('#ef4444', 0.4 + blink * 0.5);
      ctx.fill();
    }

    // Clearinghouse box
    const bP = seg(t, D, 0.1, 0.25, easeOutBack);
    ctx.save();
    ctx.globalAlpha = bP;
    drawPanel(ctx, cx - boxW / 2, cy - boxH / 2, boxW, boxH, 16, scale);
    ctx.strokeStyle = withAlpha(accent, 0.6);
    ctx.lineWidth = 3 * scale;
    roundRect(ctx, cx - boxW / 2, cy - boxH / 2, boxW, boxH, 16, scale);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 34 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(String(p.node || 'DTCC').toUpperCase(), cx, cy - 14 * scale);
    setFont(ctx, 600, 18 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('CLEARING', cx, cy + 22 * scale);
    ctx.restore();

    // Outflow (slow trickle)
    for (let i = 0; i < 2; i++) {
      const u = (t * 0.18 + i * 0.5) % 1;
      const px = lerp(cx + boxW / 2 + 20 * scale, w * 0.94, u);
      ctx.beginPath();
      ctx.arc(px, cy, 6 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha('#22c55e', 0.4 + u * 0.5);
      ctx.fill();
    }

    // Pills
    const pP = seg(t, D, 0.5, 0.25, easeOutBack);
    if (pP > 0) {
      ctx.save();
      ctx.globalAlpha = pP;
      drawPill(ctx, '➡️ ' + (p.volIn || ''), w * 0.20, h * 0.24, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 800, padX: 18 * scale, padY: 8 * scale
      });
      drawPill(ctx, '🐌 BACKLOG +' + backlog, w * 0.80, h * 0.24, {
        fontSize: 22 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
        weight: 900, padX: 18 * scale, padY: 8 * scale
      });
      drawPill(ctx, '⚠ SINGLE POINT OF FAILURE', w / 2, h * 0.84, {
        fontSize: 24 * scale, bg: withAlpha('#f59e0b', 0.16), color: '#f59e0b',
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   6. MONOPOLY NODE RADAR
   ========================================================== */
export const MonopolyRadar = {
  id: 'monopoly-radar',
  name: 'Monopoly Node Radar',
  icon: '📡',
  category: 'Geopolitics & Supply Chains',
  duration: 6,
  defaults: {
    nodes: 'ASML | EUV lithography | 90\nTSMC | advanced foundry | 62\nRas Laffan | LNG hub | 20\nMalacca | oil chokepoint | 40',
    accent: '#ef4444'
  },
  fields: [
    { key: 'nodes', label: 'Rows (Node | Function | Share %)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'SINGLE POINTS OF FAILURE — GLOBAL MONOPOLIES', accent, scale, t, D, 'left');

    // Abstract continents
    ctx.save();
    ctx.globalAlpha = 0.5;
    [[0.16, 0.42, 0.22, 0.30], [0.46, 0.34, 0.16, 0.22], [0.66, 0.52, 0.24, 0.34], [0.30, 0.72, 0.14, 0.16]]
      .forEach(([fx, fy, fw, fh]) => {
        roundRect(ctx, w * fx, h * fy, w * fw, h * fh, 40 * scale);
        ctx.fillStyle = 'rgba(148,163,184,0.08)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(148,163,184,0.15)';
        ctx.lineWidth = 2 * scale;
        ctx.stroke();
      });
    ctx.restore();

    const nodes = parseLines(p.nodes).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { n: a[0] || '', f: a[1] || '', s: parseFloat(a[2]) || 0 };
    }).slice(0, 4);
    const POS = [[0.27, 0.44], [0.62, 0.40], [0.72, 0.60], [0.50, 0.66]];

    nodes.forEach((nd, i) => {
      const [fx, fy] = POS[i % POS.length];
      const nx = w * fx, ny = h * fy;
      const nP = seg(t, D, 0.15 + i * 0.12, 0.25, easeOutCubic);
      if (nP <= 0) return;

      ctx.save();
      popIn(ctx, nP, 10 * scale);
      ctx.translate(nx, ny);
      ctx.scale(slamScale(nP), slamScale(nP));
      ctx.translate(-nx, -ny);

      // Radar rings
      for (let r = 0; r < 3; r++) {
        const phase = ((t * 0.6 + r * 0.33 + i * 0.1) % 1);
        ctx.beginPath();
        ctx.arc(nx, ny, phase * 70 * scale, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(accent, (1 - phase) * 0.5);
        ctx.lineWidth = 2.5 * scale;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(nx, ny, 9 * scale * pulse(t, 1.2, 0.9, 1.12), 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 14 * scale * pulse(t, 1.15, 0.5, 1);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Label chip
      const chipY = ny - 60 * scale + drift(t, 2 * scale, 0.8, i);
      setFont(ctx, 800, 20 * scale);
      const txt = `${nd.n} — ${nd.s}%`;
      const tw = ctx.measureText(txt).width;
      roundRect(ctx, nx - tw / 2 - 14 * scale, chipY - 20 * scale, tw + 28 * scale, 40 * scale, 10 * scale);
      ctx.fillStyle = 'rgba(8,15,30,0.92)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.5);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, nx - tw / 2 - 14 * scale, chipY - 20 * scale, tw + 28 * scale, 40 * scale, 10 * scale);
      ctx.clip();
      drawSheen(ctx, nx - tw / 2 - 14 * scale, chipY - 20 * scale, tw + 28 * scale, 40 * scale, t + i * 0.2, 0.4);
      ctx.restore();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(txt, nx, chipY);

      setFont(ctx, 600, 16 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(truncate(nd.f, 24), nx, ny + 40 * scale);
      ctx.restore();
    });

    const fP = seg(t, D, 0.7, 0.2, easeOutCubic);
    if (fP > 0) {
      ctx.save();
      ctx.globalAlpha = fP * pulse(t, 1.2, 0.78, 1);
      drawPill(ctx, '⚠️ ONE FAILURE = GLOBAL SUPPLY SHOCK', w / 2, h * 0.90, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    if (nodes.length) {
      const [fx, fy] = POS[0];
      drawImpactRing(ctx, w * fx, h * fy, ringP, accent, scale);
    }
  }
};

/* ==========================================================
   7. SANCTIONS IRON CURTAIN
   ========================================================== */
export const SanctionsCurtain = {
  id: 'sanctions-curtain',
  name: 'Sanctions Iron Curtain',
  icon: '🚧',
  category: 'Geopolitics & Supply Chains',
  duration: 6,
  defaults: {
    blocA: 'US / EU', blocB: 'TARGET NATION',
    restricted: 'EUV chips\nJet engines\nSWIFT access\nDual-use AI GPUs',
    accent: '#ef4444'
  },
  fields: [
    { key: 'blocA', label: 'Bloc A', type: 'text' },
    { key: 'blocB', label: 'Bloc B', type: 'text' },
    { key: 'restricted', label: 'Restricted Items (one per line)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'TECHNOLOGY IRON CURTAIN', accent, scale, t, D, 'center');

    // Two blocs
    const bP = seg(t, D, 0.08, 0.25, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = bP;
    roundRect(ctx, w * 0.06, h * 0.30, w * 0.36, h * 0.44, 26 * scale);
    ctx.fillStyle = 'rgba(56,189,248,0.10)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(56,189,248,0.4)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 30 * scale);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(p.blocA || 'US / EU', w * 0.24, h * 0.52);

    roundRect(ctx, w * 0.58, h * 0.30, w * 0.36, h * 0.44, 26 * scale);
    ctx.fillStyle = 'rgba(239,68,68,0.10)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(239,68,68,0.4)';
    ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.fillText(p.blocB || 'TARGET', w * 0.76, h * 0.52);
    ctx.restore();

    // Descending digital wall
    const wallX = w * 0.50;
    const segs = 14;
    const wallTop = h * 0.26, wallBot = h * 0.78;
    const dropP = seg(t, D, 0.2, 0.4, easeInOutCubic);
    const litCount = Math.floor(segs * dropP);
    for (let i = 0; i < litCount; i++) {
      const sy = wallTop + ((wallBot - wallTop) / segs) * i;
      const flick = 0.6 + Math.sin(t * 8 + i * 2) * 0.4;
      ctx.save();
      ctx.globalAlpha = flick;
      roundRect(ctx, wallX - 8 * scale, sy, 16 * scale, ((wallBot - wallTop) / segs) - 6 * scale, 4 * scale);
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();
    }

    // Restricted item chips
    const items = parseLines(p.restricted).slice(0, 4);
    items.forEach((it, i) => {
      const iP = seg(t, D, 0.45 + i * 0.1, 0.2, easeOutBack);
      if (iP <= 0) return;
      const y = h * 0.34 + i * (h * 0.115);
      ctx.save();
      ctx.globalAlpha = iP;
      drawPill(ctx, '🚫 ' + it, wallX, y, {
        fontSize: 20 * scale, bg: 'rgba(8,15,30,0.95)', color: '#f8fafc',
        weight: 700, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    });

    // Stamp
    const sP = seg(t, D, 0.75, 0.18, easeOutBack);
    if (sP > 0) {
      ctx.save();
      ctx.globalAlpha = sP;
      ctx.translate(w * 0.78, h * 0.24);
      ctx.rotate(-0.12);
      ctx.scale(1.5 - 0.5 * sP, 1.5 - 0.5 * sP);
      setFont(ctx, 900, 26 * scale);
      const st = 'EXPORT BLACKLIST';
      const stW = ctx.measureText(st).width + 40 * scale;
      roundRect(ctx, -stW / 2, -26 * scale, stW, 52 * scale, 8 * scale);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st, 0, 0);
      ctx.restore();
    }
  }
};

/* ==========================================================
   8. SUBSEA CABLE HIGHWAY
   ========================================================== */
export const SubseaCable = {
  id: 'subsea-cable',
  name: 'Subsea Cable Highway',
  icon: '🌊',
  category: 'Geopolitics & Supply Chains',
  duration: 6,
  defaults: {
    cable: 'MAREA', cap: '200 Tbps',
    landA: 'Virginia, US', landB: 'Bilbao, ES',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'cable', label: 'Cable Name', type: 'text' },
    { key: 'cap',   label: 'Capacity', type: 'text' },
    { key: 'landA', label: 'Landing A', type: 'text' },
    { key: 'landB', label: 'Landing B', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'THE INTERNET IS UNDERWATER', accent, scale, t, D, 'left');

    const waterY = h * 0.42;

    // Sea
    const sea = ctx.createLinearGradient(0, waterY, 0, h);
    sea.addColorStop(0, 'rgba(8,40,70,0.5)');
    sea.addColorStop(1, 'rgba(2,10,25,0.9)');
    ctx.fillStyle = sea;
    ctx.fillRect(0, waterY, w, h - waterY);

    ctx.save();
    ctx.strokeStyle = withAlpha(accent, 0.45);
    ctx.lineWidth = 2.5 * scale;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 10 * scale) {
      const wy = waterY + Math.sin(x / (70 * scale) + t * 1.8) * 5 * scale;
      if (x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
    }
    ctx.stroke();
    ctx.restore();

    // Land strips
    const lP = seg(t, D, 0.08, 0.25, easeOutCubic);
    const landBob = drift(t, 2.5 * scale, 0.5);
    ctx.save();
    ctx.globalAlpha = lP;
    roundRect(ctx, w * 0.04, h * 0.26 + landBob, w * 0.16, h * 0.16, 16 * scale);
    ctx.fillStyle = 'rgba(148,163,184,0.12)';
    ctx.fill();
    ctx.save();
    roundRect(ctx, w * 0.04, h * 0.26 + landBob, w * 0.16, h * 0.16, 16 * scale);
    ctx.clip();
    drawSheen(ctx, w * 0.04, h * 0.26 + landBob, w * 0.16, h * 0.16, t, 0.3);
    ctx.restore();
    roundRect(ctx, w * 0.80, h * 0.26 - landBob, w * 0.16, h * 0.16, 16 * scale);
    ctx.fill();

    // Landing points
    ctx.beginPath();
    ctx.arc(w * 0.18, h * 0.42, 10 * scale * pulse(t, 1.2, 0.9, 1.12), 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale * pulse(t, 1.1, 0.5, 1);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(w * 0.82, h * 0.42, 10 * scale * pulse(t, 1.2, 0.9, 1.12), 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 22 * scale);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(p.landA || '', w * 0.12, h * 0.24);
    ctx.fillText(p.landB || '', w * 0.88, h * 0.24);
    ctx.restore();

    // Cable curve + pulses
    const p0 = { x: w * 0.18, y: h * 0.44 };
    const p1 = { x: w * 0.50, y: h * 0.86 };
    const p2 = { x: w * 0.82, y: h * 0.44 };
    const cP = seg(t, D, 0.2, 0.35, easeInOutCubic);

    ctx.save();
    ctx.strokeStyle = withAlpha(accent, 0.7);
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    const steps = 30;
    for (let s = 0; s <= steps * cP; s++) {
      const pt = qPoint(p0, p1, p2, s / steps);
      if (s === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();

    // Data pulses
    for (let k = 0; k < 4; k++) {
      const u = (t * 0.25 + k * 0.25) % 1;
      const pt = qPoint(p0, p1, p2, u);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 7 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.restore();

    // Capacity pill
    const capP = seg(t, D, 0.6, 0.22, easeOutBack);
    if (capP > 0) {
      ctx.save();
      ctx.globalAlpha = capP * pulse(t, 1.05, 0.82, 1);
      drawPill(ctx, `🔌 ${p.cable || 'CABLE'} — ${p.cap || ''}`, w / 2, h * 0.66 + drift(t, 2 * scale, 0.8), {
        fontSize: 26 * scale, bg: withAlpha(accent, 0.9), color: '#050a12',
        weight: 900, padX: 22 * scale, padY: 10 * scale
      });
      drawPill(ctx, '≈99% OF INTERCONTINENTAL DATA TRAVELS BY SEA', w / 2, h * 0.92, {
        fontSize: 22 * scale, bg: 'rgba(255,255,255,0.06)', color: '#94a3b8',
        weight: 700, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, p1.x, p1.y, ringP, accent, scale);
  }
};

/* ==========================================================
   9. ENERGY PIPELINE NETWORK
   ========================================================== */
export const EnergyPipeline = {
  id: 'energy-pipeline',
  name: 'Energy Pipeline Network',
  icon: '🛢️',
  category: 'Geopolitics & Supply Chains',
  duration: 6,
  defaults: {
    source: 'RUSSIA', consumer: 'EU',
    before: 40, after: 8, lng: 5,
    accent: '#f59e0b'
  },
  fields: [
    { key: 'source',   label: 'Source', type: 'text' },
    { key: 'consumer', label: 'Consumer', type: 'text' },
    { key: 'before',   label: 'Before Share %', type: 'number' },
    { key: 'after',    label: 'After Share %', type: 'number' },
    { key: 'lng',      label: 'LNG Terminals', type: 'number' },
    { key: 'accent',   label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'ENERGY WEAPONIZATION — PIPE vs LNG', accent, scale, t, D, 'left');

    const srcX = w * 0.14, conX = w * 0.86, pipeY = h * 0.40;

    // Nodes
    const nP = seg(t, D, 0.08, 0.25, easeOutBack);
    ctx.save();
    ctx.globalAlpha = nP;
    [[srcX, p.source || 'SOURCE', '#ef4444'], [conX, p.consumer || 'CONSUMER', '#38bdf8']].forEach(([x, label, c], i) => {
      ctx.beginPath();
      ctx.arc(x, pipeY, 44 * scale * pulse(t, 0.9, 0.97, 1.04), 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(c, 0.15);
      ctx.fill();
      ctx.strokeStyle = c;
      ctx.lineWidth = 3 * scale;
      ctx.shadowColor = c;
      ctx.shadowBlur = 12 * scale * pulse(t, 1.1, 0.4, 1);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 20 * scale);
      ctx.fillStyle = c;
      ctx.fillText(label, x, pipeY + drift(t, 1.5 * scale, 0.7, i));
    });
    ctx.restore();

    // Main pipe (closing valve)
    ctx.save();
    roundRect(ctx, srcX + 50 * scale, pipeY - 14 * scale, conX - srcX - 100 * scale, 28 * scale, 14 * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fill();

    // Flow particles slowing/stopping
    const valveClose = seg(t, D, 0.3, 0.3, easeInOutCubic);
    const speed = 0.3 * (1 - valveClose * 0.9);
    for (let k = 0; k < 6; k++) {
      const u = (t * speed + k / 6) % 1;
      const px = lerp(srcX + 60 * scale, conX - 60 * scale, u);
      ctx.beginPath();
      ctx.arc(px, pipeY, 6 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, (1 - valveClose) * 0.8);
      ctx.fill();
    }

    // Valve X
    const vx = (srcX + conX) / 2;
    const vJitter = drift(t, 2 * scale, 2.4);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 6 * scale;
    ctx.lineCap = 'round';
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = 12 * scale * pulse(t, 1.5, 0.45, 1);
    ctx.beginPath();
    ctx.moveTo(vx - 16 * scale + vJitter, pipeY - 16 * scale);
    ctx.lineTo(vx + 16 * scale + vJitter, pipeY + 16 * scale);
    ctx.moveTo(vx + 16 * scale + vJitter, pipeY - 16 * scale);
    ctx.lineTo(vx - 16 * scale + vJitter, pipeY + 16 * scale);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();

    // Alt LNG route (dashed, ships)
    const aP = seg(t, D, 0.45, 0.3, easeInOutCubic);
    const l0 = { x: srcX, y: pipeY + 60 * scale };
    const l1 = { x: w * 0.5, y: h * 0.86 };
    const l2 = { x: conX, y: pipeY + 60 * scale };
    ctx.save();
    ctx.globalAlpha = aP;
    ctx.strokeStyle = withAlpha('#38bdf8', 0.6);
    ctx.setLineDash([10 * scale, 8 * scale]);
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(l0.x, l0.y);
    ctx.quadraticCurveTo(l1.x, l1.y, l2.x, l2.y);
    ctx.stroke();
    ctx.setLineDash([]);

    const ship = qPoint(l0, l1, l2, (t * 0.15) % 1);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 400, 26 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('🚢', ship.x, ship.y);
    ctx.restore();

    // Pills
    const pP = seg(t, D, 0.6, 0.25, easeOutBack);
    if (pP > 0) {
      ctx.save();
      ctx.globalAlpha = pP * pulse(t, 1.05, 0.82, 1);
      drawPill(ctx, `PIPE ${Number(p.before || 0)}% → ${Number(p.after || 0)}%`, w * 0.30, h * 0.24, {
        fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
        weight: 900, padX: 20 * scale, padY: 9 * scale
      });
      drawPill(ctx, `⚓ +${Number(p.lng || 0)} LNG TERMINALS`, w * 0.72, h * 0.24, {
        fontSize: 24 * scale, bg: withAlpha('#38bdf8', 0.16), color: '#38bdf8',
        weight: 900, padX: 20 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, vx, pipeY, ringP, '#ef4444', scale);
  }
};

/* ==========================================================
   10. TARIFF ESCALATION LADDER
   ========================================================== */
export const TariffLadder = {
  id: 'tariff-ladder',
  name: 'Tariff Escalation Ladder',
  icon: '🪜',
  category: 'Geopolitics & Supply Chains',
  duration: 6,
  defaults: {
    countryA: 'US', countryB: 'CN',
    rounds: 'US +10% steel\nCN +25% agriculture\nUS +60% EVs\nCN +125% autos',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'countryA', label: 'Country A', type: 'text' },
    { key: 'countryB', label: 'Country B', type: 'text' },
    { key: 'rounds', label: 'Rounds (COUNTRY +X% goods)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'TARIFF ESCALATION LADDER', accent, scale, t, D, 'left');

    const rounds = parseLines(p.rounds).slice(0, 5);
    const n = rounds.length;
    if (!n) return;

    const left = w * 0.10, right = w * 0.90;
    const bottom = h * 0.76, top = h * 0.28;
    const stepW = (right - left) / n;

    rounds.forEach((r, i) => {
      const isA = r.toUpperCase().startsWith(String(p.countryA || 'US').toUpperCase());
      const color = isA ? accent : '#ef4444';
      const hFrac = (i + 1) / n;
      const bH = (bottom - top) * hFrac * 0.9;

      const bP = seg(t, D, 0.12 + i * 0.13, 0.28, easeOutCubic);
      if (bP <= 0) return;

      const x = left + i * stepW + stepW * 0.15;
      const bw = stepW * 0.7;
      const y = bottom - bH * easeOutCubic(bP);

      ctx.save();
      popIn(ctx, bP, 10 * scale);
      ctx.translate(x + bw / 2, y);
      ctx.scale(slamScale(bP), slamScale(bP));
      ctx.translate(-(x + bw / 2), -y);

      const grad = ctx.createLinearGradient(0, y, 0, bottom);
      grad.addColorStop(0, color);
      grad.addColorStop(1, withAlpha(color, 0.4));
      roundRect(ctx, x, y, bw, bottom - y, 12 * scale);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.save();
      roundRect(ctx, x, y, bw, bottom - y, 12 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, bw, bottom - y, t + i * 0.12, 0.35);
      ctx.restore();

      // Round label + % on top
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 26 * scale);
      ctx.fillStyle = color;
      const pctMatch = r.match(/\+?(\d+)%/);
      ctx.fillText((pctMatch ? pctMatch[1] : '?') + '%', x + bw / 2, y - 16 * scale + drift(t, 2 * scale, 0.9, i));

      // Country chip
      drawPill(ctx, isA ? '🇦 ' + (p.countryA || 'A') : '🇧 ' + (p.countryB || 'B'), x + bw / 2, y - 52 * scale, {
        fontSize: 18 * scale, bg: withAlpha(color, 0.16), color,
        weight: 900, padX: 12 * scale, padY: 6 * scale
      });

      // Goods text below
      setFont(ctx, 600, 18 * scale);
      ctx.fillStyle = '#94a3b8';
      const goods = r.replace(/^[A-Za-z]+\s*/, '').replace(/\+?\d+%/, '').trim();
      ctx.fillText(truncate(goods || r, 14), x + bw / 2, bottom + 30 * scale);
      ctx.restore();

      // Retaliation arrow to next
      if (i < n - 1) {
        const aP = seg(t, D, 0.2 + i * 0.13, 0.15, easeOutCubic);
        if (aP > 0) {
          const ax = left + (i + 1) * stepW;
          ctx.save();
          ctx.globalAlpha = aP;
          ctx.strokeStyle = 'rgba(255,255,255,0.5)';
          ctx.lineWidth = 3 * scale;
          ctx.beginPath();
          ctx.moveTo(ax - 14 * scale, bottom - bH - 30 * scale);
          ctx.quadraticCurveTo(ax, bottom - bH - 60 * scale, ax + 14 * scale, bottom - bH - 30 * scale);
          ctx.stroke();
          ctx.restore();
        }
      }
    });

    const eP = seg(t, D, 0.75, 0.2, easeOutBack);
    if (eP > 0) {
      ctx.save();
      ctx.globalAlpha = eP * pulse(t, 1.15, 0.78, 1);
      drawPill(ctx, '⚠️ TIT-FOR-TAT SPIRAL — CONSUMERS PAY THE BILL', w / 2, h * 0.90, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, left + (n - 0.5) * stepW, top + 20 * scale, ringP, accent, scale);
  }
};
