/* ============================================
   corporate-logic.js — Suite E4 (20 templates)
   Corporate Finance, PE & M&A (15)
   + Logic, Causality & Argumentation (5)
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
   1. LBO DEBT ENGINEERING STACK
   ========================================================== */
export const LboDebtEngineeringStack = {
  id: 'lbo-debt-engineering-stack',
  name: 'LBO Debt Engineering Stack',
  icon: '🏗️',
  category: 'Corporate Finance',
  duration: 6,
  defaults: { equity: 25, senior: 45, highYield: 20, mezz: 10, accent: '#ef4444' },
  fields: [
    { key: 'equity', label: 'Sponsor Equity %', type: 'number' },
    { key: 'senior', label: 'Senior Bank Debt %', type: 'number' },
    { key: 'highYield', label: 'High-Yield Bonds %', type: 'number' },
    { key: 'mezz', label: 'Mezzanine %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'LBO ENGINEERING — THE DEBT STACK', accent, scale, t, D, 'center');

    const equity = Number(p.equity || 25);
    const senior = Number(p.senior || 45);
    const highYield = Number(p.highYield || 20);
    const mezz = Number(p.mezz || 10);
    const layers = [
      { label: 'SPONSOR EQUITY', tag: 'EQUITY', pct: equity, c: '#22c55e', risk: false },
      { label: 'MEZZANINE', tag: 'PIK / HOLDCO', pct: mezz, c: accent, risk: true },
      { label: 'HIGH-YIELD BONDS', tag: 'UNSECURED', pct: highYield, c: '#f59e0b', risk: false },
      { label: 'REVOLVER + TERM', tag: '1ST LIEN', pct: senior, c: '#38bdf8', risk: false }
    ];
    const maxPct = Math.max(...layers.map(l => l.pct), 1);
    const cx = w / 2;
    const stackW = w * (h > w ? 0.78 : 0.62);
    const layerH = h * 0.098;
    const gap = 9 * scale;
    const startY = h * 0.255;
    const depth = 11 * scale;

    layers.forEach((layer, i) => {
      const delay = 0.10 + (layers.length - 1 - i) * 0.11;
      const lP = seg(t, D, delay, 0.22, easeOutBack);
      if (lP <= 0) return;
      const grow = easeOutQuart(lP);
      const y = startY + i * (layerH + gap) + drift(t, 2.2 * scale, 0.6, i * 1.3);
      const barW = Math.max(64 * scale, stackW * (layer.pct / maxPct) * grow);
      const x = cx - barW / 2;
      const pulseS = layer.risk ? pulse(t, 1.25, 0.97, 1.045) : 1;
      const slam = slamScale(lP);

      ctx.save();
      popIn(ctx, lP, 22 * scale);
      ctx.translate(cx, y + layerH / 2);
      ctx.scale(slam * pulseS, slam * pulseS);
      ctx.translate(-cx, -(y + layerH / 2));

      ctx.beginPath();
      ctx.moveTo(x + barW, y);
      ctx.lineTo(x + barW + depth, y - depth);
      ctx.lineTo(x + barW + depth, y + layerH - depth);
      ctx.lineTo(x + barW, y + layerH);
      ctx.closePath();
      ctx.fillStyle = withAlpha(layer.c, 0.26);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + depth, y - depth);
      ctx.lineTo(x + barW + depth, y - depth);
      ctx.lineTo(x + barW, y);
      ctx.closePath();
      ctx.fillStyle = withAlpha(layer.c, layer.risk ? pulse(t, 1.2, 0.42, 0.68) : 0.48);
      ctx.fill();

      roundRect(ctx, x, y, barW, layerH, 7 * scale);
      ctx.fillStyle = withAlpha(layer.c, layer.risk ? pulse(t, 1.15, 0.30, 0.52) : 0.36);
      ctx.fill();
      ctx.strokeStyle = layer.c;
      ctx.lineWidth = (layer.risk ? 2.6 : 1.6) * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, x, y, barW, layerH, 7 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, barW, layerH, t + i * 0.22, 0.34);
      ctx.restore();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 14 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(truncate(layer.tag, 14), x + 16 * scale, y + layerH * 0.32);
      setFont(ctx, 800, 16 * scale);
      ctx.fillStyle = '#ffffff';
      const labs = wrapText(ctx, layer.label, barW - 92 * scale);
      drawMotionBlurText(ctx, labs[0] || layer.label, x + 16 * scale, y + layerH * 0.62, lP, '#ffffff', 10 * scale);
      ctx.fillText(labs[0] || layer.label, x + 16 * scale, y + layerH * 0.62);

      ctx.textAlign = 'right';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(formatNumber(lerp(0, layer.pct, grow), '', '%', 0), x + barW - 14 * scale, y + layerH / 2);
      if (layer.risk) drawGrowLine(ctx, cx, y + layerH - 5 * scale, barW * 0.55, lP, accent, scale, 3);
      ctx.restore();
    });

    const mezzY = startY + 1 * (layerH + gap) + layerH / 2;
    drawImpactRing(ctx, cx, mezzY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      const lev = (100 - equity) / Math.max(equity, 0.1);
      ctx.save();
      popIn(ctx, vP, 10 * scale);
      const s = slamScale(vP);
      ctx.translate(cx, h * 0.92);
      ctx.scale(s, s);
      ctx.translate(-cx, -h * 0.92);
      drawPill(ctx, `${formatNumber(lerp(0, lev, vP), '', 'x', 1)} LEVERAGED — TARGET CARRIES THE DEBT`, cx, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   2. DEBT COVENANT TRIPWIRE
   ========================================================== */
export const DebtCovenantTripwire = {
  id: 'debt-covenant-tripwire',
  name: 'Debt Covenant Tripwire',
  icon: '⚠️',
  category: 'Corporate Finance',
  duration: 5,
  defaults: { current: 3.8, covenant: 4.5, accent: '#ef4444' },
  fields: [
    { key: 'current', label: 'Current Leverage (x)', type: 'number' },
    { key: 'covenant', label: 'Covenant Limit (x)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'COVENANT TRIPWIRE — LEVERAGE CREEP', accent, scale, t, D, 'center');

    const current = Number(p.current || 3.8);
    const covenant = Math.max(Number(p.covenant || 4.5), 0.1);
    const maxX = covenant * 1.25;
    const pct = clamp(current / maxX, 0, 1);
    const tripU = clamp(covenant / maxX, 0.05, 0.95);
    const breach = current >= covenant;
    const close = !breach && current >= covenant * 0.85;
    const col = breach ? accent : (close ? '#f59e0b' : '#22c55e');
    const cx = w / 2;
    const barW = w * (h > w ? 0.78 : 0.68);
    const barH = h * 0.07;
    const x0 = cx - barW / 2;
    const cy = h * 0.54 + drift(t, 2 * scale, 0.5, 0);
    const tripX = x0 + barW * tripU;
    const gP = seg(t, D, 0.10, 0.18, easeOutCubic);
    const fillP = seg(t, D, 0.16, 0.42, easeInCubic);
    const shown = lerp(0, current, fillP);
    const fillW = barW * (shown / maxX);

    ctx.save();
    popIn(ctx, gP, 16 * scale);
    roundRect(ctx, x0, cy, barW, barH, 8 * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    ctx.save();
    roundRect(ctx, x0, cy, barW, barH, 8 * scale);
    ctx.clip();
    const zg = ctx.createLinearGradient(x0, 0, x0 + barW, 0);
    zg.addColorStop(0, withAlpha('#22c55e', 0.18));
    zg.addColorStop(tripU * 0.85, withAlpha('#f59e0b', 0.16));
    zg.addColorStop(tripU, withAlpha(accent, 0.28));
    zg.addColorStop(1, withAlpha(accent, 0.10));
    ctx.fillStyle = zg;
    ctx.fillRect(x0, cy, barW, barH);
    roundRect(ctx, x0, cy, Math.max(fillW, 2 * scale), barH, 8 * scale);
    ctx.fillStyle = withAlpha(col, pulse(t, 1.1, 0.55, 0.82));
    ctx.fill();
    drawSheen(ctx, x0, cy, barW, barH, t, 0.4);
    ctx.restore();

    const ticks = 5;
    for (let i = 0; i <= ticks; i++) {
      const tx = x0 + (i / ticks) * barW;
      const tv = (i / ticks) * maxX;
      ctx.beginPath();
      ctx.moveTo(tx, cy + barH + 4 * scale);
      ctx.lineTo(tx, cy + barH + 12 * scale);
      ctx.strokeStyle = 'rgba(148,163,184,0.45)';
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      setFont(ctx, 600, 11 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText(formatNumber(tv, '', 'x', 1), tx, cy + barH + 14 * scale);
    }
    ctx.restore();

    const wP = seg(t, D, 0.22, 0.20, easeOutQuart);
    const taut = breach ? 0 : (close ? pulse(t, 7, -5, 5) : pulse(t, 2.4, -1.2, 1.2));
    const snap = breach ? seg(t, D, 0.58, 0.22, easeInCubic) : 0;
    ctx.save();
    ctx.globalAlpha = wP;
    const postH = 46 * scale;
    [[tripX, cy - 8 * scale, -1], [tripX, cy + barH + 8 * scale, 1]].forEach(post => {
      roundRect(ctx, post[0] - 5 * scale, post[1] + (post[2] < 0 ? -postH : 0), 10 * scale, postH, 3 * scale);
      ctx.fillStyle = '#cbd5e1';
      ctx.fill();
    });
    if (snap <= 0) {
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2.4 * scale;
      ctx.beginPath();
      ctx.moveTo(tripX + taut * scale, cy - 8 * scale);
      ctx.lineTo(tripX - taut * scale, cy + barH + 8 * scale);
      ctx.stroke();
    } else {
      ctx.strokeStyle = withAlpha('#f8fafc', 1 - snap * 0.4);
      ctx.lineWidth = 2.4 * scale;
      ctx.beginPath();
      ctx.moveTo(tripX, cy - 8 * scale);
      ctx.lineTo(tripX + 18 * scale * snap, cy + barH * 0.35 + 40 * scale * snap);
      ctx.moveTo(tripX, cy + barH + 8 * scale);
      ctx.lineTo(tripX - 16 * scale * snap, cy + barH * 0.65 - 8 * scale * snap);
      ctx.stroke();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    setFont(ctx, 800, 13 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`LIMIT ${formatNumber(covenant, '', 'x', 1)}`, tripX, cy - postH - 12 * scale);
    ctx.restore();

    const needleX = x0 + fillW;
    const nP = seg(t, D, 0.18, 0.38, easeOutQuart);
    if (nP > 0) {
      ctx.save();
      ctx.globalAlpha = nP;
      ctx.translate(needleX, cy + barH / 2);
      ctx.rotate(drift(t, 0.08, 1.4, 2));
      ctx.beginPath();
      ctx.moveTo(0, -barH * 0.95);
      ctx.lineTo(7 * scale, 0);
      ctx.lineTo(0, barH * 0.95);
      ctx.lineTo(-7 * scale, 0);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();
    }

    const numP = seg(t, D, 0.14, 0.36, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 54 * scale);
    ctx.fillStyle = col;
    const numStr = formatNumber(shown, '', 'x', 1);
    drawMotionBlurText(ctx, numStr, cx, cy - 62 * scale, numP, col, 16 * scale);
    ctx.globalAlpha = numP;
    ctx.fillText(numStr, cx, cy - 62 * scale);
    setFont(ctx, 700, 15 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('DEBT / EBITDA', cx, cy - 32 * scale);
    ctx.restore();

    drawImpactRing(ctx, tripX, cy + barH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), col, scale);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 10 * scale);
      const s = slamScale(vP);
      ctx.translate(cx, h * 0.90);
      ctx.scale(s, s);
      ctx.translate(-cx, -h * 0.90);
      const head = Math.max(0, covenant - current);
      const msg = breach
        ? 'COVENANT BREACHED — TECHNICAL DEFAULT'
        : `${formatNumber(head, '', 'x', 1)} HEADROOM REMAINING`;
      drawPill(ctx, msg, cx, h * 0.90, {
        fontSize: 18 * scale, bg: withAlpha(col, 0.16), color: col,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   3. SAAS MAGIC NUMBER CARD
   ========================================================== */
export const SaasMagicNumberCard = {
  id: 'saas-magic-number-card',
  name: 'SaaS Magic Number Card',
  icon: '☁️',
  category: 'Corporate Finance',
  duration: 6,
  defaults: { arr: 450, ndr: 128, cacPayback: 14, rule40: 52, accent: '#a78bfa' },
  fields: [
    { key: 'arr', label: 'ARR ($M)', type: 'number' },
    { key: 'ndr', label: 'Net Dollar Retention %', type: 'number' },
    { key: 'cacPayback', label: 'CAC Payback (months)', type: 'number' },
    { key: 'rule40', label: 'Rule of 40 Score', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SAAS METRICS — THE MAGIC NUMBERS', accent, scale, t, D, 'center');

    const arr = Number(p.arr || 450);
    const ndr = Number(p.ndr || 128);
    const cac = Number(p.cacPayback || 14);
    const r40 = Number(p.rule40 || 52);
    const r40Ok = r40 >= 40;
    const r40Color = r40Ok ? '#22c55e' : '#f59e0b';
    const bestIdx = r40Ok ? 3 : (ndr >= 120 ? 1 : 0);

    const metrics = [
      { label: 'ARR', num: arr, prefix: '$', suffix: 'M', icon: '📈', glow: accent },
      { label: 'NDR', num: ndr, prefix: '', suffix: '%', icon: '🔄', glow: accent },
      { label: 'CAC PAYBACK', num: cac, prefix: '', suffix: ' mo', icon: '⏱️', glow: accent },
      { label: 'RULE OF 40', num: r40, prefix: '', suffix: '%', icon: '✨', glow: r40Color }
    ];

    const gridW = w * 0.36, gridH = h * 0.22;
    const gapX = w * 0.028, gapY = h * 0.028;
    const startX = w / 2 - gridW - gapX / 2;
    const startY = h * 0.26;

    metrics.forEach((m, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = startX + col * (gridW + gapX);
      const y = startY + row * (gridH + gapY);
      const delay = 0.10 + i * 0.10;
      const mP = seg(t, D, delay, 0.22, easeOutBack);
      if (mP <= 0) return;

      const isBest = i === bestIdx;
      const isR40 = i === 3;
      const tileScale = isBest ? pulse(t, 0.9, 0.985, 1.025) : 1;
      const cx = x + gridW / 2, cy = y + gridH / 2;

      ctx.save();
      popIn(ctx, mP, 40 * scale);
      ctx.translate(cx, cy);
      ctx.scale(tileScale, tileScale);
      ctx.translate(-cx, -cy);

      if (isR40) {
        ctx.shadowColor = m.glow;
        ctx.shadowBlur = 32 * scale * pulse(t, 1.15, 0.55, 1.15);
      }
      roundRect(ctx, x, y, gridW, gridH, 12 * scale);
      ctx.fillStyle = isR40 ? withAlpha(m.glow, 0.12) : 'rgba(8,15,30,0.82)';
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = withAlpha(m.glow, isBest ? 0.7 : 0.3);
      ctx.lineWidth = (isBest ? 2.4 : 1.5) * scale;
      ctx.stroke();

      const barP = seg(t, D, delay + 0.08, 0.18, easeOutQuart);
      roundRect(ctx, x + 12 * scale, y + gridH - 9 * scale, (gridW - 24 * scale) * barP, 5 * scale, 2.5 * scale);
      ctx.fillStyle = m.glow;
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 400, 22 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(m.icon, x + 18 * scale, y + gridH * 0.44);

      setFont(ctx, 800, 14 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(m.label, x + 52 * scale, y + gridH * 0.30);

      setFont(ctx, 900, 34 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(formatNumber(lerp(0, m.num, mP), m.prefix, m.suffix, 0), x + 52 * scale, y + gridH * 0.58);

      ctx.save();
      ctx.beginPath();
      roundRect(ctx, x, y, gridW, gridH, 12 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, gridW, gridH, t + i * 0.35, 0.32);
      ctx.restore();
      ctx.restore();
    });

    const vP = seg(t, D, 0.7, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 14 * scale);
      const msg = r40Ok
        ? `RULE OF 40 CLEARED — ${formatNumber(r40, '', '', 0)}`
        : `RULE OF 40 MISS — ${formatNumber(r40, '', '', 0)}`;
      drawPill(ctx, msg, w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(r40Color, 0.16), color: r40Color,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, r40Color, scale);
      ctx.restore();
    }
  }
};

/* ==========================================================
   4. EBITDA ADD-BACK DISSECTOR
   ========================================================== */
export const EbitdaAddBackDissector = {
  id: 'ebitda-add-back-dissector',
  name: 'EBITDA Add-Back Dissector',
  icon: '🔪',
  category: 'Corporate Finance',
  duration: 6,
  defaults: { addBacks: 'Restructuring|$120M\nStock Comp|$85M\nOne-time Legal|$45M\nSynergy Adj|$60M', accent: '#ef4444' },
  fields: [
    { key: 'addBacks', label: 'Add-Backs (Name|Amount)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'ADJUSTED EBITDA — STRIPPING THE ADD-BACKS', accent, scale, t, D, 'center');

    const items = parseLines(p.addBacks).map(l => {
      const a = l.split('|').map(s => s.trim());
      const raw = a[1] || '';
      const val = parseFloat(String(raw).replace(/[^0-9.-]/g, '')) || 0;
      return { name: a[0] || 'ADD-BACK', val, raw: raw || `${val}` };
    }).slice(0, 4);
    const total = items.reduce((s, it) => s + it.val, 0);
    const maxVal = Math.max(...items.map(it => it.val), 1);
    const cx = w / 2;
    const boxW = w * (h > w ? 0.82 : 0.70);
    const x = cx - boxW / 2;
    const rowH = h * 0.105;
    const startY = h * 0.26;
    const coreP = seg(t, D, 0.08, 0.16, easeOutCubic);

    ctx.save();
    popIn(ctx, coreP, 12 * scale);
    drawPanel(ctx, x, startY - 36 * scale, boxW, 32 * scale, 6, scale);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 13 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('REPORTED EARNINGS', x + 16 * scale, startY - 20 * scale);
    ctx.textAlign = 'right';
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#64748b';
    ctx.fillText('BEFORE ADD-BACKS', x + boxW - 16 * scale, startY - 20 * scale);
    ctx.restore();

    items.forEach((item, i) => {
      const delay = 0.16 + i * 0.12;
      const iP = seg(t, D, delay, 0.22, easeOutBack);
      if (iP <= 0) return;
      const peel = easeOutQuart(iP);
      const y = startY + i * (rowH + 8 * scale) + drift(t, 1.6 * scale, 0.7, i);
      const peelRot = (1 - peel) * -0.42;
      const peelX = (1 - peel) * 70 * scale;
      const barFrac = 0.22 + 0.55 * (item.val / maxVal);
      const barW = (boxW - 28 * scale) * barFrac * peel;

      ctx.save();
      ctx.translate(x + peelX, y + rowH / 2);
      ctx.rotate(peelRot);
      ctx.scale(slamScale(iP), slamScale(iP));
      ctx.translate(-(x + peelX), -(y + rowH / 2));
      popIn(ctx, iP, 28 * scale);

      roundRect(ctx, x, y, boxW, rowH, 8 * scale);
      ctx.fillStyle = withAlpha(accent, 0.10 + 0.04 * i);
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.45);
      ctx.lineWidth = 1.6 * scale;
      ctx.stroke();
      roundRect(ctx, x + 10 * scale, y + rowH - 10 * scale, Math.max(barW, 4 * scale), 5 * scale, 2 * scale);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.save();
      roundRect(ctx, x, y, boxW, rowH, 8 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, boxW, rowH, t + i * 0.28, 0.32);
      ctx.restore();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 13 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(`+${i + 1}`, x + 14 * scale, y + rowH * 0.38);
      setFont(ctx, 700, 16 * scale);
      ctx.fillStyle = '#e2e8f0';
      const nms = wrapText(ctx, item.name, boxW * 0.52);
      ctx.fillText(nms[0] || item.name, x + 44 * scale, y + rowH * 0.42);
      if (nms[1]) {
        setFont(ctx, 600, 12 * scale);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(nms[1], x + 44 * scale, y + rowH * 0.68);
      }
      ctx.textAlign = 'right';
      setFont(ctx, 900, 20 * scale);
      ctx.fillStyle = accent;
      const shownVal = lerp(0, item.val, peel);
      ctx.fillText(item.raw.includes('$') || item.raw.includes('M')
        ? truncate(item.raw, 12)
        : formatNumber(shownVal, '$', 'M', 0), x + boxW - 16 * scale, y + rowH / 2);

      const slashP = seg(t, D, delay + 0.14, 0.10, easeOutCubic);
      if (slashP > 0) {
        ctx.strokeStyle = withAlpha(accent, 0.85);
        ctx.lineWidth = 2.5 * scale;
        ctx.beginPath();
        ctx.moveTo(x + 40 * scale, y + rowH * 0.72);
        ctx.lineTo(x + 40 * scale + 160 * scale * slashP, y + rowH * 0.28);
        ctx.stroke();
      }
      ctx.restore();
    });

    const lastY = startY + Math.max(items.length - 1, 0) * (rowH + 8 * scale) + rowH / 2;
    drawImpactRing(ctx, cx, lastY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 10 * scale);
      const s = slamScale(vP);
      ctx.translate(cx, h * 0.91);
      ctx.scale(s, s);
      ctx.translate(-cx, -h * 0.91);
      drawGrowLine(ctx, cx, h * 0.855, boxW * 0.5, vP, accent, scale, 3);
      drawPill(ctx, `ADD-BACKS  ${formatNumber(lerp(0, total, vP), '$', 'M', 0)}  —  NOT CASH`, cx, h * 0.91, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   5. DIVIDEND PAYOUT DANGER ZONE
   ========================================================== */
export const DividendPayoutDangerZone = {
  id: 'dividend-payout-danger-zone',
  name: 'Dividend Payout Danger Zone',
  icon: '💸',
  category: 'Corporate Finance',
  duration: 5,
  defaults: { fcf: 80, dividend: 120, accent: '#ef4444' },
  fields: [
    { key: 'fcf', label: 'Free Cash Flow ($M)', type: 'number' },
    { key: 'dividend', label: 'Dividend Commitment ($M)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'DIVIDEND TRAP — BORROWING TO PAY', accent, scale, t, D, 'center');

    const fcf = Number(p.fcf || 80);
    const div = Number(p.dividend || 120);
    const shortfall = div - fcf;
    const danger = shortfall > 0;
    const cx = w / 2;
    const fillP = seg(t, D, 0.12, 0.38, easeOutQuart);
    const shownFcf = lerp(0, fcf, fillP);
    const shownDiv = lerp(0, div, fillP);

    const tankW = w * 0.28;
    const tankH = h * 0.36;
    const tankX = cx - tankW / 2;
    const tankTop = h * 0.32;
    const tankBot = tankTop + tankH;
    const fillH = tankH * fillP;
    const demandRatio = div / Math.max(fcf, 0.01);
    const demandY = tankBot - demandRatio * tankH * fillP;

    const tP = seg(t, D, 0.08, 0.16, easeOutCubic);
    ctx.save();
    popIn(ctx, tP, 18 * scale);

    roundRect(ctx, tankX, tankTop, tankW, tankH, 10 * scale);
    ctx.fillStyle = 'rgba(8,15,30,0.55)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 3 * scale;
    ctx.stroke();

    roundRect(ctx, tankX - 10 * scale, tankTop - 10 * scale, tankW + 20 * scale, 16 * scale, 5 * scale);
    ctx.fillStyle = 'rgba(148,163,184,0.38)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(226,232,240,0.35)';
    ctx.lineWidth = 1.5 * scale;
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    roundRect(ctx, tankX + 5 * scale, tankTop, tankW - 10 * scale, tankH, 8 * scale);
    ctx.clip();
    const fy = tankBot - fillH;
    const lg = ctx.createLinearGradient(0, fy, 0, tankBot);
    lg.addColorStop(0, withAlpha('#4ade80', 0.9));
    lg.addColorStop(1, withAlpha('#166534', 0.95));
    roundRect(ctx, tankX + 5 * scale, fy, tankW - 10 * scale, fillH, 6 * scale);
    ctx.fillStyle = lg;
    ctx.fill();
    ctx.fillStyle = withAlpha('#bbf7d0', pulse(t, 1.5, 0.28, 0.6));
    ctx.fillRect(tankX + 5 * scale, fy, tankW - 10 * scale, 7 * scale);
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 13 * scale);
    ctx.fillStyle = '#86efac';
    ctx.fillText('FCF TANK', cx, tankBot + 20 * scale);
    setFont(ctx, 900, 26 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(formatNumber(shownFcf, '$', 'M', 0), cx, tankBot + 46 * scale);
    ctx.restore();

    const dP = seg(t, D, 0.26, 0.22, easeOutCubic);
    if (dP > 0) {
      ctx.save();
      ctx.globalAlpha = dP;
      ctx.setLineDash([10 * scale, 7 * scale]);
      ctx.strokeStyle = danger ? accent : '#38bdf8';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(tankX - 40 * scale, demandY);
      ctx.lineTo(tankX + tankW + 48 * scale, demandY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(tankX + tankW + 52 * scale, demandY);
      ctx.lineTo(tankX + tankW + 36 * scale, demandY - 7 * scale);
      ctx.lineTo(tankX + tankW + 36 * scale, demandY + 7 * scale);
      ctx.closePath();
      ctx.fillStyle = danger ? accent : '#38bdf8';
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      setFont(ctx, 800, 13 * scale);
      ctx.fillText('DIVIDEND DEMAND', tankX + tankW + 58 * scale, demandY - 6 * scale);
      setFont(ctx, 900, 20 * scale);
      ctx.fillText(formatNumber(shownDiv, '$', 'M', 0), tankX + tankW + 58 * scale, demandY + 22 * scale);
      ctx.restore();
    }

    if (danger && fillP > 0.35) {
      ctx.save();
      for (let i = 0; i < 20; i++) {
        const u = (t * (0.48 + (i % 6) * 0.09) + i * 0.17) % 1;
        const px = tankX + 16 * scale + (Math.sin(i * 12.9898 + 78.233) * 0.5 + 0.5) * (tankW - 32 * scale);
        const py = tankTop + 8 * scale + u * h * 0.28;
        ctx.globalAlpha = (1 - u) * 0.85;
        ctx.beginPath();
        ctx.arc(px + drift(t, 5 * scale, 1.4, i), py, (2 + (i % 3)) * scale, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? '#fb7185' : accent;
        ctx.fill();
      }
      ctx.restore();
    }

    const vP = seg(t, D, 0.7, 0.18, easeOutBack);
    if (vP > 0) {
      if (danger) {
        ctx.save();
        ctx.translate(w * 0.18, h * 0.42);
        ctx.rotate(-0.28);
        ctx.globalAlpha = vP * pulse(t, 1.3, 0.72, 1);
        const sw = 132 * scale, sh = 58 * scale;
        roundRect(ctx, -sw / 2, -sh / 2, sw, sh, 6 * scale);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 4 * scale;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 900, 16 * scale);
        ctx.fillStyle = accent;
        ctx.fillText('DANGER', 0, -10 * scale);
        ctx.fillText('ZONE', 0, 12 * scale);
        ctx.restore();
      }
      ctx.save();
      const s = slamScale(vP);
      ctx.translate(cx, h * 0.90);
      ctx.scale(s, s);
      ctx.translate(-cx, -h * 0.90);
      const msg = danger
        ? `SHORTFALL  ${formatNumber(Math.max(0, shortfall), '$', 'M', 0)}  —  FUNDED BY DEBT`
        : 'COVERED BY FREE CASH FLOW';
      drawPill(ctx, msg, cx, h * 0.90, {
        fontSize: 20 * scale,
        bg: withAlpha(danger ? accent : '#22c55e', 0.18),
        color: danger ? accent : '#22c55e',
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      if (danger) drawImpactRing(ctx, cx, h * 0.90, vP, accent, scale);
      ctx.restore();
    }
  }
};

/* ==========================================================
   6-10: GOODWILL, WORKING CAPITAL, DILUTION, PARACHUTE, SPIN-OFF
   ========================================================== */
export const GoodwillImpairmentWriteDown = {
  id: 'goodwill-impairment-write-down',
  name: 'Goodwill Impairment',
  icon: '💨',
  category: 'Corporate Finance',
  duration: 5,
  defaults: { goodwill: 12.5, writedown: 8.2, accent: '#ef4444' },
  fields: [
    { key: 'goodwill', label: 'Goodwill ($B)', type: 'number' },
    { key: 'writedown', label: 'Write-Down ($B)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'GOODWILL IMPAIRMENT — THE WRITE-DOWN', accent, scale, t, D, 'center');

    const gw = Number(p.goodwill || 12.5);
    const wd = Math.min(Number(p.writedown || 8.2), gw);
    const remaining = Math.max(0, gw - wd);
    const lossFrac = clamp(wd / Math.max(gw, 0.01), 0, 0.92);
    const cx = w / 2;
    const cy = h * 0.50 + drift(t, 3 * scale, 0.55, 0);
    const blockW = w * (h > w ? 0.62 : 0.44);
    const blockH = h * 0.22;
    const depth = 22 * scale;
    const appear = seg(t, D, 0.10, 0.22, easeOutBack);
    const crackP = seg(t, D, 0.32, 0.20, easeInCubic);
    const shrinkP = seg(t, D, 0.46, 0.28, easeInOutCubic);
    const remainS = 1 - lossFrac * shrinkP;
    const bw = Math.max(48 * scale, blockW * remainS);
    const bh = Math.max(36 * scale, blockH * (0.72 + 0.28 * remainS));
    const x = cx - bw / 2;
    const y = cy - bh / 2;

    ctx.save();
    popIn(ctx, appear, 24 * scale);
    ctx.translate(cx, cy);
    ctx.scale(slamScale(appear), slamScale(appear));
    ctx.translate(-cx, -cy);

    ctx.beginPath();
    ctx.moveTo(x + bw, y);
    ctx.lineTo(x + bw + depth * remainS, y - depth * remainS);
    ctx.lineTo(x + bw + depth * remainS, y + bh - depth * remainS);
    ctx.lineTo(x + bw, y + bh);
    ctx.closePath();
    ctx.fillStyle = withAlpha('#38bdf8', 0.28);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + depth * remainS, y - depth * remainS);
    ctx.lineTo(x + bw + depth * remainS, y - depth * remainS);
    ctx.lineTo(x + bw, y);
    ctx.closePath();
    ctx.fillStyle = withAlpha('#7dd3fc', 0.40);
    ctx.fill();

    roundRect(ctx, x, y, bw, bh, 8 * scale);
    const face = ctx.createLinearGradient(x, y, x, y + bh);
    face.addColorStop(0, withAlpha('#38bdf8', 0.42));
    face.addColorStop(1, withAlpha('#0ea5e9', 0.22));
    ctx.fillStyle = face;
    ctx.fill();
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, x, y, bw, bh, 8 * scale);
    ctx.clip();
    drawSheen(ctx, x, y, bw, bh, t, 0.36);
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 13 * scale);
    ctx.fillStyle = '#bae6fd';
    ctx.fillText('GOODWILL ASSET', cx, y + 22 * scale);
    setFont(ctx, 900, 32 * scale);
    ctx.fillStyle = '#ffffff';
    const liveGw = lerp(gw, remaining, shrinkP);
    const gwStr = formatNumber(liveGw, '$', 'B', 1);
    drawMotionBlurText(ctx, gwStr, cx, cy + 6 * scale, appear, '#ffffff', 12 * scale);
    ctx.fillText(gwStr, cx, cy + 6 * scale);
    ctx.restore();

    if (crackP > 0) {
      ctx.save();
      ctx.globalAlpha = crackP;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.4 * scale;
      ctx.lineJoin = 'round';
      const cracks = [
        [[0.18, 0.12], [0.32, 0.40], [0.28, 0.72], [0.42, 1.02]],
        [[0.55, -0.02], [0.48, 0.28], [0.62, 0.52], [0.58, 1.02]],
        [[0.78, 0.18], [0.70, 0.44], [0.84, 0.70]]
      ];
      cracks.forEach(pts => {
        ctx.beginPath();
        pts.forEach((pt, i) => {
          const px = x + pt[0] * bw;
          const py = y + pt[1] * bh * crackP;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        ctx.stroke();
      });
      ctx.restore();
    }

    const shardP = seg(t, D, 0.48, 0.32, easeInCubic);
    if (shardP > 0) {
      ctx.save();
      for (let i = 0; i < 14; i++) {
        const sx = x + bw + (8 + (i % 5) * 18) * scale + shardP * (40 + (i % 4) * 28) * scale;
        const sy = y + (i * 17 * scale) % bh + shardP * shardP * (80 + (i % 6) * 30) * scale;
        const rot = shardP * (0.4 + (i % 3) * 0.5);
        ctx.save();
        ctx.globalAlpha = (1 - shardP) * 0.85;
        ctx.translate(sx, sy);
        ctx.rotate(rot);
        ctx.fillStyle = i % 2 === 0 ? withAlpha(accent, 0.7) : withAlpha('#38bdf8', 0.55);
        ctx.fillRect(-6 * scale, -4 * scale, (10 + (i % 3) * 6) * scale, (7 + (i % 2) * 5) * scale);
        ctx.restore();
      }
      ctx.restore();
    }

    drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    drawGrowLine(ctx, cx, y + bh + 18 * scale, bw * 0.7, shrinkP, accent, scale, 3);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 10 * scale);
      const s = slamScale(vP);
      ctx.translate(cx, h * 0.90);
      ctx.scale(s, s);
      ctx.translate(-cx, -h * 0.90);
      drawPill(ctx, `${formatNumber(lerp(0, wd, vP), '$', 'B', 1)} WRITTEN OFF  —  ${formatNumber(remaining, '$', 'B', 1)} LEFT`, cx, h * 0.90, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const WorkingCapitalCycle = {
  id: 'working-capital-cash-conversion-cycle',
  name: 'Cash Conversion Cycle',
  icon: '🔄',
  category: 'Corporate Finance',
  duration: 6,
  defaults: { dso: 45, dio: 60, dpo: 30, accent: '#f59e0b' },
  fields: [
    { key: 'dso', label: 'Days Sales Outstanding', type: 'number' },
    { key: 'dio', label: 'Days Inventory', type: 'number' },
    { key: 'dpo', label: 'Days Payable', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'CASH CONVERSION CYCLE', accent, scale, t, D, 'center');

    const dso = Number(p.dso || 45);
    const dio = Number(p.dio || 60);
    const dpo = Number(p.dpo || 30);
    const ccc = dso + dio - dpo;
    const cx = w / 2;
    const cy = h * 0.50 + drift(t, 3 * scale, 0.5, 0);
    const r = Math.min(w, h) * (h > w ? 0.20 : 0.22);
    const nodes = [
      { label: 'DIO', sub: 'INVENTORY', val: dio, c: '#f59e0b', ang: -Math.PI / 2 },
      { label: 'DSO', sub: 'RECEIVABLES', val: dso, c: '#38bdf8', ang: -Math.PI / 2 + (Math.PI * 2) / 3 },
      { label: 'DPO', sub: 'PAYABLES', val: dpo, c: '#22c55e', ang: -Math.PI / 2 + (Math.PI * 4) / 3 }
    ];
    const ringP = seg(t, D, 0.10, 0.32, easeOutQuart);

    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 18 * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    nodes.forEach((n, i) => {
      const a0 = n.ang;
      const a1 = n.ang + (Math.PI * 2) / 3;
      const aP = seg(t, D, 0.10 + i * 0.08, 0.28, easeOutQuart);
      if (aP <= 0) return;
      ctx.save();
      ctx.strokeStyle = n.c;
      ctx.lineWidth = 10 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, r, a0, a0 + (a1 - a0) * aP);
      ctx.stroke();
      ctx.strokeStyle = withAlpha(n.c, 0.22);
      ctx.lineWidth = 22 * scale;
      ctx.beginPath();
      ctx.arc(cx, cy, r, a0, a0 + (a1 - a0) * aP);
      ctx.stroke();
      ctx.restore();
    });

    const tokP = seg(t, D, 0.22, 0.20, easeOutCubic);
    const tokU = ((t / Math.max(D, 0.01)) * 1.15) % 1;
    const tokAng = -Math.PI / 2 + tokU * Math.PI * 2;
    const tokX = cx + Math.cos(tokAng) * r;
    const tokY = cy + Math.sin(tokAng) * r;
    if (tokP > 0) {
      for (let k = 1; k <= 6; k++) {
        const u = (tokU - k * 0.018 + 1) % 1;
        const a = -Math.PI / 2 + u * Math.PI * 2;
        ctx.save();
        ctx.globalAlpha = tokP * (1 - k / 7) * 0.7;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, (7 - k) * scale, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.restore();
      }
      ctx.save();
      ctx.globalAlpha = tokP;
      ctx.beginPath();
      ctx.arc(tokX, tokY, 11 * scale * pulse(t, 1.4, 0.9, 1.12), 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.restore();
    }

    nodes.forEach((n, i) => {
      const nP = seg(t, D, 0.14 + i * 0.10, 0.20, easeOutBack);
      if (nP <= 0) return;
      const nx = cx + Math.cos(n.ang) * r;
      const ny = cy + Math.sin(n.ang) * r;
      const lx = cx + Math.cos(n.ang) * (r + 78 * scale);
      const ly = cy + Math.sin(n.ang) * (r + 64 * scale);
      const hit = Math.abs(((tokU - i / 3) + 1) % 1) < 0.08;
      ctx.save();
      popIn(ctx, nP, 14 * scale);
      ctx.translate(nx, ny);
      ctx.scale(slamScale(nP) * (hit ? pulse(t, 2, 0.94, 1.1) : 1), slamScale(nP) * (hit ? pulse(t, 2, 0.94, 1.1) : 1));
      ctx.beginPath();
      ctx.arc(0, 0, 16 * scale, 0, Math.PI * 2);
      ctx.fillStyle = n.c;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = nP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = n.c;
      ctx.fillText(n.label, lx, ly - 16 * scale);
      setFont(ctx, 600, 11 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(n.sub, lx, ly);
      setFont(ctx, 900, 18 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(formatNumber(lerp(0, n.val, nP), '', 'd', 0), lx, ly + 20 * scale);
      ctx.restore();
    });

    const cP = seg(t, D, 0.28, 0.28, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 12 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.globalAlpha = cP;
    ctx.fillText('CCC', cx, cy - 28 * scale);
    setFont(ctx, 900, 36 * scale);
    ctx.fillStyle = '#ffffff';
    const cccStr = formatNumber(lerp(0, ccc, cP), '', '', 0);
    drawMotionBlurText(ctx, cccStr, cx, cy + 4 * scale, cP, '#ffffff', 10 * scale);
    ctx.fillText(cccStr, cx, cy + 4 * scale);
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('DAYS', cx, cy + 32 * scale);
    ctx.restore();

    drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    drawGrowLine(ctx, cx, cy + r + 52 * scale, r * 1.1, ringP, withAlpha(accent, 0.6), scale, 3);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 10 * scale);
      const s = slamScale(vP);
      ctx.translate(cx, h * 0.91);
      ctx.scale(s, s);
      ctx.translate(-cx, -h * 0.91);
      drawPill(ctx, `CASH LOCKED  ${formatNumber(ccc, '', ' DAYS', 0)}  (DIO+DSO−DPO)`, cx, h * 0.91, {
        fontSize: 17 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const ShareCountDilutionLadder = {
  id: 'share-count-dilution-ladder',
  name: 'Share Count Dilution',
  icon: '📉',
  category: 'Corporate Finance',
  duration: 6,
  defaults: { startShares: 100, sbcPct: 4, years: 5, accent: '#ef4444' },
  fields: [
    { key: 'startShares', label: 'Start Shares (M)', type: 'number' },
    { key: 'sbcPct', label: 'Annual SBC Dilution %', type: 'number' },
    { key: 'years', label: 'Years', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SBC DILUTION — THE SILENT TAX', accent, scale, t, D, 'center');

    const start = Number(p.startShares || 100);
    const sbc = Number(p.sbcPct || 4) / 100;
    const years = Math.max(1, Math.min(6, Math.round(Number(p.years || 5))));
    const rungs = [];
    for (let y = 0; y <= years; y++) rungs.push({ year: y, shares: start * Math.pow(1 + sbc, y) });
    const finalShares = rungs[rungs.length - 1].shares;
    const cx = w / 2;
    const railX0 = w * (h > w ? 0.16 : 0.22);
    const railX1 = w * (h > w ? 0.52 : 0.48);
    const topY = h * 0.24;
    const botY = h * 0.78;
    const railP = seg(t, D, 0.08, 0.50, easeOutQuart);

    ctx.save();
    ctx.strokeStyle = withAlpha('#94a3b8', 0.45);
    ctx.lineWidth = 6 * scale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(railX0, topY);
    ctx.lineTo(railX0, topY + (botY - topY) * railP);
    ctx.moveTo(railX1, topY);
    ctx.lineTo(railX1, topY + (botY - topY) * railP);
    ctx.stroke();
    ctx.restore();

    rungs.forEach((rung, i) => {
      const delay = 0.12 + i * 0.10;
      const rP = seg(t, D, delay, 0.20, easeOutBack);
      if (rP <= 0) return;
      const y = topY + (i / Math.max(rungs.length - 1, 1)) * (botY - topY) + drift(t, 1.4 * scale, 0.8, i);
      const isLast = i === rungs.length - 1;
      const pulseS = isLast ? pulse(t, 1.2, 0.97, 1.04) : 1;

      ctx.save();
      popIn(ctx, rP, 16 * scale);
      ctx.translate((railX0 + railX1) / 2, y);
      ctx.scale(slamScale(rP) * pulseS, slamScale(rP) * pulseS);
      ctx.translate(-(railX0 + railX1) / 2, -y);
      ctx.strokeStyle = isLast ? accent : '#cbd5e1';
      ctx.lineWidth = (isLast ? 5 : 3.5) * scale;
      ctx.beginPath();
      ctx.moveTo(railX0 - 8 * scale, y);
      ctx.lineTo(railX1 + 8 * scale, y);
      ctx.stroke();
      ctx.restore();

      const chips = Math.min(10, 1 + i * 2);
      const chipX = w * (h > w ? 0.62 : 0.58);
      for (let c = 0; c < chips; c++) {
        const cDelay = delay + c * 0.012;
        const cP = seg(t, D, cDelay, 0.14, easeOutBack);
        if (cP <= 0) continue;
        const col = c % 4;
        const row = Math.floor(c / 4);
        const px = chipX + col * 16 * scale;
        const py = y + (1 - cP) * 18 * scale + row * 14 * scale - 8 * scale;
        ctx.save();
        ctx.globalAlpha = cP;
        roundRect(ctx, px, py, 12 * scale, 12 * scale, 2 * scale);
        ctx.fillStyle = withAlpha(accent, 0.35 + row * 0.15);
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1 * scale;
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.globalAlpha = rP;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(i === 0 ? 'Y0' : `Y${rung.year}`, railX0 - 16 * scale, y);
      ctx.textAlign = 'left';
      setFont(ctx, 900, isLast ? 20 * scale : 16 * scale);
      ctx.fillStyle = isLast ? accent : '#ffffff';
      const shStr = formatNumber(lerp(start, rung.shares, rP), '', 'M', 0);
      drawMotionBlurText(ctx, shStr, chipX + 72 * scale, y, rP, isLast ? accent : '#ffffff', 8 * scale);
      ctx.fillText(shStr, chipX + 72 * scale, y);
      ctx.restore();
    });

    const lastY = topY + (botY - topY);
    drawImpactRing(ctx, (railX0 + railX1) / 2, lastY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    drawGrowLine(ctx, cx, botY + 22 * scale, w * 0.4, seg(t, D, 0.55, 0.16, easeOutQuart), accent, scale, 3);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 10 * scale);
      const s = slamScale(vP);
      ctx.translate(cx, h * 0.92);
      ctx.scale(s, s);
      ctx.translate(-cx, -h * 0.92);
      const dil = ((finalShares / Math.max(start, 0.01)) - 1) * 100;
      drawPill(ctx, `${formatNumber(start, '', 'M', 0)} → ${formatNumber(lerp(start, finalShares, vP), '', 'M', 0)}   +${formatNumber(dil, '', '%', 0)} DILUTION`, cx, h * 0.92, {
        fontSize: 17 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const GoldenParachutePayout = {
  id: 'golden-parachute-executive-payout',
  name: 'Golden Parachute Payout',
  icon: '🪂',
  category: 'Corporate Finance',
  duration: 5,
  defaults: { total: 85, components: 'Severance: $20M\nStock Vesting: $45M\nPension: $12M\nBonus: $8M', accent: '#f59e0b' },
  fields: [
    { key: 'total', label: 'Total Package ($M)', type: 'number' },
    { key: 'components', label: 'Breakdown (lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'GOLDEN PARACHUTE — EXIT PACKAGE', accent, scale, t, D, 'center');

    const total = Number(p.total || 85);
    const comps = parseLines(p.components).slice(0, 4);
    const dropP = seg(t, D, 0.08, 0.42, easeOutQuart);
    const sway = Math.sin(t * 1.35) * 16 * scale;
    const cx = w * 0.36;
    const canopyY = h * 0.22 + drift(t, 4 * scale, 0.9, 0);
    const landY = h * 0.58;
    const crateY = lerp(h * 0.28, landY, dropP);
    const crateW = 92 * scale, crateH = 64 * scale;
    const canopyW = 148 * scale, canopyH = 52 * scale;
    const canX = cx + sway;
    const crateX = cx + sway * 0.55;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(canX - canopyW, canopyY);
    ctx.quadraticCurveTo(canX - canopyW * 0.55, canopyY - canopyH, canX, canopyY - canopyH * 1.05);
    ctx.quadraticCurveTo(canX + canopyW * 0.55, canopyY - canopyH, canX + canopyW, canopyY);
    ctx.quadraticCurveTo(canX, canopyY + 16 * scale, canX - canopyW, canopyY);
    ctx.closePath();
    const cg = ctx.createLinearGradient(canX, canopyY - canopyH, canX, canopyY + 10 * scale);
    cg.addColorStop(0, withAlpha('#fde68a', 0.95));
    cg.addColorStop(0.5, withAlpha(accent, 0.92));
    cg.addColorStop(1, withAlpha('#b45309', 0.88));
    ctx.fillStyle = cg;
    ctx.fill();
    ctx.strokeStyle = withAlpha('#fff7ed', 0.45);
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(canX + i * canopyW * 0.32, canopyY);
      ctx.quadraticCurveTo(canX + i * canopyW * 0.12, canopyY - canopyH * 0.85, canX, canopyY - canopyH);
      ctx.strokeStyle = withAlpha('#78350f', 0.38);
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
    }

    ctx.globalAlpha = pulse(t, 1.25, 0.18, 0.42);
    ctx.beginPath();
    ctx.ellipse(canX - 28 * scale, canopyY - canopyH * 0.55, 28 * scale, 12 * scale, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = '#fffbeb';
    ctx.fill();
    ctx.globalAlpha = 1;

    [[-0.85, -crateW * 0.35], [0.85, crateW * 0.35], [0, 0]].forEach(pair => {
      ctx.beginPath();
      ctx.moveTo(canX + pair[0] * canopyW * 0.92, canopyY);
      ctx.lineTo(crateX + pair[1], crateY - crateH / 2);
      ctx.strokeStyle = 'rgba(253,230,138,0.55)';
      ctx.lineWidth = 1.6 * scale;
      ctx.stroke();
    });

    const crL = crateX - crateW / 2;
    const crT = crateY - crateH / 2;
    roundRect(ctx, crL, crT, crateW, crateH, 6 * scale);
    const gold = ctx.createLinearGradient(crL, crT, crL + crateW, crT + crateH);
    gold.addColorStop(0, '#fbbf24');
    gold.addColorStop(0.5, '#f59e0b');
    gold.addColorStop(1, '#b45309');
    ctx.fillStyle = gold;
    ctx.fill();
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.arc(crateX, crT, 12 * scale, Math.PI, 0);
    ctx.stroke();
    roundRect(ctx, crateX - 8 * scale, crateY - 6 * scale, 16 * scale, 12 * scale, 2 * scale);
    ctx.fillStyle = '#78350f';
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    roundRect(ctx, crL, crT, crateW, crateH, 6 * scale);
    ctx.clip();
    drawSheen(ctx, crL, crT, crateW, crateH, t, 0.45);
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 18 * scale);
    ctx.fillStyle = '#1c1917';
    const nP = seg(t, D, 0.12, 0.4, easeOutExpo);
    ctx.fillText(formatNumber(lerp(0, total, nP), '$', 'M', 0), crateX, crateY + 8 * scale);
    ctx.restore();

    comps.forEach((c, i) => {
      const delay = 0.42 + i * 0.09;
      const cP = seg(t, D, delay, 0.18, easeOutBack);
      if (cP <= 0) return;
      const px = w * 0.70;
      const py = h * 0.34 + i * (h * 0.11);
      ctx.save();
      popIn(ctx, cP, 28 * scale);
      ctx.translate(px, py);
      const s = slamScale(cP);
      ctx.scale(s, s);
      ctx.translate(-px, -py);
      const boxW = w * 0.26, boxH = h * 0.085;
      roundRect(ctx, px - boxW / 2, py - boxH / 2, boxW, boxH, 8 * scale);
      ctx.fillStyle = withAlpha(accent, 0.14);
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.5);
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      roundRect(ctx, px - boxW / 2 + 12 * scale, py - 11 * scale, 22 * scale, 18 * scale, 3 * scale);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 15 * scale);
      ctx.fillStyle = '#e2e8f0';
      const lines = wrapText(ctx, c, boxW - 52 * scale);
      ctx.fillText(lines[0] || c, px - boxW / 2 + 42 * scale, py);
      drawSheen(ctx, px - boxW / 2, py - boxH / 2, boxW, boxH, t + i * 0.3, 0.3);
      ctx.restore();
    });

    const vP = seg(t, D, 0.7, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 12 * scale);
      drawPill(ctx, `GOLDEN EXIT  ${formatNumber(total, '$', 'M', 0)}  ALL-IN`, w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale);
      ctx.restore();
    }
  }
};

export const SpinOffCarveOutTree = {
  id: 'spin-off-carve-out-tree',
  name: 'Spin-Off Carve-Out Tree',
  icon: '🌳',
  category: 'Corporate Finance',
  duration: 6,
  defaults: { parent: 'CONGLOMERATE INC', children: 'CloudCo\nIndustrialCo\nFinServCo', accent: '#22c55e' },
  fields: [
    { key: 'parent', label: 'Parent Company', type: 'text' },
    { key: 'children', label: 'Spin-Offs (lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SPIN-OFF — VALUE UNLOCK', accent, scale, t, D, 'center');

    const children = parseLines(p.children).slice(0, 3);
    while (children.length < 1) children.push('SPIN-CO');
    const parent = p.parent || 'PARENT';
    const cx = w / 2;
    const trunkTop = h * 0.28;
    const trunkBot = h * 0.78;
    const trunkW = 28 * scale;
    const tP = seg(t, D, 0.08, 0.28, easeOutQuart);
    const splitY = h * 0.42;

    ctx.save();
    popIn(ctx, tP, 18 * scale);
    const tw = trunkW * (0.7 + 0.3 * tP);
    const tg = ctx.createLinearGradient(cx - tw, 0, cx + tw, 0);
    tg.addColorStop(0, '#14532d');
    tg.addColorStop(0.5, '#22c55e');
    tg.addColorStop(1, '#14532d');
    roundRect(ctx, cx - tw / 2, trunkTop, tw, (trunkBot - trunkTop) * tP, 6 * scale);
    ctx.fillStyle = tg;
    ctx.fill();
    ctx.strokeStyle = withAlpha('#86efac', 0.45);
    ctx.lineWidth = 1.5 * scale;
    ctx.stroke();
    drawSheen(ctx, cx - tw / 2, trunkTop, tw, (trunkBot - trunkTop) * tP, t, 0.28);

    const pBoxW = Math.min(w * 0.42, 280 * scale);
    const pBoxH = 46 * scale;
    const pY = trunkTop - 8 * scale;
    drawPanel(ctx, cx - pBoxW / 2, pY, pBoxW, pBoxH, 8, scale);
    roundRect(ctx, cx - pBoxW / 2, pY, pBoxW, pBoxH, 8 * scale);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 15 * scale);
    ctx.fillStyle = '#ffffff';
    const pLines = wrapText(ctx, parent, pBoxW - 20 * scale);
    ctx.fillText(truncate(pLines[0] || parent, 22), cx, pY + pBoxH / 2);
    ctx.restore();

    const n = children.length;
    children.forEach((child, i) => {
      const delay = 0.30 + i * 0.12;
      const cP = seg(t, D, delay, 0.24, easeOutBack);
      if (cP <= 0) return;
      const spread = w * (h > w ? 0.30 : 0.28);
      const x = cx + (i - (n - 1) / 2) * spread;
      const y = h * 0.62 + drift(t, 2.5 * scale, 0.7, i);
      const grow = easeOutQuart(cP);

      ctx.save();
      ctx.globalAlpha = cP;
      ctx.strokeStyle = accent;
      ctx.lineWidth = (5 - i) * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, splitY);
      const mx = cx + (x - cx) * 0.45;
      const my = splitY + (y - splitY) * 0.35;
      ctx.quadraticCurveTo(mx, my, cx + (x - cx) * grow, splitY + (y - splitY) * grow);
      ctx.stroke();
      ctx.restore();

      const boxW = Math.min(w * 0.24, 160 * scale);
      const boxH = 52 * scale;
      ctx.save();
      popIn(ctx, cP, 20 * scale);
      ctx.translate(x, y);
      ctx.scale(slamScale(cP) * (i === 0 ? pulse(t, 1.1, 0.97, 1.04) : 1), slamScale(cP));
      ctx.translate(-x, -y);
      drawPanel(ctx, x - boxW / 2, y - boxH / 2, boxW, boxH, 8, scale);
      roundRect(ctx, x - boxW / 2, y - boxH / 2, boxW, boxH, 8 * scale);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.8 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, x - boxW / 2, y - boxH / 2, boxW, boxH, 8 * scale);
      ctx.clip();
      drawSheen(ctx, x - boxW / 2, y - boxH / 2, boxW, boxH, t + i * 0.3, 0.3);
      ctx.restore();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 14 * scale);
      ctx.fillStyle = '#ffffff';
      const lines = wrapText(ctx, child, boxW - 16 * scale);
      ctx.fillText(truncate(lines[0] || child, 16), x, y - (lines[1] ? 8 * scale : 0));
      if (lines[1]) {
        setFont(ctx, 600, 12 * scale);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(truncate(lines[1], 16), x, y + 10 * scale);
      }
      ctx.restore();
    });

    const focalX = n ? cx + (0 - (n - 1) / 2) * (w * (h > w ? 0.30 : 0.28)) : cx;
    drawImpactRing(ctx, focalX, h * 0.62, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 10 * scale);
      const s = slamScale(vP);
      ctx.translate(cx, h * 0.92);
      ctx.scale(s, s);
      ctx.translate(-cx, -h * 0.92);
      drawGrowLine(ctx, cx, h * 0.86, w * 0.28, vP, accent, scale, 3);
      drawPill(ctx, `${n} CARVE-OUT${n === 1 ? '' : 'S'}  —  VALUE UNLOCKED`, cx, h * 0.92, {
        fontSize: 17 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   11-15: BOND SPREAD, UNIT MARGIN, BURN RATE, ACTIVIST, EV BRIDGE
   ========================================================== */
export const CorporateBondYieldSpread = {
  id: 'corporate-bond-yield-spread',
  name: 'Corporate Bond Yield Spread',
  icon: '📊',
  category: 'Corporate Finance',
  duration: 5,
  defaults: { ig: 180, hy: 450, accent: '#f59e0b' },
  fields: [
    { key: 'ig', label: 'IG Spread (bps)', type: 'number' },
    { key: 'hy', label: 'HY Spread (bps)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'CREDIT SPREADS — STRESS BAROMETER', accent, scale, t, D, 'center');

    const ig = Number(p.ig || 180);
    const hy = Number(p.hy || 450);
    const maxBps = Math.max(600, ig, hy) * 1.15;
    const jitterHy = hy > 400;
    const gauges = [
      { label: 'INVESTMENT GRADE', val: ig, c: '#38bdf8', x: w * 0.32, jitter: false },
      { label: 'HIGH YIELD', val: hy, c: '#ef4444', x: w * 0.68, jitter: jitterHy }
    ];
    const tubeW = 36 * scale;
    const tubeH = h * 0.40;
    const tubeTop = h * 0.30;
    const tubeBot = tubeTop + tubeH;

    gauges.forEach((g, i) => {
      const delay = 0.12 + i * 0.14;
      const gP = seg(t, D, delay, 0.38, easeOutQuart);
      if (gP <= 0) return;
      const gx = g.x + drift(t, 3 * scale, 1.05, i * 1.7);
      const jit = g.jitter ? Math.sin(t * 22) * 3.5 * scale : 0;
      const shown = lerp(0, g.val, gP);
      const fillH = (shown / maxBps) * tubeH;

      ctx.save();
      popIn(ctx, Math.min(1, gP * 2.2), 16 * scale);

      ctx.beginPath();
      ctx.arc(gx, tubeBot + 8 * scale, 28 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(g.c, 0.88);
      ctx.fill();
      ctx.strokeStyle = g.c;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      roundRect(ctx, gx - tubeW / 2, tubeTop, tubeW, tubeH, tubeW / 2);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      const ticks = 6;
      for (let k = 0; k <= ticks; k++) {
        const ty = tubeBot - (k / ticks) * tubeH;
        ctx.beginPath();
        ctx.moveTo(gx + tubeW / 2 + 4 * scale, ty);
        ctx.lineTo(gx + tubeW / 2 + 14 * scale, ty);
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 1.5 * scale;
        ctx.stroke();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        setFont(ctx, 600, 11 * scale);
        ctx.fillStyle = '#64748b';
        ctx.fillText(`${Math.round((k / ticks) * maxBps)}`, gx + tubeW / 2 + 18 * scale, ty);
      }

      ctx.save();
      ctx.beginPath();
      roundRect(ctx, gx - tubeW / 2 + 3 * scale, tubeTop, tubeW - 6 * scale, tubeH, (tubeW - 6 * scale) / 2);
      ctx.clip();
      roundRect(ctx, gx - tubeW / 2 + 3 * scale, tubeBot - fillH, tubeW - 6 * scale, fillH + 10 * scale, 4 * scale);
      ctx.fillStyle = withAlpha(g.c, 0.88);
      ctx.fill();
      ctx.restore();

      const ny = tubeBot - fillH + jit;
      ctx.beginPath();
      ctx.moveTo(gx - tubeW / 2 - 16 * scale, ny);
      ctx.lineTo(gx - tubeW / 2 - 2 * scale, ny - 7 * scale);
      ctx.lineTo(gx - tubeW / 2 - 2 * scale, ny + 7 * scale);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 26 * scale);
      ctx.fillStyle = g.c;
      ctx.fillText(formatNumber(shown, '', ' bps', 0), gx, tubeTop - 22 * scale);
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(g.label, gx, tubeBot + 52 * scale);
      ctx.restore();
    });

    const aP = seg(t, D, 0.45, 0.22, easeOutCubic);
    if (aP > 0) {
      const midY = h * 0.48 + drift(t, 4 * scale, 0.8, 0);
      const spread = hy - ig;
      ctx.save();
      ctx.globalAlpha = aP;
      ctx.strokeStyle = accent;
      ctx.fillStyle = accent;
      ctx.lineWidth = 3 * scale;
      const x0 = w * 0.40, x1 = w * 0.60;
      ctx.beginPath();
      ctx.moveTo(x0, midY);
      ctx.lineTo(x1, midY);
      ctx.stroke();
      const arrow = (x, dir) => {
        ctx.beginPath();
        ctx.moveTo(x, midY);
        ctx.lineTo(x - dir * 14 * scale, midY - 8 * scale);
        ctx.lineTo(x - dir * 14 * scale, midY + 8 * scale);
        ctx.closePath();
        ctx.fill();
      };
      arrow(x0, -1);
      arrow(x1, 1);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 15 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`SPREAD  ${formatNumber(lerp(0, spread, aP), '', ' bps', 0)}`, w / 2, midY - 16 * scale);
      ctx.restore();
    }

    const vP = seg(t, D, 0.7, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 10 * scale);
      const msg = jitterHy ? 'HY STRESS — SPREADS BLOWING OUT' : 'CREDIT CALM — SPREADS CONTAINED';
      const col = jitterHy ? '#ef4444' : '#22c55e';
      drawPill(ctx, msg, w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(col, 0.16), color: col,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, jitterHy ? '#ef4444' : accent, scale);
      ctx.restore();
    }
  }
};

export const UnitMarginCostStack = {
  id: 'unit-margin-cost-stack',
  name: 'Unit Margin Cost Stack',
  icon: '📦',
  category: 'Corporate Finance',
  duration: 6,
  defaults: { components: 'Manufacturing|35\nPackaging|8\nShipping|12\nRetail Markup|25\nNet Profit|20', accent: '#22c55e' },
  fields: [
    { key: 'components', label: 'Components (Name|%)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'UNIT ECONOMICS — COST TEARDOWN', accent, scale, t, D, 'center');

    const items = parseLines(p.components).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { name: a[0] || '', pct: parseFloat(a[1]) || 0 };
    }).slice(0, 5);
    const colors = ['#ef4444', '#f59e0b', '#38bdf8', '#a78bfa', '#22c55e'];
    const totalPct = items.reduce((s, it) => s + it.pct, 0) || 100;
    const boxW = w * 0.36;
    const depth = 22 * scale;
    const stackH = h * 0.46;
    const cx = w * 0.40;
    const baseY = h * 0.80;
    let accH = 0;
    const layout = items.map((item, i) => {
      const lh = (item.pct / totalPct) * stackH;
      const top = baseY - accH - lh;
      accH += lh;
      return { name: item.name, pct: item.pct, lh, top, i };
    });

    layout.forEach((item, i) => {
      const delay = 0.10 + i * 0.11;
      const sP = seg(t, D, delay, 0.22, easeOutBack);
      if (sP <= 0) return;
      const hSeg = item.lh;
      const y = item.top + (1 - sP) * 42 * scale;
      const x = cx - boxW / 2;
      const isProfit = i === items.length - 1;
      const col = colors[i % colors.length];
      const pulseS = isProfit ? pulse(t, 1.15, 0.97, 1.045) : 1;
      const slam = slamScale(sP);

      ctx.save();
      ctx.translate(cx, y + hSeg / 2);
      ctx.scale(slam * pulseS, slam * pulseS);
      ctx.translate(-cx, -(y + hSeg / 2));

      ctx.beginPath();
      ctx.moveTo(x + boxW, y);
      ctx.lineTo(x + boxW + depth, y - depth);
      ctx.lineTo(x + boxW + depth, y + hSeg - depth);
      ctx.lineTo(x + boxW, y + hSeg);
      ctx.closePath();
      ctx.fillStyle = withAlpha(col, 0.35);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + depth, y - depth);
      ctx.lineTo(x + boxW + depth, y - depth);
      ctx.lineTo(x + boxW, y);
      ctx.closePath();
      ctx.fillStyle = withAlpha(col, isProfit ? pulse(t, 1.2, 0.48, 0.78) : 0.58);
      ctx.fill();

      roundRect(ctx, x, y, boxW, Math.max(3, hSeg - 1 * scale), 3 * scale);
      ctx.fillStyle = withAlpha(col, isProfit ? pulse(t, 1.2, 0.48, 0.72) : 0.52);
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      drawSheen(ctx, x, y, boxW, hSeg, t + i * 0.25, 0.28);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 15 * scale);
      ctx.fillStyle = '#ffffff';
      const lines = wrapText(ctx, item.name, w * 0.28);
      ctx.fillText(lines[0] || item.name, x + boxW + depth + 16 * scale, y + hSeg / 2 - 10 * scale);
      setFont(ctx, 900, 20 * scale);
      ctx.fillStyle = col;
      ctx.fillText(formatNumber(lerp(0, item.pct, sP), '', '%', 0), x + boxW + depth + 16 * scale, y + hSeg / 2 + 12 * scale);
      ctx.restore();
    });

    const topP = seg(t, D, 0.10 + items.length * 0.11, 0.16, easeOutBack);
    if (topP > 0 && items.length) {
      const risen = layout.reduce((s, it, i) => {
        const sP = seg(t, D, 0.10 + i * 0.11, 0.22, easeOutBack);
        return s + it.lh * sP;
      }, 0);
      const topY = Math.max(h * 0.24, baseY - risen - 34 * scale);
      ctx.save();
      popIn(ctx, topP, 12 * scale);
      drawPill(ctx, 'UNIT PRICE', cx, topY, {
        fontSize: 15 * scale, bg: withAlpha(accent, 0.18), color: accent,
        weight: 900, padX: 14 * scale, padY: 6 * scale
      });
      ctx.restore();
    }

    const vP = seg(t, D, 0.7, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 10 * scale);
      const profit = items[items.length - 1];
      drawPill(ctx, profit ? `PROFIT LAYER  ${formatNumber(profit.pct, '', '%', 0)}` : 'UNIT TEARDOWN', w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale);
      ctx.restore();
    }
  }
};

export const BurnRateRunwayCountdown = {
  id: 'burn-rate-runway-countdown',
  name: 'Burn Rate Runway Countdown',
  icon: '🔥',
  category: 'Corporate Finance',
  duration: 5,
  defaults: { cash: 45, burn: 3.5, accent: '#ef4444' },
  fields: [
    { key: 'cash', label: 'Cash ($M)', type: 'number' },
    { key: 'burn', label: 'Monthly Burn ($M)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'RUNWAY COUNTDOWN — INSOLVENCY CLOCK', accent, scale, t, D, 'center');

    const cash = Number(p.cash || 45);
    const burn = Math.max(Number(p.burn || 3.5), 0.1);
    const months = cash / burn;
    const critical = months < 12;
    const cx = w / 2;
    const cP = seg(t, D, 0.12, 0.40, easeOutExpo);
    const drain = 1 - 0.10 * (t / Math.max(D, 0.01));
    const fillFrac = clamp((months / 24) * drain, 0.04, 1);

    const stripX = w * 0.14, stripW = w * 0.72, stripY = h * 0.64, stripH = h * 0.072;
    const fillW = stripW * fillFrac * Math.max(cP, 0.02);
    const gP = seg(t, D, 0.10, 0.22, easeOutCubic);

    ctx.save();
    popIn(ctx, gP, 16 * scale);
    roundRect(ctx, stripX, stripY, stripW, stripH, 8 * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    roundRect(ctx, stripX, stripY, stripW, stripH, 8 * scale);
    ctx.clip();
    roundRect(ctx, stripX, stripY, fillW, stripH, 8 * scale);
    const fg = ctx.createLinearGradient(stripX, 0, stripX + Math.max(fillW, 1), 0);
    fg.addColorStop(0, critical ? '#7f1d1d' : '#854d0e');
    fg.addColorStop(0.7, critical ? accent : '#f59e0b');
    fg.addColorStop(1, '#fde68a');
    ctx.fillStyle = fg;
    ctx.fill();
    ctx.restore();

    for (let i = 0; i < 8; i++) {
      const cxv = stripX + (i + 0.5) * (stripW / 8) + drift(t, 2 * scale, 0.6, i);
      const on = cxv < stripX + fillW;
      ctx.beginPath();
      ctx.moveTo(cxv - 8 * scale, stripY + stripH * 0.28);
      ctx.lineTo(cxv + 4 * scale, stripY + stripH * 0.5);
      ctx.lineTo(cxv - 8 * scale, stripY + stripH * 0.72);
      ctx.strokeStyle = on ? 'rgba(15,23,42,0.55)' : 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
    }

    const flameX = stripX + fillW;
    const flameY = stripY + stripH / 2;
    const flick = 0.75 + 0.25 * Math.sin(t * 14);
    ctx.save();
    ctx.translate(flameX, flameY);
    ctx.scale(flick, 1 + 0.15 * Math.sin(t * 18));
    ctx.beginPath();
    ctx.moveTo(0, 10 * scale);
    ctx.quadraticCurveTo(-16 * scale, -6 * scale, 0, -28 * scale * flick);
    ctx.quadraticCurveTo(16 * scale, -6 * scale, 0, 10 * scale);
    ctx.fillStyle = withAlpha('#f97316', 0.92);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 6 * scale);
    ctx.quadraticCurveTo(-7 * scale, -2 * scale, 0, -16 * scale * flick);
    ctx.quadraticCurveTo(7 * scale, -2 * scale, 0, 6 * scale);
    ctx.fillStyle = withAlpha('#fde68a', 0.95);
    ctx.fill();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    setFont(ctx, 700, 12 * scale);
    ctx.fillStyle = '#64748b';
    [0, 6, 12, 18, 24].forEach(m => {
      const tx = stripX + stripW * clamp(m / 24, 0, 1);
      ctx.fillRect(tx, stripY + stripH + 4 * scale, 2 * scale, 8 * scale);
      ctx.fillText(`${m}mo`, tx, stripY + stripH + 14 * scale);
    });
    ctx.restore();

    const shownMo = lerp(Math.max(months * 1.2, months + 3), months * drain, cP);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 80 * scale);
    ctx.fillStyle = critical ? accent : '#f59e0b';
    ctx.shadowColor = critical ? accent : '#f59e0b';
    ctx.shadowBlur = 22 * scale * pulse(t, 1.1, 0.4, 1);
    ctx.fillText(formatNumber(Math.max(0, shownMo), '', '', 1), cx, h * 0.40);
    ctx.shadowBlur = 0;
    setFont(ctx, 800, 17 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('MONTHS OF RUNWAY', cx, h * 0.40 + 50 * scale);
    setFont(ctx, 700, 15 * scale);
    ctx.fillText(`${formatNumber(cash, '$', 'M', 0)}  ÷  ${formatNumber(burn, '$', 'M', 1)}/mo`, cx, h * 0.40 + 74 * scale);
    ctx.restore();

    const vP = seg(t, D, 0.7, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      const s = slamScale(vP);
      ctx.translate(cx, h * 0.90);
      ctx.scale(s, s);
      ctx.translate(-cx, -h * 0.90);
      const msg = months < 6 ? 'CRITICAL — RAISE OR DIE' : (critical ? 'CLOCK TICKING — UNDER 12 MONTHS' : 'RUNWAY INTACT');
      drawPill(ctx, msg, cx, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      if (critical) drawImpactRing(ctx, cx, h * 0.90, vP, accent, scale);
      ctx.restore();
    }
  }
};

export const ActivistHedgeFundCampaign = {
  id: 'activist-hedge-fund-campaign',
  name: 'Activist Fund Campaign',
  icon: '⚔️',
  category: 'Corporate Finance',
  duration: 6,
  defaults: { fund: 'ELLIOTT MGMT', stake: 6.2, demand: 'SPLIT CEO/CHAIR + BUYBACK', accent: '#ef4444' },
  fields: [
    { key: 'fund', label: 'Fund Name', type: 'text' },
    { key: 'stake', label: '13D Stake %', type: 'number' },
    { key: 'demand', label: 'Key Demand', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'ACTIVIST CAMPAIGN — PROXY BATTLE', accent, scale, t, D, 'center');

    const stake = Number(p.stake || 6.2);
    const fund = p.fund || 'ACTIVIST';
    const demand = p.demand || 'RESTRUCTURING';
    const cx = w * 0.36, cy = h * 0.50;
    const tP = seg(t, D, 0.10, 0.26, easeOutCubic);

    ctx.save();
    popIn(ctx, tP, 20 * scale);
    const tileW = 230 * scale, tileH = 230 * scale;
    roundRect(ctx, cx - tileW / 2, cy - tileH / 2, tileW, tileH, 14 * scale);
    ctx.fillStyle = 'rgba(8,15,30,0.82)';
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.35);
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    const rings = [92, 64, 38, 16];
    rings.forEach((r, i) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r * scale, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha(accent, 0.22 + i * 0.12);
      ctx.lineWidth = (i === rings.length - 1 ? 3 : 2) * scale;
      ctx.stroke();
      if (i % 2 === 0) {
        ctx.fillStyle = withAlpha(accent, 0.05);
        ctx.fill();
      }
    });
    ctx.beginPath();
    ctx.arc(cx, cy, 10 * scale, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();

    const pulseA = 0.08 + 0.84 * ((t * 0.55) % 1);
    const pulseB = 0.08 + 0.84 * ((t * 0.55 + 0.45) % 1);
    drawImpactRing(ctx, cx, cy, pulseA, accent, scale * 1.35);
    drawImpactRing(ctx, cx, cy, pulseB, accent, scale * 1.05);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    setFont(ctx, 800, 13 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('TARGET', cx, cy - tileH / 2 + 12 * scale);
    ctx.restore();

    const dP = seg(t, D, 0.26, 0.22, easeInCubic);
    if (dP > 0) {
      ctx.save();
      const dartX = lerp(w * 0.96, cx + 16 * scale, dP);
      const dartY = lerp(h * 0.20, cy - 6 * scale, dP);
      const ang = Math.atan2(cy - (h * 0.20), cx - (w * 0.96));
      ctx.translate(dartX, dartY);
      ctx.rotate(ang);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-52 * scale, -2.5 * scale, 48 * scale, 5 * scale);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-14 * scale, -7 * scale);
      ctx.lineTo(-14 * scale, 7 * scale);
      ctx.closePath();
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-48 * scale, 0);
      ctx.lineTo(-62 * scale, -10 * scale);
      ctx.lineTo(-54 * scale, 0);
      ctx.lineTo(-62 * scale, 10 * scale);
      ctx.closePath();
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
      if (dP > 0.85) drawImpactRing(ctx, cx, cy, (dP - 0.85) / 0.15, accent, scale);
    }

    const wP = seg(t, D, 0.36, 0.28, easeOutQuart);
    if (wP > 0) {
      const pieX = w * 0.76, pieY = h * 0.48, pieR = 78 * scale;
      ctx.save();
      popIn(ctx, wP, 16 * scale);
      ctx.beginPath();
      ctx.arc(pieX, pieY, pieR, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      const ang = (stake / 100) * Math.PI * 2 * wP;
      ctx.beginPath();
      ctx.moveTo(pieX, pieY);
      ctx.arc(pieX, pieY, pieR, -Math.PI / 2, -Math.PI / 2 + Math.max(ang, 0.04));
      ctx.closePath();
      ctx.fillStyle = withAlpha(accent, pulse(t, 1.1, 0.55, 0.88));
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 28 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(formatNumber(lerp(0, stake, wP), '', '%', 1), pieX, pieY + pieR + 28 * scale);
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('13D STAKE OF FLOAT', pieX, pieY + pieR + 50 * scale);
      setFont(ctx, 800, 14 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(truncate(fund, 18), pieX, pieY - pieR - 18 * scale);
      ctx.restore();
    }

    const vP = seg(t, D, 0.7, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      const s = slamScale(vP);
      ctx.translate(w / 2, h * 0.88);
      ctx.scale(s, s);
      ctx.translate(-w / 2, -h * 0.88);
      ctx.textAlign = 'center';
      setFont(ctx, 800, 18 * scale);
      const label = truncate(`DEMAND: ${demand}`, 42);
      drawPill(ctx, label, w / 2, h * 0.88, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.88, vP, accent, scale);
      ctx.restore();
    }
  }
};

export const EnterpriseValueBridge = {
  id: 'enterprise-value-bridge',
  name: 'Enterprise Value Bridge',
  icon: '🌉',
  category: 'Corporate Finance',
  duration: 6,
  defaults: { mcap: 150, debt: 45, cash: 20, accent: '#38bdf8' },
  fields: [
    { key: 'mcap', label: 'Market Cap ($B)', type: 'number' },
    { key: 'debt', label: 'Total Debt ($B)', type: 'number' },
    { key: 'cash', label: 'Cash ($B)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'EV BRIDGE — TRUE ACQUISITION COST', accent, scale, t, D, 'center');

    const mcap = Number(p.mcap || 150);
    const debt = Number(p.debt || 45);
    const cash = Number(p.cash || 20);
    const ev = mcap + debt - cash;
    const maxVal = Math.max(mcap + debt, ev, 1);
    const baseY = h * 0.76;
    const chartH = h * 0.40;
    const colW = w * 0.13;
    const startX = w * 0.10;
    const gap = w * 0.055;
    const yOf = v => baseY - (v / maxVal) * chartH;

    const cols = [
      { label: 'MARKET CAP', val: mcap, from: 0, to: mcap, c: '#22c55e', op: '' },
      { label: 'TOTAL DEBT', val: debt, from: mcap, to: mcap + debt, c: '#f59e0b', op: '+' },
      { label: 'CASH', val: cash, from: mcap + debt, to: ev, c: '#38bdf8', op: '−' },
      { label: 'ENTERPRISE VALUE', val: ev, from: 0, to: ev, c: accent, op: '=' }
    ];

    cols.forEach((col, i) => {
      const delay = 0.10 + i * 0.13;
      const bP = seg(t, D, delay, 0.24, easeOutQuart);
      if (bP <= 0) return;
      const isEV = i === 3;
      const x = startX + i * (colW + gap);
      const yFrom = yOf(col.from);
      const yTo = yOf(col.to);
      const fullH = Math.max(6 * scale, Math.abs(yTo - yFrom));
      const hNow = fullH * bP;
      const barY = yTo < yFrom ? yFrom - hNow : yFrom;
      const slam = isEV ? slamScale(bP) * 1.12 : 1;
      const cxb = x + colW / 2;

      ctx.save();
      ctx.translate(cxb, barY + hNow / 2);
      ctx.scale(slam, slam);
      ctx.translate(-cxb, -(barY + hNow / 2));

      roundRect(ctx, x, barY, colW, hNow, 6 * scale);
      ctx.fillStyle = withAlpha(col.c, isEV ? pulse(t, 0.9, 0.48, 0.72) : 0.52);
      ctx.fill();
      ctx.strokeStyle = col.c;
      ctx.lineWidth = (isEV ? 2.5 : 1.5) * scale;
      ctx.stroke();
      if (isEV) {
        ctx.save();
        ctx.beginPath();
        roundRect(ctx, x, barY, colW, hNow, 6 * scale);
        ctx.clip();
        drawSheen(ctx, x, barY, colW, hNow, t, 0.4);
        ctx.restore();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      setFont(ctx, 900, isEV ? 22 * scale : 18 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(formatNumber(lerp(0, Math.abs(col.val), bP), '$', 'B', 0), cxb, barY - 8 * scale);
      ctx.textBaseline = 'top';
      setFont(ctx, 700, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      const lab = wrapText(ctx, col.label, colW + gap * 0.6);
      ctx.fillText(lab[0] || col.label, cxb, baseY + 10 * scale);
      if (lab[1]) ctx.fillText(lab[1], cxb, baseY + 26 * scale);
      if (col.op) {
        setFont(ctx, 900, 26 * scale);
        ctx.fillStyle = col.c;
        ctx.textBaseline = 'middle';
        ctx.fillText(col.op, x - gap * 0.42, (yFrom + yTo) / 2);
      }
      ctx.restore();

      if (i < 3) {
        const brP = seg(t, D, delay + 0.16, 0.12, easeOutCubic);
        if (brP > 0) {
          const x1 = x + colW;
          const x2 = x + colW + gap;
          const by = yOf(col.to);
          ctx.save();
          ctx.globalAlpha = brP;
          ctx.strokeStyle = withAlpha('#94a3b8', 0.55);
          ctx.lineWidth = 2 * scale;
          ctx.setLineDash([6 * scale, 5 * scale]);
          ctx.beginPath();
          ctx.moveTo(x1, by);
          ctx.lineTo(x1 + (x2 - x1) * brP, by);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }
      }

      if (isEV && bP > 0.65) drawImpactRing(ctx, cxb, barY, (bP - 0.65) / 0.35, accent, scale);
    });

    const vP = seg(t, D, 0.7, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 10 * scale);
      drawPill(ctx, `TRUE COST TO ACQUIRE  ${formatNumber(ev, '$', 'B', 0)}`, w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   16-20: LOGIC & ARGUMENTATION FRAMEWORKS
   ========================================================== */
export const PremisesToConclusionLogic = {
  id: 'premises-to-conclusion-logic',
  name: 'Premises to Conclusion',
  icon: '🧩',
  category: 'Logic Frameworks',
  duration: 6,
  defaults: { premise1: 'Deficits are $2T/year', premise2: 'Foreign buyers are pulling back', conclusion: 'Primary dealers MUST absorb the difference', accent: '#f59e0b' },
  fields: [
    { key: 'premise1', label: 'Premise 1', type: 'text' },
    { key: 'premise2', label: 'Premise 2', type: 'text' },
    { key: 'conclusion', label: 'Conclusion', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'PREMISES → CONCLUSION', accent, scale, t, D, 'center');

    const tall = h > w;
    const premises = [
      { n: '01', text: p.premise1 || 'PREMISE 1', delay: 0.10 },
      { n: '02', text: p.premise2 || 'PREMISE 2', delay: 0.24 }
    ];
    const cardW = tall ? w * 0.80 : w * 0.38;
    const cardH = tall ? h * 0.16 : h * 0.20;
    const cx = w / 2;

    premises.forEach((pr, i) => {
      const pP = seg(t, D, pr.delay, 0.22, easeOutBack);
      if (pP <= 0) return;
      const px = tall ? cx : (i === 0 ? w * 0.27 : w * 0.73);
      const py = tall ? h * 0.30 + i * h * 0.19 : h * 0.38 + drift(t, 2.5 * scale, 0.6, i);

      ctx.save();
      popIn(ctx, pP, 26 * scale);
      ctx.translate(px, py);
      ctx.scale(slamScale(pP), slamScale(pP));
      ctx.translate(-px, -py);
      drawPanel(ctx, px - cardW / 2, py - cardH / 2, cardW, cardH, 10, scale);
      roundRect(ctx, px - cardW / 2, py - cardH / 2, cardW, cardH, 10 * scale);
      ctx.strokeStyle = withAlpha('#38bdf8', 0.55);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, px - cardW / 2, py - cardH / 2, cardW, cardH, 10 * scale);
      ctx.clip();
      drawSheen(ctx, px - cardW / 2, py - cardH / 2, cardW, cardH, t + i * 0.4, 0.3);
      ctx.restore();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 28 * scale);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(pr.n, px - cardW / 2 + 16 * scale, py - cardH / 2 + 28 * scale);
      setFont(ctx, 800, 11 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText('PREMISE', px - cardW / 2 + 16 * scale, py - cardH / 2 + 50 * scale);
      setFont(ctx, 700, 16 * scale);
      ctx.fillStyle = '#e2e8f0';
      const lines = wrapText(ctx, pr.text, cardW - 32 * scale);
      lines.slice(0, 3).forEach((ln, li) => {
        const tx = px - cardW / 2 + 16 * scale;
        const ty = py - 4 * scale + li * 20 * scale;
        if (li === 0) drawMotionBlurText(ctx, ln, tx, ty, pP, '#e2e8f0', 10 * scale);
        ctx.fillText(ln, tx, ty);
      });
      ctx.restore();
    });

    const cP = seg(t, D, 0.48, 0.24, easeOutBack);
    const concY = tall ? h * 0.68 : h * 0.68;
    const concW = w * (tall ? 0.84 : 0.72);
    const concH = h * 0.16;
    if (cP > 0) {
      const p1x = tall ? cx : w * 0.27;
      const p1y = tall ? h * 0.30 + cardH / 2 : h * 0.38 + cardH / 2;
      const p2x = tall ? cx : w * 0.73;
      const p2y = tall ? h * 0.49 + cardH / 2 : h * 0.38 + cardH / 2;
      ctx.save();
      ctx.globalAlpha = cP;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.moveTo(p1x, p1y);
      ctx.lineTo(cx, concY - concH / 2);
      ctx.moveTo(p2x, p2y);
      ctx.lineTo(cx, concY - concH / 2);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      popIn(ctx, cP, 18 * scale);
      ctx.translate(cx, concY);
      ctx.rotate((-0.16 + 0.16 * cP) * (1 - cP));
      ctx.scale(slamScale(cP) * pulse(t, 0.9, 0.985, 1.02), slamScale(cP));
      ctx.translate(-cx, -concY);
      roundRect(ctx, cx - concW / 2, concY - concH / 2, concW, concH, 10 * scale);
      ctx.fillStyle = withAlpha(accent, 0.12);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      ctx.stroke();
      roundRect(ctx, cx - concW / 2 + 8 * scale, concY - concH / 2 + 8 * scale, concW - 16 * scale, concH - 16 * scale, 6 * scale);
      ctx.strokeStyle = withAlpha(accent, 0.55);
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 12 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('THEREFORE', cx, concY - concH / 2 + 22 * scale);
      setFont(ctx, 800, 17 * scale);
      ctx.fillStyle = '#ffffff';
      const clines = wrapText(ctx, p.conclusion || 'CONCLUSION', concW - 36 * scale);
      clines.slice(0, 2).forEach((ln, li) => {
        ctx.fillText(ln, cx, concY + 6 * scale + li * 20 * scale);
      });
      ctx.restore();
    }

    drawImpactRing(ctx, cx, concY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.72, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 8 * scale);
      drawGrowLine(ctx, cx, h * 0.86, w * 0.22, vP, accent, scale, 3);
      drawPill(ctx, 'IF THE PREMISES HOLD, THE CONCLUSION FOLLOWS', cx, h * 0.92, {
        fontSize: 15 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 16 * scale, padY: 6 * scale
      });
      ctx.restore();
    }
  }
};

export const IfThenConditionalCard = {
  id: 'if-then-conditional-card',
  name: 'IF → THEN Conditional',
  icon: '🔀',
  category: 'Logic Frameworks',
  duration: 5,
  defaults: { condition: 'SOFR drifts +15 bps above EFFR', consequence: 'Fed Standing Repo Facility activates', accent: '#38bdf8' },
  fields: [
    { key: 'condition', label: 'IF Condition', type: 'text' },
    { key: 'consequence', label: 'THEN Consequence', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'IF → THEN TRIGGER', accent, scale, t, D, 'center');

    const tall = h > w;
    const ifP = seg(t, D, 0.10, 0.22, easeOutBack);
    const thenP = seg(t, D, 0.42, 0.22, easeOutBack);
    const pipeP = seg(t, D, 0.26, 0.18, easeOutQuart);
    const tokP = seg(t, D, 0.30, 0.28, easeInOutCubic);
    const boxW = tall ? w * 0.78 : w * 0.32;
    const boxH = tall ? h * 0.20 : h * 0.28;
    const ifX = tall ? w / 2 : w * 0.24;
    const ifY = tall ? h * 0.32 : h * 0.50 + drift(t, 2 * scale, 0.55, 0);
    const thenX = tall ? w / 2 : w * 0.76;
    const thenY = tall ? h * 0.70 : h * 0.50 + drift(t, 2 * scale, 0.55, 1);

    if (ifP > 0) {
      ctx.save();
      popIn(ctx, ifP, 20 * scale);
      ctx.translate(ifX, ifY);
      ctx.scale(slamScale(ifP), slamScale(ifP));
      ctx.translate(-ifX, -ifY);
      const dw = boxW * 0.42, dh = boxH * 0.38;
      ctx.beginPath();
      ctx.moveTo(ifX, ifY - boxH / 2 - 8 * scale);
      ctx.lineTo(ifX + dw / 2, ifY - boxH / 2 + dh / 2 - 8 * scale);
      ctx.lineTo(ifX, ifY - boxH / 2 + dh - 8 * scale);
      ctx.lineTo(ifX - dw / 2, ifY - boxH / 2 + dh / 2 - 8 * scale);
      ctx.closePath();
      ctx.fillStyle = withAlpha('#22c55e', 0.85);
      ctx.fill();
      ctx.strokeStyle = '#86efac';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 14 * scale);
      ctx.fillStyle = '#052e16';
      ctx.fillText('IF', ifX, ifY - boxH / 2 + dh / 2 - 8 * scale);

      drawPanel(ctx, ifX - boxW / 2, ifY - boxH / 2 + 28 * scale, boxW, boxH - 20 * scale, 10, scale);
      roundRect(ctx, ifX - boxW / 2, ifY - boxH / 2 + 28 * scale, boxW, boxH - 20 * scale, 10 * scale);
      ctx.strokeStyle = withAlpha('#22c55e', 0.6);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, ifX - boxW / 2, ifY - boxH / 2 + 28 * scale, boxW, boxH - 20 * scale, 10 * scale);
      ctx.clip();
      drawSheen(ctx, ifX - boxW / 2, ifY - boxH / 2 + 28 * scale, boxW, boxH - 20 * scale, t, 0.32);
      ctx.restore();
      setFont(ctx, 700, 15 * scale);
      ctx.fillStyle = '#e2e8f0';
      const ifLines = wrapText(ctx, p.condition || '', boxW - 28 * scale);
      ifLines.slice(0, 3).forEach((ln, li) => {
        const ty = ifY + 8 * scale + li * 20 * scale;
        if (li === 0) drawMotionBlurText(ctx, ln, ifX, ty, ifP, '#e2e8f0', 8 * scale);
        ctx.fillText(ln, ifX, ty);
      });
      ctx.restore();
    }

    const x0 = tall ? ifX : ifX + boxW / 2;
    const y0 = tall ? ifY + boxH / 2 + 16 * scale : ifY;
    const x1 = tall ? thenX : thenX - boxW / 2;
    const y1 = tall ? thenY - boxH / 2 - 8 * scale : thenY;
    if (pipeP > 0) {
      ctx.save();
      ctx.strokeStyle = withAlpha(accent, 0.55);
      ctx.lineWidth = 8 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x0 + (x1 - x0) * pipeP, y0 + (y1 - y0) * pipeP);
      ctx.stroke();
      ctx.strokeStyle = withAlpha('#ffffff', 0.18);
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x0 + (x1 - x0) * pipeP, y0 + (y1 - y0) * pipeP);
      ctx.stroke();
      ctx.restore();
    }

    const tokU = tokP < 1 ? tokP : (0.85 + 0.15 * ((t * 0.6) % 1));
    if (tokP > 0) {
      const tx = x0 + (x1 - x0) * tokU;
      const ty = y0 + (y1 - y0) * tokU;
      ctx.save();
      ctx.shadowColor = accent;
      ctx.shadowBlur = 16 * scale;
      ctx.beginPath();
      ctx.arc(tx, ty, 9 * scale * pulse(t, 1.6, 0.9, 1.15), 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();
    }

    if (thenP > 0) {
      ctx.save();
      popIn(ctx, thenP, 18 * scale);
      ctx.translate(thenX, thenY);
      ctx.scale(slamScale(thenP) * pulse(t, 0.9, 0.985, 1.025), slamScale(thenP));
      ctx.translate(-thenX, -thenY);
      drawPanel(ctx, thenX - boxW / 2, thenY - boxH / 2, boxW, boxH, 10, scale);
      roundRect(ctx, thenX - boxW / 2, thenY - boxH / 2, boxW, boxH, 10 * scale);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.4 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, thenX - boxW / 2, thenY - boxH / 2, boxW, boxH, 10 * scale);
      ctx.clip();
      drawSheen(ctx, thenX - boxW / 2, thenY - boxH / 2, boxW, boxH, t + 0.4, 0.34);
      ctx.restore();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 16 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('THEN', thenX, thenY - boxH / 2 + 22 * scale);
      setFont(ctx, 700, 15 * scale);
      ctx.fillStyle = '#e2e8f0';
      const thLines = wrapText(ctx, p.consequence || '', boxW - 28 * scale);
      thLines.slice(0, 3).forEach((ln, li) => {
        ctx.fillText(ln, thenX, thenY + li * 20 * scale);
      });
      ctx.restore();
    }

    drawImpactRing(ctx, thenX, thenY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.72, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 8 * scale);
      drawGrowLine(ctx, w / 2, h * 0.86, w * 0.2, vP, accent, scale, 3);
      drawPill(ctx, 'CONDITION MET → MECHANISM FIRES', w / 2, h * 0.92, {
        fontSize: 15 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 16 * scale, padY: 6 * scale
      });
      ctx.restore();
    }
  }
};

export const TheThreeRulesList = {
  id: 'the-three-rules-list',
  name: 'The Three Rules List',
  icon: '📋',
  category: 'Logic Frameworks',
  duration: 5,
  defaults: { rules: 'Never fight the Fed\nDuration is a two-way street\nLiquidity is not free', accent: '#f59e0b' },
  fields: [
    { key: 'rules', label: 'Rules (3 lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'THE THREE RULES', accent, scale, t, D, 'center');

    const rules = parseLines(p.rules).slice(0, 3);
    const medalColors = ['#fbbf24', '#cbd5e1', '#d97706'];
    const lineX = w * 0.18;
    const lineP = seg(t, D, 0.12, 0.55, easeOutCubic);
    if (lineP > 0) {
      ctx.save();
      ctx.strokeStyle = withAlpha(accent, 0.35);
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(lineX, h * 0.26);
      ctx.lineTo(lineX, h * 0.26 + h * 0.52 * lineP);
      ctx.stroke();
      ctx.restore();
    }

    let activeIdx = 0;
    rules.forEach((_, i) => {
      if (seg(t, D, 0.12 + i * 0.16, 0.22, easeOutBack) >= 1) activeIdx = i;
    });

    rules.forEach((rule, i) => {
      const delay = 0.12 + i * 0.16;
      const rP = seg(t, D, delay, 0.22, easeOutBack);
      if (rP <= 0) return;
      const y = h * 0.32 + i * h * 0.175;
      const isActive = i === activeIdx;

      ctx.save();
      ctx.translate(lineX, y);
      const sl = slamScale(rP) * (isActive ? pulse(t, 1.2, 0.94, 1.08) : 1);
      ctx.scale(sl, sl);
      ctx.beginPath();
      ctx.arc(0, 0, 22 * scale, 0, Math.PI * 2);
      ctx.fillStyle = medalColors[i % 3];
      ctx.fill();
      ctx.strokeStyle = '#fff7ed';
      ctx.lineWidth = 2.5 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 15 * scale, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha('#78350f', 0.35);
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 18 * scale);
      ctx.fillStyle = '#1c1917';
      ctx.fillText(String(i + 1), 0, 1 * scale);
      ctx.restore();

      ctx.save();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 22 * scale);
      const textX = w * 0.26;
      const slide = (1 - rP) * w * 0.12;
      const lines = wrapText(ctx, rule, w * 0.58);
      lines.forEach((ln, li) => {
        const tx = textX - slide;
        const ty = y + (li - (lines.length - 1) / 2) * 24 * scale;
        drawMotionBlurText(ctx, ln, tx, ty, rP, '#ffffff', 18 * scale);
        ctx.globalAlpha = rP;
        ctx.fillStyle = isActive ? '#ffffff' : '#e2e8f0';
        ctx.fillText(ln, tx, ty);
      });
      const uP = seg(t, D, delay + 0.12, 0.16, easeOutQuart);
      drawGrowLine(ctx, textX + w * 0.22, y + 26 * scale, w * 0.44, uP, isActive ? accent : withAlpha(accent, 0.45), scale, 4);
      if (isActive) {
        roundRect(ctx, w * 0.22, y - h * 0.06, w * 0.64, h * 0.12, 10 * scale);
        ctx.strokeStyle = withAlpha(accent, pulse(t, 1.4, 0.16, 0.48));
        ctx.lineWidth = 1.5 * scale;
        ctx.stroke();
      }
      ctx.restore();
    });

    const vP = seg(t, D, 0.7, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 10 * scale);
      drawPill(ctx, 'BREAK THESE AND THE THESIS DIES', w / 2, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale);
      ctx.restore();
    }
  }
};

export const FourPillarMatrix = {
  id: 'four-pillar-matrix',
  name: 'Four Pillar Matrix',
  icon: '🏛️',
  category: 'Logic Frameworks',
  duration: 6,
  defaults: { pillars: 'Fiscal Deficit\nForeign Selling\nDebt Maturity Wall\nRate Sensitivity', accent: '#38bdf8' },
  fields: [
    { key: 'pillars', label: 'Pillars (4 lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'THE FOUR PILLARS', accent, scale, t, D, 'center');

    const pillars = parseLines(p.pillars).slice(0, 4);
    while (pillars.length < 4) pillars.push('PILLAR');

    const foundY = h * 0.78;
    const foundH = 26 * scale;
    const foundX = w * 0.10;
    const foundW = w * 0.80;
    const colW = foundW / 4;
    const shaftMax = h * 0.36;
    const capitalH = 14 * scale;
    const baseH = 16 * scale;

    const fP = seg(t, D, 0.08, 0.18, easeOutCubic);
    if (fP > 0) {
      ctx.save();
      popIn(ctx, fP, 14 * scale);
      roundRect(ctx, foundX, foundY, foundW * Math.max(fP, 0.2), foundH, 4 * scale);
      ctx.fillStyle = withAlpha(accent, 0.35);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 14 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('THESIS', foundX + foundW / 2, foundY + foundH / 2);
      ctx.restore();
    }

    pillars.forEach((name, i) => {
      const delay = 0.18 + i * 0.10;
      const pP = seg(t, D, delay, 0.28, easeOutBack);
      if (pP <= 0) return;
      const sway = drift(t, 2.2 * scale, 0.85, i * 1.3);
      const px = foundX + colW * (i + 0.5) + sway;
      const shaftH = shaftMax * pP;
      const shaftW = 28 * scale;
      const sy = foundY - baseH - shaftH;

      ctx.save();
      const pedW = colW * 0.70;
      ctx.beginPath();
      ctx.moveTo(px - pedW / 2, foundY);
      ctx.lineTo(px - pedW / 2 + 6 * scale, foundY - baseH);
      ctx.lineTo(px + pedW / 2 - 6 * scale, foundY - baseH);
      ctx.lineTo(px + pedW / 2, foundY);
      ctx.closePath();
      ctx.fillStyle = withAlpha(accent, 0.28);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();

      const sx = px - shaftW / 2;
      roundRect(ctx, sx, sy, shaftW, shaftH, 2 * scale);
      const sg = ctx.createLinearGradient(sx, 0, sx + shaftW, 0);
      sg.addColorStop(0, withAlpha(accent, 0.25));
      sg.addColorStop(0.45, withAlpha('#e2e8f0', 0.55));
      sg.addColorStop(1, withAlpha(accent, 0.3));
      ctx.fillStyle = sg;
      ctx.fill();
      for (let f = 1; f <= 3; f++) {
        ctx.beginPath();
        ctx.moveTo(sx + f * shaftW / 4, sy);
        ctx.lineTo(sx + f * shaftW / 4, sy + shaftH);
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 1 * scale;
        ctx.stroke();
      }

      const capW = shaftW * 1.7;
      roundRect(ctx, px - capW / 2, sy - capitalH, capW, capitalH, 3 * scale);
      ctx.fillStyle = withAlpha(accent, 0.55);
      ctx.fill();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.2 * scale;
      ctx.stroke();
      ctx.fillRect(px - capW / 2 - 4 * scale, sy - capitalH - 5 * scale, capW + 8 * scale, 5 * scale);

      const plaqueW = colW * 0.86;
      const plaqueH = 40 * scale;
      const plaqueY = foundY - baseH - plaqueH * 0.45;
      roundRect(ctx, px - plaqueW / 2, plaqueY, plaqueW, plaqueH, 4 * scale);
      ctx.fillStyle = 'rgba(8,15,30,0.82)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.4);
      ctx.lineWidth = 1 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#e2e8f0';
      const lines = wrapText(ctx, name, plaqueW - 10 * scale);
      const shown = lines.slice(0, 2);
      shown.forEach((ln, li) => {
        ctx.fillText(ln, px, plaqueY + plaqueH / 2 + (li - (shown.length - 1) / 2) * 14 * scale);
      });
      drawSheen(ctx, sx - 4 * scale, sy - capitalH, shaftW + 8 * scale, shaftH + capitalH, t + i * 0.2, 0.25);
      ctx.restore();
    });

    const eP = seg(t, D, 0.58, 0.18, easeOutCubic);
    if (eP > 0) {
      const topY = foundY - baseH - shaftMax - capitalH - 8 * scale;
      ctx.save();
      ctx.globalAlpha = eP;
      const beamW = foundW * 0.92 * eP;
      const beamX = w / 2 - beamW / 2;
      roundRect(ctx, beamX, topY, beamW, 12 * scale, 3 * scale);
      ctx.fillStyle = withAlpha(accent, 0.5);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.restore();
    }

    const vP = seg(t, D, 0.7, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 8 * scale);
      drawPill(ctx, 'FOUR PILLARS HOLD THE THESIS', w / 2, h * 0.92, {
        fontSize: 16 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 16 * scale, padY: 6 * scale
      });
      drawImpactRing(ctx, w / 2, h * 0.92, vP, accent, scale);
      ctx.restore();
    }
  }
};

export const CauseAndEffectSplitCard = {
  id: 'cause-and-effect-split-card',
  name: 'Cause & Effect Split',
  icon: '🎭',
  category: 'Logic Frameworks',
  duration: 5,
  defaults: { cause: 'Government subsidizes fossil fuel production', effect: 'Overinvestment → Oversupply → Price crash → Bankruptcies', accent: '#f59e0b' },
  fields: [
    { key: 'cause', label: 'Cause (Policy)', type: 'text' },
    { key: 'effect', label: 'Effect (Consequence)', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'CAUSE → EFFECT', accent, scale, t, D, 'center');

    const tall = h > w;
    const causeP = seg(t, D, 0.10, 0.22, easeOutBack);
    const arrowP = seg(t, D, 0.28, 0.20, easeOutQuart);
    const effectP = seg(t, D, 0.44, 0.22, easeOutBack);
    const cardW = tall ? w * 0.80 : w * 0.34;
    const cardH = tall ? h * 0.22 : h * 0.36;
    const causeX = tall ? w / 2 : w * 0.24;
    const causeY = tall ? h * 0.34 : h * 0.50 + drift(t, 2.2 * scale, 0.55, 0);
    const effectX = tall ? w / 2 : w * 0.76;
    const effectY = tall ? h * 0.70 : h * 0.50 + drift(t, 2.2 * scale, 0.55, 1);
    const cx = w / 2;

    if (causeP > 0) {
      ctx.save();
      popIn(ctx, causeP, 22 * scale);
      ctx.translate(causeX, causeY);
      ctx.scale(slamScale(causeP), slamScale(causeP));
      ctx.translate(-causeX, -causeY);
      drawPanel(ctx, causeX - cardW / 2, causeY - cardH / 2, cardW, cardH, 12, scale);
      roundRect(ctx, causeX - cardW / 2, causeY - cardH / 2, cardW, cardH, 12 * scale);
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2.2 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, causeX - cardW / 2, causeY - cardH / 2, cardW, cardH, 12 * scale);
      ctx.clip();
      drawSheen(ctx, causeX - cardW / 2, causeY - cardH / 2, cardW, cardH, t, 0.3);
      ctx.restore();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 13 * scale);
      ctx.fillStyle = '#22c55e';
      ctx.fillText('CAUSE', causeX, causeY - cardH / 2 + 22 * scale);
      drawGrowLine(ctx, causeX, causeY - cardH / 2 + 34 * scale, 56 * scale, causeP, '#22c55e', scale, 3);
      setFont(ctx, 700, 16 * scale);
      ctx.fillStyle = '#e2e8f0';
      const cLines = wrapText(ctx, p.cause || '', cardW - 28 * scale);
      cLines.slice(0, 4).forEach((ln, li) => {
        const ty = causeY - 8 * scale + li * 22 * scale;
        if (li === 0) drawMotionBlurText(ctx, ln, causeX, ty, causeP, '#e2e8f0', 8 * scale);
        ctx.fillText(ln, causeX, ty);
      });
      ctx.restore();
    }

    const ax0 = tall ? causeX : causeX + cardW / 2 + 8 * scale;
    const ay0 = tall ? causeY + cardH / 2 + 6 * scale : causeY;
    const ax1 = tall ? effectX : effectX - cardW / 2 - 8 * scale;
    const ay1 = tall ? effectY - cardH / 2 - 6 * scale : effectY;
    if (arrowP > 0) {
      const dx = ax1 - ax0, dy = ay1 - ay0;
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.fillStyle = accent;
      ctx.lineWidth = 5 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ax0, ay0);
      ctx.lineTo(ax0 + dx * arrowP, ay0 + dy * arrowP);
      ctx.stroke();
      if (arrowP > 0.7) {
        const ang = Math.atan2(dy, dx);
        const hx = ax0 + dx * arrowP, hy = ay0 + dy * arrowP;
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(hx - 16 * scale * Math.cos(ang - 0.5), hy - 16 * scale * Math.sin(ang - 0.5));
        ctx.lineTo(hx - 16 * scale * Math.cos(ang + 0.5), hy - 16 * scale * Math.sin(ang + 0.5));
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      for (let i = 0; i < 10; i++) {
        const u = ((t * 0.55 + i / 10) % 1) * arrowP;
        const px = ax0 + dx * u;
        const py = ay0 + dy * u;
        ctx.save();
        ctx.globalAlpha = 0.25 + 0.6 * (1 - Math.abs(u - 0.5) * 2);
        ctx.beginPath();
        ctx.arc(px, py, (2.5 + (i % 3)) * scale, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? accent : '#ffffff';
        ctx.fill();
        ctx.restore();
      }
    }

    if (effectP > 0) {
      ctx.save();
      popIn(ctx, effectP, 20 * scale);
      ctx.translate(effectX, effectY);
      ctx.scale(slamScale(effectP) * pulse(t, 1.05, 0.98, 1.03), slamScale(effectP));
      ctx.translate(-effectX, -effectY);
      drawPanel(ctx, effectX - cardW / 2, effectY - cardH / 2, cardW, cardH, 12, scale);
      roundRect(ctx, effectX - cardW / 2, effectY - cardH / 2, cardW, cardH, 12 * scale);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2.2 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, effectX - cardW / 2, effectY - cardH / 2, cardW, cardH, 12 * scale);
      ctx.clip();
      drawSheen(ctx, effectX - cardW / 2, effectY - cardH / 2, cardW, cardH, t + 0.5, 0.3);
      ctx.restore();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 13 * scale);
      ctx.fillStyle = '#ef4444';
      ctx.fillText('EFFECT', effectX, effectY - cardH / 2 + 22 * scale);
      drawGrowLine(ctx, effectX, effectY - cardH / 2 + 34 * scale, 56 * scale, effectP, '#ef4444', scale, 3);
      setFont(ctx, 700, 16 * scale);
      ctx.fillStyle = '#e2e8f0';
      const eLines = wrapText(ctx, p.effect || '', cardW - 28 * scale);
      eLines.slice(0, 4).forEach((ln, li) => {
        ctx.fillText(ln, effectX, effectY - 8 * scale + li * 22 * scale);
      });
      ctx.restore();
    }

    drawImpactRing(ctx, effectX, effectY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.72, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 8 * scale);
      const s = slamScale(vP);
      ctx.translate(cx, h * 0.92);
      ctx.scale(s, s);
      ctx.translate(-cx, -h * 0.92);
      drawPill(ctx, 'POLICY IN → UNINTENDED OUT', cx, h * 0.92, {
        fontSize: 16 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 16 * scale, padY: 6 * scale
      });
      ctx.restore();
    }
  }
};
