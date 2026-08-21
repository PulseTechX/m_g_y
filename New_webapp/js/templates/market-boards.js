/* ============================================
   market-boards.js
   The "state of the world" batch:
   1.  Futures Strip (flow-wrapped broadcast chips)
   2.  Commodities Board
   3.  Crypto Board
   4.  Bond Yield Board (+ 2s10s spread)
   5.  FX Dashboard (bi-directional strength bars)
   6.  Sector Treemap Heatmap
   7.  Earnings Week Calendar
   8.  IPO Radar
   9.  Ex-Dividend Week
   10. Central Bank Rate Board
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawSheen, easeOutQuart
} from '../engine/renderer.js';

/* ---------- local helpers ---------- */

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

function sparkPoints(seed, n, trend) {
  const pts = [];
  let v = 50;
  for (let i = 0; i < n; i++) {
    const r = Math.sin(seed * 97.13 + i * 12.9898) * 43758.5453;
    const frac = r - Math.floor(r);
    v += (frac - 0.5) * 14 + trend * 3.2;
    pts.push(v);
  }
  return pts;
}

function parseBoard(input, limit) {
  return parseLines(input).map(line => {
    const parts = line.split('|').map(s => s.trim());
    return { name: parts[0] || '', value: parts[1] || '', change: parseFloat(parts[2]) || 0 };
  }).slice(0, limit || 8);
}

function commodityIcon(name) {
  const n = String(name).toLowerCase();
  if (n.includes('gold')) return '🥇';
  if (n.includes('silver')) return '🥈';
  if (n.includes('wti') || n.includes('brent') || n.includes('oil') || n.includes('crude')) return '🛢️';
  if (n.includes('copper')) return '🔶';
  if (n.includes('gas')) return '🔥';
  if (n.includes('wheat') || n.includes('corn')) return '🌾';
  return '📦';
}

function coinSymbol(t) {
  const m = { BTC: '₿', ETH: 'Ξ', SOL: '◎', BNB: '◆', XRP: '✕', ADA: '₳' };
  return m[String(t).toUpperCase()] || String(t).slice(0, 1);
}

function tickMul(t, i, amp = 0.0007) {
  return 1 + Math.sin(t * 11.2 + i * 2.17) * amp;
}

function boardScan(ctx, x, y, bw, bh, t, scale) {
  const sy = y + ((t * 0.42) % 1) * bh;
  ctx.save();
  const g = ctx.createLinearGradient(0, sy - 12 * scale, 0, sy + 12 * scale);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.055)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x, sy - 12 * scale, bw, 24 * scale);
  ctx.restore();
}

function liveBadge(ctx, x, y, t, scale, accent) {
  ctx.save();
  const a = pulse(t, 1.6, 0.55, 1);
  ctx.beginPath();
  ctx.arc(x, y, 5 * scale, 0, Math.PI * 2);
  ctx.fillStyle = withAlpha('#ef4444', a);
  ctx.fill();
  setFont(ctx, 800, 13 * scale);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = withAlpha('#fca5a5', a);
  ctx.fillText('LIVE', x + 10 * scale, y);
  ctx.restore();
}

/* ==========================================================
   1. FUTURES STRIP — flow-wrapped broadcast chips
   ========================================================== */
export const FuturesStrip = {
  id: 'futures-strip',
  name: 'Futures Strip',
  icon: '🌙',
  category: 'Market Boards',
  duration: 4,
  defaults: {
    futures: 'S&P FUT | 6,145 | +0.4\nNASDAQ FUT | 19,910 | +0.7\nDOW FUT | 44,310 | +0.2\nEURO STOXX | 5,140 | -0.3\nNIKKEI | 39,520 | +0.6\nFTSE 100 | 8,240 | +0.1',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'futures', label: 'Rows (Name | Value | Change %)', type: 'textarea' },
    { key: 'accent',  label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'PRE-MARKET FUTURES', accent, scale, t, D, 'left');
    liveBadge(ctx, w * 0.72, h * 0.115, t, scale, accent);

    const chips = parseBoard(p.futures, 8);
    if (!chips.length) return;
    let hot = 0;
    chips.forEach((c, i) => { if (Math.abs(c.change) > Math.abs(chips[hot].change)) hot = i; });

    const gridX = w * 0.06, gridW = w * 0.88;
    const chipH = 74 * scale, gap = 16 * scale;
    let x = gridX, y = h * 0.32;
    const positions = [];

    chips.forEach((c, i) => {
      const up = c.change >= 0;
      const color = up ? '#22c55e' : '#ef4444';
      const raw = parseFloat(String(c.value).replace(/,/g, '')) || 0;
      const shown = raw * tickMul(t, i, 0.00035);
      const valText = shown >= 100
        ? formatNumber(shown, '', '', 0)
        : shown.toFixed(1);
      const chgText = `${up ? '▲' : '▼'}${Math.abs(c.change).toFixed(1)}%`;

      setFont(ctx, 700, 22 * scale);
      const nameW = ctx.measureText(c.name).width;
      setFont(ctx, 800, 26 * scale);
      const valW = Math.max(ctx.measureText(valText).width, ctx.measureText(c.value).width);
      setFont(ctx, 800, 20 * scale);
      const chgW = ctx.measureText(chgText).width;
      const chipW = 26 * scale + nameW + 16 * scale + valW + 14 * scale + chgW + 26 * scale;
      if (x + chipW > gridX + gridW) { x = gridX; y += chipH + gap; }
      positions.push({ x, y, chipW, color, nameW, valText, chgText, up, name: c.name });
      x += chipW + gap;
    });

    boardScan(ctx, gridX, h * 0.30, gridW, h * 0.50, t, scale);

    positions.forEach((c, i) => {
      const chipP = seg(t, D, 0.08 + i * 0.055, 0.22, easeOutBack);
      if (chipP <= 0) return;
      const isHot = i === hot;
      ctx.save();
      ctx.globalAlpha = chipP;
      ctx.translate(0, drift(t, 2 * scale, 0.9, i));
      ctx.translate(c.x + c.chipW / 2, c.y + chipH / 2);
      ctx.scale(slamScale(chipP), slamScale(chipP));
      ctx.translate(-(c.x + c.chipW / 2), -(c.y + chipH / 2));
      roundRect(ctx, c.x, c.y, c.chipW, chipH, 14 * scale);
      ctx.fillStyle = withAlpha(c.color, isHot ? 0.14 * pulse(t, 1.4, 0.7, 1) : 0.08);
      ctx.fill();
      ctx.strokeStyle = withAlpha(c.color, isHot ? 0.7 * pulse(t, 1.4, 0.5, 1) : 0.35);
      ctx.lineWidth = (isHot ? 2.6 : 2) * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, c.x, c.y, c.chipW, chipH, 14 * scale);
      ctx.clip();
      drawSheen(ctx, c.x, c.y, c.chipW, chipH, t + i * 0.2, 0.45);
      ctx.restore();
      const cy = c.y + chipH / 2;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      let tx = c.x + 16 * scale;
      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(c.name, tx, cy);
      tx += c.nameW + 16 * scale;
      setFont(ctx, 800, 26 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(c.valText, tx, cy);
      tx += ctx.measureText(c.valText).width + 14 * scale;
      setFont(ctx, 800, 20 * scale);
      ctx.fillStyle = c.color;
      ctx.fillText(c.chgText, tx, cy);
      ctx.restore();
    });

    const vP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (vP > 0 && positions[hot]) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `MOVER  ${positions[hot].name}  ${positions[hot].chgText}`, w / 2, h * 0.90, {
        fontSize: 18 * scale, bg: withAlpha(positions[hot].color, 0.16), color: positions[hot].color,
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, positions[hot].x + positions[hot].chipW / 2, positions[hot].y + chipH / 2, vP, positions[hot].color, scale);
    }
  }
};

