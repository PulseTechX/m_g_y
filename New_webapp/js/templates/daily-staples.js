/* ============================================
   daily-staples.js
   The 10 every-episode workhorses:
   1. Global Markets Grid
   2. Economic Calendar Day
   3. Top Movers Leaderboard
   4. Company Profile Card
   5. Annotated Stock Chart
   6. Cold-Open Stat Spotlight
   7. Person Quote Card
   8. Today's Agenda Rundown
   9. Key Takeaways
   10. Disclaimer Card
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines, wrapText,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawSheen, drawMotionBlurText
} from '../engine/renderer.js';

/* ---------- local helpers (no import changes needed) ---------- */

function fitText(ctx, weight, size, text, maxW) {
  setFont(ctx, weight, size);
  const tw = ctx.measureText(text).width;
  if (tw > maxW && tw > 0) setFont(ctx, weight, Math.max(12, size * (maxW / tw)));
}

// Right-anchored pill (never spills off-canvas)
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

// Deterministic pseudo-sparkline (same every render → export-safe)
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

function initialsOf(name) {
  return String(name || '?').split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase();
}

function tickMul(t, i, amp = 0.0007) {
  return 1 + Math.sin(t * 11.2 + i * 2.17) * amp;
}

function countUpText(str, p) {
  const s = String(str ?? '');
  const m = s.match(/^([^\d\-+]*)([-+]?\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m || p >= 0.999) return s;
  const num = parseFloat(m[2].replace(/,/g, ''));
  if (!isFinite(num)) return s;
  const dec = (m[2].split('.')[1] || '').length;
  return m[1] + (num * p).toFixed(dec) + m[3];
}

/* ==========================================================
   1. GLOBAL MARKETS GRID
   ========================================================== */
export const GlobalMarketsGrid = {
  id: 'global-markets-grid',
  name: 'Global Markets Grid',
  icon: '🌐',
  category: 'Daily Staples',
  duration: 5,
  defaults: {
    markets: 'S&P 500 | 6,120.4 | +0.8\nNASDAQ | 19,845.2 | +1.2\nDOW JONES | 44,210.8 | +0.4\nSTOXX 600 | 512.3 | -0.3\nNIKKEI 225 | 39,480.6 | +0.9\nHANG SENG | 17,320.1 | -1.1',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'markets', label: 'Rows (Name | Value | Change %)', type: 'textarea' },
    { key: 'accent',  label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, 'GLOBAL MARKETS SNAPSHOT', accent, scale, t, D, 'left');

    // LIVE badge top-right
    const liveP = seg(t, D, 0.08, 0.2, easeOutCubic);
    if (liveP > 0) {
      const pulse = 0.5 + Math.sin(t * 5) * 0.5;
      ctx.save();
      ctx.globalAlpha = liveP;
      rightPill(ctx, '● LIVE', w - w * 0.06, h * 0.115, {
        fontSize: 20 * scale, bg: withAlpha('#ef4444', 0.10 + 0.08 * pulse),
        color: '#ef4444', weight: 800, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    }

    const tiles = parseLines(p.markets).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { name: parts[0] || '', value: parts[1] || '', change: parseFloat(parts[2]) || 0 };
    }).slice(0, 6);
    if (!tiles.length) return;

    const cols = horizontal ? 3 : 2;
    const rowsN = Math.ceil(tiles.length / cols);
    const gap = 18 * scale;
    const gridX = w * 0.06, gridY = h * 0.24;
    const gridW = w * 0.88, gridH = h * (horizontal ? 0.56 : 0.62);
    const cellW = (gridW - gap * (cols - 1)) / cols;
    const cellH = (gridH - gap * (rowsN - 1)) / rowsN;

    tiles.forEach((m, i) => {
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

      // Tile
      roundRect(ctx, x, y, cellW, cellH, 18 * scale);
      ctx.fillStyle = withAlpha(color, 0.07);
      ctx.fill();
      ctx.strokeStyle = withAlpha(color, 0.35);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.fillStyle = color;
      roundRect(ctx, x, y, 6 * scale, cellH, 3 * scale);
      ctx.fill();

      // Name
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      fitText(ctx, 700, 24 * scale, m.name, cellW - 40 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(m.name, x + 22 * scale, y + 38 * scale);

      // Value
      fitText(ctx, 800, 42 * scale, m.value, cellW - 130 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(m.value, x + 22 * scale, y + 88 * scale);

      // Change pill (right-anchored)
      rightPill(ctx, `${up ? '▲' : '▼'} ${Math.abs(m.change).toFixed(1)}%`, x + cellW - 16 * scale, y + 38 * scale, {
        fontSize: 20 * scale, bg: withAlpha(color, 0.16), color,
        weight: 800, padX: 14 * scale, padY: 6 * scale
      });

      // Deterministic sparkline
      const spY = y + cellH - 46 * scale, spH = 30 * scale;
      const pts = sparkPoints(i + 3, 16, up ? 1 : -1);
      const mn = Math.min(...pts), mx = Math.max(...pts);
      const reveal = Math.max(2, Math.ceil(16 * seg(t, D, 0.2 + i * 0.07, 0.4, easeInOutCubic)));
      ctx.beginPath();
      for (let k = 0; k < reveal; k++) {
        const px = x + 20 * scale + ((cellW - 40 * scale) * k) / 15;
        const py = spY + spH - ((pts[k] - mn) / ((mx - mn) || 1)) * spH;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = withAlpha(color, 0.7);
      ctx.lineWidth = 2.5 * scale;
      ctx.lineJoin = 'round';
      ctx.stroke();

      ctx.restore();
    });
  }
};

/* ==========================================================
   2. ECONOMIC CALENDAR DAY
   ========================================================== */
export const EconCalendarDay = {
  id: 'econ-calendar',
  name: 'Economic Calendar',
  icon: '📅',
  category: 'Daily Staples',
  duration: 5,
  defaults: {
    events: '8:30 | CPI YoY | 3 | 2.9% | 3.1%\n10:00 | Consumer Sentiment | 2 | 78.0 | \n14:00 | 10Y Note Auction | 2 | 4.35% | \n16:30 | Fed Balance Sheet | 1 |  | ',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'events', label: 'Rows (Time | Event | Importance 1-3 | Expected | Actual)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, "TODAY'S ECONOMIC CALENDAR", accent, scale, t, D, 'left');

    const rows = parseLines(p.events).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return {
        time: parts[0] || '', event: parts[1] || '',
        imp: clamp(parseInt(parts[2]) || 1, 1, 3),
        expected: parts[3] || '', actual: parts[4] || ''
      };
    }).slice(0, 5);
    if (!rows.length) return;

    const listX = w * 0.06, listW = w * 0.88;
    const listY = h * 0.26;
    const gap = 14 * scale;
    const rowH = Math.min(96 * scale, (h * 0.60 - gap * (rows.length - 1)) / rows.length);

    rows.forEach((r, i) => {
      const y = listY + i * (rowH + gap);
      const rowP = seg(t, D, 0.1 + i * 0.09, 0.28, easeOutCubic);
      if (rowP <= 0) return;

      ctx.save();
      ctx.globalAlpha = rowP;
      ctx.translate((1 - rowP) * -60 * scale, 0);

      drawPanel(ctx, listX, y, listW, rowH, 16, scale);

      // Time chip
      const chipW = 96 * scale;
      roundRect(ctx, listX + 16 * scale, y + rowH / 2 - 24 * scale, chipW, 48 * scale, 10 * scale);
      ctx.fillStyle = withAlpha(accent, 0.14);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 24 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(r.time, listX + 16 * scale + chipW / 2, y + rowH / 2);

      // Event name
      ctx.textAlign = 'left';
      fitText(ctx, 700, 28 * scale, r.event, listW * 0.42);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(r.event, listX + 132 * scale, y + rowH / 2 - (r.imp ? 8 * scale : 0));

      // Importance stars
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#f59e0b';
      ctx.fillText('★'.repeat(r.imp) + '☆'.repeat(3 - r.imp), listX + 132 * scale, y + rowH / 2 + 22 * scale);

      // Expected
      if (r.expected) {
        ctx.textAlign = 'right';
        setFont(ctx, 600, 22 * scale);
        ctx.fillStyle = '#64748b';
        ctx.fillText('EXP ' + r.expected, listX + listW - 190 * scale, y + rowH / 2);
      }

      // Actual pill or pending
      if (r.actual) {
        const expN = parseFloat(r.expected), actN = parseFloat(r.actual);
        const surprise = !isNaN(expN) && !isNaN(actN) ? actN - expN : 0;
        const sColor = Math.abs(surprise) < 0.001 ? '#38bdf8' : (surprise > 0 ? '#ef4444' : '#22c55e');
        rightPill(ctx, 'ACT ' + r.actual, listX + listW - 20 * scale, y + rowH / 2, {
          fontSize: 22 * scale, bg: withAlpha(sColor, 0.16), color: sColor,
          weight: 800, padX: 16 * scale, padY: 7 * scale
        });
      } else {
        const pulse = 0.5 + Math.sin(t * 4 + i) * 0.5;
        rightPill(ctx, '⏳ PENDING', listX + listW - 20 * scale, y + rowH / 2, {
          fontSize: 20 * scale, bg: withAlpha('#f59e0b', 0.10 + 0.08 * pulse),
          color: '#f59e0b', weight: 700, padX: 14 * scale, padY: 7 * scale
        });
      }

      ctx.restore();
    });

    // Footer note
    const footP = seg(t, D, 0.7, 0.2, easeOutCubic);
    if (footP > 0) {
      ctx.save();
      ctx.globalAlpha = footP * 0.7;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 18 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText('ALL TIMES ET  •  ★ = MARKET IMPACT', w / 2, h * 0.92);
      ctx.restore();
    }
  }
};

/* ==========================================================
   3. TOP MOVERS LEADERBOARD
   ========================================================== */
export const TopMovers = {
  id: 'top-movers',
  name: 'Top Movers Leaderboard',
  icon: '🏆',
  category: 'Daily Staples',
  duration: 5,
  defaults: {
    gainers: 'NVDA | +6.8\nSMCI | +5.2\nCOIN | +4.1',
    losers: 'INTC | -4.9\nBA | -3.6\nDIS | -2.8',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'gainers', label: 'Gainers (TICKER | +%)', type: 'textarea' },
    { key: 'losers',  label: 'Losers (TICKER | -%)',  type: 'textarea' },
    { key: 'accent',  label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, "TODAY'S TOP MOVERS", accent, scale, t, D, 'center');

    const liveA = pulse(t, 1.6, 0.55, 1);
    ctx.save();
    ctx.globalAlpha = seg(t, D, 0.06, 0.18, easeOutCubic);
    rightPill(ctx, '● LIVE', w * 0.94, h * 0.115, {
      fontSize: 18 * scale, bg: withAlpha('#ef4444', 0.10 + 0.10 * liveA),
      color: '#ef4444', weight: 800, padX: 14 * scale, padY: 6 * scale
    });
    ctx.restore();

    const gainers = parseLines(p.gainers).map(l => { const a = l.split('|').map(s => s.trim()); return { t: a[0] || '', v: parseFloat(a[1]) || 0 }; }).slice(0, 3);
    const losers = parseLines(p.losers).map(l => { const a = l.split('|').map(s => s.trim()); return { t: a[0] || '', v: parseFloat(a[1]) || 0 }; }).slice(0, 3);
    const maxV = Math.max(...gainers.concat(losers).map(x => Math.abs(x.v)), 1);
    const hot = { abs: 0, x: 0, y: 0, color: accent };
    gainers.concat(losers).forEach(m => { if (Math.abs(m.v) > hot.abs) hot.abs = Math.abs(m.v); });

    const panelW = horizontal ? w * 0.40 : w * 0.84;
    const panelH = horizontal ? h * 0.52 : h * 0.30;
    const gap = horizontal ? w * 0.04 : h * 0.03;
    const x1 = horizontal ? (w - panelW * 2 - gap) / 2 : (w - panelW) / 2;
    const y1 = horizontal ? h * 0.28 : h * 0.26;
    const x2 = horizontal ? x1 + panelW + gap : x1;
    const y2 = horizontal ? y1 : y1 + panelH + gap;

    function drawSide(x, y, list, isGain, delay) {
      const headColor = isGain ? '#22c55e' : '#ef4444';
      const pP = seg(t, D, delay, 0.28, easeOutCubic);
      if (pP <= 0) return;

      ctx.save();
      popIn(ctx, pP, 30 * scale);

      drawPanel(ctx, x, y, panelW, panelH, 22, scale);
      ctx.save();
      roundRect(ctx, x, y, panelW, panelH, 22 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, panelW, panelH, t + delay, 0.42);
      ctx.restore();
      ctx.fillStyle = headColor;
      roundRect(ctx, x, y, panelW, 8 * scale, 4 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 28 * scale);
      ctx.fillStyle = headColor;
      ctx.fillText(isGain ? '🚀 TOP GAINERS' : '📉 TOP LOSERS', x + 28 * scale, y + 44 * scale);

      list.forEach((m, i) => {
        const rP = seg(t, D, delay + 0.12 + i * 0.09, 0.25, easeOutCubic);
        if (rP <= 0) return;
        const ry = y + 84 * scale + i * ((panelH - 100 * scale) / 3) + drift(t, 1.2 * scale, 1.1, i);
        const rh = (panelH - 120 * scale) / 3;
        const isHot = hot.abs > 0 && Math.abs(m.v) === hot.abs;

        ctx.save();
        ctx.globalAlpha = pP * rP;
        ctx.translate(x + panelW / 2, ry + rh / 2);
        ctx.scale(slamScale(rP), slamScale(rP));
        ctx.translate(-(x + panelW / 2), -(ry + rh / 2));

        if (isHot) {
          roundRect(ctx, x + 12 * scale, ry, panelW - 24 * scale, rh, 10 * scale);
          ctx.fillStyle = withAlpha(headColor, 0.10 * pulse(t, 1.4, 0.55, 1));
          ctx.fill();
          hot.x = x + panelW * 0.57;
          hot.y = ry + rh / 2;
          hot.color = headColor;
        }

        setFont(ctx, 800, 26 * scale);
        ctx.fillStyle = '#64748b';
        ctx.fillText(String(i + 1), x + 28 * scale, ry + rh / 2);

        setFont(ctx, 800, 30 * scale);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(truncate(m.t, 8), x + 58 * scale, ry + rh / 2);

        const barX = x + panelW * 0.38;
        const barMaxW = panelW * 0.38;
        roundRect(ctx, barX, ry + rh / 2 - 8 * scale, barMaxW, 16 * scale, 8 * scale);
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fill();
        const tick = rP > 0.92 ? tickMul(t, i, 0.012) : 1;
        const bw = (Math.abs(m.v) / maxV) * barMaxW * rP * (isHot ? pulse(t, 1.2, 0.96, 1) : 1);
        if (bw > 0) {
          roundRect(ctx, barX, ry + rh / 2 - 8 * scale, bw, 16 * scale, 8 * scale);
          ctx.fillStyle = headColor;
          ctx.fill();
        }

        const shown = m.v * Math.min(1, rP * 1.15) * tick;
        rightPill(ctx, `${shown >= 0 ? '+' : ''}${formatNumber(Math.abs(shown), '', '', 1)}%`, x + panelW - 20 * scale, ry + rh / 2, {
          fontSize: 22 * scale, bg: withAlpha(headColor, isHot ? 0.22 * pulse(t, 1.4, 0.7, 1) : 0.16), color: headColor,
          weight: 800, padX: 14 * scale, padY: 7 * scale
        });

        ctx.restore();
      });

      ctx.restore();
    }

    drawSide(x1, y1, gainers, true, 0.12);
    drawSide(x2, y2, losers, false, 0.28);
    drawImpactRing(ctx, hot.x || (x1 + panelW / 2), hot.y || (y1 + 90 * scale), seg(t, D, 0.58, 0.16, easeOutCubic), hot.color, scale);
  }
};

