/* ============================================
   consumer-jargon.js — Suite E6 (20 templates)
   Consumer Stress, Housing & Banking (15)
   + Jargon Translators & Definitions (5)
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber,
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
   1. MORTGAGE RATE LOCK-IN
   ========================================================== */
export const MortgageRateLockIn = {
  id: 'mortgage-rate-lock-in-golden-handcuffs',
  name: 'Mortgage Rate Lock-In',
  icon: '🔒',
  category: 'Consumer & Housing',
  duration: 6,
  defaults: { currentRate: 3.0, marketRate: 7.5, accent: '#f59e0b' },
  fields: [
    { key: 'currentRate', label: 'Current Mortgage Rate %', type: 'number' },
    { key: 'marketRate', label: 'Market Rate %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'GOLDEN HANDCUFFS — RATE LOCK-IN', accent, scale, t, D, 'center');

    const current = Number(p.currentRate || 3.0);
    const market = Number(p.marketRate || 7.5);
    const spread = market - current;
    const cx = w / 2;
    const cy = h * 0.46 + drift(t, 3 * scale, 0.55, 0.2);
    const houseP = seg(t, D, 0.08, 0.22, easeOutBack);
    const lockP = seg(t, D, 0.28, 0.30, easeInOutCubic);
    const rateP = seg(t, D, 0.16, 0.34, easeOutExpo);
    const shownCur = lerp(0, current, rateP);
    const shownMkt = lerp(0, market, rateP);

    if (houseP > 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(slamScale(houseP), slamScale(houseP));
      ctx.globalAlpha = houseP;
      const hw = 120 * scale, hh = 84 * scale;
      roundRect(ctx, -hw / 2, -hh / 2 + 8 * scale, hw, hh, 4 * scale);
      ctx.fillStyle = '#334155';
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.4);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-hw / 2 - 14 * scale, -hh / 2 + 12 * scale);
      ctx.lineTo(0, -hh / 2 - 52 * scale);
      ctx.lineTo(hw / 2 + 14 * scale, -hh / 2 + 12 * scale);
      ctx.closePath();
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      ctx.stroke();
      roundRect(ctx, -12 * scale, hh / 2 - 32 * scale, 24 * scale, 32 * scale, 3 * scale);
      ctx.fillStyle = withAlpha(accent, 0.55);
      ctx.fill();
      roundRect(ctx, -hw / 2 + 16 * scale, -8 * scale, 22 * scale, 16 * scale, 2 * scale);
      ctx.fillStyle = withAlpha('#38bdf8', 0.42);
      ctx.fill();
      roundRect(ctx, hw / 2 - 38 * scale, -8 * scale, 22 * scale, 16 * scale, 2 * scale);
      ctx.fill();
      ctx.restore();
    }

    const cuffP = seg(t, D, 0.24, 0.24, easeOutBack);
    if (cuffP > 0) {
      const cuffY = cy + 18 * scale;
      const r = 34 * scale;
      const gap = lerp(96 * scale, 54 * scale, lockP);
      const leftX = cx - gap + drift(t, 2 * scale, 1.1, 0);
      const rightX = cx + gap + drift(t, 2 * scale, 1.05, 1.3);
      const gold = '#fbbf24';
      function cuff(x, y, rot) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = gold;
        ctx.lineWidth = 8 * scale;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, r - 11 * scale, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha('#fde68a', 0.75);
        ctx.lineWidth = 2 * scale;
        ctx.stroke();
        roundRect(ctx, -9 * scale, -r - 9 * scale, 18 * scale, 14 * scale, 3 * scale);
        ctx.fillStyle = gold;
        ctx.fill();
        ctx.restore();
      }
      ctx.save();
      ctx.globalAlpha = cuffP * pulse(t, 0.9, 0.86, 1);
      cuff(leftX, cuffY, -0.18 * (1 - lockP));
      cuff(rightX, cuffY, 0.18 * (1 - lockP));
      ctx.strokeStyle = withAlpha(gold, 0.9);
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(leftX + r * 0.65, cuffY);
      ctx.lineTo(rightX - r * 0.65, cuffY);
      ctx.stroke();
      for (let i = 0; i < 5; i++) {
        const u = (i + 0.5) / 5;
        const lx = lerp(leftX + r, rightX - r, u);
        ctx.beginPath();
        ctx.ellipse(lx, cuffY, 7 * scale, 5 * scale, 0, 0, Math.PI * 2);
        ctx.strokeStyle = gold;
        ctx.lineWidth = 2.5 * scale;
        ctx.stroke();
      }
      ctx.restore();
      drawSheen(ctx, leftX - r, cuffY - r - 8 * scale, (rightX - leftX) + 2 * r, 2 * r + 16 * scale, t, 0.42);
    }

    const padP = seg(t, D, 0.40, 0.18, easeOutBack);
    if (padP > 0) {
      const px = cx + 52 * scale, py = cy - 28 * scale;
      ctx.save();
      ctx.translate(px, py);
      ctx.scale(slamScale(padP), slamScale(padP));
      ctx.globalAlpha = padP;
      ctx.beginPath();
      ctx.arc(0, -10 * scale, 12 * scale, Math.PI, 0);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5 * scale;
      ctx.stroke();
      roundRect(ctx, -16 * scale, -8 * scale, 32 * scale, 28 * scale, 5 * scale);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 4 * scale, 4 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.restore();
    }

    const ringP = seg(t, D, 0.52, 0.12, easeOutCubic);
    drawImpactRing(ctx, cx, cy + 18 * scale, ringP, accent, scale);

    if (rateP > 0) {
      ctx.save();
      popIn(ctx, rateP, 16 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 40 * scale);
      ctx.fillStyle = '#22c55e';
      ctx.fillText(`${shownCur.toFixed(1)}%`, cx - w * 0.30, cy - 8 * scale);
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('LOCKED RATE', cx - w * 0.30, cy + 26 * scale);
      setFont(ctx, 900, 40 * scale);
      ctx.fillStyle = '#ef4444';
      ctx.fillText(`${shownMkt.toFixed(1)}%`, cx + w * 0.30, cy - 8 * scale);
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('MARKET RATE', cx + w * 0.30, cy + 26 * scale);
      ctx.restore();
    }

    const sP = seg(t, D, 0.44, 0.20, easeOutBack);
    if (sP > 0) {
      const sy = cy + 108 * scale + drift(t, 2 * scale, 0.7, 0.8);
      ctx.save();
      ctx.translate(cx, sy);
      const ps = slamScale(sP) * pulse(t, 1.05, 0.96, 1.06);
      ctx.scale(ps, ps);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 26 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(`+${spread.toFixed(1)} pts`, 0, 0);
      ctx.restore();
    }

    for (let i = 0; i < 12; i++) {
      const seed = i * 19.7;
      const u = ((Math.sin(seed) * 43758.5) % 1 + 1) % 1;
      const aP = seg(t, D, 0.48 + u * 0.18, 0.22, easeOutCubic);
      if (aP <= 0) continue;
      ctx.save();
      ctx.globalAlpha = aP * 0.45 * pulse(t + i, 1.1, 0.4, 1);
      ctx.beginPath();
      ctx.arc(
        cx + (u - 0.5) * 220 * scale,
        cy + 20 * scale + drift(t, 8 * scale, 1.2, i),
        (1.4 + u * 2.2) * scale, 0, Math.PI * 2
      );
      ctx.fillStyle = i % 3 === 0 ? accent : '#fde68a';
      ctx.fill();
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'CANNOT SELL — INVENTORY FROZEN', cx, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   2. AFFORDABILITY GAP DIVERGENCE
   ========================================================== */
export const AffordabilityGapDivergence = {
  id: 'affordability-gap-divergence',
  name: 'Affordability Gap Divergence',
  icon: '📉',
  category: 'Consumer & Housing',
  duration: 6,
  defaults: { accent: '#ef4444' },
  fields: [{ key: 'accent', label: 'Accent Color', type: 'color' }],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'AFFORDABILITY GAP — PRICE vs INCOME', accent, scale, t, D, 'center');

    const startX = w * 0.12, endX = w * 0.86;
    const baseY = h * 0.72, topY = h * 0.28;
    const range = baseY - topY;
    const lP = seg(t, D, 0.12, 0.48, easeInOutCubic);
    const nPts = 48;
    const drawn = Math.max(1, Math.floor(nPts * lP));
    const incY = (u) => baseY - u * 0.26 * range;
    const priceY = (u) => baseY - Math.pow(u, 1.55) * 0.88 * range;

    ctx.save();
    ctx.strokeStyle = withAlpha('#94a3b8', 0.12);
    ctx.lineWidth = 1 * scale;
    ctx.setLineDash([6 * scale, 8 * scale]);
    ctx.beginPath();
    ctx.moveTo(startX, baseY);
    ctx.lineTo(endX, baseY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const gP = seg(t, D, 0.38, 0.22, easeOutCubic);
    if (gP > 0 && lP > 0.15) {
      ctx.save();
      ctx.globalAlpha = gP * pulse(t, 0.7, 0.12, 0.22);
      ctx.beginPath();
      ctx.moveTo(startX, incY(0));
      for (let i = 0; i <= drawn; i++) {
        const u = i / nPts;
        ctx.lineTo(startX + u * (endX - startX), priceY(u));
      }
      for (let i = drawn; i >= 0; i--) {
        const u = i / nPts;
        ctx.lineTo(startX + u * (endX - startX), incY(u));
      }
      ctx.closePath();
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= drawn; i++) {
      const u = i / nPts;
      const x = startX + u * (endX - startX);
      const y = incY(u);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 4 * scale;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i <= drawn; i++) {
      const u = i / nPts;
      const x = startX + u * (endX - startX);
      const y = priceY(u);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5 * scale;
    ctx.stroke();
    ctx.restore();

    const tipU = drawn / nPts;
    const incTip = { x: startX + tipU * (endX - startX), y: incY(tipU) };
    const prTip = { x: startX + tipU * (endX - startX), y: priceY(tipU) };
    if (lP > 0.08) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(incTip.x, incTip.y, 7 * scale * pulse(t, 1.1, 0.9, 1.12), 0, Math.PI * 2);
      ctx.fillStyle = '#22c55e';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(prTip.x, prTip.y, 8 * scale * pulse(t, 1.2, 0.92, 1.14), 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    const labP = seg(t, D, 0.22, 0.20, easeOutCubic);
    if (labP > 0) {
      ctx.save();
      popIn(ctx, labP, 10 * scale);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 14 * scale);
      ctx.fillStyle = '#86efac';
      ctx.fillText('INCOMES', startX, incY(0) + 22 * scale + drift(t, 2 * scale, 0.6, 0));
      ctx.fillStyle = accent;
      ctx.fillText('HOME PRICES', startX, priceY(0.08) - 18 * scale + drift(t, 2 * scale, 0.55, 1.2));
      ctx.restore();
    }

    const gapAmt = seg(t, D, 0.40, 0.28, easeOutExpo);
    if (gapAmt > 0) {
      const midX = endX - 8 * scale;
      const midY = (incTip.y + prTip.y) / 2 + drift(t, 3 * scale, 0.8, 0.4);
      ctx.save();
      ctx.globalAlpha = gapAmt;
      ctx.strokeStyle = withAlpha(accent, 0.7);
      ctx.lineWidth = 2 * scale;
      ctx.setLineDash([4 * scale, 4 * scale]);
      ctx.beginPath();
      ctx.moveTo(midX, incTip.y);
      ctx.lineTo(midX, prTip.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('GAP', midX - 12 * scale, midY);
      ctx.restore();
    }

    const ringP = seg(t, D, 0.52, 0.12, easeOutCubic);
    drawImpactRing(ctx, prTip.x, prTip.y, ringP, accent, scale);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'WIDEST AFFORDABILITY GAP IN 40 YEARS', w / 2, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   3. RENT VS OWN SPREAD
   ========================================================== */
export const RentVsOwnSpread = {
  id: 'rent-vs-own-monthly-spread',
  name: 'Rent vs Own Spread',
  icon: '🏘️',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: { rent: 2400, own: 3800, accent: '#f59e0b' },
  fields: [
    { key: 'rent', label: 'Monthly Rent ($)', type: 'number' },
    { key: 'own', label: 'Monthly Own ($)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'RENT vs OWN — MONTHLY COST SPREAD', accent, scale, t, D, 'center');

    const rent = Number(p.rent || 2400);
    const own = Number(p.own || 3800);
    const spread = own - rent;
    const pctMore = rent > 0 ? Math.round((own / rent - 1) * 100) : 0;
    const cx = w / 2;
    const barMaxH = h * 0.32;
    const barW = Math.min(w * 0.16, 150 * scale);
    const maxVal = Math.max(rent, own, 1);
    const baseY = h * 0.72;
    const bP = seg(t, D, 0.14, 0.38, easeOutQuart);
    const shownRent = Math.round(lerp(0, rent, bP));
    const shownOwn = Math.round(lerp(0, own, bP));

    function house(hx, hy, color, s) {
      ctx.save();
      ctx.translate(hx, hy);
      ctx.scale(s, s);
      const hw = 54 * scale, hh = 36 * scale;
      roundRect(ctx, -hw / 2, -hh / 2 + 4 * scale, hw, hh, 3 * scale);
      ctx.fillStyle = '#334155';
      ctx.fill();
      ctx.strokeStyle = withAlpha(color, 0.7);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-hw / 2 - 8 * scale, -hh / 2 + 6 * scale);
      ctx.lineTo(0, -hh / 2 - 22 * scale);
      ctx.lineTo(hw / 2 + 8 * scale, -hh / 2 + 6 * scale);
      ctx.closePath();
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      ctx.stroke();
      roundRect(ctx, -7 * scale, hh / 2 - 16 * scale, 14 * scale, 16 * scale, 2 * scale);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }

    function keyIcon(kx, ky, rot) {
      ctx.save();
      ctx.translate(kx, ky);
      ctx.rotate(rot);
      ctx.strokeStyle = accent;
      ctx.fillStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, 8 * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(8 * scale, 0);
      ctx.lineTo(28 * scale, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(20 * scale, 0);
      ctx.lineTo(20 * scale, 8 * scale);
      ctx.moveTo(26 * scale, 0);
      ctx.lineTo(26 * scale, 10 * scale);
      ctx.stroke();
      ctx.restore();
    }

    const cols = [
      { dir: -1, val: rent, shown: shownRent, color: '#22c55e', label: 'RENT' },
      { dir: 1, val: own, shown: shownOwn, color: accent, label: 'OWN' }
    ];
    cols.forEach((col, i) => {
      const x = cx + col.dir * (barW * 1.35);
      const barH = (col.val / maxVal) * barMaxH * bP;
      const top = baseY - barH;
      const hP = seg(t, D, 0.10 + i * 0.06, 0.20, easeOutBack);
      if (hP > 0) house(x, top - 38 * scale + drift(t, 2 * scale, 0.7, i), col.color, slamScale(hP));
      ctx.save();
      ctx.globalAlpha = bP;
      roundRect(ctx, x - barW / 2, top, barW, barH, 8 * scale);
      ctx.fillStyle = withAlpha(col.color, 0.55);
      ctx.fill();
      ctx.strokeStyle = withAlpha(col.color, 0.8);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      drawSheen(ctx, x - barW / 2, top, barW, barH, t, 0.3 + i * 0.05);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`$${formatNumber(col.shown)}`, x, top - 12 * scale);
      setFont(ctx, 800, 14 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(col.label, x, baseY + 22 * scale);
      ctx.restore();
    });

    const keyP = seg(t, D, 0.32, 0.20, easeOutBack);
    if (keyP > 0) {
      const ownX = cx + barW * 1.35;
      const ownTop = baseY - (own / maxVal) * barMaxH * bP;
      ctx.save();
      ctx.globalAlpha = keyP;
      ctx.strokeStyle = withAlpha(accent, 0.5);
      ctx.lineWidth = 1.5 * scale;
      ctx.beginPath();
      ctx.moveTo(ownX + 18 * scale, ownTop - 30 * scale);
      ctx.lineTo(ownX + 36 * scale, ownTop + 8 * scale);
      ctx.stroke();
      ctx.restore();
      keyIcon(ownX + 36 * scale, ownTop + 10 * scale + drift(t, 3 * scale, 1.2, 0.5), 0.35 + drift(t, 0.08, 1.4, 0));
    }

    const sP = seg(t, D, 0.42, 0.22, easeOutBack);
    if (sP > 0) {
      const sy = h * 0.42 + drift(t, 3 * scale, 0.65, 0.2);
      ctx.save();
      ctx.translate(cx, sy);
      const ps = slamScale(sP) * pulse(t, 1.15, 0.94, 1.08);
      ctx.scale(ps, ps);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 28 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(`$${formatNumber(Math.round(spread * sP))}`, 0, 0);
      setFont(ctx, 700, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('/mo SPREAD', 0, 22 * scale);
      ctx.restore();
      drawGrowLine(ctx, cx, sy + 36 * scale, 90 * scale, sP, accent, scale, 3);
    }

    const ringP = seg(t, D, 0.52, 0.12, easeOutCubic);
    drawImpactRing(ctx, cx, h * 0.42, ringP, accent, scale);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `SPREAD $${formatNumber(spread)}/mo — OWNING COSTS ${pctMore}% MORE`, cx, h * 0.92, {
        fontSize: 16 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   4. CREDIT SCORE MIGRATION
   ========================================================== */
export const CreditScoreMigration = {
  id: 'credit-score-migration-curve',
  name: 'Credit Score Migration',
  icon: '📉',
  category: 'Consumer & Housing',
  duration: 6,
  defaults: { startScore: 740, endScore: 620, accent: '#ef4444' },
  fields: [
    { key: 'startScore', label: 'Start Score', type: 'number' },
    { key: 'endScore', label: 'End Score', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'CREDIT MIGRATION — SLIDING DOWN TIERS', accent, scale, t, D, 'center');

    const start = Number(p.startScore || 740);
    const end = Number(p.endScore || 620);
    const cx = w / 2;
    const curveL = w * 0.16, curveR = w * 0.78;
    const curveTop = h * 0.30, curveBot = h * 0.76;
    const scoreToU = (s) => clamp((850 - s) / 350, 0, 1);
    const pointOn = (u) => {
      const x = lerp(curveL, curveR, u);
      const y = lerp(curveTop, curveBot, u * u * 0.35 + u * 0.65);
      return { x, y };
    };

    const tiers = [
      { label: 'PRIME', range: '720+', min: 720, c: '#22c55e' },
      { label: 'NEAR-PRIME', range: '620–719', min: 620, c: '#f59e0b' },
      { label: 'SUBPRIME', range: '<620', min: 300, c: '#ef4444' }
    ];

    ctx.save();
    ctx.strokeStyle = withAlpha('#94a3b8', 0.22);
    ctx.lineWidth = 18 * scale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const pt = pointOn(i / 40);
      if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();
    ctx.restore();

    const trackP = seg(t, D, 0.10, 0.36, easeInOutCubic);
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineWidth = 10 * scale;
    const segN = 40;
    for (let i = 0; i < Math.floor(segN * trackP); i++) {
      const u0 = i / segN, u1 = (i + 1) / segN;
      const a = pointOn(u0), b = pointOn(u1);
      const scoreHere = lerp(850, 500, u0);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = scoreHere >= 720 ? '#22c55e' : scoreHere >= 620 ? '#f59e0b' : accent;
      ctx.stroke();
    }
    ctx.restore();

    tiers.forEach((tier, i) => {
      const tP = seg(t, D, 0.10 + i * 0.08, 0.16, easeOutCubic);
      if (tP <= 0) return;
      const u = scoreToU(tier.min === 300 ? 560 : tier.min);
      const pt = pointOn(u);
      ctx.save();
      ctx.globalAlpha = tP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = tier.c;
      ctx.fillText(tier.label, pt.x + 22 * scale, pt.y - 8 * scale + drift(t, 2 * scale, 0.6, i));
      setFont(ctx, 600, 11 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(tier.range, pt.x + 22 * scale, pt.y + 10 * scale);
      ctx.restore();
    });

    const mP = seg(t, D, 0.22, 0.46, easeInOutCubic);
    const uNow = lerp(scoreToU(start), scoreToU(end), mP);
    const dot = pointOn(uNow);
    const shown = Math.round(lerp(start, end, mP));
    const pulseR = 11 * scale * pulse(t, 1.15, 0.92, 1.12);
    ctx.save();
    ctx.beginPath();
    ctx.arc(dot.x, dot.y, pulseR, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 16 * scale;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    setFont(ctx, 900, 22 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(String(shown), dot.x, dot.y - 18 * scale + drift(t, 2 * scale, 0.9, 0.3));
    ctx.restore();

    const trailN = 8;
    for (let i = 1; i <= trailN; i++) {
      const tu = clamp(uNow - i * 0.018, 0, 1);
      const tp = pointOn(tu);
      ctx.save();
      ctx.globalAlpha = (1 - i / trailN) * 0.35 * mP;
      ctx.beginPath();
      ctx.arc(tp.x, tp.y, (8 - i * 0.6) * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    const ringP = seg(t, D, 0.52, 0.12, easeOutCubic);
    drawImpactRing(ctx, dot.x, dot.y, ringP, accent, scale);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `${start} → ${end}  ·  TIER SLIDE`, cx, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   5-10: STUDENT LOAN, CC TRAP, CRE, WAGES, LAYOFF, GIG
   ========================================================== */
export const StudentLoanResumption = {
  id: 'student-loan-payment-resumption',
  name: 'Student Loan Resumption',
  icon: '🎓',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: { payment: 450, households: 43, accent: '#ef4444' },
  fields: [
    { key: 'payment', label: 'Avg Monthly Payment ($)', type: 'number' },
    { key: 'households', label: 'Millions of Borrowers', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'STUDENT LOANS — PAYMENTS RESUME', accent, scale, t, D, 'center');

    const payment = Number(p.payment || 450);
    const households = Number(p.households || 43);
    const nP = seg(t, D, 0.18, 0.38, easeOutQuart);
    const shownPay = Math.round(lerp(0, payment, nP));
    const shownHH = lerp(0, households, seg(t, D, 0.30, 0.40, easeOutCubic));

    const dipX = w * 0.30 + drift(t, 3 * scale, 0.8, 0.2);
    const dipY = h * 0.44 + drift(t, 2 * scale, 0.55, 1.1);

    const dP = seg(t, D, 0.08, 0.22, easeOutBack);
    if (dP > 0) {
      ctx.save();
      ctx.translate(dipX, dipY);
      ctx.scale(dP, dP);
      ctx.rotate(-0.05);
      const dw = 230 * scale, dh = 156 * scale;
      roundRect(ctx, -dw / 2, -dh / 2, dw, dh, 8 * scale);
      ctx.fillStyle = '#f8fafc';
      ctx.fill();
      ctx.strokeStyle = '#d4a017';
      ctx.lineWidth = 6 * scale;
      ctx.stroke();
      roundRect(ctx, -dw / 2 + 10 * scale, -dh / 2 + 10 * scale, dw - 20 * scale, dh - 20 * scale, 4 * scale);
      ctx.strokeStyle = withAlpha('#d4a017', 0.4);
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-dw / 2 + 38 * scale, dh / 2 - 30 * scale, 16 * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-dw / 2 + 38 * scale, dh / 2 - 18 * scale);
      ctx.lineTo(-dw / 2 + 30 * scale, dh / 2 + 16 * scale);
      ctx.lineTo(-dw / 2 + 38 * scale, dh / 2 + 6 * scale);
      ctx.lineTo(-dw / 2 + 46 * scale, dh / 2 + 16 * scale);
      ctx.closePath();
      ctx.fillStyle = withAlpha('#d4a017', 0.95);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15,23,42,0.16)';
      ctx.lineWidth = 1 * scale;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          ctx.strokeRect(-36 * scale + c * 28 * scale, -40 * scale + r * 22 * scale, 22 * scale, 18 * scale);
        }
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#0f172a';
      ctx.fillText('DIPLOMA', 18 * scale, -58 * scale);
      ctx.restore();
    }

    const envP = seg(t, D, 0.20, 0.22, easeOutCubic);
    const envX = w * 0.30, envY = h * 0.68;
    if (envP > 0) {
      ctx.save();
      popIn(ctx, envP, 16 * scale);
      ctx.translate(envX, envY);
      const ew = 124 * scale, eh = 74 * scale;
      roundRect(ctx, -ew / 2, -eh / 2, ew, eh, 4 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-ew / 2, -eh / 2);
      ctx.lineTo(0, 10 * scale);
      ctx.lineTo(ew / 2, -eh / 2);
      ctx.strokeStyle = '#64748b';
      ctx.stroke();
      ctx.restore();
    }

    const flyP = seg(t, D, 0.36, 0.32, easeOutQuart);
    if (flyP > 0) {
      const bx = lerp(envX, w * 0.56, flyP) + drift(t, 5 * scale, 1.15, 0);
      const by = lerp(envY - 8 * scale, h * 0.38, flyP) + drift(t, 6 * scale, 0.9, 2);
      ctx.save();
      ctx.globalAlpha = Math.min(1, flyP * 1.5);
      ctx.translate(bx, by);
      ctx.rotate(-0.14 + drift(t, 0.07, 1.3, 0.4));
      const bw = 96 * scale, bh = 52 * scale;
      roundRect(ctx, -bw / 2, -bh / 2, bw, bh, 3 * scale);
      ctx.fillStyle = '#fefce8';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 18 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(`$${shownPay}`, 0, 2 * scale);
      ctx.restore();
    }

    const stP = seg(t, D, 0.42, 0.16, easeOutBack);
    if (stP > 0) {
      const sx = dipX + 42 * scale, sy = dipY + 12 * scale;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(-0.3);
      const ss = slamScale(stP);
      ctx.scale(ss, ss);
      ctx.globalAlpha = 0.94 * stP;
      ctx.beginPath();
      ctx.arc(0, 0, 50 * scale, 0, Math.PI * 2);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5 * scale;
      ctx.stroke();
      roundRect(ctx, -50 * scale, -18 * scale, 100 * scale, 36 * scale, 4 * scale);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 12 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('PAYMENT DUE', 0, 1 * scale);
      ctx.restore();
      drawImpactRing(ctx, sx, sy, stP, accent, scale);
    }

    const payP = seg(t, D, 0.18, 0.34, easeOutExpo);
    if (payP > 0) {
      const nx = w * 0.72, ny = h * 0.40 + drift(t, 3 * scale, 0.7, 0);
      ctx.save();
      popIn(ctx, payP, 22 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 58 * scale);
      ctx.fillStyle = '#ffffff';
      drawMotionBlurText(ctx, `$${shownPay}`, nx, ny, payP, accent, 16 * scale);
      ctx.fillText(`$${shownPay}`, nx, ny);
      setFont(ctx, 700, 15 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('AVG MONTHLY PAYMENT', nx, ny + 40 * scale);
      drawGrowLine(ctx, nx, ny + 54 * scale, 170 * scale, payP, accent, scale, 3);
      ctx.restore();
    }

    const crowdN = 80;
    const crowdY = h * 0.76;
    for (let i = 0; i < crowdN; i++) {
      const seed = i * 12.9898;
      const u = ((Math.sin(seed) * 43758.5453) % 1 + 1) % 1;
      const v = ((Math.sin(seed + 19.19) * 23421.631) % 1 + 1) % 1;
      const aP = seg(t, D, 0.28 + (i / crowdN) * 0.30, 0.12, easeOutCubic);
      if (aP <= 0) continue;
      const px = w * 0.08 + u * w * 0.84;
      const py = crowdY + v * 48 * scale + drift(t, 2 * scale, 1.05, i * 0.4);
      ctx.save();
      ctx.globalAlpha = aP * pulse(t + i * 0.07, 0.9, 0.55, 1);
      ctx.fillStyle = i % 6 === 0 ? accent : '#cbd5e1';
      ctx.beginPath();
      ctx.arc(px, py - 6 * scale, 3.1 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(px - 2 * scale, py - 2 * scale, 4 * scale, 7 * scale);
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      const pillY = h * 0.92;
      drawPill(ctx, `${shownHH.toFixed(0)}M HOUSEHOLDS IMPACTED`, w / 2, pillY, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.18), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      drawImpactRing(ctx, w / 2, pillY, vP, accent, scale * 0.85);
      ctx.restore();
    }
  }
};

export const CreditCardMinPaymentTrap = {
  id: 'credit-card-minimum-payment-trap',
  name: 'Min Payment Trap',
  icon: '💳',
  category: 'Consumer & Housing',
  duration: 6,
  defaults: { balance: 5000, apr: 24, years: 24, interest: 8000, accent: '#ef4444' },
  fields: [
    { key: 'balance', label: 'Balance ($)', type: 'number' },
    { key: 'apr', label: 'APR %', type: 'number' },
    { key: 'years', label: 'Years to Repay', type: 'number' },
    { key: 'interest', label: 'Total Interest ($)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'MINIMUM PAYMENT — THE DEBT TRAP', accent, scale, t, D, 'center');

    const balance = Number(p.balance || 5000);
    const apr = Number(p.apr || 24);
    const years = Number(p.years || 24);
    const interest = Number(p.interest || 8000);
    const balP = seg(t, D, 0.12, 0.32, easeOutQuart);
    const yrP = seg(t, D, 0.28, 0.36, easeOutExpo);
    const shownBal = Math.round(lerp(0, balance, balP));
    const shownYrs = Math.round(lerp(0, years, yrP));
    const shownInt = Math.round(lerp(0, interest, yrP));

    const cx = w / 2;
    const cageP = seg(t, D, 0.10, 0.22, easeOutCubic);
    if (cageP > 0) {
      ctx.save();
      ctx.globalAlpha = cageP * 0.55;
      ctx.strokeStyle = withAlpha(accent, 0.35);
      ctx.lineWidth = 3 * scale;
      ctx.setLineDash([10 * scale, 8 * scale]);
      roundRect(ctx, w * 0.08, h * 0.22, w * 0.84, h * 0.62, 16 * scale);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i < 7; i++) {
        const bx = w * 0.12 + i * w * 0.12;
        ctx.beginPath();
        ctx.moveTo(bx, h * 0.24);
        ctx.lineTo(bx, h * 0.82);
        ctx.strokeStyle = withAlpha('#94a3b8', 0.12);
        ctx.lineWidth = 2 * scale;
        ctx.stroke();
      }
      ctx.restore();
    }

    const cardP = seg(t, D, 0.12, 0.22, easeOutBack);
    const cardX = w * 0.22 + drift(t, 3 * scale, 0.7, 0.4);
    const cardY = h * 0.42 + drift(t, 2 * scale, 0.55, 1.2);
    if (cardP > 0) {
      ctx.save();
      ctx.translate(cardX, cardY);
      ctx.rotate(-0.12);
      const cs = slamScale(cardP);
      ctx.scale(cs, cs);
      const cw = 200 * scale, ch = 124 * scale;
      roundRect(ctx, -cw / 2, -ch / 2, cw, ch, 14 * scale);
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.55);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      roundRect(ctx, -cw / 2 + 16 * scale, -ch / 2 + 22 * scale, 36 * scale, 28 * scale, 4 * scale);
      ctx.fillStyle = '#fbbf24';
      ctx.fill();
      ctx.fillStyle = withAlpha('#ffffff', 0.18);
      ctx.fillRect(-cw / 2, -8 * scale, cw, 18 * scale);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('••••  ••••  ••••  4242', -cw / 2 + 16 * scale, ch / 2 - 22 * scale);
      setFont(ctx, 900, 16 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`$${formatNumber(shownBal)}`, -cw / 2 + 16 * scale, ch / 2 - 42 * scale);
      drawSheen(ctx, -cw / 2, -ch / 2, cw, ch, t, 0.4);
      ctx.restore();
    }

    const dripU = (t * 0.85) % 1;
    const bucketY = h * 0.70;
    ctx.save();
    ctx.globalAlpha = cardP;
    ctx.strokeStyle = withAlpha('#94a3b8', 0.45);
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(cardX, cardY + 70 * scale);
    ctx.lineTo(cardX, bucketY - 18 * scale);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cardX, bucketY, 28 * scale, 10 * scale, 0, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.18);
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.5);
    ctx.stroke();
    const dropY = lerp(cardY + 74 * scale, bucketY - 8 * scale, dripU);
    ctx.beginPath();
    ctx.ellipse(cardX, dropY, 5 * scale, 7 * scale, 0, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.85 * (1 - dripU * 0.3));
    ctx.fill();
    ctx.restore();

    const wheelP = seg(t, D, 0.22, 0.24, easeOutCubic);
    const wx = w * 0.52, wy = h * 0.46;
    const R = 78 * scale;
    if (wheelP > 0) {
      ctx.save();
      ctx.globalAlpha = wheelP;
      ctx.translate(wx, wy);
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha(accent, 0.55);
      ctx.lineWidth = 6 * scale;
      ctx.stroke();
      ctx.rotate(t * 1.6);
      for (let i = 0; i < 8; i++) {
        ctx.rotate(Math.PI / 4);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -R);
        ctx.strokeStyle = withAlpha('#94a3b8', 0.28);
        ctx.lineWidth = 2 * scale;
        ctx.stroke();
      }
      ctx.translate(0, -R + 10 * scale);
      ctx.beginPath();
      ctx.arc(0, -8 * scale, 7 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();
      ctx.fillRect(-5 * scale, -2 * scale, 10 * scale, 16 * scale);
      ctx.restore();
    }

    const barP = seg(t, D, 0.32, 0.34, easeOutCubic);
    const holdGrow = 1 + Math.max(0, (t / D - 0.55) / 0.45) * 0.22;
    const maxVal = Math.max(balance, interest * holdGrow, 1);
    const barX = w * 0.70, barBase = h * 0.72, barW = 56 * scale, barMax = h * 0.32;
    if (barP > 0) {
      const prinH = (balance / maxVal) * barMax * barP;
      const intH = (interest * holdGrow / maxVal) * barMax * barP;
      ctx.save();
      ctx.globalAlpha = barP;
      roundRect(ctx, barX, barBase - prinH, barW, prinH, 6 * scale);
      ctx.fillStyle = withAlpha('#22c55e', 0.7);
      ctx.fill();
      roundRect(ctx, barX + barW + 16 * scale, barBase - intH, barW, intH, 6 * scale);
      ctx.fillStyle = withAlpha(accent, 0.75);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 12 * scale);
      ctx.fillStyle = '#86efac';
      ctx.fillText('PRINCIPAL', barX + barW / 2, barBase + 16 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('INTEREST', barX + barW + 16 * scale + barW / 2, barBase + 16 * scale);
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`$${formatNumber(shownBal)}`, barX + barW / 2, barBase - prinH - 12 * scale);
      ctx.fillText(`$${formatNumber(shownInt)}`, barX + barW + 16 * scale + barW / 2, barBase - intH - 12 * scale);
      ctx.restore();
    }

    const numP = seg(t, D, 0.20, 0.30, easeOutExpo);
    if (numP > 0) {
      ctx.save();
      popIn(ctx, numP, 14 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 28 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(`${shownYrs} YEARS`, wx, wy + R + 36 * scale);
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`${apr}% APR  ·  MIN PAY NEVER CLEARS`, wx, wy + R + 56 * scale);
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `TRAP: $${formatNumber(shownInt)} INTEREST OVER ${shownYrs} YEARS`, w / 2, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.18), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale * 0.8);
      ctx.restore();
    }
  }
};

export const RegionalBankCreExposure = {
  id: 'regional-bank-cre-exposure-ratio',
  name: 'Regional Bank CRE Exposure',
  icon: '🏢',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: { exposure: 320, threshold: 300, accent: '#ef4444' },
  fields: [
    { key: 'exposure', label: 'CRE / Capital %', type: 'number' },
    { key: 'threshold', label: 'Regulatory Warning %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'CRE EXPOSURE — REGIONAL BANK RISK', accent, scale, t, D, 'center');

    const exposure = Number(p.exposure || 320);
    const thr = Number(p.threshold || 300);
    const danger = exposure >= thr;
    const fillP = seg(t, D, 0.14, 0.42, easeOutQuart);
    const shown = Math.round(lerp(0, exposure, fillP));
    const maxVal = Math.max(500, exposure, thr * 1.15);
    const bankX = w * 0.26 + drift(t, 2 * scale, 0.5, 0.2);
    const bankY = h * 0.30;
    const bW = Math.min(w * 0.28, 240 * scale);
    const bH = h * 0.46;
    const stackX = w * 0.58;
    const stackW = Math.min(w * 0.26, 200 * scale);
    const stackBase = h * 0.76;
    const stackMax = h * 0.42;
    const fillH = (exposure / maxVal) * stackMax * fillP;
    const dangerY = stackBase - (thr / maxVal) * stackMax;

    const bP = seg(t, D, 0.08, 0.22, easeOutCubic);
    if (bP > 0) {
      ctx.save();
      ctx.globalAlpha = bP;
      roundRect(ctx, bankX - bW / 2, bankY, bW, bH, 6 * scale);
      ctx.fillStyle = '#334155';
      ctx.fill();
      ctx.strokeStyle = withAlpha('#94a3b8', 0.35);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      const cols = 4, rows = 6;
      const cellW = (bW - 28 * scale) / cols;
      const cellH = (bH - 50 * scale) / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          roundRect(
            ctx,
            bankX - bW / 2 + 14 * scale + c * cellW + 4 * scale,
            bankY + 36 * scale + r * cellH + 4 * scale,
            cellW - 8 * scale, cellH * 0.55, 2 * scale
          );
          ctx.fillStyle = withAlpha('#38bdf8', 0.18 + 0.12 * ((r + c) % 2) * pulse(t, 0.6, 0.7, 1));
          ctx.fill();
        }
      }
      roundRect(ctx, bankX - 14 * scale, bankY + bH - 36 * scale, 28 * scale, 36 * scale, 3 * scale);
      ctx.fillStyle = withAlpha(accent, 0.5);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('REGIONAL BANK', bankX, bankY + 18 * scale);
      ctx.restore();
    }

    const sP = seg(t, D, 0.16, 0.20, easeOutCubic);
    if (sP > 0) {
      ctx.save();
      ctx.globalAlpha = sP;
      roundRect(ctx, stackX, stackBase - stackMax - 8 * scale, stackW, stackMax + 16 * scale, 8 * scale);
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      const blocks = 8;
      const blockH = stackMax / blocks;
      const filled = fillH;
      for (let i = 0; i < blocks; i++) {
        const by = stackBase - (i + 1) * blockH;
        const vis = clamp((filled - i * blockH) / blockH, 0, 1);
        if (vis <= 0) continue;
        const hot = by < dangerY;
        roundRect(ctx, stackX + 8 * scale, by + 3 * scale, stackW - 16 * scale, (blockH - 6 * scale) * vis, 4 * scale);
        ctx.fillStyle = withAlpha(hot ? accent : '#f59e0b', 0.55 + vis * 0.3);
        ctx.fill();
      }
      ctx.restore();
    }

    const dP = seg(t, D, 0.28, 0.18, easeOutCubic);
    if (dP > 0) {
      ctx.save();
      ctx.globalAlpha = dP * pulse(t, 1.3, 0.55, 1);
      ctx.setLineDash([8 * scale, 6 * scale]);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.moveTo(stackX - 10 * scale, dangerY);
      ctx.lineTo(stackX + stackW + 18 * scale, dangerY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(`WARN ${thr}%`, stackX - 14 * scale, dangerY - 2 * scale);
      ctx.restore();
    }

    const nP = seg(t, D, 0.20, 0.32, easeOutExpo);
    if (nP > 0) {
      const nx = stackX + stackW / 2;
      const ny = stackBase - stackMax - 48 * scale + drift(t, 2 * scale, 0.7, 0);
      ctx.save();
      popIn(ctx, nP, 16 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 44 * scale);
      ctx.fillStyle = danger ? accent : '#f59e0b';
      const txt = `${shown}%`;
      drawMotionBlurText(ctx, txt, nx, ny, nP, accent, 14 * scale);
      ctx.fillText(txt, nx, ny);
      setFont(ctx, 700, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('CRE / CAPITAL', nx, ny + 28 * scale);
      ctx.restore();
    }

    const ringP = seg(t, D, 0.52, 0.12, easeOutCubic);
    drawImpactRing(ctx, stackX + stackW / 2, dangerY, ringP, accent, scale);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, danger ? 'ABOVE REGULATORY WARNING LINE' : 'CRE BOOK UNDER WATCH', w / 2, h * 0.92, {
        fontSize: 16 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const RealWageErosion = {
  id: 'real-wage-inflation-erosion',
  name: 'Real Wage Erosion',
  icon: '📉',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: { nominal: 4.0, inflation: 5.5, accent: '#ef4444' },
  fields: [
    { key: 'nominal', label: 'Nominal Wage Growth %', type: 'number' },
    { key: 'inflation', label: 'CPI Inflation %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'REAL WAGES — PURCHASING POWER EROSION', accent, scale, t, D, 'center');

    const nominal = Number(p.nominal || 4.0);
    const infl = Number(p.inflation || 5.5);
    const real = nominal - infl;
    const nP = seg(t, D, 0.16, 0.36, easeOutQuart);
    const eatP = seg(t, D, 0.28, 0.40, easeInOutCubic);
    const shownNom = lerp(0, nominal, nP);
    const shownInf = lerp(0, infl, nP);
    const shownReal = lerp(0, real, eatP);

    const cx = w / 2;
    const eqP = seg(t, D, 0.10, 0.22, easeOutCubic);
    if (eqP > 0) {
      ctx.save();
      popIn(ctx, eqP, 16 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 32 * scale);
      ctx.fillStyle = '#22c55e';
      ctx.fillText(`+${shownNom.toFixed(1)}%`, cx - w * 0.22, h * 0.28);
      setFont(ctx, 800, 22 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('WAGE', cx - w * 0.22, h * 0.28 + 28 * scale);
      setFont(ctx, 900, 36 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText('−', cx, h * 0.28);
      setFont(ctx, 900, 32 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(`+${shownInf.toFixed(1)}%`, cx + w * 0.22, h * 0.28);
      setFont(ctx, 800, 22 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('CPI', cx + w * 0.22, h * 0.28 + 28 * scale);
      ctx.restore();
    }

    const barLeft = w * 0.16, barW = w * 0.68, barY = h * 0.50, barH = 52 * scale;
    const mag = Math.max(Math.abs(nominal), Math.abs(infl), 1);
    const zeroX = barLeft + barW * (nominal >= 0 ? 0.08 : 0.55);
    const unit = (barW * 0.78) / mag;

    ctx.save();
    ctx.globalAlpha = nP;
    roundRect(ctx, barLeft, barY, barW, barH, 8 * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5 * scale;
    ctx.stroke();

    const greenW = Math.max(2, Math.abs(nominal) * unit) * nP;
    roundRect(ctx, zeroX, barY + 6 * scale, greenW, barH - 12 * scale, 5 * scale);
    ctx.fillStyle = withAlpha('#22c55e', 0.85);
    ctx.fill();

    const eatW = Math.abs(infl) * unit * eatP;
    const cover = Math.min(eatW, greenW);
    roundRect(ctx, zeroX + greenW - cover, barY + 6 * scale, cover, barH - 12 * scale, 5 * scale);
    ctx.fillStyle = withAlpha(accent, 0.82);
    ctx.fill();

    if (eatW > greenW) {
      const negW = eatW - greenW;
      roundRect(ctx, zeroX - negW, barY + 6 * scale, negW, barH - 12 * scale, 5 * scale);
      ctx.fillStyle = withAlpha(accent, 0.55);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.moveTo(zeroX, barY - 8 * scale);
    ctx.lineTo(zeroX, barY + barH + 8 * scale);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.restore();

    const biteX = zeroX + greenW - infl * unit * eatP;
    ctx.save();
    ctx.globalAlpha = eatP;
    ctx.translate(biteX + drift(t, 4 * scale, 2.2, 0), barY + barH / 2);
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(-8 * scale, -18 * scale);
    ctx.lineTo(14 * scale, 0);
    ctx.lineTo(-8 * scale, 18 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    const cartP = seg(t, D, 0.34, 0.22, easeOutBack);
    if (cartP > 0) {
      const carts = [
        { x: w * 0.22, y: h * 0.68 },
        { x: w * 0.36, y: h * 0.68 },
        { x: w * 0.50, y: h * 0.68 }
      ];
      carts.forEach((c, i) => {
        ctx.save();
        popIn(ctx, cartP, 12 * scale);
        ctx.translate(c.x + drift(t, 2 * scale, 0.8, i), c.y);
        ctx.globalAlpha *= 1 - i * 0.18;
        roundRect(ctx, -16 * scale, -18 * scale, 32 * scale, 22 * scale, 3 * scale);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.5 * scale;
        ctx.stroke();
        ctx.fillStyle = '#64748b';
        ctx.beginPath();
        ctx.arc(-10 * scale, 12 * scale, 5 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(10 * scale, 12 * scale, 5 * scale, 0, Math.PI * 2);
        ctx.fill();
        roundRect(ctx, -10 * scale, -28 * scale, 12 * scale, 12 * scale, 2 * scale);
        ctx.fillStyle = i === 2 ? withAlpha(accent, 0.5) : withAlpha('#22c55e', 0.4);
        ctx.fill();
        ctx.restore();
      });
    }

    const resP = seg(t, D, 0.40, 0.28, easeOutExpo);
    if (resP > 0) {
      const rx = w * 0.72, ry = h * 0.68 + drift(t, 3 * scale, 0.6, 0);
      ctx.save();
      popIn(ctx, resP, 18 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 48 * scale);
      ctx.fillStyle = real < 0 ? accent : '#22c55e';
      const label = `${shownReal >= 0 ? '+' : ''}${shownReal.toFixed(1)}%`;
      drawMotionBlurText(ctx, label, rx, ry, resP, accent, 14 * scale);
      ctx.fillText(label, rx, ry);
      setFont(ctx, 700, 14 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('REAL PURCHASING POWER', rx, ry + 36 * scale);
      ctx.beginPath();
      ctx.moveTo(rx, ry + 54 * scale);
      ctx.lineTo(rx - 10 * scale, ry + 70 * scale);
      ctx.lineTo(rx + 10 * scale, ry + 70 * scale);
      ctx.closePath();
      ctx.fillStyle = withAlpha(accent, pulse(t, 1.4, 0.55, 1));
      ctx.fill();
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, real < 0 ? 'INFLATION EATS THE RAISE — REAL WAGE NEGATIVE' : 'WAGE GROWTH BARELY KEEPS PACE', w / 2, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.18), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale * 0.8);
      ctx.restore();
    }
  }
};

export const LayoffSeveranceRunway = {
  id: 'layoff-severance-runway',
  name: 'Layoff Severance Runway',
  icon: '📦',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: { months: 4, savingsMonths: 2, accent: '#f59e0b' },
  fields: [
    { key: 'months', label: 'Severance Months', type: 'number' },
    { key: 'savingsMonths', label: 'Emergency Savings Months', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SEVERANCE RUNWAY — THE COUNTDOWN', accent, scale, t, D, 'center');

    const sev = Math.max(0, Number(p.months || 4));
    const sav = Math.max(0, Number(p.savingsMonths || 2));
    const total = Math.max(1, sev + sav);
    const nLights = Math.max(2, Math.min(12, Math.round(total)));
    const sevLights = Math.round(nLights * (sev / total));
    const remaining = lerp(total, 0, Math.min(1, (t / D - 0.2) / 0.7));
    const shownMo = Math.max(0, remaining);

    const vanishY = h * 0.30, nearY = h * 0.72;
    const vanishL = w * 0.42, vanishR = w * 0.58;
    const nearL = w * 0.12, nearR = w * 0.88;
    const runP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = runP;
    ctx.beginPath();
    ctx.moveTo(nearL, nearY);
    ctx.lineTo(vanishL, vanishY);
    ctx.lineTo(vanishR, vanishY);
    ctx.lineTo(nearR, nearY);
    ctx.closePath();
    const tarmac = ctx.createLinearGradient(0, vanishY, 0, nearY);
    tarmac.addColorStop(0, 'rgba(30,41,59,0.4)');
    tarmac.addColorStop(1, 'rgba(30,41,59,0.85)');
    ctx.fillStyle = tarmac;
    ctx.fill();
    ctx.strokeStyle = withAlpha('#f8fafc', 0.35);
    ctx.setLineDash([18 * scale, 16 * scale]);
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(w / 2, vanishY + 8 * scale);
    ctx.lineTo(w / 2, nearY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    for (let i = 0; i < nLights; i++) {
      const u = (i + 0.5) / nLights;
      const litUntil = 1 - u;
      const offP = clamp((t / D - (0.22 + litUntil * 0.50)) / 0.08, 0, 1);
      const on = 1 - offP;
      const y = lerp(vanishY, nearY, u);
      const half = lerp((vanishR - vanishL) / 2, (nearR - nearL) / 2, u);
      const r = lerp(4, 9, u) * scale;
      const isSev = i < sevLights;
      const col = isSev ? '#22c55e' : accent;
      [[w / 2 - half, y], [w / 2 + half, y]].forEach(([lx, ly]) => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(lx, ly, r, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha(col, 0.12 + 0.78 * on * pulse(t + i, 1.6, 0.7, 1));
        ctx.fill();
        ctx.strokeStyle = withAlpha(col, 0.25 + 0.55 * on);
        ctx.lineWidth = 2 * scale;
        ctx.stroke();
        ctx.restore();
      });
    }

    const tankP = seg(t, D, 0.16, 0.24, easeOutCubic);
    const tankX = w * 0.10, tankY = h * 0.36, tankW = 52 * scale, tankH = h * 0.28;
    if (tankP > 0) {
      ctx.save();
      popIn(ctx, tankP, 12 * scale);
      roundRect(ctx, tankX, tankY, tankW, tankH, 8 * scale);
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      const fuelFrac = clamp(shownMo / total, 0, 1);
      const fuelH = tankH * fuelFrac;
      const fuelCol = fuelFrac > 0.45 ? '#22c55e' : accent;
      roundRect(ctx, tankX + 4 * scale, tankY + tankH - fuelH - 4 * scale, tankW - 8 * scale, Math.max(0, fuelH), 5 * scale);
      ctx.fillStyle = withAlpha(fuelCol, 0.7);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 11 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('FUEL', tankX + tankW / 2, tankY - 14 * scale);
      ctx.restore();
    }

    const numP = seg(t, D, 0.20, 0.30, easeOutExpo);
    if (numP > 0) {
      ctx.save();
      popIn(ctx, numP, 18 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 64 * scale);
      ctx.fillStyle = shownMo < 2 ? accent : '#ffffff';
      const txt = shownMo.toFixed(1);
      drawMotionBlurText(ctx, txt, w / 2, h * 0.48, numP, accent, 14 * scale);
      ctx.fillText(txt, w / 2, h * 0.48 + drift(t, 2 * scale, 0.7, 0));
      setFont(ctx, 700, 16 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('MONTHS REMAINING', w / 2, h * 0.48 + 42 * scale);
      ctx.restore();
    }

    const barP = seg(t, D, 0.22, 0.28, easeInOutCubic);
    const barW = w * 0.56, barH = 18 * scale, barX = w * 0.22, barY = h * 0.78;
    if (barP > 0) {
      const sevW = barW * (sev / total) * barP;
      const savW = barW * (sav / total) * barP;
      ctx.save();
      ctx.globalAlpha = barP;
      roundRect(ctx, barX, barY, sevW, barH, 6 * scale);
      ctx.fillStyle = withAlpha('#22c55e', 0.7);
      ctx.fill();
      roundRect(ctx, barX + sevW, barY, savW, barH, 6 * scale);
      ctx.fillStyle = withAlpha(accent, 0.7);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`SEV ${sev}mo`, barX + sevW / 2, barY + barH / 2);
      ctx.fillText(`SAV ${sav}mo`, barX + sevW + savW / 2, barY + barH / 2);
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `TOTAL RUNWAY: ${total} MONTHS BEFORE DEPLETION`, w / 2, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.18), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale * 0.8);
      ctx.restore();
    }
  }
};

export const GigEconomyDualJobTracker = {
  id: 'gig-economy-dual-jobholder-tracker',
  name: 'Dual Jobholder Tracker',
  icon: '👷',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: { pct: 5.4, accent: '#f59e0b' },
  fields: [
    { key: 'pct', label: 'Multiple Jobholders %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'MULTIPLE JOBHOLDERS — HISTORIC HIGH', accent, scale, t, D, 'center');

    const pct = Number(p.pct || 5.4);
    const nP = seg(t, D, 0.18, 0.40, easeOutQuart);
    const shown = lerp(0, pct, nP);
    const cx = w / 2, cy = h * 0.50 + drift(t, 3 * scale, 0.6, 0);

    const ringP = seg(t, D, 0.14, 0.36, easeOutCubic);
    const R1 = 118 * scale, R2 = 88 * scale;
    ctx.save();
    ctx.globalAlpha = ringP;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, R1, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 12 * scale;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, R2, 0, Math.PI * 2);
    ctx.stroke();
    const a1 = Math.PI * 1.5 + Math.PI * 1.7 * ringP;
    ctx.beginPath();
    ctx.arc(cx, cy, R1, Math.PI * 1.5, a1);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 12 * scale;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, R2, Math.PI * 0.5, Math.PI * 0.5 + Math.PI * 1.5 * ringP);
    ctx.strokeStyle = '#38bdf8';
    ctx.stroke();
    ctx.restore();

    const perP = seg(t, D, 0.16, 0.24, easeOutBack);
    if (perP > 0) {
      ctx.save();
      ctx.translate(cx, cy + 8 * scale);
      ctx.scale(slamScale(perP) * pulse(t, 0.9, 0.97, 1.03), slamScale(perP) * pulse(t, 0.9, 0.97, 1.03));
      ctx.beginPath();
      ctx.arc(0, -46 * scale, 16 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-22 * scale, -24 * scale);
      ctx.lineTo(22 * scale, -24 * scale);
      ctx.lineTo(16 * scale, 28 * scale);
      ctx.lineTo(-16 * scale, 28 * scale);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 5 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-18 * scale, -10 * scale);
      ctx.lineTo(-48 * scale, 8 * scale);
      ctx.moveTo(18 * scale, -10 * scale);
      ctx.lineTo(48 * scale, 8 * scale);
      ctx.moveTo(-8 * scale, 28 * scale);
      ctx.lineTo(-12 * scale, 52 * scale);
      ctx.moveTo(8 * scale, 28 * scale);
      ctx.lineTo(12 * scale, 52 * scale);
      ctx.stroke();
      ctx.restore();
    }

    function drawBadge(x, y, delay, label, color) {
      const bP = seg(t, D, delay, 0.22, easeOutBack);
      if (bP <= 0) return;
      ctx.save();
      ctx.translate(x + drift(t, 4 * scale, 0.8, delay), y + drift(t, 3 * scale, 0.7, delay + 1));
      ctx.rotate(delay < 0.3 ? -0.12 : 0.12);
      ctx.scale(slamScale(bP), slamScale(bP));
      const bw = 110 * scale, bh = 70 * scale;
      roundRect(ctx, -bw / 2, -bh / 2, bw, bh, 8 * scale);
      ctx.fillStyle = 'rgba(15,23,42,0.9)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(color, 0.7);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      roundRect(ctx, -bw / 2, -bh / 2, bw, 10 * scale, 4 * scale);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(label, 0, 8 * scale);
      ctx.beginPath();
      ctx.arc(-bw / 2 + 16 * scale, 14 * scale, 6 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(color, 0.8);
      ctx.fill();
      ctx.restore();
    }
    drawBadge(cx - 210 * scale, cy - 10 * scale, 0.18, 'JOB 1  9–5', '#38bdf8');
    drawBadge(cx + 210 * scale, cy - 10 * scale, 0.28, 'JOB 2  GIG', accent);

    function drawBrief(x, y, delay, color) {
      const bP = seg(t, D, delay, 0.2, easeOutBack);
      if (bP <= 0) return;
      ctx.save();
      popIn(ctx, bP, 14 * scale);
      ctx.translate(x, y + drift(t, 3 * scale, 1.0, delay));
      roundRect(ctx, -28 * scale, -8 * scale, 56 * scale, 36 * scale, 5 * scale);
      ctx.fillStyle = withAlpha(color, 0.35);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      roundRect(ctx, -10 * scale, -16 * scale, 20 * scale, 12 * scale, 3 * scale);
      ctx.stroke();
      ctx.restore();
    }
    drawBrief(cx - 210 * scale, cy + 70 * scale, 0.26, '#38bdf8');
    drawBrief(cx + 210 * scale, cy + 70 * scale, 0.34, accent);

    const numP = seg(t, D, 0.22, 0.34, easeOutExpo);
    if (numP > 0) {
      ctx.save();
      ctx.globalAlpha = numP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 52 * scale);
      ctx.fillStyle = accent;
      const txt = `${shown.toFixed(1)}%`;
      drawMotionBlurText(ctx, txt, cx, cy + 86 * scale, numP, accent, 12 * scale);
      ctx.fillText(txt, cx, cy + 86 * scale);
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'WORKERS HOLDING 2+ JOBS — HISTORIC HIGH', w / 2, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.18), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale * 0.8);
      ctx.restore();
    }
  }
};

/* ==========================================================
   11-15: AUTO REPO, SENTIMENT, LEASE CLIFF, HTM, BNPL
   ========================================================== */
export const SubprimeAutoRepoSpike = {
  id: 'subprime-auto-repossession-spike',
  name: 'Auto Repossession Spike',
  icon: '🚗',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: { delinquency: 6.2, repos: 2.1, accent: '#ef4444' },
  fields: [
    { key: 'delinquency', label: '60-Day Delinquency %', type: 'number' },
    { key: 'repos', label: 'Repos (M units)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SUBPRIME AUTO — REPOSSESSION WAVE', accent, scale, t, D, 'center');

    const delq = Number(p.delinquency || 6.2);
    const repos = Number(p.repos || 2.1);
    const nP = seg(t, D, 0.14, 0.38, easeOutQuart);
    const shownD = lerp(0, delq, nP);
    const shownR = lerp(0, repos, nP);
    const hookP = seg(t, D, 0.28, 0.22, easeOutCubic);
    const pullP = seg(t, D, 0.50, 0.38, easeInCubic);
    const pullX = lerp(0, w * 0.72, pullP);

    const carX = w * 0.38 + pullX;
    const carY = h * 0.56 + drift(t, 2 * scale, 1.05, 0.4);
    const groundY = h * 0.56 + 42 * scale;

    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.moveTo(w * 0.06, groundY);
    ctx.lineTo(w * 0.94, groundY);
    ctx.stroke();
    ctx.restore();

    function wheel(wx, wy, rot) {
      ctx.save();
      ctx.translate(wx, wy);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.arc(0, 0, 18 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 4 * scale;
      ctx.stroke();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2 * scale;
      for (let i = 0; i < 5; i++) {
        ctx.rotate(Math.PI / 2.5);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -14 * scale);
        ctx.stroke();
      }
      ctx.restore();
    }

    const carP = seg(t, D, 0.08, 0.20, easeOutBack);
    if (carP > 0) {
      ctx.save();
      ctx.globalAlpha = carP;
      ctx.translate(carX, carY);
      roundRect(ctx, -90 * scale, -18 * scale, 180 * scale, 36 * scale, 14 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-40 * scale, -18 * scale);
      ctx.lineTo(-22 * scale, -48 * scale);
      ctx.lineTo(40 * scale, -48 * scale);
      ctx.lineTo(70 * scale, -18 * scale);
      ctx.closePath();
      ctx.fillStyle = '#475569';
      ctx.fill();
      roundRect(ctx, -16 * scale, -44 * scale, 24 * scale, 20 * scale, 3 * scale);
      ctx.fillStyle = withAlpha('#38bdf8', 0.45);
      ctx.fill();
      roundRect(ctx, 12 * scale, -44 * scale, 24 * scale, 20 * scale, 3 * scale);
      ctx.fill();
      roundRect(ctx, 78 * scale, -8 * scale, 18 * scale, 10 * scale, 2 * scale);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
      const spin = t * 5 + pullP * 8;
      wheel(carX - 52 * scale, carY + 22 * scale, spin);
      wheel(carX + 52 * scale, carY + 22 * scale, spin);
    }

    for (let i = 0; i < 16; i++) {
      const seed = i * 23.17;
      const u = ((Math.sin(seed) * 43758.5) % 1 + 1) % 1;
      const aP = seg(t, D, 0.42 + u * 0.22, 0.28, easeOutCubic);
      if (aP <= 0) continue;
      ctx.save();
      ctx.globalAlpha = aP * 0.5 * pulse(t + i, 1.15, 0.35, 1);
      ctx.beginPath();
      ctx.arc(
        carX - 30 * scale - u * 90 * scale,
        groundY - 4 * scale - u * 14 * scale + drift(t, 4 * scale, 1.3, i),
        (1.4 + u * 2.4) * scale, 0, Math.PI * 2
      );
      ctx.fillStyle = i % 3 === 0 ? accent : '#cbd5e1';
      ctx.fill();
      ctx.restore();
    }

    const craneX = Math.min(w * 0.92, carX + 160 * scale + (1 - hookP) * 80 * scale);
    const craneY = h * 0.28;
    ctx.save();
    ctx.globalAlpha = seg(t, D, 0.20, 0.18, easeOutCubic);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 6 * scale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(w * 0.98, h * 0.22);
    ctx.lineTo(craneX, craneY);
    ctx.lineTo(carX + 20 * scale, lerp(craneY, carY - 50 * scale, hookP));
    ctx.stroke();
    const hx = carX + 20 * scale, hy = lerp(craneY, carY - 48 * scale, hookP);
    ctx.beginPath();
    ctx.arc(hx, hy, 10 * scale, 0.2, Math.PI - 0.2);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5 * scale * pulse(t, 1.2, 0.92, 1.08);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx - 10 * scale, hy + 2 * scale);
    ctx.lineTo(hx - 4 * scale, hy + 16 * scale);
    ctx.stroke();
    ctx.restore();
    if (hookP > 0.85) drawImpactRing(ctx, hx, hy, (hookP - 0.85) / 0.15, accent, scale);
    const ringP = seg(t, D, 0.52, 0.12, easeOutCubic);
    drawImpactRing(ctx, carX, carY, ringP, accent, scale);

    const numP = seg(t, D, 0.16, 0.34, easeOutExpo);
    if (numP > 0) {
      const nx = w * 0.10;
      const ny = h * 0.34 + drift(t, 2 * scale, 0.7, 0.2);
      ctx.save();
      popIn(ctx, numP, 16 * scale);
      const numA = ctx.globalAlpha;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 48 * scale);
      ctx.fillStyle = accent;
      ctx.globalAlpha = numA * pulse(t, 0.85, 0.88, 1);
      ctx.fillText(`${shownD.toFixed(1)}%`, nx, ny);
      ctx.globalAlpha = numA;
      setFont(ctx, 700, 14 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('60-DAY DELINQUENCY', nx, ny + 32 * scale);
      setFont(ctx, 900, 28 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`${shownR.toFixed(1)}M REPOS`, nx, ny + 64 * scale);
      drawGrowLine(ctx, w * 0.22, ny + 80 * scale, 160 * scale, numP, accent, scale, 3);
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'REPOSSESSION WAVE — CYCLE HIGH', w / 2, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.18), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale * 0.8);
      ctx.restore();
    }
  }
};

export const ConsumerSentimentVsHardData = {
  id: 'consumer-sentiment-vs-hard-data',
  name: 'Sentiment vs Hard Data',
  icon: '🤔',
  category: 'Consumer & Housing',
  duration: 6,
  defaults: { sentiment: 62, gdp: 2.8, accent: '#f59e0b' },
  fields: [
    { key: 'sentiment', label: 'UMich Sentiment Index', type: 'number' },
    { key: 'gdp', label: 'GDP Growth %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SENTIMENT vs REALITY — THE DIVERGENCE', accent, scale, t, D, 'center');

    const sent = Number(p.sentiment || 62);
    const gdp = Number(p.gdp || 2.8);
    const nP = seg(t, D, 0.16, 0.36, easeOutExpo);
    const shownS = lerp(0, sent, nP);
    const shownG = lerp(0, gdp, nP);
    const frown = seg(t, D, 0.28, 0.32, easeInOutCubic);
    const cx = w / 2;
    const cardW = w * 0.34, cardH = h * 0.46;
    const leftX = w * 0.08 + drift(t, 2 * scale, 0.55, 0);
    const rightX = w * 0.58 + drift(t, 2 * scale, 0.5, 1.2);
    const cardY = h * 0.26 + drift(t, 2 * scale, 0.45, 0.6);

    const lP = seg(t, D, 0.10, 0.22, easeOutBack);
    if (lP > 0) {
      ctx.save();
      ctx.translate(leftX + cardW / 2, cardY + cardH / 2);
      ctx.scale(slamScale(lP), slamScale(lP));
      ctx.translate(-cardW / 2, -cardH / 2);
      ctx.globalAlpha = lP;
      drawPanel(ctx, 0, 0, cardW, cardH, 14, scale);
      ctx.strokeStyle = withAlpha('#ef4444', 0.4);
      ctx.lineWidth = 2 * scale;
      roundRect(ctx, 0, 0, cardW, cardH, 14 * scale);
      ctx.stroke();
      drawSheen(ctx, 0, 0, cardW, cardH, t, 0.28);
      const fx = cardW / 2, fy = cardH * 0.38;
      ctx.beginPath();
      ctx.arc(fx, fy, 42 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha('#f59e0b', 0.16);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(fx - 14 * scale, fy - 8 * scale, 4 * scale, 0, Math.PI * 2);
      ctx.arc(fx + 14 * scale, fy - 8 * scale, 4 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();
      const mouth = lerp(10, -12, frown);
      ctx.beginPath();
      ctx.moveTo(fx - 16 * scale, fy + 16 * scale);
      ctx.quadraticCurveTo(fx, fy + 16 * scale + mouth * scale, fx + 16 * scale, fy + 16 * scale);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 40 * scale);
      ctx.fillStyle = '#ef4444';
      ctx.fillText(shownS.toFixed(0), fx, cardH * 0.72);
      setFont(ctx, 700, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('UMICH SENTIMENT', fx, cardH * 0.84);
      ctx.restore();
    }

    const rP = seg(t, D, 0.22, 0.22, easeOutBack);
    if (rP > 0) {
      ctx.save();
      ctx.translate(rightX + cardW / 2, cardY + cardH / 2);
      ctx.scale(slamScale(rP), slamScale(rP));
      ctx.translate(-cardW / 2, -cardH / 2);
      ctx.globalAlpha = rP;
      drawPanel(ctx, 0, 0, cardW, cardH, 14, scale);
      ctx.strokeStyle = withAlpha('#22c55e', 0.4);
      ctx.lineWidth = 2 * scale;
      roundRect(ctx, 0, 0, cardW, cardH, 14 * scale);
      ctx.stroke();
      drawSheen(ctx, 0, 0, cardW, cardH, t, 0.32);
      const barMax = cardH * 0.42;
      const barH = clamp(gdp / 6, 0.15, 1) * barMax * rP;
      const bx = cardW / 2 - 22 * scale, by = cardH * 0.58;
      roundRect(ctx, bx, by - barH, 44 * scale, barH, 6 * scale);
      ctx.fillStyle = withAlpha('#22c55e', 0.75);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 36 * scale);
      ctx.fillStyle = '#22c55e';
      ctx.fillText(`+${shownG.toFixed(1)}%`, cardW / 2, cardH * 0.18);
      setFont(ctx, 700, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('GDP GROWTH', cardW / 2, cardH * 0.84);
      ctx.restore();
    }

    const dP = seg(t, D, 0.40, 0.20, easeOutBack);
    if (dP > 0) {
      const mx = cx, my = cardY + cardH * 0.5;
      ctx.save();
      ctx.globalAlpha = dP;
      ctx.strokeStyle = withAlpha(accent, 0.75);
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(leftX + cardW - 6 * scale, my);
      ctx.lineTo(mx - 48 * scale, my);
      ctx.moveTo(mx + 48 * scale, my);
      ctx.lineTo(rightX + 6 * scale, my);
      ctx.stroke();
      ctx.translate(mx, my);
      ctx.scale(slamScale(dP) * pulse(t, 1.1, 0.95, 1.06), slamScale(dP) * pulse(t, 1.1, 0.95, 1.06));
      roundRect(ctx, -44 * scale, -16 * scale, 88 * scale, 32 * scale, 16 * scale);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 11 * scale);
      ctx.fillStyle = '#0f172a';
      ctx.fillText('DIVERGE', 0, 1 * scale);
      ctx.restore();
    }

    const ringP = seg(t, D, 0.52, 0.12, easeOutCubic);
    drawImpactRing(ctx, cx, cardY + cardH * 0.5, ringP, accent, scale);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'FEELING POOR ≠ SPENDING POOR — YET', cx, h * 0.92, {
        fontSize: 16 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const CommercialLeaseCliff = {
  id: 'commercial-lease-expiration-cliff',
  name: 'Lease Expiration Cliff',
  icon: '🏢',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: { expiring: 40, months: 24, accent: '#ef4444' },
  fields: [
    { key: 'expiring', label: 'Expiring Leases %', type: 'number' },
    { key: 'months', label: 'Within (months)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'OFFICE LEASE CLIFF — THE RECKONING', accent, scale, t, D, 'center');

    const pct = Number(p.expiring || 40);
    const months = Number(p.months || 24);
    const nP = seg(t, D, 0.14, 0.36, easeOutQuart);
    const shown = lerp(0, pct, nP);
    const fallP = seg(t, D, 0.38, 0.36, easeInCubic);

    const cliffTop = h * 0.70;
    const cliffEdge = w * 0.58;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, cliffTop);
    ctx.lineTo(cliffEdge, cliffTop);
    ctx.lineTo(cliffEdge + 30 * scale, h);
    ctx.closePath();
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.35);
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.restore();

    const bW = 160 * scale, bH = 220 * scale;
    const bX = cliffEdge - bW * 0.72, bY = cliffTop - bH;
    const split = clamp(pct / 100, 0.15, 0.75);
    const stayW = bW * (1 - split);
    const fallW = bW * split;

    function windows(x, y, ww, hh, alpha) {
      const cols = Math.max(2, Math.round(ww / (22 * scale)));
      const rows = 6;
      const cellW = ww / cols, cellH = hh / (rows + 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      for (let r = 1; r <= rows; r++) {
        for (let c = 0; c < cols; c++) {
          roundRect(ctx, x + c * cellW + 4 * scale, y + r * cellH, cellW - 8 * scale, cellH * 0.55, 2 * scale);
          ctx.fillStyle = withAlpha('#38bdf8', 0.22 + 0.15 * ((r + c) % 2));
          ctx.fill();
        }
      }
      ctx.restore();
    }

    const bP = seg(t, D, 0.10, 0.22, easeOutCubic);
    if (bP > 0) {
      ctx.save();
      ctx.globalAlpha = bP;
      roundRect(ctx, bX, bY, stayW, bH, 4 * scale);
      ctx.fillStyle = '#334155';
      ctx.fill();
      windows(bX, bY, stayW, bH, 1);
      ctx.restore();
    }

    if (bP > 0) {
      const fx = bX + stayW + fallP * 70 * scale;
      const fy = bY + fallP * (h * 0.28);
      const rot = fallP * 0.45;
      ctx.save();
      ctx.translate(fx + fallW / 2, fy + bH / 2);
      ctx.rotate(rot);
      ctx.globalAlpha = bP * (1 - fallP * 0.35);
      roundRect(ctx, -fallW / 2, -bH / 2, fallW, bH, 4 * scale);
      ctx.fillStyle = withAlpha(accent, 0.55);
      ctx.fill();
      windows(-fallW / 2, -bH / 2, fallW, bH, 0.9);
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2 * scale;
      ctx.globalAlpha = bP;
      ctx.beginPath();
      ctx.moveTo(bX + stayW, bY);
      ctx.lineTo(bX + stayW + drift(t, 2 * scale, 8, 0), bY + bH);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = 0; i < 18; i++) {
      const u = ((Math.sin(i * 19.7) * 43758.5) % 1 + 1) % 1;
      const dP = seg(t, D, 0.42 + u * 0.2, 0.3, easeInCubic);
      if (dP <= 0) continue;
      const dx = bX + stayW + u * 90 * scale + fallP * 40 * scale;
      const dy = cliffTop + dP * h * 0.22;
      ctx.save();
      ctx.globalAlpha = (1 - dP) * 0.5;
      ctx.beginPath();
      ctx.arc(dx, dy, (2 + u * 3) * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#cbd5e1';
      ctx.fill();
      ctx.restore();
    }

    const numP = seg(t, D, 0.16, 0.32, easeOutExpo);
    if (numP > 0) {
      ctx.save();
      popIn(ctx, numP, 18 * scale);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 64 * scale);
      ctx.fillStyle = accent;
      const txt = `${Math.round(shown)}%`;
      drawMotionBlurText(ctx, txt, w * 0.12, h * 0.36, numP, accent, 16 * scale);
      ctx.fillText(txt, w * 0.12, h * 0.36 + drift(t, 2 * scale, 0.6, 0));
      setFont(ctx, 700, 16 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('OF LEASES EXPIRING', w * 0.12, h * 0.36 + 42 * scale);
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `WITHIN ${months} MONTHS — THE CLIFF`, w / 2, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.18), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale * 0.8);
      ctx.restore();
    }
  }
};

export const UnrealizedLossesTank = {
  id: 'unrealized-securities-losses-tank',
  name: 'Unrealized Losses Tank',
  icon: '🕳️',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: { losses: 512, accent: '#ef4444' },
  fields: [
    { key: 'losses', label: 'Unrealized Losses ($B)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'HTM UNREALIZED LOSSES — THE HOLE', accent, scale, t, D, 'center');

    const losses = Number(p.losses || 512);
    const fillP = seg(t, D, 0.14, 0.42, easeOutQuart);
    const shown = lerp(0, losses, fillP);
    const cx = w / 2, cy = h * 0.50;
    const tankW = w * 0.34, tankH = h * 0.42;
    const left = cx - tankW / 2, top = cy - tankH / 2;
    const pad = 6 * scale;

    const tP = seg(t, D, 0.08, 0.20, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = tP;
    roundRect(ctx, left, top, tankW, tankH, 12 * scale);
    ctx.fillStyle = 'rgba(2,6,14,0.88)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 3 * scale;
    ctx.stroke();

    const ticks = 8;
    for (let i = 0; i <= ticks; i++) {
      const ty = top + tankH * (i / ticks);
      ctx.beginPath();
      ctx.moveTo(left - 14 * scale, ty);
      ctx.lineTo(left - 4 * scale, ty);
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
    }
    const dangerY = top + tankH * 0.28;
    ctx.beginPath();
    ctx.moveTo(left, dangerY);
    ctx.lineTo(left + tankW, dangerY);
    ctx.strokeStyle = withAlpha(accent, pulse(t, 1.4, 0.45, 0.95));
    ctx.setLineDash([8 * scale, 6 * scale]);
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 11 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('DANGER', left + tankW + 10 * scale, dangerY);
    ctx.restore();

    const innerL = left + pad, innerR = left + tankW - pad, innerB = top + tankH - pad;
    const fillH = (tankH - pad * 2) * 0.78 * fillP;
    const liquidTop = innerB - fillH;
    if (fillH > 4 * scale) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(innerL, innerB);
      ctx.lineTo(innerR, innerB);
      ctx.lineTo(innerR, liquidTop);
      for (let x = innerR; x >= innerL; x -= 3 * scale) {
        const wave = Math.sin(x * 0.045 + t * 3.4) * 6 * scale + Math.sin(x * 0.09 + t * 2.1) * 3 * scale;
        ctx.lineTo(x, liquidTop + wave);
      }
      ctx.closePath();
      const lg = ctx.createLinearGradient(0, liquidTop, 0, innerB);
      lg.addColorStop(0, withAlpha(accent, 0.55));
      lg.addColorStop(1, withAlpha('#7f1d1d', 0.85));
      ctx.fillStyle = lg;
      ctx.fill();
      ctx.restore();
    }

    for (let i = 0; i < 14; i++) {
      const seed = i * 17.13;
      const u = ((Math.sin(seed) * 43758.5) % 1 + 1) % 1;
      const speed = 18 + u * 28;
      const bx = innerL + 12 * scale + u * (tankW - 36 * scale);
      const cycle = ((t * speed + seed * 8) % Math.max(20, fillH + 10)) ;
      const by = innerB - cycle;
      if (by < liquidTop || fillH < 8) continue;
      ctx.save();
      ctx.globalAlpha = 0.35;
      ctx.beginPath();
      ctx.arc(bx, by, (2.5 + u * 2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#fecaca';
      ctx.fill();
      ctx.restore();
    }

    const stampP = seg(t, D, 0.22, 0.18, easeOutBack);
    if (stampP > 0) {
      ctx.save();
      ctx.translate(left + 44 * scale, top + 36 * scale);
      ctx.rotate(-0.35);
      ctx.globalAlpha = 0.55 * stampP;
      ctx.strokeStyle = withAlpha(accent, 0.7);
      ctx.lineWidth = 3 * scale;
      roundRect(ctx, -36 * scale, -16 * scale, 72 * scale, 32 * scale, 4 * scale);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 16 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('HTM', 0, 1 * scale);
      ctx.restore();
    }

    const numP = seg(t, D, 0.20, 0.34, easeOutExpo);
    if (numP > 0) {
      ctx.save();
      popIn(ctx, numP, 14 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 48 * scale);
      ctx.fillStyle = '#ffffff';
      const txt = `$${Math.round(shown)}B`;
      drawMotionBlurText(ctx, txt, cx, cy + 8 * scale, numP, accent, 12 * scale);
      ctx.fillText(txt, cx, cy + 8 * scale + drift(t, 2 * scale, 0.7, 0));
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'HELD-TO-MATURITY — LOSSES STAY IN THE TANK', w / 2, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.18), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale * 0.8);
      ctx.restore();
    }
  }
};

export const BnplPhantomDebtStack = {
  id: 'bnpl-phantom-debt-stack',
  name: 'BNPL Phantom Debt',
  icon: '👻',
  category: 'Consumer & Housing',
  duration: 6,
  defaults: { apps: 'Klarna|Afterpay|Affirm|PayPal', total: 350, accent: '#a78bfa' },
  fields: [
    { key: 'apps', label: 'BNPL Apps (| separated)', type: 'text' },
    { key: 'total', label: 'Total Outstanding ($B)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'BNPL — THE PHANTOM DEBT STACK', accent, scale, t, D, 'center');

    const apps = String(p.apps || 'Klarna|Afterpay|Affirm|PayPal').split('|').map(s => s.trim()).filter(Boolean).slice(0, 4);
    const total = Number(p.total || 350);
    const nP = seg(t, D, 0.22, 0.40, easeOutQuart);
    const shown = lerp(0, total, nP);
    const cx = w / 2, cy = h * 0.50;
    const cw = 280 * scale, ch = 168 * scale;

    apps.forEach((app, i) => {
      const delay = 0.10 + i * 0.10;
      const aP = seg(t, D, delay, 0.22, easeOutBack);
      if (aP <= 0) return;
      const ox = (i - (apps.length - 1) / 2) * 28 * scale + drift(t, 5 * scale, 0.7, i);
      const oy = (i - (apps.length - 1) / 2) * 22 * scale + drift(t, 4 * scale, 0.55, i + 2) - 20 * scale;
      ctx.save();
      ctx.globalAlpha = aP * 0.35;
      ctx.translate(cx + ox, cy + oy);
      ctx.rotate(-0.08 + i * 0.04);
      ctx.scale(slamScale(aP), slamScale(aP));
      roundRect(ctx, -cw / 2, -ch / 2, cw, ch, 14 * scale);
      ctx.fillStyle = withAlpha(accent, 0.12);
      ctx.fill();
      ctx.setLineDash([8 * scale, 6 * scale]);
      ctx.strokeStyle = withAlpha(accent, 0.7);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 18 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(app, 0, 0);
      ctx.restore();
    });

    const realP = seg(t, D, 0.34, 0.24, easeOutBack);
    if (realP > 0) {
      ctx.save();
      ctx.translate(cx + drift(t, 3 * scale, 0.6, 0), cy + 36 * scale + drift(t, 2 * scale, 0.5, 1));
      ctx.rotate(-0.06);
      ctx.scale(slamScale(realP), slamScale(realP));
      roundRect(ctx, -cw / 2, -ch / 2, cw, ch, 14 * scale);
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      ctx.strokeStyle = withAlpha('#f8fafc', 0.4);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      roundRect(ctx, -cw / 2 + 18 * scale, -ch / 2 + 24 * scale, 40 * scale, 30 * scale, 4 * scale);
      ctx.fillStyle = '#fbbf24';
      ctx.fill();
      ctx.fillStyle = withAlpha('#ffffff', 0.12);
      ctx.fillRect(-cw / 2, -10 * scale, cw, 16 * scale);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('VISA  ••••  8812', -cw / 2 + 18 * scale, ch / 2 - 28 * scale);
      setFont(ctx, 900, 16 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('CREDIT FILE', -cw / 2 + 18 * scale, ch / 2 - 48 * scale);
      drawSheen(ctx, -cw / 2, -ch / 2, cw, ch, t, 0.42);
      ctx.restore();
    }

    const stP = seg(t, D, 0.52, 0.16, easeOutBack);
    if (stP > 0) {
      const sx = cx + 90 * scale, sy = cy - 70 * scale;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(-0.28);
      const ss = slamScale(stP);
      ctx.scale(ss, ss);
      ctx.globalAlpha = 0.92 * stP;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      roundRect(ctx, -92 * scale, -22 * scale, 184 * scale, 44 * scale, 6 * scale);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 13 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('INVISIBLE TO BUREAUS', 0, 1 * scale);
      ctx.restore();
      drawImpactRing(ctx, sx, sy, stP, accent, scale);
    }

    const numP = seg(t, D, 0.20, 0.34, easeOutExpo);
    if (numP > 0) {
      ctx.save();
      popIn(ctx, numP, 14 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 36 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`$${shown.toFixed(0)}B`, cx, h * 0.26);
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('PHANTOM OUTSTANDING', cx, h * 0.26 + 28 * scale);
      drawGrowLine(ctx, cx, h * 0.26 + 40 * scale, 180 * scale, numP, accent, scale, 3);
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `$${Math.round(shown)}B INVISIBLE TO CREDIT BUREAUS`, w / 2, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.18), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale * 0.8);
      ctx.restore();
    }
  }
};

/* ==========================================================
   16-20: JARGON TRANSLATORS & DEFINITIONS
   ========================================================== */
export const PlainEnglishTranslator = {
  id: 'plain-english-translator',
  name: 'Plain English Translator',
  icon: '🗣️',
  category: 'Jargon Translators',
  duration: 6,
  defaults: { jargon: 'Reverse Repurchase Agreement', plain: 'A central bank parking lot for excess bank cash', accent: '#22c55e' },
  fields: [
    { key: 'jargon', label: 'Wall Street Jargon', type: 'text' },
    { key: 'plain', label: 'Plain English', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cardW = w * 0.36, cardH = h * 0.44;
    const cy = h * 0.48 + drift(t, 2 * scale, 0.5, 0.4);
    const leftX = w * 0.08 + drift(t, 3 * scale, 0.6, 0);
    const rightX = w * 0.56 + drift(t, 3 * scale, 0.55, 1.3);
    const morph = seg(t, D, 0.28, 0.34, easeInOutCubic);

    function drawCard(x, y, appear, title, body, color, ghost) {
      if (appear <= 0) return;
      ctx.save();
      ctx.translate(x + cardW / 2, y);
      ctx.scale(slamScale(appear), slamScale(appear));
      ctx.translate(-cardW / 2, -cardH / 2);
      ctx.globalAlpha = appear * (ghost ? 0.35 : 1);
      drawPanel(ctx, 0, 0, cardW, cardH, 14, scale);
      ctx.strokeStyle = withAlpha(color, 0.5);
      ctx.lineWidth = 2 * scale;
      roundRect(ctx, 0, 0, cardW, cardH, 14 * scale);
      ctx.stroke();
      roundRect(ctx, 0, 0, cardW, 8 * scale, 4 * scale);
      ctx.fillStyle = color;
      ctx.fill();
      drawSheen(ctx, 0, 0, cardW, cardH, t, 0.34);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = color;
      ctx.fillText(title, cardW / 2, 36 * scale);
      setFont(ctx, 700, 20 * scale);
      ctx.fillStyle = '#ffffff';
      const lines = wrapText(ctx, body || '', cardW - 36 * scale);
      lines.forEach((ln, i) => ctx.fillText(ln, cardW / 2, 78 * scale + i * 28 * scale));
      ctx.restore();
    }

    const jP = seg(t, D, 0.08, 0.22, easeOutBack);
    const jShift = morph * w * 0.08;
    drawCard(leftX + jShift, cy, jP * (1 - morph * 0.45), 'JARGON', p.jargon || '', '#94a3b8', morph > 0.7);

    const aP = seg(t, D, 0.30, 0.22, easeInOutCubic);
    if (aP > 0) {
      const mx = w / 2, my = cy;
      ctx.save();
      ctx.globalAlpha = aP * pulse(t, 1.1, 0.75, 1);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mx - 70 * scale, my);
      ctx.lineTo(mx + 54 * scale * aP, my);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(mx + 48 * scale, my - 10 * scale);
      ctx.lineTo(mx + 70 * scale, my);
      ctx.lineTo(mx + 48 * scale, my + 10 * scale);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.translate(mx, my - 28 * scale);
      ctx.scale(slamScale(aP), slamScale(aP));
      setFont(ctx, 800, 11 * scale);
      ctx.fillStyle = accent;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TRANSLATE', 0, 0);
      ctx.restore();
    }

    const rP = seg(t, D, 0.42, 0.24, easeOutBack);
    drawCard(rightX - (1 - rP) * 30 * scale, cy, rP, 'PLAIN ENGLISH', p.plain || '', accent, false);

    const ringP = seg(t, D, 0.52, 0.12, easeOutCubic);
    drawImpactRing(ctx, rightX + cardW / 2, cy, ringP, accent, scale);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'WALL STREET → PLAIN ENGLISH', w / 2, h * 0.92, {
        fontSize: 16 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const AcronymExpander = {
  id: 'acronym-expander',
  name: 'Acronym Expander',
  icon: '🔤',
  category: 'Jargon Translators',
  duration: 5,
  defaults: { acronym: 'SOFR', expanded: 'Secured Overnight Financing Rate', significance: 'The replacement benchmark for LIBOR', accent: '#38bdf8' },
  fields: [
    { key: 'acronym', label: 'Acronym', type: 'text' },
    { key: 'expanded', label: 'Full Name', type: 'text' },
    { key: 'significance', label: 'Significance', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const acr = String(p.acronym || 'ABC').toUpperCase();
    const letters = acr.split('').slice(0, 8);
    let words = String(p.expanded || '').split(/\s+/).filter(Boolean);
    if (words.length > letters.length) {
      words = [...words.slice(0, letters.length - 1), words.slice(letters.length - 1).join(' ')];
    }
    while (words.length < letters.length) words.push('');

    const cx = w / 2, cy = h * 0.36;
    const splitP = seg(t, D, 0.22, 0.38, easeInOutCubic);
    const n = letters.length;
    const gap = Math.min(70 * scale, (h * 0.42) / Math.max(n, 1));
    const clusterW = Math.min(64, 360 / Math.max(n, 1)) * scale;

    letters.forEach((ch, i) => {
      const appear = seg(t, D, 0.08 + i * 0.04, 0.16, easeOutBack);
      if (appear <= 0) return;
      const sx = cx + (i - (n - 1) / 2) * clusterW;
      const sy = cy;
      const ex = w * 0.18;
      const ey = h * 0.30 + i * gap;
      const x = lerp(sx, ex, splitP);
      const y = lerp(sy, ey, splitP);
      const ps = pulse(t, 1.15, 0.94, 1.08);
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(slamScale(appear) * (splitP > 0.9 ? ps : 1), slamScale(appear) * (splitP > 0.9 ? ps : 1));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 52 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(ch, 0, 0);
      ctx.restore();

      const wP = seg(t, D, 0.40 + i * 0.05, 0.18, easeOutCubic);
      if (wP > 0 && words[i]) {
        ctx.save();
        popIn(ctx, wP, 10 * scale);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, 26 * scale);
        ctx.fillStyle = '#ffffff';
        const rest = words[i].charAt(0).toUpperCase() === ch ? words[i].slice(1) : words[i];
        ctx.fillText(rest, lerp(sx, ex, splitP) + 36 * scale, lerp(sy, ey, splitP));
        ctx.restore();
      }
    });

    const sigP = seg(t, D, 0.62, 0.20, easeOutCubic);
    if (sigP > 0) {
      ctx.save();
      ctx.globalAlpha = sigP * pulse(t, 0.4, 0.85, 1);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 18 * scale);
      ctx.fillStyle = '#94a3b8';
      const lines = wrapText(ctx, p.significance || '', w * 0.7);
      lines.forEach((ln, i) => ctx.fillText(ln, cx, h * 0.78 + i * 24 * scale));
      drawGrowLine(ctx, cx, h * 0.78 - 22 * scale, 220 * scale, sigP, accent, scale, 3);
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, acr, w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.18), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale * 0.8);
      ctx.restore();
    }
  }
};

export const EtymologyTermDeconstruct = {
  id: 'etymology-term-deconstruct',
  name: 'Etymology Deconstruct',
  icon: '🔍',
  category: 'Jargon Translators',
  duration: 6,
  defaults: { term: 'STAGFLATION', part1: 'Stagnant Growth', part2: 'Price Inflation', accent: '#f59e0b' },
  fields: [
    { key: 'term', label: 'Compound Term', type: 'text' },
    { key: 'part1', label: 'Root 1', type: 'text' },
    { key: 'part2', label: 'Root 2', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const term = String(p.term || 'TERM').toUpperCase();
    const mid = Math.max(1, Math.ceil(term.length / 2));
    const leftWord = term.slice(0, mid);
    const rightWord = term.slice(mid);
    const cx = w / 2;
    const cy = h * 0.40 + drift(t, 3 * scale, 0.55, 0.2);
    const tP = seg(t, D, 0.08, 0.20, easeOutBack);
    const sP = seg(t, D, 0.28, 0.36, easeInOutCubic);
    const spread = sP * w * 0.16;

    if (tP > 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(slamScale(tP), slamScale(tP));
      ctx.globalAlpha = tP;
      setFont(ctx, 900, 52 * scale);
      ctx.textBaseline = 'middle';
      const lw = ctx.measureText(leftWord).width;
      const rw = ctx.measureText(rightWord).width;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'right';
      ctx.fillText(leftWord, -4 * scale - spread, 0);
      ctx.textAlign = 'left';
      ctx.fillText(rightWord, 4 * scale + spread, 0);
      if (sP > 0.08) {
        ctx.strokeStyle = withAlpha(accent, pulse(t, 1.2, 0.45, 0.95));
        ctx.lineWidth = 2 * scale;
        ctx.beginPath();
        ctx.moveTo(0, -32 * scale);
        ctx.lineTo(0, 32 * scale);
        ctx.stroke();
      }
      ctx.restore();
      if (sP < 0.2) drawGrowLine(ctx, cx, cy + 40 * scale, (lw + rw) * 0.55, tP, accent, scale, 3);
    }

    const rP = seg(t, D, 0.42, 0.24, easeOutCubic);
    if (rP > 0) {
      const ly = cy + 86 * scale;
      const lx = cx - spread - 8 * scale;
      const rx = cx + spread + 8 * scale;
      ctx.save();
      ctx.globalAlpha = rP;
      ctx.strokeStyle = withAlpha('#94a3b8', 0.55);
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(lx, cy + 28 * scale);
      ctx.lineTo(lx, ly - 18 * scale);
      ctx.moveTo(rx, cy + 28 * scale);
      ctx.lineTo(rx, ly - 18 * scale);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 20 * scale);
      ctx.fillStyle = '#38bdf8';
      const p1 = wrapText(ctx, p.part1 || 'ROOT 1', w * 0.34);
      p1.forEach((ln, i) => ctx.fillText(ln, lx, ly + i * 26 * scale));
      ctx.fillStyle = accent;
      const p2 = wrapText(ctx, p.part2 || 'ROOT 2', w * 0.34);
      p2.forEach((ln, i) => ctx.fillText(ln, rx, ly + i * 26 * scale));
      ctx.restore();
    }

    for (let i = 0; i < 10; i++) {
      const u = ((Math.sin(i * 17.3) * 43758.5) % 1 + 1) % 1;
      const aP = seg(t, D, 0.48 + u * 0.16, 0.2, easeOutCubic);
      if (aP <= 0) continue;
      ctx.save();
      ctx.globalAlpha = aP * 0.4 * pulse(t + i, 1.1, 0.4, 1);
      ctx.beginPath();
      ctx.arc(cx + (u - 0.5) * w * 0.5, cy + drift(t, 10 * scale, 1.1, i), (1.5 + u * 2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? accent : '#38bdf8';
      ctx.fill();
      ctx.restore();
    }

    const ringP = seg(t, D, 0.52, 0.12, easeOutCubic);
    drawImpactRing(ctx, cx, cy, ringP, accent, scale);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, term, w / 2, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const AnalogyVisualCard = {
  id: 'analogy-visual-card',
  name: 'Analogy Visual Card',
  icon: '💡',
  category: 'Jargon Translators',
  duration: 5,
  defaults: { concept: 'Repo Market', analogy: 'A pawn shop for banks — park collateral overnight, get cash, return next day.', accent: '#22c55e' },
  fields: [
    { key: 'concept', label: 'Financial Concept', type: 'text' },
    { key: 'analogy', label: 'Real-World Analogy', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2, cy = h * 0.50;
    const cardW = w * 0.34, cardH = h * 0.42;
    const leftX = w * 0.10 + drift(t, 3 * scale, 0.6, 0);
    const rightX = w * 0.56 + drift(t, 3 * scale, 0.55, 1.4);
    const cardY = h * 0.28 + drift(t, 2 * scale, 0.5, 0.6);

    function drawTile(x, y, delay, title, body, color) {
      const cP = seg(t, D, delay, 0.26, easeOutBack);
      if (cP <= 0) return;
      ctx.save();
      ctx.translate(x + cardW / 2, y + cardH / 2);
      ctx.scale(slamScale(cP), slamScale(cP));
      ctx.translate(-cardW / 2, -cardH / 2);
      ctx.globalAlpha = cP;
      roundRect(ctx, 0, 0, cardW, cardH, 16 * scale);
      ctx.fillStyle = 'rgba(15,23,42,0.92)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(color, 0.45);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      roundRect(ctx, 0, 0, cardW, 8 * scale, 4 * scale);
      ctx.fillStyle = color;
      ctx.fill();
      drawSheen(ctx, 0, 0, cardW, cardH, t, 0.32);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = color;
      ctx.fillText(title, cardW / 2, 36 * scale);
      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = '#ffffff';
      const lines = wrapText(ctx, body || '', cardW - 40 * scale);
      lines.forEach((ln, i) => ctx.fillText(ln, cardW / 2, 78 * scale + i * 28 * scale));
      ctx.restore();
    }

    drawTile(leftX, cardY, 0.10, 'CONCEPT', p.concept || '', accent);
    drawTile(rightX, cardY, 0.22, 'ANALOGY', p.analogy || '', '#38bdf8');

    const midP = seg(t, D, 0.28, 0.22, easeOutBack);
    if (midP > 0) {
      const mx = cx, my = cy + drift(t, 3 * scale, 0.9, 0.3);
      ctx.save();
      ctx.globalAlpha = midP;
      ctx.strokeStyle = withAlpha(accent, 0.7);
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(leftX + cardW - 8 * scale, my);
      ctx.lineTo(mx - 70 * scale, my);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(mx + 70 * scale, my);
      ctx.lineTo(rightX + 8 * scale, my);
      ctx.lineTo(rightX - 6 * scale, my - 8 * scale);
      ctx.moveTo(rightX + 8 * scale, my);
      ctx.lineTo(rightX - 6 * scale, my + 8 * scale);
      ctx.stroke();
      ctx.translate(mx, my);
      ctx.scale(slamScale(midP) * pulse(t, 1.1, 0.96, 1.06), slamScale(midP) * pulse(t, 1.1, 0.96, 1.06));
      roundRect(ctx, -62 * scale, -22 * scale, 124 * scale, 44 * scale, 22 * scale);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 16 * scale);
      ctx.fillStyle = '#052e16';
      ctx.fillText('IS LIKE', 0, 1 * scale);
      ctx.restore();
      if (midP > 0.85) drawImpactRing(ctx, mx, my, (t * 0.55) % 1, accent, scale * 0.6);
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'THE ANALOGY', w / 2, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.18), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale * 0.75);
      ctx.restore();
    }
  }
};

export const LexiconGlossaryCard = {
  id: 'lexicon-glossary-card',
  name: 'Lexicon Glossary Card',
  icon: '📚',
  category: 'Jargon Translators',
  duration: 6,
  defaults: {
    term: 'Contango',
    pronunciation: '/kɒnˈtæn.ɡoʊ/',
    pos: 'noun',
    definition: 'A futures market condition where the forward price exceeds the spot price, reflecting carrying costs.',
    example: 'Oil futures in contango signal ample near-term supply.',
    accent: '#a78bfa'
  },
  fields: [
    { key: 'term', label: 'Term', type: 'text' },
    { key: 'pronunciation', label: 'Pronunciation', type: 'text' },
    { key: 'pos', label: 'Part of Speech', type: 'text' },
    { key: 'definition', label: 'Definition', type: 'textarea' },
    { key: 'example', label: 'Example', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cardW = w * 0.72, cardH = h * 0.62;
    const cx = w / 2, cy = h * 0.52;
    const x = cx - cardW / 2, y = cy - cardH / 2 + drift(t, 2 * scale, 0.5, 0.3);
    const cP = seg(t, D, 0.06, 0.20, easeOutCubic);

    ctx.save();
    popIn(ctx, cP, 22 * scale);
    drawPanel(ctx, x, y, cardW, cardH, 14, scale);
    ctx.strokeStyle = withAlpha(accent, 0.4);
    ctx.lineWidth = 2 * scale;
    roundRect(ctx, x, y, cardW, cardH, 14 * scale);
    ctx.stroke();
    ctx.save();
    roundRect(ctx, x, y, cardW, cardH, 14 * scale);
    ctx.clip();
    drawSheen(ctx, x, y, cardW, cardH, t, 0.28);
    ctx.fillStyle = withAlpha(accent, 0.14);
    ctx.fillRect(x, y, 10 * scale, cardH);
    ctx.restore();

    const tP = seg(t, D, 0.14, 0.18, easeOutBack);
    if (tP > 0) {
      ctx.save();
      ctx.translate(x + 36 * scale, y + 58 * scale);
      ctx.scale(slamScale(tP) * pulse(t, 0.7, 0.98, 1.03), slamScale(tP) * pulse(t, 0.7, 0.98, 1.03));
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 36 * scale);
      ctx.fillStyle = '#ffffff';
      drawMotionBlurText(ctx, p.term || 'TERM', 0, 0, tP, accent, 10 * scale);
      ctx.fillText(p.term || 'TERM', 0, 0);
      ctx.restore();
      setFont(ctx, 400, 16 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(p.pronunciation || '', x + 36 * scale, y + 88 * scale);
      if (p.pos) {
        ctx.save();
        ctx.globalAlpha = tP;
        drawPill(ctx, String(p.pos), x + cardW - 70 * scale, y + 48 * scale, {
          fontSize: 13 * scale, bg: withAlpha(accent, 0.16), color: accent,
          weight: 800, padX: 12 * scale, padY: 5 * scale
        });
        ctx.restore();
      }
      drawGrowLine(ctx, x + 96 * scale, y + 98 * scale, 130 * scale, tP, accent, scale, 3);
    }

    const dP = seg(t, D, 0.32, 0.28, easeOutCubic);
    if (dP > 0) {
      ctx.save();
      ctx.globalAlpha = dP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 19 * scale);
      ctx.fillStyle = '#e2e8f0';
      wrapText(ctx, p.definition || '', cardW - 80 * scale).forEach((ln, i) => {
        ctx.fillText(ln, x + 36 * scale, y + 140 * scale + i * 28 * scale);
      });
      ctx.restore();
    }

    const eP = seg(t, D, 0.55, 0.18, easeOutCubic);
    if (eP > 0) {
      ctx.save();
      ctx.globalAlpha = eP;
      const exY = y + cardH - 78 * scale;
      roundRect(ctx, x + 24 * scale, exY, cardW - 48 * scale, 54 * scale, 8 * scale);
      ctx.fillStyle = withAlpha(accent, 0.12);
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 16 * scale);
      ctx.fillStyle = accent;
      const exLines = wrapText(ctx, 'EX: ' + (p.example || ''), cardW - 80 * scale);
      exLines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, x + 40 * scale, exY + 20 * scale + i * 20 * scale));
      ctx.restore();
    }
    ctx.restore();

    const ringP = seg(t, D, 0.52, 0.12, easeOutCubic);
    drawImpactRing(ctx, x + 80 * scale, y + 50 * scale, ringP, accent, scale);
  }
};
