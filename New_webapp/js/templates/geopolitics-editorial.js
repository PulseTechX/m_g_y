/* ============================================
   geopolitics-editorial.js — Suite E7 (15 templates)
   Geopolitical Risk, Sanctions & Sovereign Flows (10)
   + Editorial Callouts & Document Snippets (5)
   FINAL BATCH — Completes the 135-template arsenal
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
   1. SWIFT CLEARING BYPASS
   ========================================================== */
export const SwiftClearingBypass = {
  id: 'swift-clearing-bypass',
  name: 'SWIFT Clearing Bypass',
  icon: '🔀',
  category: 'Geopolitics & Sovereign Flows',
  duration: 6,
  defaults: { alternatives: 'CIPS (China)\nSPFS (Russia)\nmBridge (Multi-CBDC)', accent: '#ef4444' },
  fields: [
    { key: 'alternatives', label: 'Alt Rails (lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'DE-DOLLARIZATION — BYPASSING SWIFT', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.42;

    // SWIFT hub (center, being bypassed)
    const sP = seg(t, D, 0.1, 0.2, easeOutBack);
    ctx.save();
    ctx.globalAlpha = sP;
    ctx.beginPath();
    ctx.arc(cx, cy, 40 * scale, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56,189,248,0.15)'; ctx.fill();
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3 * scale; ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 16 * scale);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('SWIFT', cx, cy);
    ctx.restore();

    // Alternative rails branching around
    const alts = parseLines(p.alternatives).slice(0, 3);
    const angles = [-Math.PI / 3, Math.PI / 2, Math.PI + Math.PI / 3];
    alts.forEach((alt, i) => {
      const delay = 0.3 + i * 0.12;
      const aP = seg(t, D, delay, 0.25, easeOutCubic);
      if (aP <= 0) return;
      const dist = Math.min(w, h) * 0.22;
      const nx = cx + Math.cos(angles[i]) * dist;
      const ny = cy + Math.sin(angles[i]) * dist;

      ctx.save();
      ctx.globalAlpha = aP;
      ctx.strokeStyle = withAlpha(accent, 0.5);
      ctx.lineWidth = 2.5 * scale;
      ctx.setLineDash([6 * scale, 5 * scale]);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angles[i]) * 45 * scale, cy + Math.sin(angles[i]) * 45 * scale);
      ctx.lineTo(lerp(cx, nx, aP) + Math.cos(angles[i]) * 5 * scale, lerp(cy, ny, aP) + Math.sin(angles[i]) * 5 * scale);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(nx, ny, 30 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.1); ctx.fill();
      ctx.strokeStyle = accent; ctx.lineWidth = 2 * scale; ctx.stroke();
      ctx.textAlign = 'center';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(alt.trim(), nx, ny);
      ctx.restore();
    });

    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, '🔀 ALTERNATIVE PAYMENT RAILS UNDER CONSTRUCTION', cx, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   2. PETRODOLLAR SETTLEMENT SPLIT
   ========================================================== */
