/* ============================================
   markets-investigative.js — Suite E2 (20 templates)
   Advanced Markets & Derivatives (15)
   + Investigative & Leaked Documents (5)
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawGrowLine, drawSheen,
  drawMotionBlurText, easeInCubic, easeOutQuart, hash01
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
   1. ORDER BOOK DEPTH LADDER
   ========================================================== */
export const OrderBookDepthLadder = {
  id: 'order-book-depth-ladder',
  name: 'Order Book Depth Ladder',
  icon: '📊',
  category: 'Markets & Derivatives',
  duration: 6,
  defaults: { price: 4750, spread: 2, wallSize: 850, accent: '#38bdf8' },
  fields: [
    { key: 'price', label: 'Mid Price', type: 'number' },
    { key: 'spread', label: 'Spread (pts)', type: 'number' },
    { key: 'wallSize', label: 'Wall Size (contracts)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'LEVEL 2 ORDER BOOK — LIQUIDITY WALLS', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.52;
    const rows = 6;
    const rowH = h * 0.058;
    const price = Number(p.price || 4750);
    const spread = Number(p.spread || 2);
    const wall = Number(p.wallSize || 850);
    const tick = 1 + 0.04 * Math.sin(t * 7.2);
    const maxBar = w * 0.28;

    for (let i = 0; i < rows; i++) {
      const delay = 0.08 + i * 0.05;
      const rP = seg(t, D, delay, 0.18, easeOutCubic);
      if (rP <= 0) continue;
      const y = cy - 28 * scale - i * rowH;
      const askPrice = price + spread / 2 + i * 1;
      const isWall = i === 3;
      const size = Math.round((200 + Math.sin(i * 2.3 + t * 1.4) * 40) * (isWall ? wall / 200 : 1) * tick);
      const barW = Math.min(maxBar, (size / 1100) * maxBar) * rP;
      const wallPulse = isWall ? pulse(t, 1.6, 0.55, 1) : 1;

      ctx.save();
      ctx.globalAlpha = rP;
      roundRect(ctx, cx - barW, y, barW, rowH * 0.72, 3 * scale);
      ctx.fillStyle = withAlpha('#ef4444', (0.28 + (isWall ? 0.28 * wallPulse : 0)));
      ctx.fill();
      if (isWall) {
        ctx.strokeStyle = withAlpha('#fca5a5', 0.55 * wallPulse);
        ctx.lineWidth = 1.5 * scale;
        ctx.stroke();
      }
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 15 * scale);
      ctx.fillStyle = '#fca5a5';
      ctx.fillText(askPrice.toFixed(1), cx - barW - 10 * scale, y + rowH * 0.36);
      ctx.fillStyle = isWall ? '#ffffff' : '#e2e8f0';
      ctx.textAlign = 'left';
      ctx.fillText(formatNumber(size, '', '', 0), cx + 10 * scale, y + rowH * 0.36);
      ctx.restore();
    }

    for (let i = 0; i < rows; i++) {
      const delay = 0.12 + i * 0.05;
      const rP = seg(t, D, delay, 0.18, easeOutCubic);
      if (rP <= 0) continue;
      const y = cy + 12 * scale + i * rowH;
      const bidPrice = price - spread / 2 - i * 1;
      const size = Math.round((180 + Math.cos(i * 1.7 + t * 1.6) * 36) * tick);
      const barW = Math.min(maxBar, (size / 1100) * maxBar) * rP;

      ctx.save();
      ctx.globalAlpha = rP;
      roundRect(ctx, cx, y, barW, rowH * 0.72, 3 * scale);
      ctx.fillStyle = withAlpha('#22c55e', 0.32);
      ctx.fill();
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 15 * scale);
      ctx.fillStyle = '#4ade80';
      ctx.fillText(bidPrice.toFixed(1), cx - 10 * scale, y + rowH * 0.36);
      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'left';
      ctx.fillText(formatNumber(size, '', '', 0), cx + barW + 10 * scale, y + rowH * 0.36);
      ctx.restore();
    }

    const sP = seg(t, D, 0.48, 0.18, easeOutBack);
    if (sP > 0) {
      ctx.save();
      ctx.globalAlpha = sP;
      const ss = slamScale(sP);
      ctx.translate(cx, cy - 6 * scale);
      ctx.scale(ss, ss);
      ctx.translate(-cx, -(cy - 6 * scale));
      drawPill(ctx, `SPREAD: ${spread} pts`, cx, cy - 6 * scale, {
        fontSize: 15 * scale, bg: 'rgba(255,255,255,0.08)', color: '#94a3b8',
        weight: 700, padX: 12 * scale, padY: 5 * scale
      });
      ctx.restore();
    }

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.82, 1);
      drawPill(ctx, `ICEBERG WALL: ${formatNumber(wall, '', '', 0)} CONTRACTS`, cx, h * 0.91, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, cx, h * 0.91, vP, accent, scale);
    }
  }
};

/* ==========================================================
   2. DARK POOL VOLUME SPLIT
   ========================================================== */
export const DarkPoolVolumeSplit = {
  id: 'dark-pool-volume-split',
  name: 'Dark Pool Volume Split',
  icon: '🌑',
  category: 'Markets & Derivatives',
  duration: 5,
  defaults: { offExchange: 45, accent: '#a78bfa' },
  fields: [
    { key: 'offExchange', label: 'Off-Exchange %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'DARK POOL FLOW — OFF-EXCHANGE TRADING', accent, scale, t, D, 'center');

    const offPct = clamp(Number(p.offExchange || 45), 0, 100);
    const litPct = 100 - offPct;
    const cx = w / 2;
    const waterY = h * 0.50;
    const iceP = seg(t, D, 0.08, 0.24, easeOutCubic);
    const fillP = seg(t, D, 0.18, 0.42, easeOutExpo);
    const shownOff = lerp(0, offPct, fillP);
    const shownLit = lerp(0, litPct, fillP);
    const bob = drift(t, 5 * scale, 0.65, 0.2);
    const portrait = h > w * 1.15;

    ctx.save();
    ctx.globalAlpha = iceP;
    ctx.beginPath();
    ctx.moveTo(0, waterY + bob);
    for (let x = 0; x <= w; x += 6 * scale) {
      const wy = waterY + bob + Math.sin(x * 0.016 + t * 2.1) * 5 * scale + Math.sin(x * 0.038 + t * 1.3) * 2.2 * scale;
      ctx.lineTo(x, wy);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    const sea = ctx.createLinearGradient(0, waterY, 0, h * 0.92);
    sea.addColorStop(0, 'rgba(70, 95, 170, 0.22)');
    sea.addColorStop(1, 'rgba(12, 18, 42, 0.55)');
    ctx.fillStyle = sea;
    ctx.fill();
    ctx.strokeStyle = withAlpha('#7dd3fc', 0.35);
    ctx.lineWidth = 1.5 * scale;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 6 * scale) {
      const wy = waterY + bob + Math.sin(x * 0.016 + t * 2.1) * 5 * scale + Math.sin(x * 0.038 + t * 1.3) * 2.2 * scale;
      if (x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
    }
    ctx.stroke();
    ctx.restore();

    const tipH = 110 * scale;
    const subH = Math.min(h * 0.36, 290 * scale);
    const tipW = 130 * scale;
    const waterW = 210 * scale;
    const subW = (320 + offPct * 1.6) * scale;

    ctx.save();
    popIn(ctx, iceP, 36 * scale);
    ctx.translate(cx, waterY + bob);

    ctx.beginPath();
    ctx.moveTo(-waterW * 0.38, 0);
    ctx.lineTo(waterW * 0.48, 0);
    ctx.lineTo(subW * 0.52, subH * 0.52);
    ctx.lineTo(subW * 0.12, subH);
    ctx.lineTo(-subW * 0.48, subH * 0.82);
    ctx.closePath();
    const ig = ctx.createLinearGradient(0, 0, 0, subH);
    ig.addColorStop(0, withAlpha(accent, 0.62 * Math.max(0.25, fillP)));
    ig.addColorStop(1, withAlpha(accent, 0.16 * Math.max(0.25, fillP)));
    ctx.fillStyle = ig;
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.8);
    ctx.lineWidth = 2.2 * scale;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -tipH);
    ctx.lineTo(tipW * 0.58, 0);
    ctx.lineTo(-tipW * 0.42, 0);
    ctx.closePath();
    const tipG = ctx.createLinearGradient(0, -tipH, 0, 0);
    tipG.addColorStop(0, '#f8fafc');
    tipG.addColorStop(1, '#94a3b8');
    ctx.fillStyle = tipG;
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.restore();

    const tickP = seg(t, D, 0.2, 0.2, easeOutCubic);
    if (tickP > 0) {
      for (let i = 0; i < 22; i++) {
        const seed = i * 13.9;
        const isDark = i < 13;
        const u = (t * (isDark ? 0.28 : 0.42) + hash01(seed)) % 1;
        const spreadX = (hash01(seed + 2) - 0.5) * (isDark ? subW * 0.85 : tipW * 1.6);
        const x = cx + spreadX + drift(t, 6 * scale, 1.1, seed);
        const y0 = isDark ? waterY + 14 * scale : waterY - tipH - 28 * scale;
        const y1 = isDark ? waterY + subH * 0.88 : waterY - 4 * scale;
        const y = lerp(y0, y1, u) + bob * (isDark ? 0.4 : 1);
        const fade = Math.min(u / 0.08, (1 - u) / 0.12, 1) * tickP;
        ctx.save();
        ctx.globalAlpha = fade * 0.9;
        ctx.fillStyle = isDark ? accent : '#4ade80';
        roundRect(ctx, x - 7 * scale, y, 14 * scale, 3 * scale, 1 * scale);
        ctx.fill();
        ctx.restore();
      }
    }

    const nP = seg(t, D, 0.28, 0.38, easeOutExpo);
    const statX = portrait ? cx : w * 0.82;
    const statY = portrait ? h * 0.78 : h * 0.36;
    ctx.save();
    ctx.globalAlpha = Math.min(1, nP * 1.2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('LIT', statX - (portrait ? 70 : 0) * scale, statY);
    ctx.fillText('DARK', statX + (portrait ? 70 : 0) * scale, portrait ? statY : statY + 78 * scale);
    setFont(ctx, 900, 42 * scale);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(`${shownLit.toFixed(0)}%`, portrait ? statX - 70 * scale : statX, statY + 44 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale * pulse(t, 0.9, 0.5, 1);
    ctx.fillText(`${shownOff.toFixed(0)}%`, portrait ? statX + 70 * scale : statX, portrait ? statY + 44 * scale : statY + 122 * scale);
    ctx.shadowBlur = 0;
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'NEARLY HALF OF EQUITY VOLUME IS INVISIBLE', cx, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, cx, waterY + subH * 0.45 + bob, vP, accent, scale);
    }
  }
};