/* ==========================================================
   4. COMPANY PROFILE CARD
   ========================================================== */
export const CompanyProfile = {
  id: 'company-profile',
  name: 'Company Profile Card',
  icon: '🏢',
  category: 'Daily Staples',
  duration: 4,
  defaults: {
    ticker: 'NVDA',
    name: 'NVIDIA Corporation',
    sector: 'Semiconductors',
    marketCap: '$3.1T',
    pe: '64.2',
    divYield: '0.03%',
    about: 'Designs GPUs and full-stack AI platforms powering data centers, gaming and autonomous systems.',
    accent: '#76b900'
  },
  fields: [
    { key: 'ticker',    label: 'Ticker',        type: 'text' },
    { key: 'name',      label: 'Company Name',  type: 'text' },
    { key: 'sector',    label: 'Sector',        type: 'text' },
    { key: 'marketCap', label: 'Market Cap',    type: 'text' },
    { key: 'pe',        label: 'P/E Ratio',     type: 'text' },
    { key: 'divYield',  label: 'Div Yield',     type: 'text' },
    { key: 'about',     label: 'One-line About',type: 'textarea' },
    { key: 'accent',    label: 'Accent Color',  type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    const cardW = Math.min(w * 0.78, 1250 * scale);
    const cardH = horizontal ? h * 0.54 : h * 0.66;
    const cardX = (w - cardW) / 2;
    const cardY = (h - cardH) / 2;

    const cardP = seg(t, D, 0.08, 0.3, easeOutCubic);
    ctx.save();
    popIn(ctx, cardP, 40 * scale);
    ctx.translate(0, drift(t, 2 * scale, 0.7, 0));

    drawPanel(ctx, cardX, cardY, cardW, cardH, 28, scale);
    ctx.save();
    roundRect(ctx, cardX, cardY, cardW, cardH, 28 * scale);
    ctx.clip();
    drawSheen(ctx, cardX, cardY, cardW, cardH, t, 0.32);
    ctx.restore();
    ctx.fillStyle = accent;
    roundRect(ctx, cardX, cardY, cardW, 8 * scale, 4 * scale);
    ctx.fill();

    const monoR = (horizontal ? 74 : 62) * scale * pulse(t, 0.85, 0.97, 1.04);
    const mX = horizontal ? cardX + 120 * scale : cardX + cardW / 2;
    const mY = horizontal ? cardY + 130 * scale : cardY + 110 * scale;

    const ringP = seg(t, D, 0.2, 0.35, easeInOutCubic);
    ctx.beginPath();
    ctx.arc(mX, mY, monoR, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.12);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mX, mY, monoR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ringP);
    ctx.strokeStyle = accent;
    ctx.lineWidth = (4 + pulse(t, 1.1, 0, 1.4)) * scale;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, monoR * 0.72);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(initialsOf(p.name), mX, mY);

    const textX = horizontal ? cardX + 230 * scale : cardX + 40 * scale;
    const nameY = horizontal ? cardY + 100 * scale : cardY + 210 * scale;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    fitText(ctx, 800, 46 * scale, p.name || '', cardW - (horizontal ? 280 : 80) * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.name || '', textX, nameY);

    const chipP = seg(t, D, 0.3, 0.2, easeOutBack);
    ctx.save();
    ctx.globalAlpha = cardP * chipP;
    ctx.translate(textX + 40 * scale, nameY + 42 * scale);
    ctx.scale(slamScale(chipP), slamScale(chipP));
    ctx.translate(-(textX + 40 * scale), -(nameY + 42 * scale));
    setFont(ctx, 800, 24 * scale);
    const tickW = ctx.measureText(p.ticker || '').width + 36 * scale;
    roundRect(ctx, textX, nameY + 20 * scale, tickW, 44 * scale, 10 * scale);
    ctx.fillStyle = withAlpha(accent, 0.16 * pulse(t, 1.2, 0.75, 1));
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.textBaseline = 'middle';
    ctx.fillText(p.ticker || '', textX + 18 * scale, nameY + 42 * scale);
    ctx.restore();

    ctx.globalAlpha = cardP;
    setFont(ctx, 700, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.sector || '', textX + tickW + 24 * scale, nameY + 42 * scale);

    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 2 * scale;
    const divY = horizontal ? cardY + 230 * scale : cardY + 300 * scale;
    ctx.beginPath();
    ctx.moveTo(cardX + 40 * scale, divY);
    ctx.lineTo(cardX + cardW - 40 * scale, divY);
    ctx.stroke();

    const stats = [
      { l: 'MARKET CAP', v: p.marketCap || '—' },
      { l: 'P/E RATIO', v: p.pe || '—' },
      { l: 'DIV YIELD', v: p.divYield || '—' }
    ];
    const statY = divY + 60 * scale;
    const colW = (cardW - 80 * scale) / 3;
    stats.forEach((s, i) => {
      const sP = seg(t, D, 0.4 + i * 0.09, 0.22, easeOutExpo);
      ctx.save();
      ctx.globalAlpha = cardP * Math.min(1, sP * 1.2);
      const sx = cardX + 40 * scale + i * colW;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText(s.l, sx, statY);
      const shown = countUpText(s.v, sP);
      fitText(ctx, 800, 40 * scale, shown, colW - 30 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(shown, sx, statY + 46 * scale);
      ctx.restore();
    });

    const aboutP = seg(t, D, 0.6, 0.25, easeOutCubic);
    ctx.globalAlpha = cardP * aboutP;
    setFont(ctx, 500, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    const lines = wrapText(ctx, p.about || '', cardW - 80 * scale).slice(0, 2);
    lines.forEach((ln, i) => {
      ctx.fillText(ln, cardX + 40 * scale, statY + 100 * scale + i * 34 * scale);
    });

    ctx.restore();
    drawImpactRing(ctx, mX, mY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   5. ANNOTATED STOCK CHART
   ========================================================== */
export const AnnotatedChart = {
  id: 'annotated-chart',
  name: 'Annotated Stock Chart',
  icon: '📈',
  category: 'Daily Staples',
  duration: 6,
  defaults: {
    ticker: 'NVDA',
    values: '118, 121, 119, 126, 131, 128, 136, 142, 139, 148, 155, 151, 160, 168',
    events: '3 | AI Expo keynote | up\n7 | Export controls | down\n10 | Earnings beat | up',
    accent: '#76b900'
  },
  fields: [
    { key: 'ticker', label: 'Ticker', type: 'text' },
    { key: 'values', label: 'Price Series (comma separated)', type: 'text' },
    { key: 'events', label: 'Events (index | label | up/down)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const values = parseLines(String(p.values || '')).join(',').split(',').map(s => parseFloat(s)).filter(n => !isNaN(n));
    if (values.length < 2) return;

    const events = parseLines(p.events).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { idx: parseInt(parts[0]) || 0, label: parts[1] || '', dir: (parts[2] || 'up').toLowerCase() };
    }).slice(0, 4);

    // Header: ticker + last price + change
    const first = values[0], last = values[values.length - 1];
    const chg = ((last - first) / first) * 100;
    const chgColor = chg >= 0 ? '#22c55e' : '#ef4444';
    const countP = seg(t, D, 0.12, 0.5, easeInOutCubic);
    const shownLast = lerp(first, last, countP);
    const shownChg = chg * countP;

    const headP = seg(t, D, 0.06, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = headP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 54 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(String(p.ticker || '').toUpperCase(), w * 0.08, h * 0.13);
    rightPill(ctx, `${chg >= 0 ? '▲' : '▼'} ${Math.abs(shownChg).toFixed(1)}%  •  $${shownLast.toFixed(2)}`, w * 0.92, h * 0.13, {
      fontSize: 26 * scale, bg: withAlpha(chgColor, 0.16 * pulse(t, 1.3, 0.7, 1)), color: chgColor,
      weight: 800, padX: 20 * scale, padY: 9 * scale
    });
    ctx.restore();

    // Chart
    const left = w * 0.08, right = w * 0.92;
    const top = h * 0.26, bottom = h * 0.78;
    const chartW = right - left, chartH = bottom - top;
    const maxV = Math.max(...values) * 1.08, minV = Math.min(...values) * 0.92;
    const yOf = v => bottom - chartH * ((v - minV) / ((maxV - minV) || 1));
    const points = values.map((v, i) => ({
      x: left + (chartW * i) / (values.length - 1), y: yOf(v)
    }));

    // Grid
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1 * scale;
    for (let i = 0; i <= 4; i++) {
      const y = top + (chartH * i) / 4;
      ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
    }
    ctx.restore();

    const progress = seg(t, D, 0.12, 0.5, easeInOutCubic);
    const currentX = left + chartW * progress;
    const visCount = Math.max(2, Math.ceil(points.length * progress));
    const pts = [];
    for (let i = 0; i < points.length; i++) {
      if (points[i].x <= currentX + 0.5) pts.push(points[i]);
      else if (i > 0) {
        const prev = points[i - 1], curr = points[i];
        const ratio = clamp((currentX - prev.x) / ((curr.x - prev.x) || 1), 0, 1);
        pts.push({ x: currentX, y: prev.y + (curr.y - prev.y) * ratio });
        break;
      }
    }

    if (pts.length > 1) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pts[0].x, bottom);
      pts.forEach(pt => ctx.lineTo(pt.x, pt.y));
      ctx.lineTo(pts[pts.length - 1].x, bottom);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, top, 0, bottom);
      grad.addColorStop(0, withAlpha(accent, 0.25));
      grad.addColorStop(1, withAlpha(accent, 0.02));
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      pts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5 * scale;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 14 * scale;
      ctx.stroke();
      ctx.restore();
    }

    // Traveling scan across the plot
    const scanX = left + ((t * 0.28) % 1) * chartW;
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, top, chartW, chartH);
    ctx.clip();
    const sg = ctx.createLinearGradient(scanX - 22 * scale, 0, scanX + 22 * scale, 0);
    sg.addColorStop(0, 'rgba(255,255,255,0)');
    sg.addColorStop(0.5, withAlpha(accent, 0.16));
    sg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(scanX - 22 * scale, top, 44 * scale, chartH);
    ctx.restore();

    let ringPt = pts[pts.length - 1];
    events.forEach((ev, ei) => {
      if (ev.idx >= points.length) return;
      const evP = seg(t, D, 0.35 + ei * 0.12, 0.22, easeOutBack);
      if (evP <= 0 || points[ev.idx].x > currentX) return;

      const pt = points[ev.idx];
      const isUp = ev.dir !== 'down';
      const color = isUp ? '#22c55e' : '#ef4444';
      const labelY = isUp ? pt.y - 70 * scale : pt.y + 70 * scale;
      ringPt = pt;

      ctx.save();
      ctx.globalAlpha = evP;

      ctx.strokeStyle = withAlpha(color, 0.5);
      ctx.setLineDash([4 * scale, 5 * scale]);
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(pt.x, labelY);
      ctx.stroke();
      ctx.setLineDash([]);

      const pr = 9 * scale * (evP > 0.85 ? pulse(t + ei, 1.7, 0.82, 1.18) : evP);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pr, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 16 * scale * pulse(t + ei * 0.4, 1.3, 0.9, 1.12), 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha(color, 0.35 * pulse(t + ei, 1.5, 0.55, 1));
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      setFont(ctx, 700, 20 * scale);
      const lw = ctx.measureText(ev.label).width;
      const pillW = lw + 44 * scale;
      const cxp = clamp(pt.x, left + pillW / 2 + 4 * scale, right - pillW / 2 - 4 * scale);
      drawPill(ctx, `${isUp ? '▲' : '▼'} ${ev.label}`, cxp, labelY + drift(t, 2 * scale, 1.1, ei), {
        fontSize: 20 * scale, bg: withAlpha(color, 0.16 * pulse(t + ei, 1.2, 0.75, 1)), color,
        weight: 700, padX: 14 * scale, padY: 7 * scale
      });

      ctx.restore();
    });

    const lastPt = pts[pts.length - 1];
    ctx.save();
    ctx.beginPath();
    ctx.arc(lastPt.x, lastPt.y, 8 * scale * pulse(t, 1.5, 0.88, 1.16), 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 14 * scale * pulse(t, 1.2, 0.7, 1.2);
    ctx.fill();
    ctx.restore();

    drawImpactRing(ctx, ringPt.x, ringPt.y, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   6. COLD-OPEN STAT SPOTLIGHT
   ========================================================== */
export const ColdOpenStat = {
  id: 'cold-open-stat',
  name: 'Cold-Open Stat',
  icon: '⚡',
  category: 'Daily Staples',
  duration: 4,
  defaults: {
    stat: '$2.1T',
    context: 'WIPED OUT ACROSS GLOBAL MARKETS IN 48 HOURS',
    sub: 'Source: Aggregate index data, Feb 2026',
    accent: '#ef4444'
  },
  fields: [
    { key: 'stat',    label: 'Big Stat',        type: 'text' },
    { key: 'context', label: 'Context Line',    type: 'text' },
    { key: 'sub',     label: 'Sub / Source',    type: 'text' },
    { key: 'accent',  label: 'Accent Color',    type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const cx = w / 2, cy = h * 0.46;

    // Cinematic vignette
    const vig = ctx.createRadialGradient(cx, h / 2, Math.min(w, h) * 0.3, cx, h / 2, Math.max(w, h) * 0.75);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    // Corner brackets
    const o = 46 * scale, L = 64 * scale;
    const brP = seg(t, D, 0.05, 0.25, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = brP * 0.7;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4 * scale;
    [[o, o, 1, 1], [w - o, o, -1, 1], [o, h - o, 1, -1], [w - o, h - o, -1, -1]].forEach(([x, y, dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(x + dx * L, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + dy * L);
      ctx.stroke();
    });
    ctx.restore();

    // Expanding pulse rings
    for (let r = 0; r < 3; r++) {
      const phase = ((t * 0.45 + r / 3) % 1);
      const ringR = phase * Math.min(w, h) * 0.5;
      const alpha = (1 - phase) * 0.18 * seg(t, D, 0.1, 0.2, easeOutCubic);
      if (alpha <= 0) continue;
      ctx.beginPath();
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha(accent, alpha);
      ctx.lineWidth = 2.5 * scale;
      ctx.stroke();
    }

    const popP = seg(t, D, 0.1, 0.3, easeOutBack);
    const countP = seg(t, D, 0.1, 0.45, easeOutExpo);
    const shown = countUpText(p.stat || '', countP);
    if (popP > 0) {
      ctx.save();
      ctx.translate(cx, cy);
      const s = slamScale(popP) * pulse(t, 0.9, 0.985, 1.025);
      ctx.scale(s, s);
      ctx.globalAlpha = clamp(popP * 1.4, 0, 1);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitText(ctx, 900, 210 * scale, shown, w * 0.86);
      drawMotionBlurText(ctx, shown, 0, 0, popP, accent, 28 * scale);
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 40 * scale * pulse(t, 1.1, 0.72, 1.18);
      ctx.fillText(shown, 0, 0);
      ctx.shadowBlur = 0;
      ctx.restore();
    }
    drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale * 1.35);

    const ctxP = seg(t, D, 0.35, 0.28, easeOutCubic);
    if (ctxP > 0) {
      ctx.save();
      popIn(ctx, ctxP, 30 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitText(ctx, 800, 40 * scale, p.context || '', w * 0.8);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(p.context || '', cx, cy + 130 * scale);
      ctx.restore();
    }

    const subP = seg(t, D, 0.55, 0.25, easeOutCubic);
    if (subP > 0) {
      ctx.save();
      ctx.globalAlpha = subP * 0.7;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitText(ctx, 500, 24 * scale, p.sub || '', w * 0.7);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(p.sub || '', cx, h * 0.86);
      ctx.restore();
    }
  }
};

/* ==========================================================
   7. PERSON QUOTE CARD
   ========================================================== */
export const PersonQuote = {
  id: 'person-quote',
  name: 'Person Quote Card',
  icon: '🎙️',
  category: 'Daily Staples',
  duration: 5,
  defaults: {
    name: 'Jerome Powell',
    title: 'Chair, Federal Reserve',
    quote: 'We are committed to bringing inflation back to our 2 percent goal.',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'name',  label: 'Person Name', type: 'text' },
    { key: 'title', label: 'Title / Role', type: 'text' },
    { key: 'quote', label: 'Quote', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    const cardW = Math.min(w * 0.82, 1350 * scale);
    const cardH = horizontal ? h * 0.52 : h * 0.64;
    const cardX = (w - cardW) / 2;
    const cardY = (h - cardH) / 2;

    const cardP = seg(t, D, 0.08, 0.3, easeOutCubic);
    ctx.save();
    popIn(ctx, cardP, 40 * scale);
    ctx.translate(0, drift(t, 1.6 * scale, 0.7, 0));

    drawPanel(ctx, cardX, cardY, cardW, cardH, 28, scale);
    ctx.save();
    roundRect(ctx, cardX, cardY, cardW, cardH, 28 * scale);
    ctx.clip();
    drawSheen(ctx, cardX, cardY, cardW, cardH, t, 0.3);
    ctx.restore();

    const prR = (horizontal ? 88 : 70) * scale;
    const prX = horizontal ? cardX + 150 * scale : cardX + cardW / 2;
    const prY = horizontal ? cardY + cardH / 2 : cardY + 130 * scale;

    const ringP = seg(t, D, 0.2, 0.35, easeInOutCubic);
    ctx.beginPath();
    ctx.arc(prX, prY, prR, 0, Math.PI * 2);
    const pGrad = ctx.createLinearGradient(prX - prR, prY - prR, prX + prR, prY + prR);
    pGrad.addColorStop(0, withAlpha(accent, 0.3));
    pGrad.addColorStop(1, withAlpha(accent, 0.08));
    ctx.fillStyle = pGrad;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(prX, prY, prR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ringP);
    ctx.strokeStyle = accent;
    ctx.lineWidth = (4 + pulse(t, 1.15, 0, 1.6)) * scale;
    ctx.lineCap = 'round';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 10 * scale * pulse(t, 1.1, 0.4, 1);
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, prR * 0.7);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(initialsOf(p.name), prX, prY);

    const qX = horizontal ? cardX + 290 * scale : cardX + 50 * scale;
    const qMaxW = horizontal ? cardW - 350 * scale : cardW - 100 * scale;
    const qY = horizontal ? cardY + 90 * scale : cardY + 250 * scale;

    const qmP = seg(t, D, 0.22, 0.22, easeOutBack);
    if (qmP > 0) {
      ctx.save();
      ctx.globalAlpha = cardP * qmP;
      ctx.translate(qX + 10 * scale, qY + 8 * scale);
      ctx.scale(slamScale(qmP), slamScale(qmP));
      ctx.translate(-(qX + 10 * scale), -(qY + 8 * scale));
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 90 * scale);
      const glow = pulse(t, 1.15, 0.28, 0.55);
      ctx.fillStyle = withAlpha(accent, glow);
      ctx.shadowColor = accent;
      ctx.shadowBlur = 18 * scale * pulse(t, 1.1, 0.45, 1);
      drawMotionBlurText(ctx, '“', qX - 10 * scale, qY + 30 * scale, qmP, accent, 16 * scale);
      ctx.fillText('“', qX - 10 * scale, qY + 30 * scale);
      ctx.restore();
    }

    setFont(ctx, 600, 32 * scale);
    const lines = wrapText(ctx, p.quote || '', qMaxW).slice(0, 4);
    lines.forEach((ln, i) => {
      const lP = seg(t, D, 0.3 + i * 0.07, 0.22, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = cardP * lP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 32 * scale);
      ctx.fillStyle = '#f8fafc';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 8 * scale * pulse(t, 1.05, 0.25, 0.9);
      ctx.fillText(ln, qX, qY + 60 * scale + i * 46 * scale);
      ctx.restore();
    });

    const closeP = seg(t, D, 0.48, 0.18, easeOutBack);
    if (closeP > 0 && lines.length) {
      const cY = qY + 60 * scale + lines.length * 46 * scale;
      ctx.save();
      ctx.globalAlpha = cardP * closeP * pulse(t, 1.1, 0.45, 0.8);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 70 * scale);
      ctx.fillStyle = withAlpha(accent, 0.4);
      ctx.fillText('”', qX + qMaxW - 50 * scale, cY);
      ctx.restore();
    }

    const nP = seg(t, D, 0.55, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cardP * nP;
    const nY = horizontal ? cardY + cardH - 90 * scale : qY + 60 * scale + lines.length * 46 * scale + 40 * scale;
    ctx.fillStyle = accent;
    roundRect(ctx, qX, nY - 26 * scale, 6 * scale, 60 * scale, 3 * scale);
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 30 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.name || '', qX + 24 * scale, nY);
    setFont(ctx, 600, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.title || '', qX + 24 * scale, nY + 34 * scale);
    ctx.restore();

    ctx.restore();
    drawImpactRing(ctx, prX, prY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   8. TODAY'S AGENDA RUNDOWN
   ========================================================== */
export const AgendaRundown = {
  id: 'agenda-rundown',
  name: "Today's Agenda",
  icon: '📋',
  category: 'Daily Staples',
  duration: 5,
  defaults: {
    items: '0:00 | Markets open & futures\n3:30 | NVIDIA earnings deep-dive\n9:00 | Fed speakers watch\n14:00 | Oil & the inflation outlook\n19:00 | Subscriber Q&A + poll',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'items', label: 'Rows (Timestamp | Topic)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, "TODAY'S AGENDA", accent, scale, t, D, 'center');

    const items = parseLines(p.items).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { time: parts[0] || '', topic: parts[1] || parts[0] || '' };
    }).slice(0, 12);
    if (!items.length) return;

    if (items.length > 6) {
      // 2-Column Responsive Layout for 7-12 items
      const half = Math.ceil(items.length / 2);
      const colW = Math.min(w * 0.44, 820 * scale);
      const leftColX = w * 0.05;
      const rightColX = w * 0.51;
      const startY = h * 0.25;
      const rowH = Math.min(84 * scale, (h * 0.68) / half);

      items.forEach((item, i) => {
        const isRight = i >= half;
        const rowIdx = isRight ? i - half : i;
        const colX = isRight ? rightColX : leftColX;
        const y = startY + rowIdx * rowH + drift(t, 0.8 * scale, 1.0, i);
        const iP = seg(t, D, 0.08 + i * 0.04, 0.22, easeOutBack);
        if (iP <= 0) return;

        ctx.save();
        popIn(ctx, iP, 30 * scale);

        // Card background
        roundRect(ctx, colX, y - rowH * 0.40, colW, rowH * 0.80, 10 * scale);
        ctx.fillStyle = withAlpha(accent, 0.06);
        ctx.fill();
        ctx.strokeStyle = withAlpha(accent, 0.22);
        ctx.lineWidth = 1.5 * scale;
        ctx.stroke();

        // Number Badge
        const badgeX = colX + 32 * scale;
        ctx.beginPath();
        ctx.arc(badgeX, y, 18 * scale, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha(accent, 0.18);
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2 * scale;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, 16 * scale);
        ctx.fillStyle = accent;
        ctx.fillText(String(i + 1).padStart(2, '0'), badgeX, y);

        // Topic text
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        fitText(ctx, 700, 21 * scale, item.topic, colW - 90 * scale);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(item.topic, colX + 62 * scale, y);

        ctx.restore();
      });
      return;
    }

    const listW = Math.min(w * 0.72, 1100 * scale);
    const listX = (w - listW) / 2;
    const startY = h * 0.28;
    const rowH = Math.min(96 * scale, (h * 0.60) / items.length);
    const railX = listX + 40 * scale;

    let liveIdx = 0;
    items.forEach((_, i) => {
      if (seg(t, D, 0.12 + i * 0.12, 0.22, easeOutCubic) > 0.55) liveIdx = i;
    });

    const lineP = seg(t, D, 0.15, 0.55, easeInOutCubic);
    ctx.save();
    ctx.strokeStyle = withAlpha(accent, 0.25);
    ctx.lineWidth = 3 * scale;
    ctx.setLineDash([6 * scale, 8 * scale]);
    ctx.beginPath();
    ctx.moveTo(railX, startY);
    ctx.lineTo(railX, startY + (items.length - 1) * rowH * lineP);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.85;
    ctx.setLineDash([]);
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.moveTo(railX, startY);
    ctx.lineTo(railX, startY + liveIdx * rowH * Math.min(1, lineP / 0.7));
    ctx.stroke();
    ctx.restore();

    const headY = startY + liveIdx * rowH + drift(t, 2 * scale, 1.4, 0);
    const headP = seg(t, D, 0.12, 0.2, easeOutCubic);
    if (headP > 0) {
      ctx.save();
      ctx.globalAlpha = headP;
      ctx.beginPath();
      ctx.arc(railX, headY, 8 * scale * pulse(t, 1.8, 0.85, 1.15), 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale;
      ctx.fill();
      ctx.restore();
    }

    items.forEach((item, i) => {
      const y = startY + i * rowH + drift(t, 1.1 * scale, 1.05, i);
      const iP = seg(t, D, 0.12 + i * 0.09, 0.26, easeOutBack);
      if (iP <= 0) return;
      const isLive = i === liveIdx;
      const passed = i < liveIdx;

      ctx.save();
      popIn(ctx, iP, 50 * scale);

      if (isLive) {
        roundRect(ctx, listX + 70 * scale, y - rowH * 0.38, listW - 70 * scale, rowH * 0.76, 14 * scale);
        ctx.fillStyle = withAlpha(accent, 0.08 * pulse(t, 1.3, 0.6, 1));
        ctx.fill();
        ctx.save();
        roundRect(ctx, listX + 70 * scale, y - rowH * 0.38, listW - 70 * scale, rowH * 0.76, 14 * scale);
        ctx.clip();
        drawSheen(ctx, listX + 70 * scale, y - rowH * 0.38, listW - 70 * scale, rowH * 0.76, t, 0.5);
        ctx.restore();
      }

      ctx.save();
      ctx.translate(railX, y);
      ctx.scale(slamScale(iP), slamScale(iP));
      ctx.translate(-railX, -y);
      ctx.beginPath();
      ctx.arc(railX, y, 26 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, isLive ? 0.28 * pulse(t, 1.5, 0.7, 1) : 0.15);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 24 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(passed ? '✓' : String(i + 1).padStart(2, '0'), railX, y);
      ctx.restore();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      fitText(ctx, isLive ? 800 : 700, 30 * scale, item.topic, listW - 280 * scale);
      ctx.fillStyle = isLive ? '#ffffff' : '#f8fafc';
      if (isLive) {
        ctx.shadowColor = accent;
        ctx.shadowBlur = 10 * scale * pulse(t, 1.2, 0.3, 1);
        drawMotionBlurText(ctx, item.topic, listX + 90 * scale, y, iP, '#ffffff', 10 * scale);
      }
      ctx.fillText(item.topic, listX + 90 * scale, y);
      ctx.shadowBlur = 0;

      rightPill(ctx, isLive ? 'NOW  ' + item.time : item.time, listX + listW, y, {
        fontSize: 22 * scale,
        bg: isLive ? withAlpha(accent, 0.18 * pulse(t, 1.4, 0.6, 1)) : 'rgba(255,255,255,0.06)',
        color: isLive ? accent : '#94a3b8',
        weight: isLive ? 900 : 700, padX: 16 * scale, padY: 7 * scale
      });

      ctx.restore();
    });

    drawImpactRing(ctx, railX, startY + liveIdx * rowH, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   9. KEY TAKEAWAYS
   ========================================================== */
export const KeyTakeaways = {
  id: 'key-takeaways',
  name: 'Key Takeaways',
  icon: '📌',
  category: 'Daily Staples',
  duration: 5,
  defaults: {
    bullets: 'Fed still on hold — cuts priced for September\nEnergy stocks led as oil reclaimed $91\nWatch CPI Thursday: consensus 2.9% YoY',
    accent: '#22c55e'
  },
  fields: [
    { key: 'bullets', label: 'Takeaways (one per line)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, "TODAY'S KEY TAKEAWAYS", accent, scale, t, D, 'center');

    const bullets = parseLines(p.bullets).slice(0, 4);
    if (!bullets.length) return;

    const cardW = Math.min(w * 0.76, 1200 * scale);
    const cardX = (w - cardW) / 2;
    const startY = h * 0.30;
    const gap = 20 * scale;
    const cardH = Math.min(120 * scale, (h * 0.56 - gap * (bullets.length - 1)) / bullets.length);

    let liveIdx = 0;
    bullets.forEach((_, i) => {
      if (seg(t, D, 0.12 + i * 0.12, 0.28, easeOutCubic) > 0.5) liveIdx = i;
    });
    const shownCount = liveIdx + (seg(t, D, 0.12, 0.28, easeOutCubic) > 0 ? 1 : 0);

    const nP = seg(t, D, 0.08, 0.2, easeOutCubic);
    if (nP > 0) {
      ctx.save();
      ctx.globalAlpha = nP;
      rightPill(ctx, `${Math.min(bullets.length, shownCount)} / ${bullets.length}`, w * 0.94, h * 0.115, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16 * pulse(t, 1.3, 0.7, 1)), color: accent,
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    }

    bullets.forEach((b, i) => {
      const y = startY + i * (cardH + gap) + drift(t, 1.1 * scale, 1.05, i);
      const bP = seg(t, D, 0.12 + i * 0.12, 0.28, easeOutCubic);
      if (bP <= 0) return;
      const isLive = i === liveIdx;

      ctx.save();
      popIn(ctx, bP, 60 * scale);

      drawPanel(ctx, cardX, y, cardW, cardH, 18, scale);
      if (isLive) {
        ctx.save();
        roundRect(ctx, cardX, y, cardW, cardH, 18 * scale);
        ctx.clip();
        drawSheen(ctx, cardX, y, cardW, cardH, t, 0.48);
        ctx.restore();
      }
      ctx.fillStyle = withAlpha(accent, isLive ? 0.9 * pulse(t, 1.3, 0.7, 1) : 0.9);
      roundRect(ctx, cardX, y, 8 * scale, cardH, 4 * scale);
      ctx.fill();

      const chkX = cardX + 56 * scale, chkY = y + cardH / 2;
      const chkP = seg(t, D, 0.2 + i * 0.12, 0.25, easeOutBack);
      ctx.save();
      ctx.translate(chkX, chkY);
      ctx.scale(slamScale(chkP), slamScale(chkP));
      ctx.translate(-chkX, -chkY);
      ctx.beginPath();
      ctx.arc(chkX, chkY, 24 * scale * (isLive ? pulse(t, 1.5, 0.94, 1.08) : 1), 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.15);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(chkX, chkY, 24 * scale, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, chkP * 1.15));
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      ctx.lineCap = 'round';
      ctx.stroke();

      if (chkP > 0.55) {
        ctx.beginPath();
        ctx.moveTo(chkX - 10 * scale, chkY);
        ctx.lineTo(chkX - 2 * scale, chkY + 8 * scale);
        ctx.lineTo(chkX + 12 * scale, chkY - 8 * scale);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 5 * scale;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
      }
      ctx.restore();

      const countP = seg(t, D, 0.16 + i * 0.12, 0.3, easeOutExpo);
      setFont(ctx, 600, 26 * scale);
      const shown = countUpText(b, countP);
      const lines = wrapText(ctx, shown, cardW - 140 * scale).slice(0, 2);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f8fafc';
      const totalH = lines.length * 36 * scale;
      lines.forEach((ln, li) => {
        ctx.fillText(ln, cardX + 104 * scale, chkY - totalH / 2 + 18 * scale + li * 36 * scale);
      });

      ctx.restore();
    });

    const liveY = startY + liveIdx * (cardH + gap);
    drawImpactRing(ctx, cardX + 56 * scale, liveY + cardH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    // Save-this pill
    const saveP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (saveP > 0) {
      ctx.save();
      ctx.globalAlpha = saveP;
      drawPill(ctx, '📌 SAVE THIS FOR LATER', w / 2, h * 0.90, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.14), color: accent,
        weight: 800, padX: 24 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   10. DISCLAIMER CARD
   ========================================================== */
export const DisclaimerCard = {
  id: 'disclaimer-card',
  name: 'Disclaimer Card',
  icon: '⚖️',
  category: 'Daily Staples',
  duration: 4,
  defaults: {
    channelName: 'Macro Docket',
    text: 'All content is for educational and entertainment purposes only and is not financial, investment, legal or tax advice. Nothing shown is a recommendation to buy or sell any security. Always do your own research and consult a licensed professional before making financial decisions.',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'channelName', label: 'Channel Name', type: 'text' },
    { key: 'text', label: 'Disclaimer Text', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    // Measure text first to size the card
    setFont(ctx, 500, 24 * scale);
    const cardW = Math.min(w * 0.72, 1150 * scale);
    const lines = wrapText(ctx, p.text || '', cardW - 120 * scale).slice(0, 8);
    const lineH = 38 * scale;
    const cardH = 300 * scale + lines.length * lineH;
    const cardX = (w - cardW) / 2;
    const cardY = (h - cardH) / 2;

    const cardP = seg(t, D, 0.08, 0.3, easeOutCubic);
    ctx.save();
    popIn(ctx, cardP, 30 * scale);
    ctx.translate(0, drift(t, 1.4 * scale, 0.6, 0));

    drawPanel(ctx, cardX, cardY, cardW, cardH, 28, scale);
    ctx.save();
    roundRect(ctx, cardX, cardY, cardW, cardH, 28 * scale);
    ctx.clip();
    drawSheen(ctx, cardX, cardY, cardW, cardH, t, 0.28);
    ctx.restore();
    ctx.strokeStyle = withAlpha(accent, 0.35);
    ctx.lineWidth = 2 * scale;
    roundRect(ctx, cardX + 8 * scale, cardY + 8 * scale, cardW - 16 * scale, cardH - 16 * scale, 22 * scale);
    ctx.stroke();

    // Icon ring
    const icX = cardX + cardW / 2, icY = cardY + 80 * scale;
    ctx.beginPath();
    ctx.arc(icX, icY, 40 * scale, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.14);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3 * scale;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 400, 38 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('⚖️', icX, icY);

    // Header
    setFont(ctx, 900, 34 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('D I S C L A I M E R', icX, icY + 70 * scale);

    // Body text
    const txtP = seg(t, D, 0.25, 0.3, easeOutCubic);
    ctx.globalAlpha = cardP * txtP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 500, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    lines.forEach((ln, i) => {
      ctx.fillText(ln, cardX + cardW / 2, cardY + 200 * scale + i * lineH);
    });

    // Channel pill
    const chP = seg(t, D, 0.5, 0.2, easeOutCubic);
    ctx.globalAlpha = cardP * chP;
    drawPill(ctx, `© ${p.channelName || ''}  •  NOT FINANCIAL ADVICE`, cardX + cardW / 2, cardY + cardH - 50 * scale, {
      fontSize: 20 * scale, bg: 'rgba(255,255,255,0.06)', color: '#94a3b8',
      weight: 700, padX: 18 * scale, padY: 7 * scale
    });

    const stampP = seg(t, D, 0.58, 0.2, easeOutBack);
    const sx = cardX + cardW - 170 * scale, sy = cardY + 90 * scale;
    if (stampP > 0) {
      ctx.save();
      ctx.globalAlpha = cardP * stampP * pulse(t, 1.05, 0.82, 1);
      ctx.translate(sx, sy);
      ctx.rotate(-0.14);
      ctx.scale(slamScale(stampP), slamScale(stampP));
      setFont(ctx, 900, 24 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3 * scale;
      const stW = ctx.measureText('EDUCATIONAL ONLY').width + 36 * scale;
      roundRect(ctx, -stW / 2, -24 * scale, stW, 48 * scale, 8 * scale);
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      drawMotionBlurText(ctx, 'EDUCATIONAL ONLY', 0, 0, stampP, '#ef4444', 12 * scale);
      ctx.fillText('EDUCATIONAL ONLY', 0, 0);
      ctx.restore();
    }

    ctx.restore();
    drawImpactRing(ctx, sx, sy, seg(t, D, 0.58, 0.16, easeOutCubic), '#ef4444', scale);
  }
};