export const PetrodollarSettlementSplit = {
  id: 'petrodollar-settlement-split',
  name: 'Petrodollar Settlement Split',
  icon: '🛢️',
  category: 'Geopolitics & Sovereign Flows',
  duration: 6,
  defaults: { usd: 72, cny: 12, other: 16, accent: '#f59e0b' },
  fields: [
    { key: 'usd', label: 'USD Settlement %', type: 'number' },
    { key: 'cny', label: 'CNY Settlement %', type: 'number' },
    { key: 'other', label: 'Other Currencies %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'OIL SETTLEMENT — CURRENCY SPLIT', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.52, R = Math.min(w, h) * 0.2;
    const slices = [
      { label: 'USD', val: Number(p.usd || 72), c: '#22c55e' },
      { label: 'CNY', val: Number(p.cny || 12), c: '#ef4444' },
      { label: 'OTHER', val: Number(p.other || 16), c: '#94a3b8' }
    ];

    let startAngle = -Math.PI / 2;
    const pP = seg(t, D, 0.15, 0.4, easeOutCubic);
    slices.forEach(s => {
      const sliceAngle = (s.val / 100) * Math.PI * 2 * pP;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, startAngle, startAngle + sliceAngle);
      ctx.closePath();
      ctx.fillStyle = withAlpha(s.c, 0.6);
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      if (pP > 0.8 && s.val > 8) {
        const midAng = startAngle + sliceAngle / 2;
        ctx.textAlign = 'center';
        setFont(ctx, 800, 18 * scale);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(`${s.label} ${s.val}%`, cx + Math.cos(midAng) * R * 0.65, cy + Math.sin(midAng) * R * 0.65);
      }
      ctx.restore();
      startAngle += sliceAngle;
    });

    const vP = seg(t, D, 0.65, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `⚠ USD OIL SHARE: ${Number(p.usd || 72)}% — DOWN FROM 95% IN 2000`, cx, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   3. EXPORT CONTROL ENTITY LIST
   ========================================================== */
export const ExportControlEntityList = {
  id: 'export-control-entity-list',
  name: 'Export Control Entity List',
  icon: '🚫',
  category: 'Geopolitics & Sovereign Flows',
  duration: 6,
  defaults: { restricted: 'Advanced GPUs\nEUV Lithography\nAI Training Chips\nQuantum Processors', accent: '#ef4444' },
  fields: [
    { key: 'restricted', label: 'Restricted Items (lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'ENTITY LIST — EXPORT BLACKLIST', accent, scale, t, D, 'center');

    const items = parseLines(p.restricted).slice(0, 4);
    const docW = w * 0.66, docH = h * 0.60;
    const docX = (w - docW) / 2, docY = h * 0.21;
    const dP = seg(t, D, 0.08, 0.22, easeOutQuart);

    ctx.save();
    ctx.translate(w / 2 + drift(t, 1.5 * scale, 0.4), h * 0.51 + drift(t, 2 * scale, 0.55, 1.1));
    ctx.scale(slamScale(dP), slamScale(dP));
    ctx.globalAlpha = dP;
    ctx.translate(-w / 2, -h * 0.51);

    roundRect(ctx, docX, docY, docW, docH, 6 * scale);
    ctx.fillStyle = 'rgba(12,14,20,0.94)';
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4 * scale;
    ctx.stroke();
    roundRect(ctx, docX + 7 * scale, docY + 7 * scale, docW - 14 * scale, docH - 14 * scale, 3 * scale);
    ctx.strokeStyle = withAlpha(accent, 0.5);
    ctx.lineWidth = 1.4 * scale;
    ctx.stroke();

    ctx.fillStyle = withAlpha(accent, 0.16);
    ctx.fillRect(docX + 12 * scale, docY + 12 * scale, docW - 24 * scale, 42 * scale);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 15 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('CONFIDENTIAL  ·  ENTITY LIST  ·  EAR', w / 2, docY + 33 * scale);

    const scanY = docY + 58 * scale + ((t * 72 * scale) % Math.max(20, docH - 78 * scale));
    const scan = ctx.createLinearGradient(0, scanY - 12 * scale, 0, scanY + 12 * scale);
    scan.addColorStop(0, 'rgba(239,68,68,0)');
    scan.addColorStop(0.5, withAlpha(accent, 0.2));
    scan.addColorStop(1, 'rgba(239,68,68,0)');
    ctx.fillStyle = scan;
    ctx.fillRect(docX + 12 * scale, scanY - 12 * scale, docW - 24 * scale, 24 * scale);

    const rowH = Math.min(52 * scale, (docH - 78 * scale) / Math.max(items.length, 1) - 8 * scale);
    items.forEach((item, i) => {
      const delay = 0.22 + i * 0.12;
      const iP = seg(t, D, delay, 0.18, easeOutQuart);
      if (iP <= 0) return;
      const rowY = docY + 66 * scale + i * (rowH + 10 * scale);
      const rowX = docX + 20 * scale;
      const rowW = docW - 40 * scale;

      ctx.save();
      ctx.translate(rowX + rowW / 2, rowY + rowH / 2);
      ctx.scale(slamScale(iP), 1);
      ctx.globalAlpha = iP;
      ctx.translate(-(rowX + rowW / 2), -(rowY + rowH / 2));

      roundRect(ctx, rowX, rowY, rowW, rowH, 4 * scale);
      ctx.fillStyle = 'rgba(239,68,68,0.07)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.28);
      ctx.lineWidth = 1 * scale;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 18 * scale);
      ctx.fillStyle = '#e2e8f0';
      const label = truncate(item.trim(), 34);
      ctx.fillText(label, rowX + 14 * scale, rowY + rowH / 2);

      const strikeP = seg(t, D, delay + 0.08, 0.12, easeOutCubic);
      if (strikeP > 0) {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.2 * scale;
        ctx.beginPath();
        ctx.moveTo(rowX + 14 * scale, rowY + rowH / 2);
        ctx.lineTo(rowX + 14 * scale + ctx.measureText(label).width * strikeP, rowY + rowH / 2);
        ctx.stroke();
      }

      const stP = seg(t, D, delay + 0.12, 0.12, easeOutBack);
      if (stP > 0) {
        ctx.save();
        ctx.translate(rowX + rowW - 56 * scale, rowY + rowH / 2);
        ctx.rotate(-0.18);
        ctx.scale(slamScale(stP), slamScale(stP));
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.2 * scale;
        ctx.strokeRect(-40 * scale, -11 * scale, 80 * scale, 22 * scale);
        ctx.textAlign = 'center';
        setFont(ctx, 900, 12 * scale);
        ctx.fillStyle = accent;
        ctx.fillText('DENIED', 0, 1 * scale);
        ctx.restore();
      }
      ctx.restore();
    });

    drawSheen(ctx, docX, docY, docW, docH, t, 0.32);
    ctx.restore();
  }
};

/* ==========================================================
   4. STRATEGIC PETROLEUM RESERVE DRAIN
   ========================================================== */
export const StrategicPetroleumReserveDrain = {
  id: 'strategic-petroleum-reserve-drain',
  name: 'SPR Drain',
  icon: '🛢️',
  category: 'Geopolitics & Sovereign Flows',
  duration: 5,
  defaults: { current: 347, capacity: 650, accent: '#ef4444' },
  fields: [
    { key: 'current', label: 'Current (M barrels)', type: 'number' },
    { key: 'capacity', label: 'Max Capacity (M barrels)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SPR — STRATEGIC RESERVE DRAIN', accent, scale, t, D, 'center');

    const current = Number(p.current || 347);
    const capacity = Math.max(current + 1, Number(p.capacity || 650));
    const pct = clamp(current / capacity, 0.04, 1);
    const tankX = w * 0.34, cy = h * 0.54 + drift(t, 2 * scale, 0.4);
    const tankW = Math.min(w * 0.30, 280 * scale);
    const tankH = Math.min(h * 0.46, 400 * scale);
    const top = cy - tankH / 2, bot = cy + tankH / 2;
    const drainP = seg(t, D, 0.14, 0.44, easeInOutCubic);
    const fillPct = lerp(1, pct, drainP);
    const oilTop = bot - tankH * fillPct;
    const col = pct < 0.5 ? accent : '#f59e0b';

    const tP = seg(t, D, 0.08, 0.20, easeOutCubic);
    if (tP > 0) {
      ctx.save();
      ctx.globalAlpha = tP;
      ctx.beginPath();
      ctx.ellipse(tankX, top, tankW / 2, 16 * scale, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(51,65,85,0.55)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(226,232,240,0.4)';
      ctx.lineWidth = 2.4 * scale;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(tankX - tankW / 2, top);
      ctx.lineTo(tankX - tankW / 2, bot);
      ctx.ellipse(tankX, bot, tankW / 2, 16 * scale, 0, Math.PI, 0, true);
      ctx.lineTo(tankX + tankW / 2, top);
      ctx.fillStyle = 'rgba(15,23,42,0.55)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(226,232,240,0.35)';
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(tankX - tankW / 2 + 4 * scale, top);
      ctx.lineTo(tankX - tankW / 2 + 4 * scale, bot);
      ctx.ellipse(tankX, bot, tankW / 2 - 4 * scale, 14 * scale, 0, Math.PI, 0, true);
      ctx.lineTo(tankX + tankW / 2 - 4 * scale, top);
      ctx.ellipse(tankX, top, tankW / 2 - 4 * scale, 14 * scale, 0, 0, Math.PI, true);
      ctx.clip();
      const og = ctx.createLinearGradient(tankX - tankW / 2, oilTop, tankX + tankW / 2, bot);
      og.addColorStop(0, withAlpha(col, 0.55));
      og.addColorStop(1, withAlpha('#7c2d12', 0.85));
      ctx.fillStyle = og;
      ctx.fillRect(tankX - tankW / 2, oilTop, tankW, bot + 20 * scale - oilTop);
      ctx.beginPath();
      ctx.ellipse(tankX, oilTop, tankW / 2 - 4 * scale, 12 * scale, 0, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(col, 0.7);
      ctx.fill();
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 2; a += 0.2) {
        const rx = tankX + Math.cos(a) * (tankW / 2 - 10 * scale);
        const ry = oilTop + Math.sin(a * 2 + t * 2.4) * 4 * scale;
        if (a === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
      }
      ctx.strokeStyle = withAlpha('#fed7aa', 0.35);
      ctx.lineWidth = 1.4 * scale;
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = withAlpha('#ffffff', 0.18);
      ctx.lineWidth = 1 * scale;
      ctx.setLineDash([4 * scale, 6 * scale]);
      ctx.beginPath();
      ctx.moveTo(tankX + tankW / 2 + 10 * scale, top);
      ctx.lineTo(tankX + tankW / 2 + 10 * scale, bot);
      ctx.stroke();
      ctx.setLineDash([]);
      const ticks = [1, 0.75, 0.5, 0.25];
      ticks.forEach(tk => {
        const ty = bot - tankH * tk;
        ctx.beginPath();
        ctx.moveTo(tankX + tankW / 2 + 6 * scale, ty);
        ctx.lineTo(tankX + tankW / 2 + 16 * scale, ty);
        ctx.strokeStyle = tk === 1 ? '#94a3b8' : 'rgba(148,163,184,0.5)';
        ctx.lineWidth = 1.4 * scale;
        ctx.stroke();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        setFont(ctx, 700, 11 * scale);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(`${Math.round(tk * 100)}%`, tankX + tankW / 2 + 20 * scale, ty);
      });

      const pipeP = seg(t, D, 0.22, 0.18, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = pipeP;
      ctx.fillStyle = '#475569';
      ctx.fillRect(tankX + tankW / 2 - 4 * scale, bot - 18 * scale, 54 * scale, 10 * scale);
      ctx.fillRect(tankX + tankW / 2 + 42 * scale, bot - 18 * scale, 10 * scale, 28 * scale);
      for (let i = 0; i < 5; i++) {
        const u = (t * 0.7 + i * 0.18) % 1;
        ctx.save();
        ctx.globalAlpha = (1 - u) * 0.85 * drainP;
        ctx.beginPath();
        ctx.ellipse(tankX + tankW / 2 + 47 * scale, bot + 12 * scale + u * 36 * scale, 4 * scale, 6 * scale, 0, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      ctx.restore();
    }

    const shown = lerp(capacity, current, drainP);
    const nP = seg(t, D, 0.18, 0.42, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 56 * scale);
    ctx.fillStyle = col;
    const display = `${formatNumber(shown, '', '', 0)}M`;
    drawMotionBlurText(ctx, display, w * 0.62, cy - 18 * scale, nP, col, 14 * scale);
    ctx.fillText(display, w * 0.62, cy - 18 * scale);
    setFont(ctx, 700, 16 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`OF ${formatNumber(capacity, '', '', 0)}M CAPACITY`, w * 0.62, cy + 28 * scale);
    setFont(ctx, 900, 22 * scale);
    ctx.fillStyle = col;
    ctx.fillText(`${Math.round(fillPct * 100)}%`, w * 0.62, cy + 58 * scale);
    ctx.restore();

    drawImpactRing(ctx, tankX, oilTop, seg(t, D, 0.58, 0.16, easeOutCubic), col, scale);

    const vP = seg(t, D, 0.70, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx, pct < 0.5 ? 'LOWEST LEVEL SINCE 1983' : 'RESERVES DECLINING — STRATEGIC DRAW', w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   5. CENTRAL BANK LIQUIDITY SWAP LINES
   ========================================================== */
export const CentralBankSwapLines = {
  id: 'central-bank-liquidity-swap-lines',
  name: 'CB Liquidity Swap Lines',
  icon: '🤝',
  category: 'Geopolitics & Sovereign Flows',
  duration: 6,
  defaults: { amount: 450, accent: '#38bdf8' },
  fields: [
    { key: 'amount', label: 'Active Swaps ($B)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'FED SWAP LINES — GLOBAL DOLLAR BACKSTOP', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.50;
    const fedX = cx, fedY = cy;
    const targets = [
      { label: 'ECB', ang: -Math.PI / 3 },
      { label: 'BOJ', ang: Math.PI / 3 },
      { label: 'BOE', ang: Math.PI },
      { label: 'SNB', ang: 0 }
    ];

    const fP = seg(t, D, 0.1, 0.2, easeOutBack);
    ctx.save();
    ctx.globalAlpha = fP;
    ctx.beginPath();
    ctx.arc(fedX, fedY, 35 * scale, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha('#22c55e', 0.2); ctx.fill();
    ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 3 * scale; ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 14 * scale);
    ctx.fillStyle = '#22c55e';
    ctx.fillText('FED', fedX, fedY);
    ctx.restore();

    const dist = Math.min(w, h) * 0.2;
    targets.forEach((tgt, i) => {
      const delay = 0.25 + i * 0.08;
      const tP = seg(t, D, delay, 0.2, easeOutCubic);
      if (tP <= 0) return;
      const nx = fedX + Math.cos(tgt.ang) * dist;
      const ny = fedY + Math.sin(tgt.ang) * dist * 0.7;

      ctx.save();
      ctx.globalAlpha = tP;
      ctx.strokeStyle = withAlpha(accent, 0.4);
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(fedX + Math.cos(tgt.ang) * 40 * scale, fedY + Math.sin(tgt.ang) * 40 * scale * 0.7);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(nx, ny, 22 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15,23,42,0.9)'; ctx.fill();
      ctx.strokeStyle = accent; ctx.lineWidth = 2 * scale; ctx.stroke();
      ctx.textAlign = 'center';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(tgt.label, nx, ny);
      ctx.restore();
    });

    const vP = seg(t, D, 0.65, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `💰 $${Number(p.amount || 450)}B IN EMERGENCY DOLLAR SWAPS`, cx, h * 0.90, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   6. SOVEREIGN WEALTH FUND ALLOCATION
   ========================================================== */
export const SwfAssetAllocation = {
  id: 'sovereign-wealth-fund-asset-allocation',
  name: 'SWF Asset Allocation',
  icon: '🏦',
  category: 'Geopolitics & Sovereign Flows',
  duration: 6,
  defaults: { equities: 45, realestate: 20, pe: 15, gold: 10, bonds: 10, accent: '#f59e0b' },
  fields: [
    { key: 'equities', label: 'Equities %', type: 'number' },
    { key: 'realestate', label: 'Real Estate %', type: 'number' },
    { key: 'pe', label: 'Private Equity %', type: 'number' },
    { key: 'gold', label: 'Gold %', type: 'number' },
    { key: 'bonds', label: 'Bonds %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SWF PORTFOLIO — ASSET ALLOCATION', accent, scale, t, D, 'center');

    const items = [
      { label: 'EQUITIES', val: Number(p.equities || 45), c: '#38bdf8' },
      { label: 'REAL ESTATE', val: Number(p.realestate || 20), c: '#a78bfa' },
      { label: 'PRIVATE EQ', val: Number(p.pe || 15), c: '#22c55e' },
      { label: 'GOLD', val: Number(p.gold || 10), c: '#f59e0b' },
      { label: 'BONDS', val: Number(p.bonds || 10), c: '#94a3b8' }
    ];

    const cx = w / 2, cy = h * 0.52, R = Math.min(w, h) * 0.2;
    let startAngle = -Math.PI / 2;
    const pP = seg(t, D, 0.15, 0.4, easeOutCubic);

    items.forEach(item => {
      const sliceAngle = (item.val / 100) * Math.PI * 2 * pP;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, startAngle, startAngle + sliceAngle);
      ctx.closePath();
      ctx.fillStyle = withAlpha(item.c, 0.5);
      ctx.fill();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2 * scale; ctx.stroke();

      if (pP > 0.8 && item.val >= 10) {
        const midAng = startAngle + sliceAngle / 2;
        ctx.textAlign = 'center';
        setFont(ctx, 800, 14 * scale);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(`${item.val}%`, cx + Math.cos(midAng) * R * 0.65, cy + Math.sin(midAng) * R * 0.65);
      }
      ctx.restore();
      startAngle += sliceAngle;
    });
  }
};

/* ==========================================================
   7. SHADOW TANKER FLEET TRACKER
   ========================================================== */
export const ShadowTankerFleetTracker = {
  id: 'shadow-tanker-fleet-tracker',
  name: 'Shadow Tanker Fleet',
  icon: '🚢',
  category: 'Geopolitics & Sovereign Flows',
  duration: 6,
  defaults: { tankers: 600, barrels: 2.5, accent: '#64748b' },
  fields: [
    { key: 'tankers', label: 'Dark Fleet Vessels', type: 'number' },
    { key: 'barrels', label: 'Daily Barrels (M)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#64748b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'DARK FLEET — AIS TRANSPONDERS OFF', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.50;

    // Ghost ships
    for (let i = 0; i < 8; i++) {
      const delay = 0.1 + i * 0.06;
      const sP = seg(t, D, delay, 0.2, easeOutCubic);
      if (sP <= 0) continue;
      const x = w * 0.15 + (i % 4) * w * 0.18 + Math.sin(t + i) * 5 * scale;
      const y = cy - 30 * scale + Math.floor(i / 4) * h * 0.15 + Math.cos(t * 0.8 + i) * 3 * scale;

      ctx.save();
      ctx.globalAlpha = sP * 0.6;
      ctx.font = `${28 * scale}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('🚢', x, y);

      // No signal indicator
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(x + 14 * scale, y - 14 * scale);
      ctx.lineTo(x + 22 * scale, y - 22 * scale);
      ctx.moveTo(x + 22 * scale, y - 14 * scale);
      ctx.lineTo(x + 14 * scale, y - 22 * scale);
      ctx.stroke();
      ctx.restore();
    }

    const nP = seg(t, D, 0.5, 0.3, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    setFont(ctx, 900, 42 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`${Number(p.tankers || 600)} VESSELS`, cx, h * 0.78);
    setFont(ctx, 700, 18 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`MOVING ${Number(p.barrels || 2.5)}M bbl/DAY OFF-GRID`, cx, h * 0.84);
    ctx.restore();
  }
};

/* ==========================================================
   8. CHOKEPOINT INSURANCE WAR RISK
   ========================================================== */
export const ChokepointInsuranceRisk = {
  id: 'chokepoint-insurance-war-risk',
  name: 'War Risk Insurance Spike',
  icon: '⚠️',
  category: 'Geopolitics & Sovereign Flows',
  duration: 5,
  defaults: { increase: 500, chokepoint: 'Strait of Hormuz', accent: '#ef4444' },
  fields: [
    { key: 'increase', label: 'Premium Increase %', type: 'number' },
    { key: 'chokepoint', label: 'Chokepoint', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'WAR RISK PREMIUM — MARITIME CHOKEPOINT', accent, scale, t, D, 'center');

    const inc = Number(p.increase || 500);
    const name = p.chokepoint || 'CHOKEPOINT';
    const cx = w * 0.36, cy = h * 0.54;
    const pinch = pulse(t, 0.7, 0, 1);
    const gap = lerp(90, 52, pinch) * scale;
    const landP = seg(t, D, 0.08, 0.26, easeOutCubic);

    ctx.save();
    ctx.globalAlpha = landP;
    const water = ctx.createLinearGradient(cx - 90 * scale, 0, cx + 90 * scale, 0);
    water.addColorStop(0, 'rgba(14,116,144,0.12)');
    water.addColorStop(0.5, 'rgba(56,189,248,0.32)');
    water.addColorStop(1, 'rgba(14,116,144,0.12)');
    ctx.fillStyle = water;
    ctx.fillRect(w * 0.07, h * 0.26, w * 0.52, h * 0.52);

    const inset = pinch * 8 * scale;
    ctx.beginPath();
    ctx.moveTo(w * 0.07, h * 0.26);
    ctx.lineTo(cx - gap * 0.5 - inset, h * 0.32);
    ctx.lineTo(cx - gap * 0.40 - inset, h * 0.44);
    ctx.lineTo(cx - gap * 0.55 - inset, h * 0.54);
    ctx.lineTo(cx - gap * 0.38 - inset, h * 0.66);
    ctx.lineTo(cx - gap * 0.50 - inset, h * 0.78);
    ctx.lineTo(w * 0.07, h * 0.78);
    ctx.closePath();
    ctx.fillStyle = '#1c1917';
    ctx.fill();
    ctx.strokeStyle = withAlpha('#a8a29e', 0.4);
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(w * 0.59, h * 0.26);
    ctx.lineTo(cx + gap * 0.5 + inset, h * 0.30);
    ctx.lineTo(cx + gap * 0.38 + inset, h * 0.44);
    ctx.lineTo(cx + gap * 0.54 + inset, h * 0.56);
    ctx.lineTo(cx + gap * 0.40 + inset, h * 0.68);
    ctx.lineTo(cx + gap * 0.55 + inset, h * 0.78);
    ctx.lineTo(w * 0.59, h * 0.78);
    ctx.closePath();
    ctx.fillStyle = '#292524';
    ctx.fill();
    ctx.strokeStyle = withAlpha('#a8a29e', 0.4);
    ctx.stroke();
    ctx.restore();

    const zP = seg(t, D, 0.2, 0.24, easeOutCubic);
    if (zP > 0) {
      ctx.save();
      ctx.globalAlpha = zP * pulse(t, 0.9, 0.5, 0.95);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2 * scale;
      ctx.setLineDash([9 * scale, 7 * scale]);
      ctx.lineDashOffset = -t * 38 * scale;
      ctx.beginPath();
      ctx.ellipse(cx, cy, gap * 0.9 + 34 * scale, h * 0.21, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 11 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('WAR-RISK EXCLUSION ZONE', cx, cy - h * 0.22);
      ctx.restore();
    }

    const shipP = seg(t, D, 0.22, 0.22, easeOutCubic);
    if (shipP > 0) {
      const pass = (t * 0.16) % 1;
      ctx.save();
      ctx.globalAlpha = shipP;
      ctx.translate(cx + drift(t, 5 * scale, 1.05), lerp(h * 0.34, h * 0.72, pass));
      ctx.rotate(0.1 + drift(t, 0.05, 1.3));
      const hw = 30 * scale, hh = 11 * scale;
      ctx.beginPath();
      ctx.moveTo(-hw, 0);
      ctx.lineTo(-hw * 0.68, hh);
      ctx.lineTo(hw * 0.72, hh);
      ctx.lineTo(hw, 0);
      ctx.closePath();
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();
      roundRect(ctx, -7 * scale, -16 * scale, 18 * scale, 16 * scale, 2 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fill();
      roundRect(ctx, 2 * scale, -26 * scale, 7 * scale, 11 * scale, 1 * scale);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    const rocketP = seg(t, D, 0.26, 0.42, easeOutQuart);
    const rx = w * 0.78;
    const y0 = h * 0.78, y1 = h * 0.32;
    const ry = lerp(y0, y1, rocketP);
    ctx.save();
    ctx.globalAlpha = Math.min(1, rocketP * 2.4);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.2 * scale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(rx, y0);
    ctx.lineTo(rx, ry);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 8 * scale, ry + 14 * scale);
    ctx.lineTo(rx + 8 * scale, ry + 14 * scale);
    ctx.closePath();
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.restore();

    const nP = seg(t, D, 0.2, 0.42, easeOutQuart);
    const shown = Math.round(lerp(0, inc, nP));
    const nScale = slamScale(nP) * pulse(t, 0.55, 0.97, 1.05);
    ctx.save();
    ctx.translate(rx, h * 0.24);
    ctx.scale(nScale, nScale);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 62 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 16 * scale * pulse(t, 0.8, 0.35, 1);
    ctx.fillText(`+${shown}%`, 0, 0);
    ctx.shadowBlur = 0;
    setFont(ctx, 800, 13 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('WAR-RISK PREMIUM', 0, 36 * scale);
    ctx.restore();
    if (nP > 0.85) drawImpactRing(ctx, rx, h * 0.24, (t * 0.55) % 1, accent, scale * 0.85);

    const stP = seg(t, D, 0.62, 0.18, easeOutBack);
    if (stP > 0) {
      ctx.save();
      ctx.translate(w * 0.58, h * 0.70);
      ctx.rotate(-0.22);
      ctx.scale(slamScale(stP), slamScale(stP));
      ctx.globalAlpha = stP * 0.92;
      const sw = 156 * scale, sh = 54 * scale;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      ctx.strokeRect(-sw / 2, -sh / 2, sw, sh);
      ctx.strokeRect(-sw / 2 + 5 * scale, -sh / 2 + 5 * scale, sw - 10 * scale, sh - 10 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 18 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('INSURANCE $', 0, -7 * scale);
      setFont(ctx, 800, 12 * scale);
      ctx.fillText('PREMIUM SURGE', 0, 14 * scale);
      ctx.restore();
      drawImpactRing(ctx, w * 0.58, h * 0.70, clamp((stP - 0.65) / 0.35), accent, scale);
    }

    const vP = seg(t, D, 0.52, 0.2, easeOutCubic);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 14 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 16 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(`TRANSIT: ${name}`, cx, h * 0.86);
      ctx.restore();
    }
  }
};

/* ==========================================================
   9. CRITICAL MINERAL DEFENSE STOCKPILE
   ========================================================== */
export const CriticalMineralDefenseStockpile = {
  id: 'critical-mineral-defense-stockpile',
  name: 'Defense Mineral Stockpile',
  icon: '⚙️',
  category: 'Geopolitics & Sovereign Flows',
  duration: 6,
  defaults: { minerals: 'Titanium|32\nGermanium|18\nAntimony|12\nCobalt|45', accent: '#f59e0b' },
  fields: [
    { key: 'minerals', label: 'Minerals (Name|Days Cover)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'DEFENSE STOCKPILE — DAYS OF COVER', accent, scale, t, D, 'center');

    const items = parseLines(p.minerals).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { name: a[0] || '', days: parseFloat(a[1]) || 0 };
    }).slice(0, 4);

    const maxDays = 60;
    const maxBlocks = 12;
    const startY = h * 0.26;
    const rowH = h * 0.14;

    const shP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = shP * 0.14 * pulse(t, 0.28, 0.75, 1);
    ctx.translate(w * 0.88, h * 0.52);
    ctx.beginPath();
    ctx.moveTo(0, -72 * scale);
    ctx.lineTo(50 * scale, -44 * scale);
    ctx.lineTo(50 * scale, 20 * scale);
    ctx.quadraticCurveTo(0, 74 * scale, -50 * scale, 20 * scale);
    ctx.lineTo(-50 * scale, -44 * scale);
    ctx.closePath();
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4 * scale;
    ctx.stroke();
    ctx.restore();

    items.forEach((item, i) => {
      const delay = 0.12 + i * 0.12;
      const bP = seg(t, D, delay, 0.22, easeOutCubic);
      if (bP <= 0) return;
      const y = startY + i * rowH;
      const critical = item.days < 30;
      const color = critical ? '#ef4444' : '#22c55e';
      const coverBlocks = clamp(item.days / maxDays, 0, 1) * maxBlocks;
      const depleteP = seg(t, D, delay + 0.18, 0.32, easeInCubic);
      const shownBlocks = lerp(maxBlocks, coverBlocks, depleteP) * bP;
      const crateW = w * 0.032, crateH = rowH * 0.48, gapC = w * 0.006;
      const stackX = w * 0.34;
      const flash = critical ? pulse(t, 2.4, 0.4, 1) : 1;

      ctx.save();
      popIn(ctx, bP, 16 * scale);

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 17 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(truncate(item.name, 16), w * 0.32, y + rowH * 0.42);

      for (let k = 0; k < maxBlocks; k++) {
        const cx0 = stackX + k * (crateW + gapC);
        const cy0 = y + rowH * 0.18 + drift(t, 1.2 * scale, 0.8, i + k * 0.2);
        const filled = k < shownBlocks;
        roundRect(ctx, cx0, cy0, crateW, crateH, 3 * scale);
        ctx.fillStyle = filled ? withAlpha(color, critical ? 0.5 * flash : 0.55) : 'rgba(255,255,255,0.04)';
        ctx.fill();
        ctx.strokeStyle = filled ? withAlpha(color, 0.9) : 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 1.1 * scale;
        ctx.stroke();
        if (filled) {
          ctx.beginPath();
          ctx.moveTo(cx0 + 3 * scale, cy0 + 3 * scale);
          ctx.lineTo(cx0 + crateW - 3 * scale, cy0 + crateH - 3 * scale);
          ctx.moveTo(cx0 + crateW - 3 * scale, cy0 + 3 * scale);
          ctx.lineTo(cx0 + 3 * scale, cy0 + crateH - 3 * scale);
          ctx.strokeStyle = withAlpha('#ffffff', 0.16);
          ctx.stroke();
        }
      }

      const nP = seg(t, D, delay + 0.08, 0.28, easeOutQuart);
      const daysShown = Math.round(lerp(0, item.days, nP));
      ctx.textAlign = 'left';
      setFont(ctx, 900, 20 * scale);
      ctx.fillStyle = color;
      ctx.globalAlpha = bP * flash;
      ctx.fillText(`${daysShown}d`, stackX + maxBlocks * (crateW + gapC) + 8 * scale, y + rowH * 0.42);
      if (critical) {
        setFont(ctx, 800, 11 * scale);
        ctx.fillText('CRITICAL', stackX + maxBlocks * (crateW + gapC) + 8 * scale, y + rowH * 0.42 + 16 * scale);
      }
      ctx.restore();
    });
  }
};

/* ==========================================================
   10. MULTIPOLAR TRADE CORRIDOR
   ========================================================== */
export const MultipolarTradeCorridor = {
  id: 'multipolar-trade-corridor',
  name: 'Multipolar Trade Corridor',
  icon: '🌐',
  category: 'Geopolitics & Sovereign Flows',
  duration: 6,
  defaults: { corridor: 'IMEC', route: 'India → Gulf → Europe', accent: '#22c55e' },
  fields: [
    { key: 'corridor', label: 'Corridor Name', type: 'text' },
    { key: 'route', label: 'Route Description', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'NEW TRADE CORRIDOR — BYPASSING CHOKEPOINTS', accent, scale, t, D, 'center');

    const labels = String(p.route || 'India → Gulf → Europe')
      .split(/\s*(?:→|->|>|—)\s*/).map(s => s.trim()).filter(Boolean).slice(0, 4);
    const names = labels.length >= 2 ? labels : ['INDIA', 'GULF', 'EUROPE'];
    const cx = w / 2, cy = h * 0.50 + drift(t, 3 * scale, 0.4);
    const R = Math.min(w, h) * 0.22;
    const poles = names.map((label, i) => {
      const a = Math.PI + (i / Math.max(names.length - 1, 1)) * Math.PI;
      return {
        label: label.toUpperCase(),
        x: cx + Math.cos(a) * R * 1.58,
        y: cy + Math.sin(a) * R * 0.72,
        a
      };
    });

    const gP = seg(t, D, 0.08, 0.22, easeOutCubic);
    if (gP > 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(slamScale(gP), slamScale(gP));
      ctx.globalAlpha = gP;
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      const sea = ctx.createRadialGradient(-R * 0.2, -R * 0.2, R * 0.08, 0, 0, R);
      sea.addColorStop(0, 'rgba(30,80,110,0.55)');
      sea.addColorStop(1, 'rgba(8,20,36,0.92)');
      ctx.fillStyle = sea;
      ctx.fill();
      ctx.strokeStyle = withAlpha('#94a3b8', 0.5);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.clip();
      ctx.strokeStyle = withAlpha('#ffffff', 0.14);
      ctx.lineWidth = 1 * scale;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.ellipse(0, i * R * 0.28, R * Math.max(0.12, Math.cos(i * 0.4)), R * 0.20, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI + t * 0.1;
        ctx.beginPath();
        ctx.ellipse(0, 0, Math.abs(Math.sin(a)) * R, R, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      ctx.restore();
    }

    const arcPoint = (a, b, u, lift) => {
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const dx = mx - cx, dy = my - cy;
      const len = Math.hypot(dx, dy) || 1;
      const cpx = mx + (dx / len) * lift;
      const cpy = my + (dy / len) * lift;
      const o = 1 - u;
      return {
        x: o * o * a.x + 2 * o * u * cpx + u * u * b.x,
        y: o * o * a.y + 2 * o * u * cpy + u * u * b.y
      };
    };

    poles.forEach((n, i) => {
      if (i === poles.length - 1) return;
      const aP = seg(t, D, 0.18 + i * 0.10, 0.22, easeOutCubic);
      if (aP <= 0) return;
      const lift = 48 * scale;
      ctx.save();
      ctx.globalAlpha = aP;
      ctx.strokeStyle = withAlpha(accent, 0.75);
      ctx.lineWidth = 3 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(n.x, n.y);
      const steps = Math.max(2, Math.floor(28 * aP));
      for (let s = 1; s <= steps; s++) {
        const pt = arcPoint(n, poles[i + 1], s / 28, lift);
        ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      ctx.strokeStyle = withAlpha('#ffffff', 0.22);
      ctx.lineWidth = 1.2 * scale;
      ctx.setLineDash([6 * scale, 8 * scale]);
      ctx.lineDashOffset = -t * 40 * scale;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      for (let k = 0; k < 3; k++) {
        const u = (t * 0.32 + k * 0.28 + i * 0.12) % 1;
        if (u > aP) continue;
        const pt = arcPoint(n, poles[i + 1], u, lift);
        ctx.save();
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5 * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = accent;
        ctx.shadowBlur = 12 * scale;
        ctx.fill();
        ctx.restore();
      }
    });

    poles.forEach((n, i) => {
      const nP = seg(t, D, 0.16 + i * 0.10, 0.16, easeOutBack);
      if (nP <= 0) return;
      ctx.save();
      ctx.translate(n.x, n.y);
      ctx.scale(slamScale(nP), slamScale(nP));
      ctx.globalAlpha = nP;
      ctx.beginPath();
      ctx.arc(0, 0, 16 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.22);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.4 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 5 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(n.label, 0, 22 * scale);
      ctx.restore();
    });

    const last = poles[poles.length - 1];
    drawImpactRing(ctx, last.x, last.y, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.70, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx, `${String(p.corridor || 'IMEC').toUpperCase()}: ${p.route || 'NEW ROUTE'}`, w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   11-15: EDITORIAL CALLOUTS & DOCUMENT SNIPPETS
   ========================================================== */
export const ExecutiveMemoCallout = {
  id: 'executive-memo-callout',
  name: 'Executive Memo Callout',
  icon: '📝',
  category: 'Editorial Callouts',
  duration: 6,
  defaults: {
    header: 'MEMORANDUM | CONFIDENTIAL',
    to: 'ALL PARTNERS',
    excerpt: 'The risk environment has fundamentally shifted. We are reducing duration exposure by 40% effective immediately.',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'header', label: 'Memo Header', type: 'text' },
    { key: 'to', label: 'To', type: 'text' },
    { key: 'excerpt', label: 'Key Excerpt', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const dropP = seg(t, D, 0.08, 0.26, easeOutBack);
    const cx = w / 2;
    const cy = h * 0.50 + drift(t, 3 * scale, 0.55);
    const cardW = w * 0.62, cardH = h * 0.54;
    const dropY = lerp(-h * 0.32, 0, dropP);

    ctx.save();
    ctx.translate(cx + drift(t, 2.4 * scale, 0.4, 0.6), cy + dropY);
    ctx.rotate(drift(t, 0.01, 0.35));
    ctx.globalAlpha = dropP;

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.48)';
    ctx.shadowBlur = 28 * scale * dropP;
    ctx.shadowOffsetY = 16 * scale * dropP;
    roundRect(ctx, -cardW / 2, -cardH / 2, cardW, cardH, 8 * scale);
    ctx.fillStyle = 'rgba(254,243,199,0.97)';
    ctx.fill();
    ctx.restore();

    roundRect(ctx, -cardW / 2, -cardH / 2, cardW, cardH, 8 * scale);
    ctx.strokeStyle = withAlpha('#78350f', 0.28);
    ctx.lineWidth = 1.2 * scale;
    ctx.stroke();

    const header = String(p.header || 'MEMORANDUM | CONFIDENTIAL');
    const hType = seg(t, D, 0.22, 0.22, easeInOutCubic);
    const hVis = header.slice(0, Math.floor(header.length * hType));
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 16 * scale);
    ctx.fillStyle = '#78350f';
    ctx.fillText(hVis, -cardW / 2 + 28 * scale, -cardH / 2 + 40 * scale);
    if (hType < 1 && Math.floor(t * 4) % 2 === 0) {
      const tw = ctx.measureText(hVis).width;
      ctx.fillRect(-cardW / 2 + 28 * scale + tw + 3 * scale, -cardH / 2 + 26 * scale, 2 * scale, 16 * scale);
    }

    const toP = seg(t, D, 0.32, 0.12, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = dropP * toP;
    setFont(ctx, 700, 14 * scale);
    ctx.fillStyle = '#92400e';
    ctx.fillText(`TO: ${p.to || 'ALL PARTNERS'}`, -cardW / 2 + 28 * scale, -cardH / 2 + 64 * scale);
    ctx.restore();

    const qP = seg(t, D, 0.38, 0.18, easeOutBack);
    if (qP > 0) {
      ctx.save();
      ctx.translate(-cardW / 2 + 36 * scale, -cardH / 2 + 128 * scale);
      ctx.scale(qP, qP);
      setFont(ctx, 900, 70 * scale);
      ctx.fillStyle = withAlpha(accent, 0.9);
      ctx.fillText('"', 0, 0);
      ctx.restore();
      ctx.save();
      ctx.translate(cardW / 2 - 44 * scale, cardH / 2 - 42 * scale);
      ctx.scale(qP, qP);
      setFont(ctx, 900, 70 * scale);
      ctx.fillStyle = withAlpha(accent, 0.9);
      ctx.fillText('"', 0, 0);
      ctx.restore();
    }

    const eP = seg(t, D, 0.42, 0.28, easeOutCubic);
    if (eP > 0) {
      ctx.save();
      ctx.globalAlpha = dropP * eP;
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#451a03';
      const lines = wrapText(ctx, p.excerpt || '', cardW - 100 * scale);
      lines.forEach((ln, i) => {
        ctx.fillText(ln, -cardW / 2 + 52 * scale, -cardH / 2 + 128 * scale + i * 28 * scale);
      });
      ctx.restore();
    }

    const stP = seg(t, D, 0.72, 0.16, easeOutBack);
    if (stP > 0) {
      ctx.save();
      ctx.translate(cardW / 2 - 108 * scale, -cardH / 2 + 92 * scale);
      ctx.rotate(-0.28);
      ctx.scale(slamScale(stP), slamScale(stP));
      ctx.globalAlpha = stP * 0.9;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3.4 * scale;
      ctx.strokeRect(-72 * scale, -18 * scale, 144 * scale, 36 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 14 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('CONFIDENTIAL', 0, 1 * scale);
      ctx.restore();
      drawImpactRing(ctx, cardW / 2 - 108 * scale, -cardH / 2 + 92 * scale, clamp((stP - 0.65) / 0.35), accent, scale * 0.7);
    }

    drawSheen(ctx, -cardW / 2, -cardH / 2, cardW, cardH, t, 0.4);
    ctx.restore();
  }
};

export const StatWithEditorialContext = {
  id: 'stat-with-editorial-context',
  name: 'Stat with Editorial Context',
  icon: '📊',
  category: 'Editorial Callouts',
  duration: 6,
  defaults: {
    stat: '90',
    unit: 'DAYS',
    bullets: 'Lease cliff peaks Q3\nRefinancing wall hits\nVacancy at cycle high',
    accent: '#ef4444'
  },
  fields: [
    { key: 'stat', label: 'Stat Value', type: 'text' },
    { key: 'unit', label: 'Unit', type: 'text' },
    { key: 'bullets', label: 'Editorial Bullets (lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const raw = String(p.stat || '0');
    const match = raw.match(/-?[0-9][0-9,.]*/);
    const numeric = match ? parseFloat(match[0].replace(/,/g, '')) : NaN;
    const prefix = match ? raw.slice(0, match.index) : '';
    const suffix = match ? raw.slice(match.index + match[0].length) : '';
    const nP = seg(t, D, 0.1, 0.38, easeOutQuart);
    let display = raw;
    if (Number.isFinite(numeric)) {
      const dec = (String(match[0]).split('.')[1] || '').length;
      display = formatNumber(lerp(0, numeric, nP), prefix, suffix, Math.min(dec, 2));
    } else {
      display = raw.slice(0, Math.floor(raw.length * nP));
    }

    const nx = w * 0.28, ny = h * 0.46;
    const nScale = slamScale(nP) * pulse(t, 0.5, 0.97, 1.05);
    ctx.save();
    ctx.translate(nx, ny);
    ctx.scale(nScale, nScale);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 92 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 18 * scale * pulse(t, 0.7, 0.35, 1);
    if (!Number.isFinite(numeric)) {
      drawMotionBlurText(ctx, display, 0, 0, nP, accent, (1 - nP) * 28 * scale);
    }
    ctx.fillText(display, 0, 0);
    ctx.shadowBlur = 0;
    ctx.restore();
    if (nP > 0.82) drawImpactRing(ctx, nx, ny, (t * 0.5) % 1, accent, scale * 0.9);
    drawGrowLine(ctx, nx, ny + 58 * scale, Math.min(w * 0.22, 180 * scale), nP, accent, scale, 4);

    const uP = seg(t, D, 0.28, 0.18, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = uP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 22 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.unit || '', nx, h * 0.58);
    ctx.restore();

    const ruleP = seg(t, D, 0.3, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = ruleP;
    ctx.fillStyle = withAlpha(accent, 0.7);
    ctx.fillRect(w * 0.48, h * 0.32, 2 * scale, h * 0.36 * ruleP);
    ctx.restore();

    const bullets = parseLines(p.bullets).slice(0, 3);
    bullets.forEach((b, i) => {
      const delay = 0.36 + i * 0.12;
      const bP = seg(t, D, delay, 0.2, easeOutCubic);
      if (bP <= 0) return;
      const y = h * 0.36 + i * 48 * scale;
      ctx.save();
      popIn(ctx, bP, 18 * scale);
      ctx.fillStyle = accent;
      ctx.fillRect(w * 0.52, y - 8 * scale, 4 * scale, 16 * scale);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 18 * scale);
      ctx.fillStyle = '#e2e8f0';
      const lines = wrapText(ctx, b.trim(), w * 0.38).slice(0, 2);
      lines.forEach((ln, li) => ctx.fillText(ln, w * 0.55, y + li * 20 * scale));
      ctx.restore();
    });

    drawSheen(ctx, w * 0.08, h * 0.30, w * 0.36, h * 0.36, t, 0.38);
  }
};

export const TimelineMilestoneBullets = {
  id: 'timeline-milestone-bullets',
  name: 'Timeline Milestone Bullets',
  icon: '📅',
  category: 'Editorial Callouts',
  duration: 6,
  defaults: { milestones: 'Jan 2023: "Transitory" narrative\nJun 2023: First 75bp hike\nDec 2023: Peak rates signaled\nMar 2024: Pivot expectations', accent: '#38bdf8' },
  fields: [
    { key: 'milestones', label: 'Milestones (lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'POLICY TIMELINE — THE PIVOT', accent, scale, t, D, 'center');

    const milestones = parseLines(p.milestones).slice(0, 4);
    const startX = w * 0.12, lineY = h * 0.50, lineW = w * 0.76;
    const lP = seg(t, D, 0.08, 0.28, easeOutCubic);

    ctx.save();
    ctx.globalAlpha = lP;
    ctx.strokeStyle = withAlpha(accent, 0.32);
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.moveTo(startX, lineY);
    ctx.lineTo(startX + lineW * lP, lineY);
    ctx.stroke();
    ctx.restore();

    const playU = (t * 0.22) % 1;
    const playX = startX + playU * lineW;
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale;
    ctx.beginPath();
    ctx.moveTo(playX, lineY - 13 * scale);
    ctx.lineTo(playX + 8 * scale, lineY);
    ctx.lineTo(playX, lineY + 13 * scale);
    ctx.lineTo(playX - 8 * scale, lineY);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    drawImpactRing(ctx, playX, lineY, (t * 1.1) % 1, accent, scale * 0.35);

    milestones.forEach((m, i) => {
      const delay = 0.18 + i * 0.12;
      const mP = seg(t, D, delay, 0.2, easeOutBack);
      if (mP <= 0) return;
      const x = startX + (i / Math.max(milestones.length - 1, 1)) * lineW;
      const above = i % 2 === 0;
      const near = Math.abs(playX - x) < 26 * scale;

      ctx.save();
      ctx.translate(x, lineY);
      ctx.scale(slamScale(mP) * (near ? pulse(t, 1.4, 1, 1.12) : 1), slamScale(mP));
      ctx.globalAlpha = mP;
      ctx.beginPath();
      ctx.arc(0, 0, 8 * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
      if (mP > 0.85) drawImpactRing(ctx, x, lineY, (t * 0.55 + i * 0.25) % 1, accent, scale * 0.42);

      const colon = m.indexOf(':');
      const date = colon > 0 ? m.slice(0, colon).trim() : '';
      const rest = colon > 0 ? m.slice(colon + 1).trim() : m.trim();
      const maxLabelW = lineW / Math.max(milestones.length, 1) - 12 * scale;
      const dateY = lineY + (above ? -32 : 30) * scale;

      ctx.save();
      ctx.globalAlpha = mP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = accent;
      if (date) ctx.fillText(truncate(date, 18), x, dateY);

      setFont(ctx, 600, 12 * scale);
      ctx.fillStyle = '#e2e8f0';
      const lines = wrapText(ctx, rest, maxLabelW).slice(0, 2);
      lines.forEach((ln, li) => {
        ctx.fillText(ln, x, dateY + (above ? -16 : 16) * scale * (li + (date ? 1 : 0)));
      });
      ctx.restore();
    });
  }
};

export const ManifestoBulletReveal = {
  id: 'manifesto-bullet-reveal',
  name: 'Manifesto Bullet Reveal',
  icon: '📜',
  category: 'Editorial Callouts',
  duration: 6,
  defaults: { principles: 'Energy dominance through AI\nSovereign compute independence\nCritical mineral security\nAllied supply chain onshoring', accent: '#f59e0b' },
  fields: [
    { key: 'principles', label: 'Principles (4 lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'STRATEGIC FRAMEWORK — CORE MANDATES', accent, scale, t, D, 'center');

    const principles = parseLines(p.principles).slice(0, 4);
    const rP = seg(t, D, 0.08, 0.18, easeOutCubic);
    const ribY = h * 0.205;
    ctx.save();
    ctx.globalAlpha = rP;
    ctx.beginPath();
    ctx.moveTo(w * 0.18, ribY);
    ctx.lineTo(w * 0.82, ribY);
    ctx.lineTo(w * 0.79, ribY + 34 * scale);
    ctx.lineTo(w * 0.21, ribY + 34 * scale);
    ctx.closePath();
    ctx.fillStyle = withAlpha(accent, 0.9);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 15 * scale);
    ctx.fillStyle = '#1c1917';
    ctx.fillText('STRATEGIC MANIFESTO', w / 2, ribY + 17 * scale);
    ctx.restore();

    const revealed = Math.min(principles.length - 1, Math.max(0, Math.floor(seg(t, D, 0.18, 0.62) * principles.length)));
    principles.forEach((pr, i) => {
      const delay = 0.18 + i * 0.14;
      const pP = seg(t, D, delay, 0.2, easeOutQuart);
      if (pP <= 0) return;
      const plaqueW = w * 0.70, plaqueH = h * 0.105;
      const x = lerp(-plaqueW, w * 0.15, pP);
      const y = h * 0.28 + i * h * 0.135;
      const active = i === revealed;
      const glow = active ? pulse(t, 1.15, 0.82, 1) : 0.92;

      ctx.save();
      ctx.globalAlpha = pP * glow;
      ctx.translate(drift(t, 1.4 * scale, 0.45, i), 0);

      roundRect(ctx, x, y, plaqueW, plaqueH, 6 * scale);
      const brass = ctx.createLinearGradient(x, y, x, y + plaqueH);
      brass.addColorStop(0, '#e4c36a');
      brass.addColorStop(0.45, '#b45309');
      brass.addColorStop(1, '#78350f');
      ctx.fillStyle = brass;
      ctx.fill();
      ctx.strokeStyle = withAlpha('#fde68a', active ? 0.85 : 0.35);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      if (active) drawSheen(ctx, x, y, plaqueW, plaqueH, t, 0.55);

      [[8, 8], [plaqueW / scale - 8, 8], [8, plaqueH / scale - 8], [plaqueW / scale - 8, plaqueH / scale - 8]].forEach(pt => {
        ctx.beginPath();
        ctx.arc(x + pt[0] * scale, y + pt[1] * scale, 3 * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#fde68a';
        ctx.fill();
      });

      ctx.beginPath();
      ctx.arc(x + 32 * scale, y + plaqueH / 2, 14 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(28,25,23,0.35)';
      ctx.fill();

      const checkP = seg(t, D, delay + 0.1, 0.14, easeOutCubic);
      if (checkP > 0) {
        ctx.strokeStyle = '#fef3c7';
        ctx.lineWidth = 3.2 * scale;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(x + 24 * scale, y + plaqueH / 2);
        ctx.lineTo(x + 30 * scale, y + plaqueH / 2 + 7 * scale * Math.min(1, checkP * 2));
        if (checkP > 0.5) {
          ctx.lineTo(x + 40 * scale, y + plaqueH / 2 - 10 * scale * (checkP - 0.5) * 2);
        }
        ctx.stroke();
      }

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 18 * scale);
      ctx.fillStyle = '#1c1917';
      const lines = wrapText(ctx, `${i + 1}. ${pr.trim()}`, plaqueW - 80 * scale).slice(0, 2);
      lines.forEach((ln, li) => {
        ctx.fillText(ln, x + 56 * scale, y + plaqueH / 2 + (li - (lines.length - 1) / 2) * 20 * scale);
      });
      ctx.restore();
    });
  }
};

export const PullQuoteFocus = {
  id: 'pull-quote-focus',
  name: 'Pull Quote Focus',
  icon: '❝',
  category: 'Editorial Callouts',
  duration: 5,
  defaults: { quote: 'Inflation is always and everywhere a monetary phenomenon.', author: 'Milton Friedman', accent: '#f59e0b' },
  fields: [
    { key: 'quote', label: 'Quote', type: 'textarea' },
    { key: 'author', label: 'Author', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2, cy = h * 0.48;
    const drift = Math.sin(t * 0.5) * 3 * scale;

    const qP = seg(t, D, 0.12, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = qP;

    // Oversized quotation marks
    setFont(ctx, 900, 100 * scale);
    ctx.fillStyle = withAlpha(accent, 0.2);
    ctx.textAlign = 'center';
    ctx.fillText('"', cx - w * 0.25, cy - h * 0.12 + drift);
    ctx.fillText('"', cx + w * 0.25, cy + h * 0.18 + drift);

    // Quote
    ctx.textAlign = 'center';
    setFont(ctx, 700, 28 * scale);
    ctx.fillStyle = '#ffffff';
    const lines = wrapText(ctx, p.quote || '', w * 0.6);
    lines.forEach((ln, i) => ctx.fillText(ln, cx, cy - 10 * scale + i * 38 * scale + drift));

    // Author
    const aP = seg(t, D, 0.45, 0.2, easeOutBack);
    if (aP > 0) {
      ctx.globalAlpha = aP;
      setFont(ctx, 800, 20 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(`— ${p.author || ''}`, cx, cy + h * 0.18 + drift);
    }
    ctx.restore();
  }
};