/* ==========================================================
   3. GAMMA SQUEEZE ACCELERATOR
   ========================================================== */
export const GammaSqueezeAccelerator = {
  id: 'gamma-squeeze-accelerator',
  name: 'Gamma Squeeze Accelerator',
  icon: '🚀',
  category: 'Markets & Derivatives',
  duration: 6,
  defaults: { strike: 180, delta: 0.65, accent: '#22c55e' },
  fields: [
    { key: 'strike', label: 'Strike Price', type: 'number' },
    { key: 'delta', label: 'Dealer Delta', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'GAMMA SQUEEZE — DEALER HEDGING LOOP', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.52;
    const R = Math.min(w, h) * 0.22;

    const nodes = [
      { label: 'RETAIL BUYS\nCALLS', ang: 0 },
      { label: 'DEALERS SHORT\nGAMMA', ang: Math.PI / 2 },
      { label: 'DEALERS BUY\nSTOCK TO HEDGE', ang: Math.PI },
      { label: 'PRICE RISES\nMORE CALLS ITM', ang: Math.PI * 1.5 }
    ];

    const trP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = trP * 0.3;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3 * scale;
    ctx.setLineDash([8 * scale, 6 * scale]);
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
      ctx.arc(nx, ny, 38 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15,23,42,0.9)';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5 * scale;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#ffffff';
      const lines = n.label.split('\n');
      lines.forEach((ln, li) => ctx.fillText(ln, nx, ny - 6 * scale + li * 15 * scale));
      ctx.restore();
    });

    // Accelerating pulse
    const speed = 0.5 + t * 0.2;
    const pulseAng = (t * speed) % (Math.PI * 2);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx + Math.cos(pulseAng) * R, cy + Math.sin(pulseAng) * R, 8 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 15 * scale;
    ctx.fill();
    ctx.restore();

    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `🚀 PARABOLIC FEEDBACK — STRIKE $${p.strike}`, cx, h * 0.92, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   4. SHORT INTEREST FLOAT TANK
   ========================================================== */
export const ShortInterestFloatTank = {
  id: 'short-interest-float-tank',
  name: 'Short Interest Float Tank',
  icon: '📉',
  category: 'Markets & Derivatives',
  duration: 5,
  defaults: { shortPct: 28, borrowFee: 45, squeezeTrigger: 35, accent: '#ef4444' },
  fields: [
    { key: 'shortPct', label: 'Short % of Float', type: 'number' },
    { key: 'borrowFee', label: 'Borrow Fee %', type: 'number' },
    { key: 'squeezeTrigger', label: 'Squeeze Trigger %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SHORT INTEREST — SQUEEZE PRESSURE TANK', accent, scale, t, D, 'center');

    const shortPct = clamp(Number(p.shortPct || 28), 0, 60);
    const trigger = Number(p.squeezeTrigger || 35);
    const fee = Number(p.borrowFee || 45);
    const danger = shortPct >= trigger;
    const portrait = h > w * 1.15;
    const tankW = Math.min(w * 0.26, 240 * scale);
    const tankH = h * 0.42;
    const cx = portrait ? w * 0.32 : w * 0.30;
    const cy = h * 0.54;
    const tP = seg(t, D, 0.08, 0.22, easeOutCubic);
    const fillP = seg(t, D, 0.16, 0.48, easeOutQuart);
    const shown = lerp(0, shortPct, fillP);
    const fillFrac = (shown / 60);
    const slosh = Math.sin(t * 3.4) * 5 * scale;
    const surfaceY = cy + tankH / 2 - 6 * scale - tankH * fillFrac;

    ctx.save();
    popIn(ctx, tP, 28 * scale);
    const tx = cx - tankW / 2, ty = cy - tankH / 2;
    roundRect(ctx, tx, ty, tankW, tankH, 14 * scale);
    ctx.fillStyle = 'rgba(8, 14, 28, 0.55)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(226,232,240,0.38)';
    ctx.lineWidth = 3.5 * scale;
    ctx.stroke();

    ctx.save();
    roundRect(ctx, tx + 5 * scale, ty + 5 * scale, tankW - 10 * scale, tankH - 10 * scale, 10 * scale);
    ctx.clip();
    const fillH = tankH * fillFrac;
    ctx.beginPath();
    ctx.moveTo(tx, cy + tankH / 2);
    ctx.lineTo(tx, surfaceY);
    for (let x = 0; x <= tankW; x += 6 * scale) {
      ctx.lineTo(tx + x, surfaceY + Math.sin(x * 0.08 + t * 4.2) * 4 * scale + slosh * 0.3);
    }
    ctx.lineTo(tx + tankW, cy + tankH / 2);
    ctx.closePath();
    const lg = ctx.createLinearGradient(0, surfaceY, 0, cy + tankH / 2);
    lg.addColorStop(0, withAlpha(danger ? accent : '#f59e0b', 0.85));
    lg.addColorStop(1, withAlpha(accent, 0.28));
    ctx.fillStyle = lg;
    ctx.fill();
    for (let i = 0; i < 12; i++) {
      const u = (t * 0.35 + hash01(i * 4.1)) % 1;
      const bx = tx + 16 * scale + hash01(i * 9.2) * (tankW - 32 * scale);
      const by = lerp(cy + tankH / 2 - 10 * scale, surfaceY + 8 * scale, u);
      ctx.globalAlpha = (1 - u) * 0.55 * fillP;
      ctx.beginPath();
      ctx.arc(bx, by, (2 + hash01(i) * 3) * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#fecaca';
      ctx.fill();
    }
    ctx.restore();

    const trigY = cy + tankH / 2 - tankH * (trigger / 60);
    ctx.setLineDash([7 * scale, 5 * scale]);
    ctx.strokeStyle = withAlpha('#ffffff', pulse(t, 1.4, 0.45, 1));
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(tx - 18 * scale, trigY);
    ctx.lineTo(tx + tankW + 18 * scale, trigY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 13 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`SQUEEZE ${trigger}%`, tx + tankW + 24 * scale, trigY);

    roundRect(ctx, tx - 10 * scale, ty - 16 * scale, tankW + 20 * scale, 14 * scale, 4 * scale);
    ctx.fillStyle = '#334155';
    ctx.fill();
    ctx.restore();

    const gP = seg(t, D, 0.22, 0.2, easeOutBack);
    const gx = portrait ? w * 0.78 : w * 0.62;
    const gy = portrait ? h * 0.42 : h * 0.40;
    if (gP > 0) {
      ctx.save();
      ctx.globalAlpha = gP;
      ctx.translate(gx, gy);
      ctx.beginPath();
      ctx.arc(0, 0, 48 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15,23,42,0.9)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 6 * scale;
      ctx.stroke();
      const ang = lerp(-Math.PI * 0.75, Math.PI * 0.75, clamp(shown / 60, 0, 1)) + drift(t, 0.06, 2.4);
      ctx.beginPath();
      ctx.arc(0, 0, 48 * scale, -Math.PI * 0.75, ang);
      ctx.strokeStyle = danger ? accent : '#f59e0b';
      ctx.lineWidth = 6 * scale;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(36 * scale, 0);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5 * scale;
      ctx.stroke();
      ctx.restore();
    }

    const sP = seg(t, D, 0.36, 0.32, easeOutExpo);
    const sx = portrait ? w * 0.72 : w * 0.72;
    const sy = portrait ? h * 0.62 : h * 0.58;
    ctx.save();
    ctx.globalAlpha = Math.min(1, sP * 1.15);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('SHORT % OF FLOAT', sx, sy - 8 * scale);
    setFont(ctx, 900, 56 * scale);
    ctx.fillStyle = danger ? accent : '#f59e0b';
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 14 * scale * pulse(t, 1.1, 0.4, 1);
    const shortLabel = `${shown.toFixed(1)}%`;
    drawMotionBlurText(ctx, shortLabel, sx, sy + 50 * scale, sP, ctx.fillStyle, 14 * scale);
    ctx.fillText(shortLabel, sx, sy + 50 * scale);
    ctx.shadowBlur = 0;
    setFont(ctx, 800, 22 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText(`BORROW ${lerp(0, fee, sP).toFixed(0)}%`, sx, sy + 86 * scale);
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      const msg = danger ? 'SQUEEZE CONDITIONS MET' : 'PRESSURE BUILDING';
      drawPill(ctx, msg, w / 2, h * 0.92, {
        fontSize: 18 * scale,
        bg: withAlpha(danger ? '#ef4444' : '#f59e0b', 0.16),
        color: danger ? '#ef4444' : '#f59e0b',
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, cx, surfaceY, vP, accent, scale);
    }
  }
};

/* ==========================================================
   5. YIELD CURVE MORPHER
   ========================================================== */
export const YieldCurveMorpher = {
  id: 'yield-curve-morpher',
  name: 'Yield Curve Morpher',
  icon: '📈',
  category: 'Markets & Derivatives',
  duration: 6,
  defaults: { phase: 3, accent: '#ef4444' },
  fields: [
    { key: 'phase', label: 'Phase (1=Normal, 2=Flat, 3=Inverted, 4=Steep)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'US TREASURY YIELD CURVE — MORPHING', accent, scale, t, D, 'center');

    const phase = clamp(Math.round(Number(p.phase || 3)), 1, 4);
    const labels = ['NORMAL', 'FLATTENING', 'INVERTED', 'STEEPENING'];
    const fromPhase = phase === 1 ? 3 : 1;
    const startX = w * 0.14, endX = w * 0.86;
    const baseY = h * 0.72, topY = h * 0.30;
    const maturities = ['3M', '2Y', '5Y', '10Y', '30Y'];
    const morphP = seg(t, D, 0.10, 0.58, easeInOutCubic);
    const aP = seg(t, D, 0.06, 0.16, easeOutCubic);

    const getYield = (u, ph) => {
      if (ph === 1) return 0.28 + u * 0.42;
      if (ph === 2) return 0.42 + u * 0.10;
      if (ph === 3) return 0.58 - u * 0.34;
      return 0.18 + u * 0.78;
    };

    ctx.save();
    ctx.globalAlpha = aP;
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5 * scale;
    ctx.beginPath();
    ctx.moveTo(startX, baseY);
    ctx.lineTo(endX, baseY);
    ctx.moveTo(startX, baseY);
    ctx.lineTo(startX, topY);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 14 * scale);
    ctx.fillStyle = '#64748b';
    maturities.forEach((m, i) => {
      const x = startX + (endX - startX) * (i / 4);
      ctx.fillText(m, x, baseY + 22 * scale);
      ctx.beginPath();
      ctx.moveTo(x, baseY);
      ctx.lineTo(x, baseY + 6 * scale);
      ctx.stroke();
    });
    ctx.save();
    ctx.translate(startX - 16 * scale, (baseY + topY) / 2);
    ctx.rotate(-Math.PI / 2);
    setFont(ctx, 700, 12 * scale);
    ctx.fillText('YIELD', 0, 0);
    ctx.restore();
    ctx.restore();

    const live = 1 + 0.012 * Math.sin(t * 1.7);
    const pts = [], ghost = [];
    for (let i = 0; i <= 32; i++) {
      const u = i / 32;
      const from = getYield(u, fromPhase);
      const to = getYield(u, phase);
      const val = lerp(from, to, morphP) * live;
      const x = startX + u * (endX - startX);
      pts.push({ x, y: baseY - val * (baseY - topY), u, val });
      ghost.push({ x, y: baseY - from * (baseY - topY) * 0.92 });
    }

    ctx.save();
    ctx.globalAlpha = aP * 0.35 * (1 - morphP * 0.6);
    ctx.beginPath();
    ctx.setLineDash([6 * scale, 6 * scale]);
    ctx.moveTo(ghost[0].x, ghost[0].y);
    ghost.forEach(pt => ctx.lineTo(pt.x, pt.y));
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const curveCol = phase === 3 ? '#ef4444' : phase === 4 ? '#22c55e' : phase === 2 ? '#f59e0b' : '#38bdf8';
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    pts.forEach(pt => ctx.lineTo(pt.x, pt.y));
    ctx.strokeStyle = curveCol;
    ctx.lineWidth = 5 * scale;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = curveCol;
    ctx.shadowBlur = 12 * scale * pulse(t, 0.8, 0.4, 1);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();

    const keyIdx = [0, 8, 16, 24, 32];
    keyIdx.forEach((ki, n) => {
      const dP = seg(t, D, 0.18 + n * 0.05, 0.16, easeOutBack);
      if (dP <= 0) return;
      const pt = pts[ki];
      ctx.save();
      ctx.globalAlpha = dP;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 6 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = curveCol;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#e2e8f0';
      const yld = (1.6 + pt.val * 4.2).toFixed(2);
      ctx.fillText(`${yld}%`, pt.x, pt.y - 14 * scale);
      ctx.restore();
    });

    const trav = (t * 0.22) % 1;
    const ti = Math.min(pts.length - 2, Math.floor(trav * (pts.length - 1)));
    const tf = trav * (pts.length - 1) - ti;
    const px = lerp(pts[ti].x, pts[ti + 1].x, tf);
    const py = lerp(pts[ti].y, pts[ti + 1].y, tf);
    ctx.save();
    ctx.globalAlpha = aP;
    ctx.beginPath();
    ctx.arc(px, py, 5 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = curveCol;
    ctx.shadowBlur = 14 * scale;
    ctx.fill();
    ctx.restore();

    const twoTen = (pts[24].val - pts[8].val) * 100;
    const sP = seg(t, D, 0.42, 0.22, easeOutExpo);
    ctx.save();
    ctx.globalAlpha = sP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('2s10s SPREAD', startX + 8 * scale, topY + 8 * scale);
    setFont(ctx, 900, 28 * scale);
    ctx.fillStyle = twoTen < 0 ? '#ef4444' : '#22c55e';
    ctx.fillText(`${twoTen >= 0 ? '+' : ''}${twoTen.toFixed(0)} bp`, startX + 8 * scale, topY + 40 * scale);
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `PHASE ${phase}: ${labels[phase - 1]}`, w / 2, h * 0.91, {
        fontSize: 20 * scale, bg: withAlpha(curveCol, 0.16), color: curveCol,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, pts[24].x, pts[24].y, vP, curveCol, scale);
    }
  }
};

/* ==========================================================
   6. TRI-PARTY REPO CLEARING
   ========================================================== */
export const TriPartyRepoClearing = {
  id: 'tri-party-repo-clearing',
  name: 'Tri-Party Repo Clearing',
  icon: '🔺',
  category: 'Markets & Derivatives',
  duration: 6,
  defaults: { volume: 1200, accent: '#f59e0b' },
  fields: [
    { key: 'volume', label: 'Overnight Volume ($B)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'TRI-PARTY REPO — OVERNIGHT CLEARING', accent, scale, t, D, 'center');

    const nodes = [
      { x: w * 0.22, y: h * 0.38, label: 'CASH LENDER', sub: 'Money Mkt Fund', c: '#22c55e' },
      { x: w * 0.78, y: h * 0.38, label: 'COLLATERAL', sub: 'Dealer Bank', c: '#38bdf8' },
      { x: w * 0.50, y: h * 0.68, label: 'CLEARING AGENT', sub: 'BNY / JPM', c: accent }
    ];
    const R = 54 * scale;

    nodes.forEach((n, i) => {
      const nP = seg(t, D, 0.08 + i * 0.08, 0.18, easeOutBack);
      if (nP <= 0) return;
      ctx.save();
      ctx.globalAlpha = nP;
      ctx.translate(n.x, n.y + drift(t, 3 * scale, 0.7, i));
      ctx.scale(slamScale(nP), slamScale(nP));
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(n.c, 0.14);
      ctx.fill();
      ctx.strokeStyle = n.c;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(n.label, 0, -8 * scale);
      setFont(ctx, 600, 11 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(n.sub, 0, 10 * scale);
      ctx.restore();
    });

    const fP = seg(t, D, 0.28, 0.22, easeOutCubic);
    if (fP > 0) {
      ctx.save();
      ctx.globalAlpha = fP * 0.7;
      ctx.strokeStyle = withAlpha(accent, 0.45);
      ctx.lineWidth = 2 * scale;
      ctx.setLineDash([7 * scale, 5 * scale]);
      [[0, 2], [1, 2], [0, 1]].forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(nodes[a].x, nodes[a].y);
        ctx.lineTo(nodes[b].x, nodes[b].y);
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.restore();

      for (let i = 0; i < 6; i++) {
        const edge = i % 3;
        const pairs = [[0, 2], [1, 2], [0, 1]];
        const [a, b] = pairs[edge];
        const u = (t * 0.32 + i / 6) % 1;
        const x = lerp(nodes[a].x, nodes[b].x, u);
        const y = lerp(nodes[a].y, nodes[b].y, u);
        ctx.save();
        ctx.globalAlpha = Math.min(u / 0.08, (1 - u) / 0.08, 1) * fP;
        ctx.beginPath();
        ctx.arc(x, y, 5 * scale, 0, Math.PI * 2);
        ctx.fillStyle = edge === 0 ? '#22c55e' : edge === 1 ? '#38bdf8' : accent;
        ctx.fill();
        ctx.restore();
      }
    }

    const nP = seg(t, D, 0.38, 0.36, easeOutExpo);
    const vol = Number(p.volume || 1200);
    ctx.save();
    ctx.globalAlpha = nP;
    ctx.textAlign = 'center';
    setFont(ctx, 900, 36 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(`$${lerp(0, vol, nP).toFixed(0)}B`, w / 2, h * 0.28);
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `$${formatNumber(vol, '', '', 0)}B SETTLED OVERNIGHT`, w / 2, h * 0.90, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, nodes[2].x, nodes[2].y, vP, accent, scale);
    }
  }
};

/* ==========================================================
   7. REPO HAIRCUT DISCOUNT
   ========================================================== */
export const RepoHaircutDiscount = {
  id: 'repo-haircut-discount',
  name: 'Repo Haircut Discount',
  icon: '✂️',
  category: 'Markets & Derivatives',
  duration: 5,
  defaults: { par: 100, haircut: 5, accent: '#ef4444' },
  fields: [
    { key: 'par', label: 'Bond Par Value ($)', type: 'number' },
    { key: 'haircut', label: 'Haircut %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'REPO HAIRCUT — COLLATERAL DISCOUNT', accent, scale, t, D, 'center');

    const par = Number(p.par || 100);
    const hc = clamp(Number(p.haircut || 5), 1, 40);
    const effective = par * (1 - hc / 100);
    const cx = w / 2;
    const stackX = w * 0.32;
    const stackY = h * 0.70;
    const bondW = Math.min(w * 0.28, 280 * scale);
    const bondH = 28 * scale;
    const nBonds = 8;
    const cutCount = Math.max(1, Math.round(nBonds * (hc / 100) * 2.2));
    const sP = seg(t, D, 0.08, 0.22, easeOutCubic);
    const cutP = seg(t, D, 0.38, 0.22, easeInCubic);
    const fallP = seg(t, D, 0.52, 0.28, easeInCubic);

    for (let i = 0; i < nBonds; i++) {
      const bP = seg(t, D, 0.08 + i * 0.035, 0.16, easeOutBack);
      if (bP <= 0) continue;
      const isCut = i >= nBonds - cutCount;
      const y = stackY - i * (bondH + 4 * scale);
      let x = stackX + drift(t, 1.5 * scale, 0.8, i);
      let rot = 0;
      let alpha = bP;
      if (isCut && cutP > 0.55) {
        const f = (fallP - (i - (nBonds - cutCount)) * 0.08);
        const ff = clamp(f, 0, 1);
        x += ff * 90 * scale;
        rot = ff * 0.55;
        alpha *= 1 - ff * 0.35;
      }
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(rot);
      const ss = slamScale(Math.min(1, bP * 1.2));
      ctx.scale(ss, ss);
      roundRect(ctx, -bondW / 2, -bondH / 2, bondW, bondH, 4 * scale);
      ctx.fillStyle = isCut && cutP > 0.3 ? withAlpha(accent, 0.55) : withAlpha('#22c55e', 0.38);
      ctx.fill();
      ctx.strokeStyle = isCut && cutP > 0.3 ? accent : '#4ade80';
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.strokeStyle = withAlpha('#ffffff', 0.18);
      roundRect(ctx, -bondW / 2 + 6 * scale, -bondH / 2 + 5 * scale, bondW - 12 * scale, bondH - 10 * scale, 2 * scale);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(`PAR $${par}`, 0, 0);
      ctx.restore();
    }

    const scP = seg(t, D, 0.32, 0.28, easeOutQuart);
    if (scP > 0) {
      const cutY = stackY - (nBonds - cutCount - 0.5) * (bondH + 4 * scale);
      const open = lerp(0.55, 0.08, cutP);
      const sx = stackX + lerp(-40, 10, scP) * scale;
      ctx.save();
      ctx.globalAlpha = scP;
      ctx.translate(sx + bondW * 0.42, cutY);
      ctx.rotate(-0.15 + drift(t, 0.03, 1.2));
      const drawBlade = (ang) => {
        ctx.save();
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.moveTo(-8 * scale, 0);
        ctx.lineTo(70 * scale, -10 * scale);
        ctx.lineTo(74 * scale, 0);
        ctx.lineTo(70 * scale, 10 * scale);
        ctx.closePath();
        ctx.fillStyle = '#cbd5e1';
        ctx.fill();
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.2 * scale;
        ctx.stroke();
        ctx.restore();
      };
      drawBlade(-open);
      drawBlade(open);
      ctx.beginPath();
      ctx.arc(0, 0, 10 * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-6 * scale, 8 * scale);
      ctx.lineTo(-28 * scale, 36 * scale);
      ctx.lineTo(-14 * scale, 40 * scale);
      ctx.lineTo(4 * scale, 10 * scale);
      ctx.closePath();
      ctx.moveTo(-6 * scale, -8 * scale);
      ctx.lineTo(-28 * scale, -36 * scale);
      ctx.lineTo(-14 * scale, -40 * scale);
      ctx.lineTo(4 * scale, -10 * scale);
      ctx.closePath();
      ctx.fillStyle = '#334155';
      ctx.fill();
      ctx.restore();
      if (cutP > 0.4) {
        ctx.save();
        ctx.globalAlpha = (1 - fallP) * 0.85;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.moveTo(stackX - bondW / 2 - 8 * scale, cutY);
        ctx.lineTo(stackX + bondW / 2 + 80 * scale, cutY);
        ctx.stroke();
        ctx.restore();
      }
    }

    const nP = seg(t, D, 0.40, 0.36, easeOutExpo);
    const nx = w * 0.72;
    ctx.save();
    ctx.globalAlpha = Math.min(1, nP * 1.15);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('HAIRCUT', nx, h * 0.36);
    setFont(ctx, 900, 52 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(`${lerp(0, hc, nP).toFixed(1)}%`, nx, h * 0.44);
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('BORROWING CAPACITY', nx, h * 0.54);
    setFont(ctx, 900, 36 * scale);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`$${lerp(0, effective, nP).toFixed(0)}`, nx, h * 0.62);
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `${hc}% HAIRCUT REDUCES LEVERAGE IN PANIC`, w / 2, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, stackX, stackY - (nBonds - cutCount) * (bondH + 4 * scale), vP, accent, scale);
    }
  }
};

/* ==========================================================
   8. VIX TERM STRUCTURE
   ========================================================== */
export const VixTermStructure = {
  id: 'vix-term-structure',
  name: 'VIX Term Structure',
  icon: '📊',
  category: 'Markets & Derivatives',
  duration: 5,
  defaults: { mode: 1, accent: '#ef4444' },
  fields: [
    { key: 'mode', label: 'Mode (1=Contango, 2=Backwardation)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const mode = Math.round(Number(p.mode || 1)) === 2 ? 2 : 1;
    const contango = mode === 1;
    drawHeading(ctx, w, h, contango ? 'VIX FUTURES — CONTANGO (COMPLACENCY)' : 'VIX FUTURES — BACKWARDATION (PANIC)', accent, scale, t, D, 'center');

    const startX = w * 0.12, endX = w * 0.88;
    const baseY = h * 0.70, topY = h * 0.30;
    const months = ['SPOT', 'M1', 'M2', 'M3', 'M4', 'M5'];
    const flipP = seg(t, D, 0.12, 0.52, easeInOutCubic);
    const aP = seg(t, D, 0.06, 0.16, easeOutCubic);

    const yAt = (u, m) => {
      if (m === 1) return 0.18 + u * 0.52;
      return 0.68 - u * 0.48;
    };

    ctx.save();
    ctx.globalAlpha = aP;
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5 * scale;
    ctx.beginPath();
    ctx.moveTo(startX, baseY); ctx.lineTo(endX, baseY);
    ctx.moveTo(startX, baseY); ctx.lineTo(startX, topY);
    ctx.stroke();
    ctx.restore();

    const pts = [];
    for (let i = 0; i <= 28; i++) {
      const u = i / 28;
      const from = yAt(u, contango ? 2 : 1);
      const to = yAt(u, mode);
      const val = lerp(from, to, flipP) + drift(t, 0.012, 1.3, u * 4);
      pts.push({ x: startX + u * (endX - startX), y: baseY - val * (baseY - topY), u });
    }

    ctx.save();
    ctx.globalAlpha = aP * 0.28 * (1 - flipP * 0.7);
    ctx.setLineDash([5 * scale, 5 * scale]);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, baseY - yAt(0, contango ? 2 : 1) * (baseY - topY));
    for (let i = 0; i <= 28; i++) {
      const u = i / 28;
      ctx.lineTo(startX + u * (endX - startX), baseY - yAt(u, contango ? 2 : 1) * (baseY - topY));
    }
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const col = contango ? '#22c55e' : '#ef4444';
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    pts.forEach(pt => ctx.lineTo(pt.x, pt.y));
    ctx.strokeStyle = col;
    ctx.lineWidth = 4.5 * scale;
    ctx.lineCap = 'round';
    ctx.shadowColor = col;
    ctx.shadowBlur = 10 * scale * pulse(t, 0.9, 0.4, 1);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();

    months.forEach((m, i) => {
      const dP = seg(t, D, 0.14 + i * 0.05, 0.16, easeOutBack);
      if (dP <= 0) return;
      const u = i / 5;
      const x = startX + u * (endX - startX);
      const val = lerp(yAt(u, contango ? 2 : 1), yAt(u, mode), flipP);
      const y = baseY - val * (baseY - topY);
      const vix = (12 + val * 28).toFixed(1);
      ctx.save();
      ctx.globalAlpha = dP;
      ctx.translate(x, y);
      ctx.scale(slamScale(dP), slamScale(dP));
      roundRect(ctx, -28 * scale, -16 * scale, 56 * scale, 32 * scale, 5 * scale);
      ctx.fillStyle = 'rgba(15,23,42,0.92)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(col, 0.55 + 0.25 * pulse(t, 1.2, 0.4, 1));
      ctx.lineWidth = 1.6 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(vix, 0, 0);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = dP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(m, x, baseY + 24 * scale);
      ctx.restore();
    });

    const trav = (t * 0.2) % 1;
    const ti = Math.min(pts.length - 2, Math.floor(trav * (pts.length - 1)));
    const tf = trav * (pts.length - 1) - ti;
    ctx.save();
    ctx.globalAlpha = aP;
    ctx.beginPath();
    ctx.arc(lerp(pts[ti].x, pts[ti + 1].x, tf), lerp(pts[ti].y, pts[ti + 1].y, tf), 5 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = col;
    ctx.shadowBlur = 12 * scale;
    ctx.fill();
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, contango ? 'CONTANGO — MARKET COMPLACENT' : 'BACKWARDATION — PANIC PRICED', w / 2, h * 0.91, {
        fontSize: 18 * scale, bg: withAlpha(col, 0.16), color: col,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, pts[0].x, pts[0].y, vP, col, scale);
    }
  }
};

/* ==========================================================
   9. CROSS-ASSET CORRELATION MATRIX
   ========================================================== */
export const CrossAssetCorrelationMatrix = {
  id: 'cross-asset-correlation-matrix',
  name: 'Cross-Asset Correlation Matrix',
  icon: '🔥',
  category: 'Markets & Derivatives',
  duration: 6,
  defaults: { accent: '#f59e0b' },
  fields: [
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'CROSS-ASSET CORRELATION — HEATMAP', accent, scale, t, D, 'center');

    const assets = ['S&P', 'GOLD', '10Y', 'BTC', 'OIL'];
    const corr = [
      [1, -0.2, -0.5, 0.4, 0.3],
      [-0.2, 1, 0.3, 0.1, -0.1],
      [-0.5, 0.3, 1, -0.3, -0.2],
      [0.4, 0.1, -0.3, 1, 0.2],
      [0.3, -0.1, -0.2, 0.2, 1]
    ];
    const n = assets.length;
    const cell = Math.min(w * 0.13, h * 0.09, 92 * scale);
    const gridW = n * cell;
    const startX = w / 2 - gridW / 2 + 10 * scale;
    const startY = h * 0.30;

    assets.forEach((a, i) => {
      const lP = seg(t, D, 0.08 + i * 0.04, 0.14, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = lP;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(a, startX - 8 * scale, startY + i * cell + cell / 2);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(a, startX + i * cell + cell / 2, startY - 10 * scale);
      ctx.restore();
    });

    let hot = { i: 0, j: 2, v: -0.5 };
    assets.forEach((_, i) => {
      assets.forEach((_, j) => {
        const delay = 0.10 + (i + j) * 0.035;
        const cP = seg(t, D, delay, 0.18, easeOutBack);
        if (cP <= 0) return;
        const x = startX + j * cell;
        const y = startY + i * cell;
        const val = corr[i][j];
        const shown = lerp(0, val, cP);
        const diag = i === j;
        const pulseA = diag ? pulse(t, 1.35, 0.55, 1) : 1;
        const mag = Math.abs(val);
        const fill = val >= 0
          ? `rgba(34,197,94,${0.18 + mag * 0.55 * pulseA})`
          : `rgba(239,68,68,${0.18 + mag * 0.55})`;
        ctx.save();
        ctx.globalAlpha = Math.min(1, cP * 1.1);
        ctx.translate(x + cell / 2, y + cell / 2);
        const ss = slamScale(cP) * (diag ? 0.96 + 0.04 * pulseA : 1);
        ctx.scale(ss, ss);
        roundRect(ctx, -cell / 2 + 3 * scale, -cell / 2 + 3 * scale, cell - 6 * scale, cell - 6 * scale, 6 * scale);
        ctx.fillStyle = fill;
        ctx.fill();
        if (diag) {
          ctx.strokeStyle = withAlpha('#fde68a', 0.55 * pulseA);
          ctx.lineWidth = 1.8 * scale;
          ctx.stroke();
        }
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, 14 * scale);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(shown.toFixed(1), 0, 0);
        ctx.restore();
        if (Math.abs(val) > Math.abs(hot.v) && i !== j) hot = { i, j, v: val };
      });
    });

    const scan = (t * 0.35) % 1;
    const si = Math.floor(scan * n);
    ctx.save();
    ctx.globalAlpha = 0.14 * pulse(t, 1.1, 0.5, 1);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(startX, startY + si * cell, gridW, cell);
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      const pair = `${assets[hot.i]} × ${assets[hot.j]}  ${hot.v.toFixed(1)}`;
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `HOT PAIR  ${pair}`, w / 2, h * 0.88, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      const hx = startX + hot.j * cell + cell / 2;
      const hy = startY + hot.i * cell + cell / 2;
      drawImpactRing(ctx, hx, hy, vP, accent, scale);
    }
  }
};

/* ==========================================================
   10. LIQUIDITY VACUUM DROP
   ========================================================== */
export const LiquidityVacuumDrop = {
  id: 'liquidity-vacuum-drop',
  name: 'Liquidity Vacuum Drop',
  icon: '🕳️',
  category: 'Markets & Derivatives',
  duration: 5,
  defaults: { dropPct: 8, accent: '#ef4444' },
  fields: [
    { key: 'dropPct', label: 'Flash Drop %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'FLASH CRASH — LIQUIDITY VACUUM', accent, scale, t, D, 'center');

    const cx = w / 2;
    const gW = w * 0.70, gH = h * 0.38;
    const startX = cx - gW / 2, startY = h * 0.32;
    const crashP = seg(t, D, 0.18, 0.42, easeInCubic);
    const dropPct = Number(p.dropPct || 8);

    const yAt = (u) => {
      let y = startY + gH * 0.18 + Math.sin(u * 10 + t * 0.4) * 8 * scale;
      if (u > 0.48) {
        const c = clamp((u - 0.48) / 0.22, 0, 1);
        y += easeInCubic(c) * gH * 0.62 * Math.max(crashP, 0.08);
      }
      if (crashP >= 1 && u > 0.7) y += Math.sin(t * 6 + u * 20) * 3 * scale;
      return y;
    };

    const pts = [];
    for (let i = 0; i <= 40; i++) pts.push({ x: startX + (i / 40) * gW, y: yAt(i / 40), u: i / 40 });

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    pts.forEach(pt => ctx.lineTo(pt.x, pt.y));
    ctx.strokeStyle = crashP > 0.45 ? accent : '#22c55e';
    ctx.lineWidth = 4 * scale;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();

    const head = pts[Math.min(pts.length - 1, Math.floor(lerp(8, 40, crashP)))];
    ctx.save();
    ctx.beginPath();
    ctx.arc(head.x, head.y, 6 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale;
    ctx.fill();
    ctx.restore();

    const eP = seg(t, D, 0.36, 0.32, easeOutCubic);
    for (let i = 0; i < 10; i++) {
      const life = clamp(1 - eP * (0.6 + hash01(i * 3) * 0.5), 0, 1);
      const bx = startX + gW * 0.48 + i * 18 * scale + (1 - life) * 12 * scale;
      const by = startY + gH * 0.42 + i * 7 * scale + (1 - life) * 40 * scale;
      ctx.save();
      ctx.globalAlpha = life * 0.85;
      roundRect(ctx, bx, by, 16 * scale, 6 * scale, 2 * scale);
      ctx.fillStyle = '#22c55e';
      ctx.fill();
      ctx.restore();
    }

    const nP = seg(t, D, 0.40, 0.36, easeOutExpo);
    ctx.save();
    ctx.globalAlpha = nP;
    ctx.textAlign = 'right';
    setFont(ctx, 900, 48 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(`-${lerp(0, dropPct, nP).toFixed(1)}%`, startX + gW, startY - 8 * scale);
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `-${dropPct}% IN 90 SECONDS — BID STACK GONE`, cx, h * 0.90, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, head.x, head.y, vP, accent, scale);
    }
  }
};

/* ==========================================================
   11-15: PUT-CALL DIAL, CONVEXITY, ETF, SETTLEMENT, CURRENCY PEG
   ========================================================== */
export const PutCallRatioDial = {
  id: 'put-call-ratio-dial',
  name: 'Put/Call Ratio Dial',
  icon: '🎯',
  category: 'Markets & Derivatives',
  duration: 5,
  defaults: { ratio: 0.85, accent: '#f59e0b' },
  fields: [
    { key: 'ratio', label: 'Put/Call Ratio', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'OPTIONS SENTIMENT — PUT/CALL RATIO', accent, scale, t, D, 'center');

    const ratio = clamp(Number(p.ratio || 0.85), 0.3, 1.8);
    const cx = w / 2, cy = h * 0.54;
    const R = Math.min(w, h) * 0.22;
    const nP = seg(t, D, 0.16, 0.42, easeOutBack);
    const moodCol = ratio > 1.2 ? '#ef4444' : ratio < 0.6 ? '#22c55e' : '#f59e0b';
    const target = lerp(-Math.PI * 0.75, Math.PI * 0.75, (ratio - 0.3) / 1.5);
    const angle = target * nP + (nP >= 1 ? drift(t, 0.05, 2.2) : 0);

    ctx.save();
    ctx.lineWidth = 22 * scale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, R, Math.PI, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, R, Math.PI, Math.PI + Math.PI * 0.33);
    ctx.strokeStyle = withAlpha('#22c55e', 0.7);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, R, Math.PI + Math.PI * 0.33, Math.PI + Math.PI * 0.66);
    ctx.strokeStyle = withAlpha('#f59e0b', 0.7);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, R, Math.PI + Math.PI * 0.66, Math.PI * 2);
    ctx.strokeStyle = withAlpha('#ef4444', 0.7);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.textAlign = 'center';
    setFont(ctx, 700, 12 * scale);
    ctx.fillStyle = '#4ade80';
    ctx.fillText('GREED', cx - R * 0.85, cy + 8 * scale);
    ctx.fillStyle = '#fca5a5';
    ctx.fillText('FEAR', cx + R * 0.85, cy + 8 * scale);
    ctx.restore();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle - Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(-8 * scale, 0);
    ctx.lineTo(0, -5 * scale);
    ctx.lineTo(R - 36 * scale, 0);
    ctx.lineTo(0, 5 * scale);
    ctx.closePath();
    ctx.fillStyle = moodCol;
    ctx.shadowColor = moodCol;
    ctx.shadowBlur = 10 * scale * pulse(t, 1.1, 0.4, 1);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 10 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    ctx.restore();

    const cP = seg(t, D, 0.28, 0.4, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 56 * scale);
    ctx.fillStyle = '#ffffff';
    const ratioTxt = lerp(0, ratio, cP).toFixed(2);
    drawMotionBlurText(ctx, ratioTxt, cx, cy + R + 48 * scale, cP, '#ffffff', 12 * scale);
    ctx.fillText(ratioTxt, cx, cy + R + 48 * scale);
    setFont(ctx, 700, 16 * scale);
    ctx.fillStyle = moodCol;
    ctx.fillText(ratio > 1.2 ? 'EXTREME FEAR — HEDGING' : ratio < 0.6 ? 'EXTREME GREED' : 'NEUTRAL', cx, cy + R + 76 * scale);
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `PUT/CALL  ${ratio.toFixed(2)}`, cx, h * 0.92, {
        fontSize: 18 * scale, bg: withAlpha(moodCol, 0.16), color: moodCol,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, cx, cy, vP, moodCol, scale);
    }
  }
};