/* ==========================================================
   2. COMMODITIES BOARD
   ========================================================== */
export const CommoditiesBoard = {
  id: 'commodities-board',
  name: 'Commodities Board',
  icon: '🛢️',
  category: 'Market Boards',
  duration: 5,
  defaults: {
    commodities: 'GOLD | 2,340.5 | +0.6\nSILVER | 27.4 | +1.1\nWTI CRUDE | 78.2 | +2.3\nBRENT | 82.9 | +2.1\nCOPPER | 4.52 | -0.4\nNAT GAS | 2.86 | -1.8',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'commodities', label: 'Rows (Name | Price | Change %)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, 'COMMODITIES CHECK', accent, scale, t, D, 'left');
    liveBadge(ctx, w * 0.78, h * 0.115, t, scale, accent);

    const items = parseBoard(p.commodities, 6);
    if (!items.length) return;
    let hotC = 0;
    items.forEach((m, i) => { if (Math.abs(m.change) > Math.abs(items[hotC].change)) hotC = i; });

    const cols = horizontal ? 3 : 2;
    const rowsN = Math.ceil(items.length / cols);
    const gap = 18 * scale;
    const gridX = w * 0.06, gridY = h * 0.24;
    const gridW = w * 0.88, gridH = h * (horizontal ? 0.56 : 0.62);
    const cellW = (gridW - gap * (cols - 1)) / cols;
    const cellH = (gridH - gap * (rowsN - 1)) / rowsN;

    items.forEach((m, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const x = gridX + col * (cellW + gap);
      const y = gridY + row * (cellH + gap);
      const up = m.change >= 0;
      const color = up ? '#22c55e' : '#ef4444';

      const cellP = seg(t, D, 0.1 + i * 0.07, 0.28, easeOutBack);
      if (cellP <= 0) return;

      ctx.save();
      ctx.globalAlpha = cellP;
      const flip = Math.min(cellP * 1.6, 1);
      ctx.translate(x + cellW / 2, y + cellH / 2);
      ctx.scale(1, flip);
      ctx.translate(-(x + cellW / 2), -(y + cellH / 2));

      roundRect(ctx, x, y, cellW, cellH, 18 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(color, i === hotC ? 0.65 * pulse(t, 1.4, 0.5, 1) : 0.3);
      ctx.lineWidth = (i === hotC ? 2.6 : 2) * scale;
      ctx.stroke();
      if (i === hotC) {
        ctx.save();
        roundRect(ctx, x, y, cellW, cellH, 18 * scale);
        ctx.clip();
        drawSheen(ctx, x, y, cellW, cellH, t, 0.4);
        ctx.restore();
      }

      // Icon
      const icR = 30 * scale;
      ctx.beginPath();
      ctx.arc(x + 22 * scale + icR, y + cellH / 2, icR, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.12);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 400, 28 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(commodityIcon(m.name), x + 22 * scale + icR, y + cellH / 2);

      // Name + price
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      fitText(ctx, 700, 24 * scale, m.name, cellW - 170 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(m.name, x + 96 * scale, y + cellH * 0.42);

      fitText(ctx, 800, 36 * scale, m.value, cellW - 170 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(m.value, x + 96 * scale, y + cellH * 0.78);

      rightPill(ctx, `${up ? '▲' : '▼'} ${Math.abs(m.change).toFixed(1)}%`, x + cellW - 16 * scale, y + cellH / 2, {
        fontSize: 20 * scale, bg: withAlpha(color, 0.16), color,
        weight: 800, padX: 14 * scale, padY: 6 * scale
      });

      ctx.restore();
    });
  }
};

/* ==========================================================
   3. CRYPTO BOARD
   ========================================================== */
export const CryptoBoard = {
  id: 'crypto-board',
  name: 'Crypto Board',
  icon: '🪙',
  category: 'Market Boards',
  duration: 5,
  defaults: {
    coins: 'BTC | 67,420 | +4.2\nETH | 3,540 | +3.1\nSOL | 172 | +6.8',
    dominance: 'BTC dominance 54.2%',
    accent: '#f7931a'
  },
  fields: [
    { key: 'coins',     label: 'Rows (Coin | Price | 24h %)', type: 'textarea' },
    { key: 'dominance', label: 'Dominance Note', type: 'text' },
    { key: 'accent',    label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f7931a';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, 'CRYPTO MARKETS', accent, scale, t, D, 'left');
    liveBadge(ctx, w * 0.58, h * 0.115, t, scale, accent);

    const domP = seg(t, D, 0.08, 0.2, easeOutCubic);
    if (domP > 0) {
      ctx.save();
      ctx.globalAlpha = domP;
      rightPill(ctx, p.dominance || '', w * 0.94, h * 0.115, {
        fontSize: 20 * scale, bg: 'rgba(255,255,255,0.06)', color: '#94a3b8',
        weight: 700, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    }

    const coins = parseBoard(p.coins, 4);
    if (!coins.length) return;
    let hot = 0;
    coins.forEach((c, i) => { if (Math.abs(c.change) > Math.abs(coins[hot].change)) hot = i; });

    const n = coins.length;
    const gap = 20 * scale;
    const cardW = horizontal ? (w * 0.88 - gap * (n - 1)) / n : w * 0.84;
    const cardH = horizontal ? h * 0.44 : h * 0.16;
    const startX = horizontal ? w * 0.06 : (w - cardW) / 2;
    const startY = horizontal ? h * 0.32 : h * 0.26;
    const gridH = horizontal ? cardH : n * cardH + (n - 1) * gap;
    const gridW = horizontal ? n * cardW + (n - 1) * gap : cardW;
    boardScan(ctx, startX, startY, gridW, gridH, t, scale);

    coins.forEach((c, i) => {
      const x = horizontal ? startX + i * (cardW + gap) : startX;
      const y = horizontal ? startY : startY + i * (cardH + gap);
      const up = c.change >= 0;
      const color = up ? '#22c55e' : '#ef4444';
      const isHot = i === hot;

      const cardP = seg(t, D, 0.12 + i * 0.1, 0.28, easeOutCubic);
      if (cardP <= 0) return;

      ctx.save();
      ctx.globalAlpha = cardP;
      ctx.translate(0, (1 - cardP) * 30 * scale + drift(t, 2 * scale, 0.9, i));

      drawPanel(ctx, x, y, cardW, cardH, 22, scale);
      if (isHot) {
        ctx.strokeStyle = withAlpha(color, 0.7 * pulse(t, 1.4, 0.5, 1));
        ctx.lineWidth = 2.6 * scale;
        roundRect(ctx, x, y, cardW, cardH, 22 * scale);
        ctx.stroke();
        ctx.save();
        roundRect(ctx, x, y, cardW, cardH, 22 * scale);
        ctx.clip();
        drawSheen(ctx, x, y, cardW, cardH, t, 0.4);
        ctx.restore();
      }
      ctx.fillStyle = color;
      roundRect(ctx, x, y, cardW, 8 * scale, 4 * scale);
      ctx.fill();

      // Coin monogram
      const monoR = (horizontal ? 44 : 34) * scale;
      const monoX = x + (horizontal ? 60 : 56) * scale;
      const monoY = y + (horizontal ? 80 : cardH / 2) * scale;
      ctx.beginPath();
      ctx.arc(monoX, monoY, monoR, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.15);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, monoR * 0.9);
      ctx.fillStyle = accent;
      ctx.fillText(coinSymbol(c.name), monoX, monoY);

      const tx = monoX + monoR + 22 * scale;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 28 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(c.name, tx, monoY - 6 * scale);
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText('24H', tx, monoY + 22 * scale);

      // Price count-up, then live tick
      const countP = seg(t, D, 0.2 + i * 0.1, 0.35, easeOutExpo);
      const priceNum = parseFloat(String(c.value).replace(/[^0-9.]/g, '')) || 0;
      const hasComma = String(c.value).includes(',');
      const shown = priceNum * (countP >= 0.999 ? tickMul(t, i, 0.00035) : countP);
      const priceText = hasComma
        ? '$' + Math.round(shown).toLocaleString()
        : '$' + shown.toFixed(2);
      fitText(ctx, 800, horizontal ? 44 : 34 * scale, priceText, cardW - (horizontal ? 60 : 210) * scale);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = horizontal ? 'left' : 'right';
      ctx.fillText(priceText, horizontal ? x + 40 * scale : x + cardW - 20 * scale, y + cardH * (horizontal ? 0.62 : 0.42));

      // Change pill
      const pillY = horizontal ? y + cardH - 50 * scale : y + cardH * 0.72;
      if (horizontal) {
        ctx.globalAlpha = cardP * seg(t, D, 0.35 + i * 0.1, 0.2, easeOutCubic);
        drawPill(ctx, `${up ? '▲' : '▼'} ${Math.abs(c.change).toFixed(1)}%`, x + 78 * scale, pillY, {
          fontSize: 22 * scale, bg: withAlpha(color, 0.16), color,
          weight: 800, padX: 16 * scale, padY: 7 * scale
        });
      } else {
        rightPill(ctx, `${up ? '▲' : '▼'} ${Math.abs(c.change).toFixed(1)}%`, x + cardW - 20 * scale, y + cardH * 0.72, {
          fontSize: 20 * scale, bg: withAlpha(color, 0.16), color,
          weight: 800, padX: 14 * scale, padY: 6 * scale
        });
      }

      // Sparkline (horizontal only)
      if (horizontal) {
        const spY = y + cardH - 110 * scale, spH = 34 * scale;
        const pts = sparkPoints(i + 7, 16, up ? 1 : -1);
        const mn = Math.min(...pts), mx = Math.max(...pts);
        const reveal = Math.max(2, Math.ceil(16 * seg(t, D, 0.3 + i * 0.1, 0.4, easeInOutCubic)));
        ctx.globalAlpha = cardP;
        ctx.beginPath();
        let lastPx = 0, lastPy = 0;
        for (let k = 0; k < reveal; k++) {
          const px = x + cardW - 150 * scale + (110 * scale * k) / 15;
          const py = spY + spH - ((pts[k] - mn) / ((mx - mn) || 1)) * spH;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          lastPx = px; lastPy = py;
        }
        ctx.strokeStyle = withAlpha(color, 0.7);
        ctx.lineWidth = 2.5 * scale;
        ctx.stroke();
        const hp = pulse(t + i, 1.8, 0.8, 1.2);
        ctx.beginPath();
        ctx.arc(lastPx, lastPy, 4 * scale * hp, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }

      ctx.restore();
    });

    const vP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (vP > 0) {
      const hx = horizontal ? startX + hot * (cardW + gap) : startX;
      const hy = horizontal ? startY : startY + hot * (cardH + gap);
      drawImpactRing(ctx, hx + cardW / 2, hy + cardH / 2, vP, coins[hot].change >= 0 ? '#22c55e' : '#ef4444', scale);
    }
  }
};

/* ==========================================================
   4. BOND YIELD BOARD
   ========================================================== */
export const BondYieldBoard = {
  id: 'bond-yield-board',
  name: 'Bond Yield Board',
  icon: '🏦',
  category: 'Market Boards',
  duration: 5,
  defaults: {
    y2: 4.85, y10: 4.40, y30: 4.55,
    prev2: 4.78, prev10: 4.42, prev30: 4.58,
    accent: '#a78bfa'
  },
  fields: [
    { key: 'y2', label: '2Y Yield %', type: 'number' },
    { key: 'y10', label: '10Y Yield %', type: 'number' },
    { key: 'y30', label: '30Y Yield %', type: 'number' },
    { key: 'prev2', label: 'Prev 2Y %', type: 'number' },
    { key: 'prev10', label: 'Prev 10Y %', type: 'number' },
    { key: 'prev30', label: 'Prev 30Y %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, 'TREASURY YIELDS', accent, scale, t, D, 'left');
    liveBadge(ctx, w * 0.72, h * 0.115, t, scale, accent);

    const yields = [
      { label: '2-YEAR', v: Number(p.y2 || 0), prev: Number(p.prev2 || 0) },
      { label: '10-YEAR', v: Number(p.y10 || 0), prev: Number(p.prev10 || 0) },
      { label: '30-YEAR', v: Number(p.y30 || 0), prev: Number(p.prev30 || 0) }
    ];
    const spread = Math.round((yields[1].v - yields[0].v) * 100);
    const inverted = spread < 0;
    let hotY = 0;
    yields.forEach((yy, i) => {
      const bps = Math.abs(yy.v - yy.prev);
      if (bps > Math.abs(yields[hotY].v - yields[hotY].prev)) hotY = i;
    });

    // Cards
    const gap = 18 * scale;
    const cardW = horizontal ? w * 0.20 : (w * 0.88 - gap * 2) / 3;
    const cardH = horizontal ? h * 0.24 : h * 0.14;
    const cardX0 = horizontal ? w * 0.06 : w * 0.06;
    const cardY0 = horizontal ? h * 0.30 : h * 0.24;

    yields.forEach((yy, i) => {
      const x = horizontal ? cardX0 + i * (cardW + gap) : cardX0 + i * (cardW + gap);
      const y = horizontal ? cardY0 : cardY0;
      const bps = Math.round((yy.v - yy.prev) * 100);
      const bpsColor = bps > 0 ? '#ef4444' : bps < 0 ? '#22c55e' : '#94a3b8';

      const cP = seg(t, D, 0.1 + i * 0.09, 0.25, easeOutCubic);
      if (cP <= 0) return;
      const isHot = i === hotY;

      ctx.save();
      ctx.globalAlpha = cP;
      ctx.translate(0, (1 - cP) * 24 * scale + drift(t, 1.5 * scale, 0.9, i));

      drawPanel(ctx, x, y, cardW, cardH, 16, scale);
      if (isHot) {
        ctx.strokeStyle = withAlpha(bpsColor, 0.7 * pulse(t, 1.4, 0.5, 1));
        ctx.lineWidth = 2.4 * scale;
        roundRect(ctx, x, y, cardW, cardH, 16 * scale);
        ctx.stroke();
        ctx.save();
        roundRect(ctx, x, y, cardW, cardH, 16 * scale);
        ctx.clip();
        drawSheen(ctx, x, y, cardW, cardH, t, 0.4);
        ctx.restore();
      }
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 20 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(yy.label, x + 20 * scale, y + 34 * scale);

      const countP = seg(t, D, 0.18 + i * 0.09, 0.3, easeOutExpo);
      const shown = yy.v * (countP >= 0.999 ? tickMul(t, i, 0.00025) : countP);
      fitText(ctx, 800, 40 * scale, shown.toFixed(2) + '%', cardW - 40 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(shown.toFixed(2) + '%', x + 20 * scale, y + 78 * scale);

      setFont(ctx, 700, 18 * scale);
      ctx.fillStyle = bpsColor;
      ctx.fillText(`${bps >= 0 ? '+' : ''}${bps}bps`, x + 20 * scale, y + cardH - 18 * scale);
      ctx.restore();
    });

    // Spread pill
    const spP = seg(t, D, 0.4, 0.22, easeOutBack);
    if (spP > 0) {
      ctx.save();
      ctx.globalAlpha = spP;
      drawPill(ctx,
        `2s10s SPREAD: ${spread > 0 ? '+' : ''}${spread} bps ${inverted ? '• INVERTED ⚠' : '• NORMAL'}`,
        horizontal ? w * 0.24 : w / 2, horizontal ? h * 0.62 : h * 0.44, {
          fontSize: 24 * scale,
          bg: inverted ? withAlpha('#ef4444', 0.16) : withAlpha('#22c55e', 0.14),
          color: inverted ? '#ef4444' : '#22c55e',
          weight: 800, padX: 22 * scale, padY: 9 * scale
        });
      ctx.restore();
    }

    // Mini yield curve (right in landscape, below in portrait)
    const cLeft = horizontal ? w * 0.52 : w * 0.10;
    const cRight = horizontal ? w * 0.92 : w * 0.90;
    const cTop = horizontal ? h * 0.30 : h * 0.52;
    const cBottom = horizontal ? h * 0.72 : h * 0.80;

    const vals = yields.map(y => y.v);
    const minV = Math.min(...vals) * 0.9, maxV = Math.max(...vals) * 1.1;
    const pts = vals.map((v, i) => ({
      x: cLeft + (cRight - cLeft) * (0.1 + 0.4 * i),
      y: cBottom - (cBottom - cTop) * ((v - minV) / ((maxV - minV) || 1))
    }));

    const drawP = seg(t, D, 0.3, 0.4, easeInOutCubic);
    const visCount = Math.max(2, Math.ceil(3 * drawP));

    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1 * scale;
    for (let i = 0; i <= 3; i++) {
      const gy = cTop + ((cBottom - cTop) * i) / 3;
      ctx.beginPath(); ctx.moveTo(cLeft, gy); ctx.lineTo(cRight, gy); ctx.stroke();
    }
    ctx.restore();

    if (inverted) {
      ctx.save();
      ctx.globalAlpha = 0.15 * drawP;
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.lineTo(pts[1].x, pts[1].y);
      ctx.lineTo(pts[1].x, pts[0].y);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.beginPath();
    pts.slice(0, visCount).forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5 * scale;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale;
    ctx.stroke();
    ctx.shadowBlur = 0;

    pts.forEach((pt, i) => {
      const dP = seg(t, D, 0.35 + i * 0.1, 0.2, easeOutBack);
      if (dP <= 0) return;
      ctx.globalAlpha = dP;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 9 * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(['2Y', '10Y', '30Y'][i], pt.x, cBottom + 30 * scale);
    });
    if (visCount >= 2) {
      const headI = visCount - 1;
      const a = pts[Math.max(0, headI - 1)], b = pts[headI];
      const u = (t * 0.55) % 1;
      const hx = lerp(a.x, b.x, u), hy = lerp(a.y, b.y, u);
      const hp = pulse(t, 1.8, 0.8, 1.2);
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(hx, hy, 5 * scale * hp, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    }
    ctx.restore();

    const hitP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (hitP > 0) {
      const hx = cardX0 + hotY * (cardW + gap);
      drawImpactRing(ctx, hx + cardW / 2, cardY0 + cardH / 2, hitP, inverted ? '#ef4444' : accent, scale);
    }
  }
};

/* ==========================================================
   5. FX DASHBOARD — bi-directional strength bars
   ========================================================== */
export const FXDashboard = {
  id: 'fx-dashboard',
  name: 'FX Dashboard',
  icon: '💱',
  category: 'Market Boards',
  duration: 5,
  defaults: {
    pairs: 'EUR/USD | 1.085 | -0.2\nUSD/JPY | 154.2 | +0.5\nGBP/USD | 1.265 | -0.1\nUSD/INR | 83.5 | +0.2\nAUD/USD | 0.655 | -0.4',
    accent: '#22c55e'
  },
  fields: [
    { key: 'pairs', label: 'Rows (Pair | Value | Daily %)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'CURRENCY MARKETS', accent, scale, t, D, 'left');
    liveBadge(ctx, w * 0.72, h * 0.115, t, scale, accent);

    const pairs = parseBoard(p.pairs, 6);
    if (!pairs.length) return;
    let hot = 0;
    pairs.forEach((pr, i) => { if (Math.abs(pr.change) > Math.abs(pairs[hot].change)) hot = i; });

    const listX = w * 0.06, listW = w * 0.88;
    const startY = h * 0.26;
    const rowH = Math.min(82 * scale, (h * 0.56) / pairs.length);
    const maxChg = Math.max(...pairs.map(x => Math.abs(x.change)), 0.5);

    ctx.save();
    const hP = seg(t, D, 0.06, 0.12, easeOutCubic);
    ctx.globalAlpha = hP * 0.7;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 12 * scale);
    ctx.fillStyle = '#64748b';
    ctx.fillText('PAIR', listX, startY - 10 * scale);
    ctx.textAlign = 'right';
    ctx.fillText('LAST', listX + listW * 0.30, startY - 10 * scale);
    ctx.textAlign = 'center';
    ctx.fillText('SESSION', listX + listW * 0.58, startY - 10 * scale);
    ctx.restore();

    boardScan(ctx, listX, startY, listW, rowH * pairs.length, t, scale);

    pairs.forEach((pr, i) => {
      const y = startY + i * rowH;
      const up = pr.change >= 0;
      const color = up ? '#22c55e' : '#ef4444';
      const rP = seg(t, D, 0.08 + i * 0.07, 0.22, easeOutQuart);
      if (rP <= 0) return;
      const isHot = i === hot;
      const raw = parseFloat(String(pr.value).replace(/,/g, '')) || 0;
      const decimals = String(pr.value).includes('.') ? (String(pr.value).split('.')[1] || '').length : 0;
      const shown = (raw * tickMul(t, i, 0.00025)).toFixed(Math.min(4, Math.max(2, decimals)));

      ctx.save();
      popIn(ctx, rP, 0);
      ctx.translate((1 - rP) * -36 * scale, 0);
      if (isHot) {
        roundRect(ctx, listX - 8 * scale, y + 4 * scale, listW + 16 * scale, rowH - 8 * scale, 8 * scale);
        ctx.fillStyle = withAlpha(color, 0.08 * pulse(t, 1.5, 0.55, 1));
        ctx.fill();
      }

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 26 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(pr.name, listX, y + rowH / 2);

      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = isHot ? '#ffffff' : '#94a3b8';
      ctx.textAlign = 'right';
      ctx.fillText(shown, listX + listW * 0.30, y + rowH / 2);

      const barX = listX + listW * 0.36;
      const barW = listW * 0.42;
      const midX = barX + barW / 2;
      roundRect(ctx, barX, y + rowH / 2 - 8 * scale, barW, 16 * scale, 8 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fillRect(midX - 1.5 * scale, y + rowH / 2 - 12 * scale, 3 * scale, 24 * scale);
      const bw = (Math.abs(pr.change) / maxChg) * (barW / 2) * rP;
      if (bw > 0) {
        const bx = up ? midX : midX - bw;
        roundRect(ctx, bx, y + rowH / 2 - 8 * scale, bw, 16 * scale, 8 * scale);
        ctx.fillStyle = color;
        ctx.fill();
      }

      rightPill(ctx, `${pr.change >= 0 ? '+' : ''}${pr.change.toFixed(1)}%`, listX + listW, y + rowH / 2, {
        fontSize: 20 * scale, bg: withAlpha(color, isHot ? 0.28 * pulse(t, 1.4, 0.6, 1) : 0.16), color,
        weight: 800, padX: 14 * scale, padY: 6 * scale
      });
      ctx.restore();
    });

    const vP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (vP > 0) {
      const pr = pairs[hot];
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `MOVER  ${pr.name}  ${pr.change >= 0 ? '+' : ''}${pr.change.toFixed(1)}%`, w / 2, h * 0.90, {
        fontSize: 18 * scale, bg: withAlpha(pr.change >= 0 ? '#22c55e' : '#ef4444', 0.16),
        color: pr.change >= 0 ? '#22c55e' : '#ef4444',
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   6. SECTOR TREEMAP HEATMAP
   ========================================================== */
export const SectorTreemap = {
  id: 'sector-treemap',
  name: 'Sector Treemap',
  icon: '🗂️',
  category: 'Market Boards',
  duration: 5,
  defaults: {
    sectors: 'Tech | 28 | +1.2\nFinancials | 13 | +0.6\nHealthcare | 12 | +0.3\nCons Disc | 10 | -0.5\nComm Svcs | 9 | +0.9\nIndustrials | 8 | +0.2\nEnergy | 4 | +2.1\nUtilities | 3 | -0.4\nReal Estate | 2 | -1.1',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'sectors', label: 'Rows (Sector | Weight % | Change %)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'S&P 500 SECTOR HEATMAP', accent, scale, t, D, 'left');
    liveBadge(ctx, w * 0.78, h * 0.115, t, scale, accent);

    const items = parseLines(p.sectors).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { name: parts[0] || '', weight: parseFloat(parts[1]) || 1, change: parseFloat(parts[2]) || 0 };
    }).sort((a, b) => b.weight - a.weight).slice(0, 10);
    if (!items.length) return;
    const hotItem = items.reduce((a, b) => Math.abs(b.change) > Math.abs(a.change) ? b : a, items[0]);

    // Recursive binary-split treemap
    const blocks = [];
    function layout(list, x, y, bw, bh) {
      if (!list.length) return;
      if (list.length === 1) { blocks.push({ ...list[0], x, y, w: bw, h: bh }); return; }
      const total = list.reduce((s, i2) => s + i2.weight, 0);
      let acc = 0, idx = 1;
      for (let i = 0; i < list.length - 1; i++) {
        acc += list[i].weight; idx = i + 1;
        if (acc >= total / 2) break;
      }
      const a = list.slice(0, idx), b = list.slice(idx);
      const fa = acc / total;
      if (bw >= bh) {
        layout(a, x, y, bw * fa, bh);
        layout(b, x + bw * fa, y, bw * (1 - fa), bh);
      } else {
        layout(a, x, y, bw, bh * fa);
        layout(b, x, y + bh * fa, bw, bh * (1 - fa));
      }
    }
    layout(items, w * 0.06, h * 0.24, w * 0.88, h * 0.62);
    boardScan(ctx, w * 0.06, h * 0.24, w * 0.88, h * 0.62, t, scale);

    let hotBlock = null;
    blocks.forEach((b, i) => {
      const bP = seg(t, D, 0.1 + i * 0.05, 0.25, easeOutCubic);
      if (bP <= 0) return;

      const mag = clamp(Math.abs(b.change) / 2, 0.15, 1);
      const base = b.change >= 0 ? '#22c55e' : '#ef4444';
      const pad = 4 * scale;
      const isHot = b.name === hotItem.name;
      if (isHot) hotBlock = b;

      ctx.save();
      ctx.globalAlpha = bP;

      roundRect(ctx, b.x + pad, b.y + pad, (b.w - pad * 2) * bP, b.h - pad * 2, 10 * scale);
      ctx.fillStyle = withAlpha(base, (0.14 + mag * 0.42) * (isHot ? pulse(t, 1.4, 0.75, 1) : 1));
      ctx.fill();
      ctx.strokeStyle = withAlpha(base, isHot ? 0.85 * pulse(t, 1.4, 0.5, 1) : 0.5);
      ctx.lineWidth = (isHot ? 2.4 : 1.5) * scale;
      ctx.stroke();
      if (isHot) {
        ctx.save();
        roundRect(ctx, b.x + pad, b.y + pad, (b.w - pad * 2) * bP, b.h - pad * 2, 10 * scale);
        ctx.clip();
        drawSheen(ctx, b.x, b.y, b.w, b.h, t, 0.4);
        ctx.restore();
      }

      // Labels only if block is big enough
      if (b.w > 130 * scale && b.h > 90 * scale) {
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        fitText(ctx, 800, 26 * scale, b.name, b.w - 40 * scale);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(b.name, b.x + 18 * scale, b.y + 40 * scale);

        setFont(ctx, 700, 22 * scale);
        ctx.fillStyle = withAlpha('#ffffff', 0.85);
        const shown = b.change * tickMul(t, i, 0.004);
        ctx.fillText(`${shown >= 0 ? '+' : ''}${shown.toFixed(1)}%`, b.x + 18 * scale, b.y + 70 * scale);

        if (b.h > 130 * scale) {
          setFont(ctx, 600, 18 * scale);
          ctx.fillStyle = withAlpha('#ffffff', 0.5);
          ctx.fillText(b.weight.toFixed(0) + '% wt', b.x + 18 * scale, b.y + 96 * scale);
        }
      }
      ctx.restore();
    });

    // Legend
    const legP = seg(t, D, 0.7, 0.2, easeOutCubic);
    if (legP > 0) {
      ctx.save();
      ctx.globalAlpha = legP;
      const ly = h * 0.92;
      const grad = ctx.createLinearGradient(w * 0.35, 0, w * 0.65, 0);
      grad.addColorStop(0, '#ef4444');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.15)');
      grad.addColorStop(1, '#22c55e');
      roundRect(ctx, w * 0.35, ly - 8 * scale, w * 0.3, 16 * scale, 8 * scale);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      setFont(ctx, 600, 18 * scale); ctx.fillStyle = '#ef4444';
      ctx.fillText('-2%', w * 0.33, ly);
      ctx.textAlign = 'left'; ctx.fillStyle = '#22c55e';
      ctx.fillText('+2%', w * 0.67, ly);
      ctx.restore();
    }
    const hitP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (hitP > 0 && hotBlock) {
      drawImpactRing(ctx, hotBlock.x + hotBlock.w / 2, hotBlock.y + hotBlock.h / 2, hitP,
        hotItem.change >= 0 ? '#22c55e' : '#ef4444', scale);
    }
  }
};

/* ==========================================================
   7. EARNINGS WEEK CALENDAR
   ========================================================== */
export const EarningsWeek = {
  id: 'earnings-week',
  name: 'Earnings Week Calendar',
  icon: '📆',
  category: 'Market Boards',
  duration: 5,
  defaults: {
    days: 'MON | NVDA, TGT, LOW\nTUE | HD, TJX, INTU\nWED | CRM, SNOW, WDAY\nTHU | WMT, COST, DE\nFRI | DELL, GAP, M',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'days', label: 'Rows (DAY | Ticker, Ticker…)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, 'EARNINGS WEEK AHEAD', accent, scale, t, D, 'left');
    liveBadge(ctx, w * 0.78, h * 0.115, t, scale, accent);

    const days = parseLines(p.days).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { day: parts[0] || '', tickers: (parts[1] || '').split(',').map(s => s.trim()).filter(Boolean).slice(0, 5) };
    }).slice(0, 5);
    if (!days.length) return;
    const focus = Math.min(days.length - 1, 2);
    const names = days.reduce((n, d) => n + d.tickers.length, 0);

    const cols = horizontal ? days.length : 2;
    const rowsN = Math.ceil(days.length / cols);
    const gap = 16 * scale;
    const gridX = w * 0.06, gridY = h * 0.26;
    const gridW = w * 0.88, gridH = h * (horizontal ? 0.56 : 0.58);
    const colW = (gridW - gap * (cols - 1)) / cols;
    const colH = (gridH - gap * (rowsN - 1)) / rowsN;

    days.forEach((d, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const x = gridX + col * (colW + gap);
      const y = gridY + row * (colH + gap);
      const dP = seg(t, D, 0.08 + i * 0.08, 0.22, easeOutCubic);
      if (dP <= 0) return;
      const isFocus = i === focus;

      ctx.save();
      popIn(ctx, dP, 24 * scale);
      drawPanel(ctx, x, y, colW, colH, 16, scale);
      if (isFocus) {
        ctx.strokeStyle = withAlpha(accent, 0.55 * pulse(t, 1.3, 0.5, 1));
        ctx.lineWidth = 2.4 * scale;
        roundRect(ctx, x, y, colW, colH, 16 * scale);
        ctx.stroke();
        ctx.save();
        roundRect(ctx, x, y, colW, colH, 16 * scale);
        ctx.clip();
        drawSheen(ctx, x, y, colW, colH, t, 0.4);
        ctx.restore();
      }
      ctx.fillStyle = withAlpha(accent, isFocus ? 0.22 * pulse(t, 1.2, 0.7, 1) : 0.14);
      roundRect(ctx, x, y, colW, 48 * scale, 16 * scale);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(d.day.toUpperCase(), x + colW / 2, y + 24 * scale);

      d.tickers.forEach((tk, ti) => {
        const tkP = seg(t, D, 0.18 + i * 0.08 + ti * 0.05, 0.16, easeOutBack);
        if (tkP <= 0) return;
        const ty = y + 68 * scale + ti * 50 * scale;
        if (ty + 38 * scale > y + colH) return;
        ctx.save();
        ctx.globalAlpha = dP * tkP;
        setFont(ctx, 800, 20 * scale);
        const tw = ctx.measureText(tk).width + 28 * scale;
        const tx = x + colW / 2 - tw / 2;
        roundRect(ctx, tx, ty, tw, 36 * scale, 8 * scale);
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fill();
        ctx.strokeStyle = withAlpha('#ffffff', 0.12 + (isFocus ? 0.12 * pulse(t + ti, 1.5, 0, 1) : 0));
        ctx.lineWidth = 1.4 * scale;
        ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        ctx.textAlign = 'center';
        ctx.fillText(tk, tx + tw / 2, ty + 18 * scale);
        ctx.restore();
      });
      ctx.restore();
    });

    const vP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `${names} NAMES  ·  FOCUS ${days[focus].day.toUpperCase()}`, w / 2, h * 0.90, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   8. IPO RADAR
   ========================================================== */
export const IPORadar = {
  id: 'ipo-radar',
  name: 'IPO Radar',
  icon: '🎯',
  category: 'Market Boards',
  duration: 5,
  defaults: {
    ipos: 'Stripe | STRI | Mar 14 | $65B\nKlarna | KLNA | Mar 21 | $18B\nDatabricks | DTBK | Apr 02 | $62B\nShein | SHEN | Apr 18 | $45B',
    accent: '#a78bfa'
  },
  fields: [
    { key: 'ipos', label: 'Rows (Company | Ticker | Date | Valuation)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'IPO RADAR — UPCOMING LISTINGS', accent, scale, t, D, 'left');

    const rows = parseLines(p.ipos).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { name: parts[0] || '', ticker: parts[1] || '', date: parts[2] || '', val: parts[3] || '' };
    }).slice(0, 5);
    if (!rows.length) return;

    const listX = w * 0.06, listW = w * 0.88;
    const startY = h * 0.27;
    const gap = 14 * scale;
    const rowH = Math.min(92 * scale, (h * 0.58 - gap * (rows.length - 1)) / rows.length);

    rows.forEach((r, i) => {
      const y = startY + i * (rowH + gap);
      const rP = seg(t, D, 0.1 + i * 0.09, 0.26, easeOutCubic);
      if (rP <= 0) return;

      ctx.save();
      ctx.globalAlpha = rP;
      ctx.translate((1 - rP) * -50 * scale, 0);

      drawPanel(ctx, listX, y, listW, rowH, 16, scale);

      // Radar icon
      const icX = listX + 46 * scale, icY = y + rowH / 2;
      const sweep = (t * 2 + i * 0.7) % (Math.PI * 2);
      ctx.beginPath();
      ctx.arc(icX, icY, 22 * scale, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha(accent, 0.4);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(icX, icY);
      ctx.lineTo(icX + Math.cos(sweep) * 22 * scale, icY + Math.sin(sweep) * 22 * scale);
      ctx.strokeStyle = accent;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(icX, icY, 4 * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();

      // Name + ticker
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      fitText(ctx, 800, 28 * scale, r.name, listW * 0.34);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(r.name, listX + 86 * scale, icY - 12 * scale);
      setFont(ctx, 700, 20 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(r.ticker, listX + 86 * scale, icY + 18 * scale);

      // Date chip
      rightPill(ctx, '📅 ' + r.date, listX + listW - 190 * scale, icY, {
        fontSize: 20 * scale, bg: 'rgba(255,255,255,0.06)', color: '#94a3b8',
        weight: 700, padX: 14 * scale, padY: 7 * scale
      });

      // Valuation pill (right)
      rightPill(ctx, r.val, listX + listW - 20 * scale, icY, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 800, padX: 16 * scale, padY: 7 * scale
      });

      ctx.restore();
    });
  }
};

/* ==========================================================
   9. EX-DIVIDEND WEEK
   ========================================================== */
export const ExDividendWeek = {
  id: 'ex-dividend',
  name: 'Ex-Dividend Week',
  icon: '💵',
  category: 'Market Boards',
  duration: 5,
  defaults: {
    rows: 'JNJ | Thu | 3.1\nPG | Fri | 2.4\nKO | Wed | 3.0\nVZ | Thu | 6.4\nXOM | Mon | 3.4',
    accent: '#22c55e'
  },
  fields: [
    { key: 'rows', label: 'Rows (TICKER | Ex-Date | Yield %)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'EX-DIVIDEND THIS WEEK', accent, scale, t, D, 'left');
    liveBadge(ctx, w * 0.78, h * 0.115, t, scale, accent);

    const rows = parseBoard(p.rows, 6).map(r => ({ ...r, yieldV: Math.abs(r.change) }));
    if (!rows.length) return;
    const maxY = Math.max(...rows.map(r => r.yieldV), 1);
    let hot = 0;
    rows.forEach((r, i) => { if (r.yieldV > rows[hot].yieldV) hot = i; });

    const listX = w * 0.06, listW = w * 0.88;
    const startY = h * 0.26;
    const rowH = Math.min(82 * scale, (h * 0.56) / rows.length);

    boardScan(ctx, listX, startY, listW, rowH * rows.length, t, scale);

    rows.forEach((r, i) => {
      const y = startY + i * rowH;
      const rP = seg(t, D, 0.08 + i * 0.07, 0.22, easeOutQuart);
      if (rP <= 0) return;
      const isHot = i === hot;
      const shownY = r.yieldV * rP;

      ctx.save();
      popIn(ctx, rP, 0);
      ctx.translate((1 - rP) * -36 * scale, 0);
      if (isHot) {
        roundRect(ctx, listX - 8 * scale, y + 4 * scale, listW + 16 * scale, rowH - 8 * scale, 8 * scale);
        ctx.fillStyle = withAlpha(accent, 0.10 * pulse(t, 1.4, 0.55, 1));
        ctx.fill();
      }

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 28 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(truncate(r.name, 7), listX, y + rowH / 2);

      setFont(ctx, 700, 18 * scale);
      const dText = 'EX-' + String(r.value).toUpperCase();
      const dW = ctx.measureText(dText).width + 24 * scale;
      roundRect(ctx, listX + 118 * scale, y + rowH / 2 - 18 * scale, dW, 36 * scale, 8 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(dText, listX + 118 * scale + 12 * scale, y + rowH / 2);

      const barX = listX + listW * 0.38;
      const barW = listW * 0.38;
      roundRect(ctx, barX, y + rowH / 2 - 8 * scale, barW, 16 * scale, 8 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      const bw = (shownY / maxY) * barW;
      if (bw > 0) {
        const grad = ctx.createLinearGradient(barX, 0, barX + bw, 0);
        grad.addColorStop(0, withAlpha(accent, 0.45));
        grad.addColorStop(1, accent);
        roundRect(ctx, barX, y + rowH / 2 - 8 * scale, bw, 16 * scale, 8 * scale);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      rightPill(ctx, shownY.toFixed(1) + '% YIELD', listX + listW, y + rowH / 2, {
        fontSize: 20 * scale, bg: withAlpha(accent, isHot ? 0.28 * pulse(t, 1.3, 0.6, 1) : 0.16), color: accent,
        weight: 800, padX: 14 * scale, padY: 6 * scale
      });
      ctx.restore();
    });

    const vP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `HIGHEST  ${rows[hot].name}  ${rows[hot].yieldV.toFixed(1)}%`, w / 2, h * 0.90, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   10. CENTRAL BANK RATE BOARD
   ========================================================== */
export const CentralBankBoard = {
  id: 'central-bank-board',
  name: 'Central Bank Rates',
  icon: '🏛️',
  category: 'Market Boards',
  duration: 5,
  defaults: {
    banks: 'FED | 5.50 | 0\nECB | 4.50 | -0.25\nBOE | 5.25 | 0\nBOJ | 0.50 | +0.15\nRBA | 4.35 | 0',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'banks', label: 'Rows (BANK | Rate % | Last Move)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, 'GLOBAL POLICY SNAPSHOT', accent, scale, t, D, 'left');
    liveBadge(ctx, w * 0.72, h * 0.115, t, scale, accent);

    const banks = parseBoard(p.banks, 6);
    if (!banks.length) return;
    let hotB = 0;
    banks.forEach((b, i) => { if (Math.abs(b.change) > Math.abs(banks[hotB].change)) hotB = i; });

    const cuts = banks.filter(b => b.change < 0).length;
    const hikes = banks.filter(b => b.change > 0).length;
    const holds = banks.length - cuts - hikes;

    const sumP = seg(t, D, 0.08, 0.2, easeOutCubic);
    if (sumP > 0) {
      ctx.save();
      ctx.globalAlpha = sumP;
      rightPill(ctx, `${cuts} CUT • ${holds} HOLD • ${hikes} HIKE`, w * 0.94, h * 0.115, {
        fontSize: 20 * scale, bg: 'rgba(255,255,255,0.06)', color: '#94a3b8',
        weight: 700, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    }

    const cols = horizontal ? Math.min(banks.length, 5) : 2;
    const rowsN = Math.ceil(banks.length / cols);
    const gap = 18 * scale;
    const gridX = w * 0.06, gridY = h * 0.26;
    const gridW = w * 0.88, gridH = h * (horizontal ? 0.44 : 0.56);
    const cellW = (gridW - gap * (cols - 1)) / cols;
    const cellH = (gridH - gap * (rowsN - 1)) / rowsN;

    banks.forEach((b, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const x = gridX + col * (cellW + gap);
      const y = gridY + row * (cellH + gap);

      const moveColor = b.change < 0 ? '#22c55e' : b.change > 0 ? '#ef4444' : '#94a3b8';
      const moveText = b.change === 0 ? '● HOLD' : `${b.change > 0 ? '▲' : '▼'} ${Math.abs(b.change * 100).toFixed(0)}bps`;

      const cP = seg(t, D, 0.1 + i * 0.08, 0.26, easeOutBack);
      if (cP <= 0) return;
      const isHot = i === hotB;

      ctx.save();
      ctx.globalAlpha = cP;
      const flip = Math.min(cP * 1.6, 1);
      ctx.translate(x + cellW / 2, y + cellH / 2);
      ctx.scale(1, flip);
      ctx.translate(-(x + cellW / 2), -(y + cellH / 2));

      drawPanel(ctx, x, y, cellW, cellH, 18, scale);
      if (isHot) {
        ctx.strokeStyle = withAlpha(moveColor, 0.7 * pulse(t, 1.4, 0.5, 1));
        ctx.lineWidth = 2.4 * scale;
        roundRect(ctx, x, y, cellW, cellH, 18 * scale);
        ctx.stroke();
        ctx.save();
        roundRect(ctx, x, y, cellW, cellH, 18 * scale);
        ctx.clip();
        drawSheen(ctx, x, y, cellW, cellH, t, 0.4);
        ctx.restore();
      }
      ctx.fillStyle = moveColor;
      roundRect(ctx, x, y, cellW, 7 * scale, 3.5 * scale);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 26 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(b.name, x + cellW / 2, y + 46 * scale);

      const countP = seg(t, D, 0.2 + i * 0.08, 0.3, easeOutExpo);
      const rateTxt = (Number(b.value) * countP * tickMul(t, i, 0.0002)).toFixed(2) + '%';
      fitText(ctx, 800, 46 * scale, rateTxt, cellW - 40 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(rateTxt, x + cellW / 2, y + cellH * 0.62);

      const mP = seg(t, D, 0.35 + i * 0.08, 0.2, easeOutCubic);
      ctx.globalAlpha = cP * mP;
      drawPill(ctx, moveText, x + cellW / 2, y + cellH - 34 * scale, {
        fontSize: 18 * scale, bg: withAlpha(moveColor, isHot ? 0.28 * pulse(t, 1.3, 0.6, 1) : 0.14), color: moveColor,
        weight: 800, padX: 14 * scale, padY: 6 * scale
      });

      ctx.restore();
    });

    const hitP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (hitP > 0) {
      const col = hotB % cols, row = Math.floor(hotB / cols);
      const hx = gridX + col * (cellW + gap);
      const hy = gridY + row * (cellH + gap);
      const moveColor = banks[hotB].change < 0 ? '#22c55e' : banks[hotB].change > 0 ? '#ef4444' : accent;
      drawImpactRing(ctx, hx + cellW / 2, hy + cellH / 2, hitP, moveColor, scale);
    }

    // Footnote
    const footP = seg(t, D, 0.7, 0.2, easeOutCubic);
    if (footP > 0) {
      ctx.save();
      ctx.globalAlpha = footP * 0.7;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 18 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText('POLICY RATE • LAST DECISION MOVE', w / 2, h * 0.92);
      ctx.restore();
    }
  }
};