export const BondConvexityCliff = {
  id: 'bond-convexity-cliff',
  name: 'Bond Convexity Cliff',
  icon: '📉',
  category: 'Markets & Derivatives',
  duration: 5,
  defaults: { accent: '#ef4444' },
  fields: [{ key: 'accent', label: 'Accent Color', type: 'color' }],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'CONVEXITY CLIFF — DURATION RISK', accent, scale, t, D, 'center');

    const startX = w * 0.14, endX = w * 0.86;
    const baseY = h * 0.72, topY = h * 0.28;
    const drawP = seg(t, D, 0.10, 0.36, easeOutCubic);
    const rollP = seg(t, D, 0.22, 0.48, easeInCubic);

    const priceAt = (u) => Math.pow(1 - u, 2.6);

    ctx.save();
    ctx.globalAlpha = drawP;
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5 * scale;
    ctx.beginPath();
    ctx.moveTo(startX, baseY); ctx.lineTo(endX, baseY);
    ctx.moveTo(startX, baseY); ctx.lineTo(startX, topY);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#64748b';
    ctx.fillText('YIELD →', (startX + endX) / 2, baseY + 22 * scale);
    ctx.save();
    ctx.translate(startX - 16 * scale, (baseY + topY) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('BOND PRICE', 0, 0);
    ctx.restore();
    ctx.restore();

    const pts = [];
    for (let i = 0; i <= 36; i++) {
      const u = i / 36;
      const y = baseY - priceAt(u) * (baseY - topY) * Math.max(0.15, drawP);
      pts.push({ x: startX + u * (endX - startX), y, u });
    }

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    pts.forEach(pt => ctx.lineTo(pt.x, pt.y));
    ctx.lineTo(endX, baseY);
    ctx.lineTo(startX, baseY);
    ctx.closePath();
    const fill = ctx.createLinearGradient(0, topY, 0, baseY);
    fill.addColorStop(0, withAlpha(accent, 0.22));
    fill.addColorStop(1, withAlpha(accent, 0.02));
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    pts.forEach(pt => ctx.lineTo(pt.x, pt.y));
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4.5 * scale;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    const cliffU = 0.62;
    const cliffX = startX + cliffU * (endX - startX);
    const cliffY = baseY - priceAt(cliffU) * (baseY - topY);
    const cP = seg(t, D, 0.45, 0.18, easeOutCubic);
    if (cP > 0) {
      ctx.save();
      ctx.globalAlpha = cP * pulse(t, 1.5, 0.55, 1);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2 * scale;
      ctx.setLineDash([5 * scale, 4 * scale]);
      ctx.beginPath();
      ctx.moveTo(cliffX, topY + 8 * scale);
      ctx.lineTo(cliffX, baseY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = 'center';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#fbbf24';
      ctx.fillText('CLIFF', cliffX, topY + 4 * scale);
      ctx.restore();
    }

    const uBall = lerp(0.04, 0.92, rollP);
    const bIdx = Math.min(pts.length - 2, Math.floor(uBall * (pts.length - 1)));
    const bf = uBall * (pts.length - 1) - bIdx;
    let bx = lerp(pts[bIdx].x, pts[bIdx + 1].x, bf);
    let by = lerp(pts[bIdx].y, pts[bIdx + 1].y, bf);
    if (rollP >= 1) by += Math.abs(Math.sin(t * 9)) * 5 * scale * 0.35;
    const ballOn = seg(t, D, 0.18, 0.12, easeOutCubic);
    if (ballOn > 0) {
      ctx.save();
      ctx.globalAlpha = ballOn;
      ctx.translate(bx, by - 12 * scale);
      ctx.rotate(t * 3.2 * rollP);
      ctx.beginPath();
      ctx.arc(0, 0, 12 * scale, 0, Math.PI * 2);
      const gg = ctx.createRadialGradient(-4 * scale, -4 * scale, 1 * scale, 0, 0, 12 * scale);
      gg.addColorStop(0, '#fde68a');
      gg.addColorStop(0.55, '#f59e0b');
      gg.addColorStop(1, '#b45309');
      ctx.fillStyle = gg;
      ctx.fill();
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-6 * scale, 0); ctx.lineTo(6 * scale, 0);
      ctx.stroke();
      ctx.restore();
    }

    const nP = seg(t, D, 0.30, 0.4, easeOutExpo);
    ctx.save();
    ctx.globalAlpha = nP;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('PRICE vs PAR', endX - 8 * scale, topY + 10 * scale);
    setFont(ctx, 900, 36 * scale);
    ctx.fillStyle = accent;
    const px = lerp(100, 100 * Math.pow(Math.max(0.12, 1 - uBall * 0.68), 1.35), nP);
    ctx.fillText(`${px.toFixed(1)}`, endX - 8 * scale, topY + 48 * scale);
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'PRICE FALLS EXPONENTIALLY AS RATES SPIKE', w / 2, h * 0.91, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, bx, by - 12 * scale, vP, accent, scale);
    }
  }
};

export const EtfCreationRedemption = {
  id: 'etf-creation-redemption-basket',
  name: 'ETF Creation/Redemption',
  icon: '🔄',
  category: 'Markets & Derivatives',
  duration: 6,
  defaults: { accent: '#38bdf8' },
  fields: [{ key: 'accent', label: 'Accent Color', type: 'color' }],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'ETF MECHANISM — AP CREATION/REDEMPTION', accent, scale, t, D, 'center');

    const basket = { x: w * 0.20, y: h * 0.48, label: 'STOCK BASKET', sub: 'IN-KIND' };
    const ap = { x: w * 0.50, y: h * 0.48, label: 'AUTHORIZED', sub: 'PARTICIPANT' };
    const shares = { x: w * 0.80, y: h * 0.48, label: 'ETF SHARES', sub: 'PRIMARY' };
    const nodes = [basket, ap, shares];
    const boxW = Math.min(w * 0.22, 200 * scale);
    const boxH = 72 * scale;

    nodes.forEach((n, i) => {
      const nP = seg(t, D, 0.08 + i * 0.08, 0.18, easeOutBack);
      if (nP <= 0) return;
      ctx.save();
      ctx.globalAlpha = nP;
      ctx.translate(n.x, n.y);
      const ss = slamScale(nP);
      ctx.scale(ss, ss);
      roundRect(ctx, -boxW / 2, -boxH / 2, boxW, boxH, 10 * scale);
      ctx.fillStyle = i === 1 ? withAlpha(accent, 0.18) : 'rgba(15,23,42,0.92)';
      ctx.fill();
      ctx.strokeStyle = i === 1 ? accent : 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      if (i === 1) {
        ctx.save();
        roundRect(ctx, -boxW / 2, -boxH / 2, boxW, boxH, 10 * scale);
        ctx.clip();
        drawSheen(ctx, -boxW / 2, -boxH / 2, boxW, boxH, t, 0.4);
        ctx.restore();
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 14 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(n.label, 0, -8 * scale);
      setFont(ctx, 600, 11 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(n.sub, 0, 12 * scale);
      ctx.restore();
    });

    const loopP = seg(t, D, 0.28, 0.22, easeOutCubic);
    const topY = h * 0.36;
    const botY = h * 0.62;
    if (loopP > 0) {
      ctx.save();
      ctx.globalAlpha = loopP * 0.85;
      ctx.strokeStyle = withAlpha('#22c55e', 0.7);
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.moveTo(basket.x + boxW * 0.35, topY);
      ctx.lineTo(shares.x - boxW * 0.35, topY);
      ctx.stroke();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.moveTo(shares.x - boxW * 0.35, topY);
      ctx.lineTo(shares.x - boxW * 0.35 - 10 * scale, topY - 5 * scale);
      ctx.lineTo(shares.x - boxW * 0.35 - 10 * scale, topY + 5 * scale);
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.7);
      ctx.beginPath();
      ctx.moveTo(shares.x - boxW * 0.35, botY);
      ctx.lineTo(basket.x + boxW * 0.35, botY);
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.moveTo(basket.x + boxW * 0.35, botY);
      ctx.lineTo(basket.x + boxW * 0.35 + 10 * scale, botY - 5 * scale);
      ctx.lineTo(basket.x + boxW * 0.35 + 10 * scale, botY + 5 * scale);
      ctx.fill();
      ctx.textAlign = 'center';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#4ade80';
      ctx.fillText('CREATE  ·  BASKET IN → SHARES OUT', w / 2, topY - 16 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('REDEEM  ·  SHARES IN → BASKET OUT', w / 2, botY + 20 * scale);
      ctx.restore();
    }

    const pktP = seg(t, D, 0.34, 0.2, easeOutCubic);
    if (pktP > 0) {
      for (let i = 0; i < 6; i++) {
        const create = i % 2 === 0;
        const u = (t * 0.28 + i / 6) % 1;
        const x0 = create ? basket.x : shares.x;
        const x1 = create ? shares.x : basket.x;
        const y = create ? topY : botY;
        const x = lerp(x0, x1, u);
        const fade = Math.min(u / 0.08, (1 - u) / 0.08, 1) * pktP;
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(x, y + drift(t, 2 * scale, 2, i));
        roundRect(ctx, -10 * scale, -7 * scale, 20 * scale, 14 * scale, 3 * scale);
        ctx.fillStyle = create ? '#22c55e' : accent;
        ctx.fill();
        ctx.restore();
      }
    }

    ctx.save();
    ctx.globalAlpha = loopP * pulse(t, 1.4, 0.45, 1);
    ctx.beginPath();
    ctx.arc(ap.x, ap.y, 52 * scale, 0, Math.PI * 2);
    ctx.strokeStyle = withAlpha(accent, 0.35);
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'APs KEEP ETF PRICE AT FAIR NAV', w / 2, h * 0.86, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, ap.x, ap.y, vP, accent, scale);
    }
  }
};

export const SettlementFailTracker = {
  id: 'settlement-fail-tracker',
  name: 'Settlement Fail Tracker',
  icon: '❌',
  category: 'Markets & Derivatives',
  duration: 5,
  defaults: { fails: 120, threshold: 80, accent: '#ef4444' },
  fields: [
    { key: 'fails', label: 'FTD Volume ($B)', type: 'number' },
    { key: 'threshold', label: 'Warning Threshold ($B)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'FAILS-TO-DELIVER — SETTLEMENT STRESS', accent, scale, t, D, 'center');

    const fails = Number(p.fails || 120);
    const thr = Number(p.threshold || 80);
    const bars = 10;
    const startX = w * 0.12, span = w * 0.76, barW = span / bars;
    const baseY = h * 0.72;
    const maxH = h * 0.34;
    const tick = 1 + 0.05 * Math.sin(t * 5.5);

    for (let i = 0; i < bars; i++) {
      const delay = 0.08 + i * 0.05;
      const bP = seg(t, D, delay, 0.18, easeOutCubic);
      if (bP <= 0) continue;
      const val = (40 + i * 12 + Math.sin(i * 1.5) * 10) * (i === bars - 1 ? tick : 1);
      const shown = val * bP * (i === bars - 1 ? (fails / 140) : 1);
      const barH = (shown / 200) * maxH;
      const x = startX + i * barW;
      const hot = shown > thr;
      ctx.save();
      ctx.globalAlpha = bP;
      roundRect(ctx, x + 5 * scale, baseY - barH, barW - 10 * scale, barH, 4 * scale);
      ctx.fillStyle = hot ? withAlpha(accent, 0.55 + 0.2 * pulse(t, 1.4, 0.4, 1)) : withAlpha('#f59e0b', 0.5);
      ctx.fill();
      ctx.restore();
    }

    const thrY = baseY - (thr / 200) * maxH;
    const tP = seg(t, D, 0.35, 0.16, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = tP * pulse(t, 1.2, 0.5, 1);
    ctx.setLineDash([6 * scale, 4 * scale]);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8 * scale;
    ctx.beginPath();
    ctx.moveTo(startX, thrY);
    ctx.lineTo(startX + span, thrY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.textAlign = 'left';
    setFont(ctx, 700, 12 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`THRESHOLD $${thr}B`, startX + 4 * scale, thrY - 8 * scale);
    ctx.restore();

    const nP = seg(t, D, 0.32, 0.36, easeOutExpo);
    ctx.save();
    ctx.globalAlpha = nP;
    ctx.textAlign = 'right';
    setFont(ctx, 900, 40 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(`$${lerp(0, fails, nP).toFixed(0)}B`, startX + span, h * 0.30);
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `FTDs $${fails}B — ABOVE $${thr}B THRESHOLD`, w / 2, h * 0.90, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, startX + span - barW / 2, thrY, vP, accent, scale);
    }
  }
};

export const CurrencyPegPressureBand = {
  id: 'currency-peg-pressure-band',
  name: 'Currency Peg Pressure Band',
  icon: '💱',
  category: 'Markets & Derivatives',
  duration: 6,
  defaults: { peg: 7.80, band: 0.05, pressure: 0.9, accent: '#ef4444' },
  fields: [
    { key: 'peg', label: 'Peg Rate', type: 'number' },
    { key: 'band', label: 'Band Width', type: 'number' },
    { key: 'pressure', label: 'Pressure (0-1)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'CURRENCY PEG — SPECULATIVE PRESSURE', accent, scale, t, D, 'center');

    const peg = Number(p.peg || 7.80);
    const band = Number(p.band || 0.05);
    const pressure = clamp(Number(p.pressure || 0.9), 0, 1);
    const cy = h * 0.50;
    const bandH = h * 0.22;
    const x0 = w * 0.12, x1 = w * 0.88;
    const bP = seg(t, D, 0.08, 0.22, easeOutCubic);

    ctx.save();
    ctx.globalAlpha = bP;
    ctx.fillStyle = withAlpha('#22c55e', 0.08);
    ctx.fillRect(x0, cy - bandH / 2, x1 - x0, bandH);
    ctx.setLineDash([8 * scale, 6 * scale]);
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2.5 * scale;
    ctx.beginPath();
    ctx.moveTo(x0, cy - bandH / 2); ctx.lineTo(x1, cy - bandH / 2);
    ctx.moveTo(x0, cy + bandH / 2); ctx.lineTo(x1, cy + bandH / 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = withAlpha(accent, 0.7);
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(x0, cy); ctx.lineTo(x1, cy);
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#4ade80';
    ctx.fillText(`UPPER ${(peg + band).toFixed(2)}`, x0 + 8 * scale, cy - bandH / 2 - 8 * scale);
    ctx.fillText(`LOWER ${(peg - band).toFixed(2)}`, x0 + 8 * scale, cy + bandH / 2 + 20 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(`PEG ${peg.toFixed(2)}`, x0 + 8 * scale, cy - 8 * scale);
    ctx.restore();

    const rP = seg(t, D, 0.22, 0.48, easeInOutCubic);
    const hold = rP >= 1 ? drift(t, bandH * 0.04, 1.8) : 0;
    const rateY = cy + (bandH / 2) * pressure * rP + hold;
    const headX = x0 + (x1 - x0) * 0.92 * rP;
    ctx.save();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4 * scale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, cy);
    for (let i = 1; i <= 24; i++) {
      const u = (i / 24) * rP;
      const x = x0 + (x1 - x0) * 0.92 * u;
      const y = cy + (bandH / 2) * pressure * u + Math.sin(u * 12 + t) * 3 * scale * u;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(headX, rateY, 7 * scale, 0, Math.PI * 2);
    ctx.fillStyle = pressure > 0.8 ? accent : '#f59e0b';
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 12 * scale;
    ctx.fill();
    ctx.restore();

    if (pressure > 0.75) {
      for (let i = 0; i < 8; i++) {
        const u = (t * 0.5 + hash01(i * 2.2)) % 1;
        ctx.save();
        ctx.globalAlpha = (1 - u) * rP * 0.5;
        ctx.beginPath();
        ctx.arc(headX + (hash01(i) - 0.5) * 30 * scale, rateY + u * 28 * scale, 2.5 * scale, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.restore();
      }
    }

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, pressure > 0.8 ? 'PEG UNDER ATTACK — BAND BREACH IMMINENT' : 'PRESSURE BUILDING ON LOWER BAND', w / 2, h * 0.90, {
        fontSize: 17 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, headX, rateY, vP, accent, scale);
    }
  }
};

/* ==========================================================
   16-20: INVESTIGATIVE & LEAKED DOCUMENTS
   ========================================================== */
export const LeakedEmailChain = {
  id: 'leaked-email-chain',
  name: 'Leaked Email Chain',
  icon: '📧',
  category: 'Investigative',
  duration: 6,
  defaults: {
    from: 'Chief Risk Officer',
    to: 'Executive Committee',
    subject: 'URGENT: Liquidity Stress Scenario',
    body: 'Our internal models show a 40% probability of deposit flight exceeding $12B within 72 hours if confidence erodes further.',
    accent: '#ef4444'
  },
  fields: [
    { key: 'from', label: 'From', type: 'text' },
    { key: 'to', label: 'To', type: 'text' },
    { key: 'subject', label: 'Subject', type: 'text' },
    { key: 'body', label: 'Email Body', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cardW = w * 0.72, cardH = h * 0.58;
    const cx = w / 2, cy = h * 0.50;
    const x = cx - cardW / 2, y = cy - cardH / 2 + drift(t, 2 * scale, 0.5);
    const cP = seg(t, D, 0.06, 0.22, easeOutCubic);

    ctx.save();
    popIn(ctx, cP, 24 * scale);
    roundRect(ctx, x, y, cardW, cardH, 10 * scale);
    ctx.fillStyle = 'rgba(15,23,42,0.95)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5 * scale;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, x, y, cardW, cardH, 10 * scale);
    ctx.clip();
    drawSheen(ctx, x, y, cardW, cardH, t, 0.28);
    ctx.restore();

    roundRect(ctx, x, y, cardW, 44 * scale, 10 * scale);
    ctx.fillStyle = 'rgba(239,68,68,0.16)';
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 14 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('INTERNAL  ·  DO NOT FORWARD', x + 20 * scale, y + 22 * scale);

    const fields = [
      `FROM: ${p.from || ''}`,
      `TO: ${p.to || ''}`,
      `SUBJECT: ${p.subject || ''}`
    ];
    fields.forEach((ln, i) => {
      const fP = seg(t, D, 0.16 + i * 0.07, 0.14, easeOutCubic);
      if (fP <= 0) return;
      ctx.save();
      ctx.globalAlpha = fP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, i === 2 ? 900 : 700, i === 2 ? 18 * scale : 15 * scale);
      ctx.fillStyle = i === 2 ? '#ffffff' : '#94a3b8';
      ctx.fillText(truncate(ln, 52), x + 24 * scale, y + 76 * scale + i * 28 * scale);
      ctx.restore();
    });

    setFont(ctx, 600, 18 * scale);
    const lines = wrapText(ctx, p.body || '', cardW - 52 * scale);
    lines.forEach((ln, i) => {
      const lP = seg(t, D, 0.38 + i * 0.05, 0.14, easeOutCubic);
      if (lP <= 0) return;
      ctx.save();
      ctx.globalAlpha = lP;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(ln, x + 24 * scale, y + 170 * scale + i * 28 * scale);
      ctx.restore();
    });
    const hlP = seg(t, D, 0.55, 0.18, easeInOutCubic);
    if (hlP > 0 && lines.length) {
      ctx.save();
      ctx.globalAlpha = hlP * 0.28;
      ctx.fillStyle = '#facc15';
      ctx.fillRect(x + 18 * scale, y + 152 * scale, (cardW - 40 * scale) * hlP, 30 * scale);
      ctx.restore();
    }
    if (seg(t, D, 0.5, 0.4) > 0 && Math.sin(t * 5) > 0) {
      const last = Math.min(lines.length, 4);
      ctx.fillStyle = accent;
      ctx.fillRect(x + 24 * scale + (lines[last - 1] ? ctx.measureText(lines[last - 1]).width : 0) + 4 * scale, y + 156 * scale + (last - 1) * 28 * scale, 2 * scale, 18 * scale);
    }
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'LEAKED — INTERNAL WARNING IGNORED', cx, h * 0.90, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, cx, y + 22 * scale, vP, accent, scale);
    }
  }
};

export const RedactedDeclassification = {
  id: 'redacted-declassification',
  name: 'Redacted Declassification',
  icon: '🔓',
  category: 'Investigative',
  duration: 6,
  defaults: { revealed: '$4.2 BILLION in undisclosed losses were concealed from regulators for 3 consecutive quarters.', accent: '#38bdf8' },
  fields: [
    { key: 'revealed', label: 'Declassified Text', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2, cy = h * 0.48;
    const docW = w * 0.68, docH = h * 0.38;
    const x = cx - docW / 2, y = cy - docH / 2 + drift(t, 2 * scale, 0.55);
    const dP = seg(t, D, 0.08, 0.20, easeOutCubic);

    ctx.save();
    popIn(ctx, dP, 22 * scale);
    roundRect(ctx, x, y, docW, docH, 6 * scale);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.strokeStyle = 'rgba(15,23,42,0.18)';
    ctx.lineWidth = 1.5 * scale;
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x, y, 18 * scale, docH);
    ctx.textAlign = 'left';
    setFont(ctx, 800, 11 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.save();
    ctx.translate(x + 10 * scale, y + docH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.fillText('CLASSIFIED', 0, 0);
    ctx.restore();

    setFont(ctx, 800, 18 * scale);
    const lines = wrapText(ctx, p.revealed || '', docW - 70 * scale);
    const revealP = seg(t, D, 0.32, 0.40, easeInOutCubic);
    lines.forEach((ln, i) => {
      const ly = y + 36 * scale + i * 32 * scale;
      ctx.save();
      ctx.globalAlpha = 0.15 + 0.85 * revealP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = revealP > 0.5 ? accent : '#0f172a';
      ctx.fillText(ln, x + 36 * scale, ly);
      ctx.restore();
      const barW = (docW - 60 * scale) * (0.55 + (i * 17 % 30) / 100) * (1 - revealP);
      if (barW > 2) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x + 34 * scale, ly - 12 * scale, barW, 22 * scale);
      }
    });
    ctx.restore();

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'DECLASSIFIED — PREVIOUSLY REDACTED', cx, h * 0.88, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, cx, cy, vP, accent, scale);
    }
  }
};

export const SubpoenaEvidenceTag = {
  id: 'subpoena-evidence-tag',
  name: 'Subpoena Evidence Tag',
  icon: '🏷️',
  category: 'Investigative',
  duration: 5,
  defaults: { exhibit: '14-B', clause: 'Section 7.3: Non-compete shall extend to all subsidiary operations in perpetuity.', accent: '#ef4444' },
  fields: [
    { key: 'exhibit', label: 'Exhibit ID', type: 'text' },
    { key: 'clause', label: 'Contract Clause', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2, cy = h * 0.50;
    const cardW = w * 0.68, cardH = h * 0.40;
    const x = cx - cardW / 2, y = cy - cardH / 2 + drift(t, 2 * scale, 0.6);
    const cP = seg(t, D, 0.08, 0.22, easeOutCubic);

    ctx.save();
    popIn(ctx, cP, 24 * scale);
    roundRect(ctx, x, y, cardW, cardH, 8 * scale);
    ctx.fillStyle = 'rgba(15,23,42,0.94)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5 * scale;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, x, y, cardW, cardH, 8 * scale);
    ctx.clip();
    drawSheen(ctx, x, y, cardW, cardH, t, 0.3);
    ctx.restore();
    setFont(ctx, 600, 18 * scale);
    const lines = wrapText(ctx, p.clause || '', cardW - 56 * scale);
    lines.forEach((ln, i) => {
      const lP = seg(t, D, 0.18 + i * 0.06, 0.14, easeOutCubic);
      if (lP <= 0) return;
      ctx.save();
      ctx.globalAlpha = lP;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(ln, x + 28 * scale, y + 48 * scale + i * 28 * scale);
      ctx.restore();
    });
    ctx.restore();

    const bP = seg(t, D, 0.48, 0.18, easeOutCubic);
    if (bP > 0) {
      ctx.save();
      ctx.globalAlpha = bP * pulse(t, 1.1, 0.7, 1);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2.5 * scale;
      ctx.strokeRect(x + 16 * scale, y + 28 * scale, (cardW - 32 * scale) * bP, Math.min(lines.length, 3) * 30 * scale);
      ctx.restore();
    }

    const eP = seg(t, D, 0.42, 0.18, easeOutBack);
    if (eP > 0) {
      ctx.save();
      ctx.globalAlpha = eP;
      ctx.translate(x + cardW - 18 * scale, y - 8 * scale);
      ctx.rotate(0.12 + drift(t, 0.03, 0.9));
      ctx.scale(slamScale(eP), slamScale(eP));
      roundRect(ctx, -58 * scale, -18 * scale, 116 * scale, 36 * scale, 4 * scale);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 14 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`EXHIBIT ${p.exhibit || ''}`, 0, 0);
      ctx.restore();
      drawImpactRing(ctx, x + cardW - 18 * scale, y - 8 * scale, eP, accent, scale);
    }

    const vP = seg(t, D, 0.58, 0.20, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'ENTERED INTO EVIDENCE', cx, h * 0.88, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const BoardroomMinutesExcerpt = {
  id: 'boardroom-minutes-excerpt',
  name: 'Boardroom Minutes Excerpt',
  icon: '📋',
  category: 'Investigative',
  duration: 6,
  defaults: {
    decision: 'APPROVED: Acquisition of Meridian Capital at 45% premium to book value.',
    vote: 'Unanimous (7-0)',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'decision', label: 'Decision Text', type: 'textarea' },
    { key: 'vote', label: 'Vote Result', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2, cy = h * 0.50;
    const cardW = w * 0.72, cardH = h * 0.58;
    const paperX = cx - cardW / 2, paperY = cy - cardH / 2 + drift(t, 2.5 * scale, 0.55);
    const cP = seg(t, D, 0.06, 0.22, easeOutCubic);

    ctx.save();
    popIn(ctx, cP, 28 * scale);
    roundRect(ctx, paperX, paperY, cardW, cardH, 6 * scale);
    ctx.fillStyle = '#f5e6c8';
    ctx.fill();
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.25)';
    ctx.lineWidth = 1.5 * scale;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, paperX, paperY, cardW, cardH, 6 * scale);
    ctx.clip();
    drawSheen(ctx, paperX, paperY, cardW, cardH, t, 0.22);
    for (let i = 0; i < 14; i++) {
      ctx.strokeStyle = 'rgba(120,53,15,0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(paperX + 28 * scale, paperY + 86 * scale + i * 22 * scale);
      ctx.lineTo(paperX + cardW - 24 * scale, paperY + 86 * scale + i * 22 * scale);
      ctx.stroke();
    }
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 16 * scale);
    ctx.fillStyle = '#78350f';
    ctx.fillText('BOARD OF DIRECTORS', cx, paperY + 32 * scale);
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#a16207';
    ctx.fillText('MEETING MINUTES  ·  CONFIDENTIAL', cx, paperY + 52 * scale);
    drawGrowLine(ctx, cx, paperY + 60 * scale, cardW * 0.55, seg(t, D, 0.16, 0.18, easeOutCubic), '#b45309', scale, 2);

    const stamps = ['09:02  CALL TO ORDER', '09:14  MATERIALS REVIEWED', '09:31  MOTION PRESENTED'];
    stamps.forEach((ln, i) => {
      const lP = seg(t, D, 0.18 + i * 0.10, 0.14, easeOutBack);
      if (lP <= 0) return;
      ctx.save();
      ctx.globalAlpha = lP;
      ctx.translate((1 - lP) * -40 * scale, 0);
      ctx.textAlign = 'left';
      setFont(ctx, 800, 15 * scale);
      ctx.fillStyle = '#78350f';
      ctx.fillText(ln, paperX + 32 * scale, paperY + 92 * scale + i * 28 * scale);
      ctx.restore();
    });

    setFont(ctx, 600, 18 * scale);
    const bodyLines = wrapText(ctx, p.decision || '', cardW - 70 * scale);
    bodyLines.forEach((ln, i) => {
      const lP = seg(t, D, 0.42 + i * 0.06, 0.14, easeOutCubic);
      if (lP <= 0) return;
      ctx.save();
      ctx.globalAlpha = lP;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#451a03';
      ctx.fillText(ln, paperX + 32 * scale, paperY + 188 * scale + i * 26 * scale);
      ctx.restore();
    });
    ctx.restore();

    const uP = seg(t, D, 0.58, 0.16, easeInOutCubic);
    if (uP > 0) {
      ctx.save();
      ctx.globalAlpha = uP;
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      const uy = paperY + 188 * scale + Math.min(bodyLines.length, 2) * 26 * scale + 6 * scale;
      ctx.moveTo(paperX + 32 * scale, uy);
      ctx.lineTo(paperX + 32 * scale + (cardW - 80 * scale) * uP, uy + drift(t, 1.2 * scale, 2));
      ctx.stroke();
      ctx.restore();
    }

    const voteP = seg(t, D, 0.62, 0.16, easeOutBack);
    if (voteP > 0) {
      ctx.save();
      ctx.globalAlpha = voteP;
      ctx.translate(cx, paperY + cardH - 48 * scale);
      ctx.scale(slamScale(voteP), slamScale(voteP));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = '#78350f';
      ctx.fillText(`VOTE: ${p.vote || ''}`, 0, 0);
      ctx.restore();
    }

    const stP = seg(t, D, 0.48, 0.18, easeOutBack);
    if (stP > 0) {
      ctx.save();
      ctx.globalAlpha = stP * 0.92;
      ctx.translate(paperX + cardW - 70 * scale, paperY + 70 * scale);
      ctx.rotate(-0.28 + drift(t, 0.02, 0.8));
      ctx.scale(slamScale(stP), slamScale(stP));
      ctx.strokeStyle = withAlpha('#ef4444', 0.85);
      ctx.lineWidth = 3 * scale;
      roundRect(ctx, -58 * scale, -18 * scale, 116 * scale, 36 * scale, 4 * scale);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 13 * scale);
      ctx.fillStyle = '#ef4444';
      ctx.fillText('CONFIDENTIAL', 0, 0);
      ctx.restore();
      drawImpactRing(ctx, paperX + cardW - 70 * scale, paperY + 70 * scale, stP, '#ef4444', scale);
    }
  }
};

export const WhistleblowerDepositionQuote = {
  id: 'whistleblower-deposition-quote',
  name: 'Whistleblower Deposition',
  icon: '🕵️',
  category: 'Investigative',
  duration: 6,
  defaults: {
    quote: 'I was instructed to adjust the models to make the losses appear smaller. When I objected, I was told to comply or leave.',
    role: 'Former VP, Risk Management',
    accent: '#ef4444'
  },
  fields: [
    { key: 'quote', label: 'Deposition Quote', type: 'textarea' },
    { key: 'role', label: 'Witness Role', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    // Silhouette
    const sP = seg(t, D, 0.1, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = sP;
    ctx.beginPath();
    ctx.arc(w * 0.2, h * 0.45, 40 * scale, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(w * 0.2, h * 0.58, 30 * scale, 50 * scale, 0, 0, Math.PI);
    ctx.fill();
    ctx.restore();

    // Transcript with gold highlight
    const typeP = seg(t, D, 0.25, 0.5, easeInOutCubic);
    const text = p.quote || '';
    const charsVisible = Math.floor(text.length * typeP);
    const visible = text.substring(0, charsVisible);

    ctx.save();
    ctx.textAlign = 'left';
    setFont(ctx, 600, 22 * scale);
    ctx.fillStyle = '#facc15';
    const lines = wrapText(ctx, visible, w * 0.5);
    lines.forEach((ln, i) => {
      ctx.fillText(ln, w * 0.35, h * 0.35 + i * 34 * scale);
    });
    ctx.restore();

    // Waveform
    const wvP = seg(t, D, 0.3, 0.4, easeOutCubic);
    if (wvP > 0) {
      ctx.save();
      ctx.globalAlpha = wvP * 0.5;
      for (let i = 0; i < 20; i++) {
        const x = w * 0.35 + i * 14 * scale;
        const amp = Math.sin(t * 4 + i * 0.5) * 12 * scale;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2 * scale;
        ctx.beginPath();
        ctx.moveTo(x, h * 0.65 - amp);
        ctx.lineTo(x, h * 0.65 + amp);
        ctx.stroke();
      }
      ctx.restore();
    }

    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `🕵️ ${p.role || 'WITNESS'} — SWORN TESTIMONY`, w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};
