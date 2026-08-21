/* ============================================
   wall-street.js
   Wall Street, Equities & Market Dynamics:
   - Fear & Greed Sentiment Gauge
   - S&P 500 Market Breadth (Mag 7 vs 493)
   - Nasdaq 24-Hour Liquidity Curve
   - Sector Performance Heatmap
   - Short Interest Squeeze Indicator
   - VIX Volatility Spike
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines, fitFont,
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
   19. Fear & Greed Sentiment Gauge
   ========================================================== */
export const FearGreedGauge = {
  id: 'fear-greed-gauge',
  name: 'Fear & Greed Index',
  icon: '😱',
  category: 'Wall Street',
  duration: 5,
  defaults: {
    score: 72,
    status: 'Greed',
    prevClose: 65,
    yearAvg: 52,
    accent: '#22c55e'
  },
  fields: [
    { key: 'score',     label: 'Score (0-100)',       type: 'number' },
    { key: 'status',    label: 'Status Text',         type: 'text' },
    { key: 'prevClose', label: 'Previous Close',      type: 'number' },
    { key: 'yearAvg',   label: '1-Year Average',      type: 'number' },
    { key: 'accent',    label: 'Accent Color',        type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const score = clamp(Number(p.score || 50), 0, 100);
    const prevClose = Number(p.prevClose || 50);
    const yearAvg = Number(p.yearAvg || 50);

    // Auto color based on score
    let autoColor;
    if (score < 25) autoColor = '#ef4444';
    else if (score < 45) autoColor = '#f59e0b';
    else if (score < 55) autoColor = '#facc15';
    else if (score < 75) autoColor = '#84cc16';
    else autoColor = '#22c55e';
    const accent = p.accent || autoColor;

    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'MARKET SENTIMENT INDEX', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.50;
    const radius = Math.min(w, h) * 0.26;

    // Semicircular gauge (180° from left to right)
    const startAngle = Math.PI;      // 180° (left)
    const endAngle   = 2 * Math.PI;  // 360° (right)
    const totalAngle = Math.PI;      // 180° sweep

    // Background arc track
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 36 * scale;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // Color gradient arc segments
    const segments = [
      { from: 0,   to: 0.2, color: '#ef4444' },
      { from: 0.2, to: 0.4, color: '#f59e0b' },
      { from: 0.4, to: 0.6, color: '#facc15' },
      { from: 0.6, to: 0.8, color: '#84cc16' },
      { from: 0.8, to: 1.0, color: '#22c55e' }
    ];

    const arcP = seg(t, D, 0.1, 0.35, easeOutCubic);
    segments.forEach(s => {
      const segStart = startAngle + totalAngle * s.from;
      const segEnd = startAngle + totalAngle * Math.min(s.to, arcP);
      if (segEnd <= segStart) return;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, segStart, segEnd);
      ctx.strokeStyle = withAlpha(s.color, 0.35);
      ctx.lineWidth = 36 * scale;
      ctx.lineCap = 'butt';
      ctx.stroke();
      ctx.restore();
    });

    // Tick marks & labels
    const labels = ['0', '25', '50', '75', '100'];
    for (let i = 0; i <= 4; i++) {
      const frac = i / 4;
      const a = startAngle + totalAngle * frac;
      const tickP = seg(t, D, 0.15 + i * 0.04, 0.1, easeOutCubic);

      ctx.save();
      ctx.globalAlpha = tickP;

      // Tick
      const innerR = radius - 46 * scale;
      const outerR = radius - 26 * scale;
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * innerR, cy + Math.sin(a) * innerR);
      ctx.lineTo(cx + Math.cos(a) * outerR, cy + Math.sin(a) * outerR);
      ctx.stroke();

      // Label
      const labelR = radius - 62 * scale;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 22 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(labels[i], cx + Math.cos(a) * labelR, cy + Math.sin(a) * labelR);

      ctx.restore();
    }

    // Zone labels below arc
    const zoneLabels = [
      { text: 'EXTREME FEAR', frac: 0.1, color: '#ef4444' },
      { text: 'FEAR',         frac: 0.3, color: '#f59e0b' },
      { text: 'NEUTRAL',      frac: 0.5, color: '#facc15' },
      { text: 'GREED',        frac: 0.7, color: '#84cc16' },
      { text: 'EXTREME GREED',frac: 0.9, color: '#22c55e' }
    ];

    const zoneP = seg(t, D, 0.25, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = zoneP;
    zoneLabels.forEach(z => {
      const a = startAngle + totalAngle * z.frac;
      const lx = cx + Math.cos(a) * (radius + 50 * scale);
      const ly = cy + Math.sin(a) * (radius + 50 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 16 * scale);
      ctx.fillStyle = z.color;
      ctx.fillText(z.text, lx, ly);
    });
    ctx.restore();

    // Needle with spring physics (overshoot then settle)
    const targetFrac = score / 100;
    const needleP = seg(t, D, 0.3, 0.5, easeOutBack);
    const needleAngle = startAngle + totalAngle * (targetFrac * needleP);
    const needleLen = radius - 50 * scale;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(needleAngle);

    // Needle body
    ctx.beginPath();
    ctx.moveTo(-16 * scale, 0);
    ctx.lineTo(0, -8 * scale);
    ctx.lineTo(needleLen, 0);
    ctx.lineTo(0, 8 * scale);
    ctx.closePath();
    const needleGrad = ctx.createLinearGradient(0, 0, needleLen, 0);
    needleGrad.addColorStop(0, 'rgba(255,255,255,0.3)');
    needleGrad.addColorStop(1, '#ffffff');
    ctx.fillStyle = needleGrad;
    ctx.shadowColor = '#ffffff';
    ctx.shadowBlur = 12 * scale;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Hub
    ctx.rotate(-needleAngle);
    ctx.beginPath();
    ctx.arc(0, 0, 14 * scale, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, 7 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#0a1424';
    ctx.fill();
    ctx.restore();

    // Score counter (center)
    const countP = seg(t, D, 0.35, 0.4, easeOutExpo);
    const animatedScore = score * countP;

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 110 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 24 * scale;
    ctx.fillText(Math.round(animatedScore), cx, cy + 84 * scale);
    ctx.shadowBlur = 0;

    // Status text
    const statusP = seg(t, D, 0.5, 0.2, easeOutCubic);
    ctx.globalAlpha = statusP;
    setFont(ctx, 700, 34 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(String(p.status || 'NEUTRAL').toUpperCase(), cx, cy + 140 * scale);
    ctx.restore();

    // Prev close + Year avg pills
    const infoP = seg(t, D, 0.6, 0.25, easeOutCubic);
    if (infoP > 0) {
      ctx.save();
      ctx.globalAlpha = infoP;

      const change = score - prevClose;
      const changeColor = change >= 0 ? '#22c55e' : '#ef4444';
      drawPill(ctx,
        `PREV ${prevClose}  ${change >= 0 ? '▲' : '▼'} ${Math.abs(change)}`,
        w * 0.32, h * 0.84, {
          fontSize: 22 * scale, bg: withAlpha(changeColor, 0.14),
          color: changeColor, weight: 700, padX: 18 * scale, padY: 8 * scale
        });

      drawPill(ctx,
        `1-YR AVG ${yearAvg}`,
        w * 0.68, h * 0.84, {
          fontSize: 22 * scale, bg: 'rgba(255,255,255,0.06)',
          color: '#94a3b8', weight: 700, padX: 18 * scale, padY: 8 * scale
        });

      ctx.restore();
    }
  }
};

/* ==========================================================
   20. S&P 500 Market Breadth (Mag 7 vs 493)
   ========================================================== */
export const MarketBreadth = {
  id: 'market-breadth',
  name: 'S&P 500 Breadth',
  icon: '📊',
  category: 'Wall Street',
  duration: 5,
  defaults: {
    top7Return: 35,
    other493Return: 4,
    concentration: 32,
    top7Names: 'AAPL MSFT NVDA AMZN META GOOGL TSLA',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'top7Return',     label: 'Top 7 Return %',          type: 'number' },
    { key: 'other493Return', label: 'Other 493 Return %',      type: 'number' },
    { key: 'concentration',  label: 'Market Concentration %',  type: 'number' },
    { key: 'top7Names',      label: 'Top 7 Tickers (space sep)',type: 'text' },
    { key: 'accent',         label: 'Accent Color',            type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'S&P 500 MARKET BREADTH', accent, scale, t, D, 'center');

    const top7Ret = Number(p.top7Return || 0);
    const otherRet = Number(p.other493Return || 0);
    const conc = clamp(Number(p.concentration || 30), 0, 100);
    const tickers = String(p.top7Names || '').split(/\s+/).filter(Boolean).slice(0, 7);

    /* ===== Split proportional bar ===== */
    const barX = w * 0.10;
    const barW = w * 0.80;
    const barH = 100 * scale;
    const barY = h * 0.32;

    const splitP = seg(t, D, 0.12, 0.35, easeOutCubic);
    const top7W = barW * (conc / 100) * splitP;
    const otherW = barW * splitP - top7W;

    // Top 7 segment
    ctx.save();
    popIn(ctx, splitP, 12 * scale);
    if (top7W > 0) {
      const grad = ctx.createLinearGradient(barX, 0, barX + top7W, 0);
      grad.addColorStop(0, accent);
      grad.addColorStop(1, withAlpha(accent, 0.7));
      roundRect(ctx, barX, barY, top7W, barH, 16 * scale);
      ctx.fillStyle = grad;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 16 * scale * pulse(t, 1.15, 0.5, 1);
      ctx.fill();
      ctx.shadowBlur = 0;
      drawSheen(ctx, barX, barY, top7W, barH, t, 0.36);
      sparkAlong(ctx, barX + 8 * scale, barY + barH / 2, barX + top7W - 8 * scale, barY + barH / 2, t, '#ffffff', scale, 4);

      // Label inside
      if (top7W > 120 * scale) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, 28 * scale);
        ctx.fillStyle = '#050a12';
        ctx.fillText('TOP 7', barX + top7W / 2, barY + barH * 0.35);
        setFont(ctx, 700, 22 * scale);
        ctx.fillText(`${conc}%`, barX + top7W / 2, barY + barH * 0.65);
      }
    }
    ctx.restore();

    // Other 493 segment
    ctx.save();
    popIn(ctx, splitP, 8 * scale);
    if (otherW > 0) {
      const ox = barX + top7W;
      roundRect(ctx, ox, barY, otherW, barH, 16 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fill();
      drawSheen(ctx, ox, barY, otherW, barH, t + 0.4, 0.22);

      if (otherW > 120 * scale) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 700, 26 * scale);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText('OTHER 493', ox + otherW / 2, barY + barH * 0.35);
        setFont(ctx, 600, 22 * scale);
        ctx.fillText(`${100 - conc}%`, ox + otherW / 2, barY + barH * 0.65);
      }
    }
    ctx.restore();

    // Divider line
    if (splitP > 0.5) {
      const divP = seg(t, D, 0.3, 0.15, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = divP;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3 * scale;
      ctx.setLineDash([4 * scale, 4 * scale]);
      ctx.beginPath();
      ctx.moveTo(barX + top7W, barY - 20 * scale);
      ctx.lineTo(barX + top7W, barY + barH + 20 * scale);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    /* ===== Return comparison cards ===== */
    const cardY = barY + barH + 60 * scale;
    const cardW = w * 0.36;
    const cardH = 160 * scale;

    function drawReturnCard(x, label, ret, color, count) {
      const cardP = seg(t, D, 0.35 + count * 0.12, 0.28, easeOutCubic);
      const countP = seg(t, D, 0.4 + count * 0.12, 0.35, easeOutExpo);
      const animRet = ret * countP;
      const retColor = ret >= 0 ? '#22c55e' : '#ef4444';

      ctx.save();
      popIn(ctx, cardP, 30 * scale);
      if (count === 0) {
        const ccx = x + cardW / 2, ccy = cardY + cardH / 2;
        ctx.translate(ccx, ccy);
        const ss = slamScale(cardP);
        ctx.scale(ss, ss);
        ctx.translate(-ccx, -ccy);
      }

      drawPanel(ctx, x, cardY, cardW, cardH, 22, scale);
      drawSheen(ctx, x, cardY, cardW, cardH, t + count * 0.3, 0.3);

      ctx.fillStyle = color;
      roundRect(ctx, x, cardY, cardW, 8 * scale, 4 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 26 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(label, x + 30 * scale, cardY + 50 * scale);

      setFont(ctx, 800, 68 * scale);
      ctx.fillStyle = retColor;
      const liveRet = animRet * (countP >= 1 ? pulse(t, 0.45, 0.997, 1.003) : 1);
      ctx.fillText(`${ret >= 0 ? '+' : ''}${liveRet.toFixed(1)}%`, x + 30 * scale, cardY + 120 * scale + drift(t, 2 * scale, 0.7, count));

      ctx.restore();
    }

    drawReturnCard(w * 0.10, 'TOP 7 TECH', top7Ret, accent, 0);
    drawReturnCard(w * 0.54, 'REMAINING 493', otherRet, '#94a3b8', 1);
    drawImpactRing(ctx, w * 0.10 + cardW / 2, cardY + cardH * 0.55, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    // Oscillating needle at the split
    if (splitP > 0.6) {
      const nx = barX + top7W;
      ctx.save();
      ctx.translate(nx, barY - 8 * scale);
      ctx.rotate(drift(t, 0.14, 1.6));
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -16 * scale * pulse(t, 1.3, 0.85, 1));
      ctx.stroke();
      ctx.restore();
    }

    /* ===== Ticker pills ===== */
    const tickP = seg(t, D, 0.55, 0.25, easeOutCubic);
    if (tickP > 0) {
      ctx.save();
      ctx.globalAlpha = tickP;
      const pillY = cardY + cardH + 40 * scale;
      const pillGap = 14 * scale;
      let px = w * 0.10;

      tickers.forEach((tick, i) => {
        const tw = ctx.measureText(tick).width + 40 * scale;
        drawPill(ctx, tick, px + tw / 2, pillY, {
          fontSize: 20 * scale, bg: withAlpha(accent, 0.12),
          color: accent, weight: 700, padX: 14 * scale, padY: 6 * scale
        });
        px += tw + pillGap;
      });
      ctx.restore();
    }

    /* ===== Verdict ===== */
    const verdictP = seg(t, D, 0.75, 0.18, easeOutCubic);
    if (verdictP > 0) {
      const divergence = top7Ret - otherRet;
      ctx.save();
      ctx.globalAlpha = verdictP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx,
        `⚠ BREADTH DIVERGENCE: ${divergence.toFixed(0)} pp GAP`,
        w / 2, h * 0.92 + drift(t, 2 * scale, 0.6), {
          fontSize: 24 * scale,
          bg: divergence > 20 ? withAlpha('#ef4444', 0.14) : withAlpha('#f59e0b', 0.14),
          color: divergence > 20 ? '#ef4444' : '#f59e0b',
          weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   21. Nasdaq 24-Hour Liquidity Curve
   ========================================================== */
export const NasdaqLiquidityCurve = {
  id: 'nasdaq-liquidity',
  name: '24hr Liquidity Curve',
  icon: '🌙',
  category: 'Wall Street',
  duration: 5,
  defaults: {
    peakVolume: 850,
    overnightVolume: 12,
    spreadNormal: 0.02,
    spreadOvernight: 0.45,
    flashCrashProb: 34,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'peakVolume',      label: 'Peak Volume (M shares)', type: 'number' },
    { key: 'overnightVolume', label: 'Overnight Vol (M)',      type: 'number' },
    { key: 'spreadNormal',    label: 'Normal Spread ($)',      type: 'number' },
    { key: 'spreadOvernight', label: 'Overnight Spread ($)',   type: 'number' },
    { key: 'flashCrashProb',  label: 'Flash Crash Prob %',     type: 'number' },
    { key: 'accent',          label: 'Accent Color',           type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'NASDAQ 24-HOUR LIQUIDITY', accent, scale, t, D, 'left');

    const peakVol = Number(p.peakVolume || 0);
    const overnightVol = Number(p.overnightVolume || 0);

    const left = w * 0.10, right = w * 0.92;
    const top = h * 0.30, bottom = h * 0.76;
    const chartW = right - left, chartH = bottom - top;

    // Time markers (24 hours: 4AM to 4AM next day)
    const timeLabels = ['4AM', '9:30', '12PM', '4PM', '8PM', '12AM', '4AM'];
    timeLabels.forEach((lbl, i) => {
      const x = left + (chartW * i) / (timeLabels.length - 1);
      ctx.save();
      ctx.textAlign = 'center';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText(lbl, x, bottom + 32 * scale);
      ctx.restore();
    });

    // Market hours region (9:30 AM to 4 PM = roughly 23% to 50% of the 24hr window)
    const mktStartFrac = 0.23;
    const mktEndFrac = 0.50;

    // Highlight market hours
    const mktP = seg(t, D, 0.1, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = mktP * 0.08;
    ctx.fillStyle = accent;
    ctx.fillRect(left + chartW * mktStartFrac, top, chartW * (mktEndFrac - mktStartFrac), chartH);
    ctx.restore();

    // Build volume curve (bell during market hours, flat overnight)
    const nPts = 60;
    const maxVol = Math.max(peakVol, overnightVol, 1);
    const volPts = [];

    for (let i = 0; i < nPts; i++) {
      const frac = i / (nPts - 1);
      const x = left + chartW * frac;

      let vol;
      if (frac >= mktStartFrac && frac <= mktEndFrac) {
        // Bell curve during market hours
        const mktFrac = (frac - mktStartFrac) / (mktEndFrac - mktStartFrac);
        const bell = Math.exp(-Math.pow((mktFrac - 0.5) * 3.5, 2));
        vol = overnightVol + (peakVol - overnightVol) * bell;
      } else {
        // Flat overnight
        vol = overnightVol + Math.sin(frac * 20 + t) * overnightVol * 0.1;
      }

      const y = bottom - chartH * (vol / maxVol);
      volPts.push({ x, y, vol, frac });
    }

    const chartP = seg(t, D, 0.15, 0.55, easeInOutCubic);
    const visCount = Math.max(2, Math.ceil(nPts * chartP));
    const visPts = volPts.slice(0, visCount);

    // Area fill
    if (visPts.length > 1) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(visPts[0].x, bottom);
      visPts.forEach(pt => ctx.lineTo(pt.x, pt.y));
      ctx.lineTo(visPts[visPts.length - 1].x, bottom);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, top, 0, bottom);
      grad.addColorStop(0, withAlpha(accent, 0.3));
      grad.addColorStop(1, withAlpha(accent, 0.02));
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    }

    // Line stroke — color shifts to red overnight
    if (visPts.length > 1) {
      ctx.save();
      ctx.beginPath();
      visPts.forEach((pt, i) => {
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });

      // Determine color based on last visible point
      const lastFrac = visPts[visPts.length - 1].frac;
      const isOvernight = lastFrac < mktStartFrac || lastFrac > mktEndFrac;
      ctx.strokeStyle = isOvernight ? '#ef4444' : accent;
      ctx.lineWidth = 4 * scale;
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();
    }

    // Endpoint dot
    const lastPt = visPts[visPts.length - 1];
    const isOvernightEnd = lastPt.frac < mktStartFrac || lastPt.frac > mktEndFrac;
    ctx.save();
    ctx.beginPath();
    ctx.arc(lastPt.x, lastPt.y, 8 * scale, 0, Math.PI * 2);
    ctx.fillStyle = isOvernightEnd ? '#ef4444' : accent;
    ctx.shadowColor = isOvernightEnd ? '#ef4444' : accent;
    ctx.shadowBlur = 14 * scale;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();

    // Volume labels
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 700, 24 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(`${peakVol}M`, left + chartW * 0.35, top + 30 * scale);
    setFont(ctx, 600, 22 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText(`${overnightVol}M`, left + chartW * 0.75, bottom - 30 * scale);
    ctx.restore();

    /* ===== Spread comparison + Illiquid Risk callout ===== */
    const spreadP = seg(t, D, 0.55, 0.25, easeOutCubic);
    if (spreadP > 0) {
      ctx.save();
      ctx.globalAlpha = spreadP;

      const cardY = h * 0.82;
      const cardW = w * 0.26;
      const cardH = 80 * scale;

      function drawSpreadCard(x, label, value, color) {
        drawPanel(ctx, x, cardY, cardW, cardH, 14, scale);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        setFont(ctx, 600, 20 * scale);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(label, x + 20 * scale, cardY + 30 * scale);
        setFont(ctx, 800, 30 * scale);
        ctx.fillStyle = color;
        ctx.fillText(value, x + 20 * scale, cardY + 62 * scale);
      }

      drawSpreadCard(w * 0.10, 'NORMAL SPREAD', '$' + Number(p.spreadNormal).toFixed(2), '#22c55e');
      drawSpreadCard(w * 0.40, 'OVERNIGHT SPREAD', '$' + Number(p.spreadOvernight).toFixed(2), '#ef4444');

      // Flash crash probability
      const fcProb = Number(p.flashCrashProb || 0);
      const fcColor = fcProb > 25 ? '#ef4444' : '#f59e0b';
      drawSpreadCard(w * 0.70, 'FLASH CRASH RISK', fcProb + '%', fcColor);

      ctx.restore();
    }

    // Illiquid risk callout
    const riskP = seg(t, D, 0.7, 0.2, easeOutCubic);
    if (riskP > 0 && isOvernightEnd) {
      ctx.save();
      ctx.globalAlpha = riskP;
      const pulse = 0.6 + Math.sin(t * 4) * 0.4;
      drawPill(ctx, '⚠ ILLIQUID RISK — THIN ORDER BOOK', w * 0.75, h * 0.24, {
        fontSize: 22 * scale, bg: withAlpha('#ef4444', 0.12 + 0.06 * pulse),
        color: '#ef4444', weight: 800, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   22. Sector Performance Heatmap
   ========================================================== */
export const SectorHeatmap = {
  id: 'sector-heatmap',
  name: 'Sector Heatmap',
  icon: '🗺️',
  category: 'Wall Street',
  duration: 5,
  defaults: {
    sectors: 'Technology | +2.4 | NVDA\nHealthcare | +0.8 | UNH\nFinancials | +1.2 | JPM\nEnergy | -1.5 | XOM\nUtilities | -0.3 | NEE\nConsumer Disc | +0.6 | AMZN\nConsumer Staples | +0.2 | PG\nIndustrials | -0.7 | CAT\nComm Services | +1.8 | META\nReal Estate | -2.1 | PLD\nMaterials | -0.4 | LIN\nInfo Tech 2 | +3.1 | AVGO',
    date: 'TODAY',
    accent: '#22c55e'
  },
  fields: [
    { key: 'sectors', label: 'Rows (Name | %Move | Driver)', type: 'textarea' },
    { key: 'date',    label: 'Date Label',                   type: 'text' },
    { key: 'accent',  label: 'Accent Color',                 type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, 'SECTOR PERFORMANCE', accent, scale, t, D, 'left');

    const dateP = seg(t, D, 0.08, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = dateP;
    drawPill(ctx, p.date || 'TODAY', horizontal ? w * 0.30 : w * 0.36, h * 0.22, {
      fontSize: 22 * scale, bg: 'rgba(255,255,255,0.06)',
      color: '#94a3b8', weight: 700, padX: 18 * scale, padY: 7 * scale
    });
    ctx.restore();

    const sectors = parseLines(p.sectors).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { name: parts[0] || '', move: parseFloat(parts[1]) || 0, driver: parts[2] || '' };
    }).slice(0, 12);

    if (!sectors.length) return;

    // 4 cols in landscape, 3 cols in portrait
    const cols = horizontal ? 4 : 3;
    const rows = Math.ceil(sectors.length / cols);
    const gridX = w * 0.07;
    const gridY = h * 0.26;
    const gridW = w * 0.86;
    const gridH = horizontal ? h * 0.58 : h * 0.60;
    const cellGap = (horizontal ? 12 : 8) * scale;
    const cellW = (gridW - cellGap * (cols - 1)) / cols;
    const cellH = (gridH - cellGap * (rows - 1)) / rows;

    function moveColor(move) {
      if (move >= 2)   return '#16a34a';
      if (move >= 1)   return '#22c55e';
      if (move >= 0.3) return '#4ade80';
      if (move >= 0)   return '#86efac';
      if (move >= -0.3)return '#fca5a5';
      if (move >= -1)  return '#f87171';
      if (move >= -2)  return '#ef4444';
      return '#b91c1c';
    }

    sectors.forEach((sec, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = gridX + col * (cellW + cellGap);
      const y = gridY + row * (cellH + cellGap);
      const color = moveColor(sec.move);

      const cellP = seg(t, D, 0.1 + i * 0.03, 0.22, easeOutBack);
      if (cellP <= 0) return;

      ctx.save();
      popIn(ctx, cellP, 14 * scale);
      const hottest = sectors.reduce((m, s) => Math.abs(s.move) > Math.abs(m.move) ? s : m, sectors[0]);
      if (sec === hottest) {
        const cx = x + cellW / 2, cy = y + cellH / 2;
        ctx.translate(cx, cy);
        const ss = slamScale(cellP);
        ctx.scale(ss, ss);
        ctx.translate(-cx, -cy);
      }

      roundRect(ctx, x, y, cellW, cellH, 12 * scale);
      ctx.fillStyle = withAlpha(color, 0.18 * pulse(t, 0.9 + i * 0.05, 0.85, 1.15));
      ctx.fill();
      ctx.strokeStyle = withAlpha(color, 0.4);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      drawSheen(ctx, x, y, cellW, cellH, t + i * 0.12, 0.28);

      ctx.fillStyle = color;
      roundRect(ctx, x, y, 5 * scale, cellH, 2.5 * scale);
      ctx.fill();

      // Sector name (auto-fit)
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      fitFont(ctx, 700, horizontal ? 22 : 18, sec.name, cellW - 24 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(sec.name, x + 14 * scale, y + (horizontal ? 32 : 26) * scale);

      // Move %
      const moveColor_ = sec.move >= 0 ? '#22c55e' : '#ef4444';
      const liveMove = sec.move * (cellP >= 1 ? pulse(t, 0.5, 0.997, 1.003) : cellP);
      fitFont(ctx, 800, horizontal ? 30 : 22, `${sec.move >= 0 ? '+' : ''}${liveMove.toFixed(1)}%`, cellW - 24 * scale);
      ctx.fillStyle = moveColor_;
      ctx.fillText(`${sec.move >= 0 ? '+' : ''}${liveMove.toFixed(1)}%`, x + 14 * scale, y + cellH * (horizontal ? 0.62 : 0.64) + drift(t, 1.4 * scale, 0.8, i));

      // Driver ticker
      if (sec.driver && cellH > 60 * scale) {
        setFont(ctx, 600, (horizontal ? 18 : 14) * scale);
        ctx.fillStyle = '#64748b';
        ctx.fillText(sec.driver, x + 14 * scale, y + cellH - 12 * scale);
      }

      ctx.restore();
      if (sec === hottest) {
        drawImpactRing(ctx, x + cellW / 2, y + cellH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), color, scale);
        sparkAlong(ctx, x + 10 * scale, y + cellH / 2, x + cellW - 10 * scale, y + cellH / 2, t, color, scale, 3);
      }
    });

    // Legend
    const legP = seg(t, D, 0.6, 0.2, easeOutCubic);
    if (legP > 0) {
      ctx.save();
      ctx.globalAlpha = legP;
      const legY = horizontal ? h * 0.90 : h * 0.92;
      const items = [
        { label: 'BUY',  color: '#16a34a' },
        { label: 'GAIN', color: '#4ade80' },
        { label: 'FLAT', color: '#86efac' },
        { label: 'LOSS', color: '#f87171' },
        { label: 'SELL', color: '#b91c1c' }
      ];
      const legW = w * 0.78;
      const legStartX = (w - legW) / 2;
      items.forEach((item, i) => {
        const lx = legStartX + i * (legW / items.length);
        ctx.fillStyle = item.color;
        roundRect(ctx, lx, legY, 14 * scale, 14 * scale, 3 * scale);
        ctx.fill();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        setFont(ctx, 600, (horizontal ? 18 : 14) * scale);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(item.label, lx + 20 * scale, legY + 7 * scale);
      });
      ctx.restore();
    }
  }
};

export const ShortSqueezeIndicator = {
  id: 'short-squeeze',
  name: 'Short Squeeze Radar',
  icon: '🎯',
  category: 'Wall Street',
  duration: 5,
  defaults: {
    ticker: 'GME', shortInterest: 24.5, daysToCover: 6.2,
    borrowFee: 18.5, floatShorted: 21, accent: '#ef4444'
  },
  fields: [
    { key: 'ticker',       label: 'Ticker',           type: 'text' },
    { key: 'shortInterest',label: 'Short Interest %', type: 'number' },
    { key: 'daysToCover',  label: 'Days to Cover',    type: 'number' },
    { key: 'borrowFee',    label: 'Borrow Fee %',     type: 'number' },
    { key: 'floatShorted', label: '% Float Shorted',  type: 'number' },
    { key: 'accent',       label: 'Accent Color',     type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, 'SHORT SQUEEZE RADAR', accent, scale, t, D, 'center');

    const ticker = String(p.ticker || 'GME').toUpperCase();
    const shortInt = Number(p.shortInterest || 0);
    const daysCover = Number(p.daysToCover || 0);
    const borrowFee = Number(p.borrowFee || 0);
    const floatShort = Number(p.floatShorted || 0);

    const cx = w / 2;
    const cy = horizontal ? h * 0.48 : h * 0.38;
    const targetR = Math.min(w, h) * (horizontal ? 0.16 : 0.18);

    // Rings
    const beaconP = seg(t, D, 0.15, 0.3, easeOutCubic);
    if (beaconP > 0) {
      for (let r = 0; r < 3; r++) {
        const ringPhase = ((t * 0.7 + r * 0.33) % 1);
        const ringR = targetR + ringPhase * 70 * scale;
        const ringAlpha = (1 - ringPhase) * 0.4 * beaconP;
        if (ringAlpha <= 0) continue;
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(accent, ringAlpha);
        ctx.lineWidth = 3 * scale;
        ctx.stroke();
      }
    }

    const targetP = seg(t, D, 0.12, 0.25, easeOutBack);
    ctx.save();
    ctx.globalAlpha = targetP;
    [1.0, 0.72, 0.45].forEach((frac, i) => {
      ctx.beginPath();
      ctx.arc(cx, cy, targetR * frac, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha(accent, 0.15 + i * 0.1);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.arc(cx, cy, targetR * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.12);
    ctx.fill();
    ctx.restore();

    // Center ticker
    const tickP = seg(t, D, 0.25, 0.2, easeOutBack);
    ctx.save();
    ctx.globalAlpha = tickP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, (horizontal ? 72 : 56) * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(ticker, cx, cy - 8 * scale);
    setFont(ctx, 600, (horizontal ? 24 : 18) * scale);
    ctx.fillStyle = accent;
    ctx.fillText('SQUEEZE TARGET', cx, cy + (horizontal ? 38 : 28) * scale);
    ctx.restore();

    // ---- Metrics: landscape = 4 corners, portrait = 2x2 grid below ----
    const metricsData = [
      { label: 'SHORT INTEREST', value: shortInt.toFixed(1) + '%',  color: '#ef4444' },
      { label: 'DAYS TO COVER',  value: daysCover.toFixed(1) + 'd', color: '#f59e0b' },
      { label: 'BORROW FEE',     value: borrowFee.toFixed(1) + '%', color: '#a78bfa' },
      { label: 'FLOAT SHORTED',  value: floatShort.toFixed(0) + '%',color: '#38bdf8' }
    ];

    metricsData.forEach((m, i) => {
      const mP = seg(t, D, 0.35 + i * 0.08, 0.25, easeOutCubic);
      if (mP <= 0) return;

      let mx, my, cardW, cardH;
      if (horizontal) {
        cardW = w * 0.17; cardH = 90 * scale;
        const positions = [
          { x: w * 0.12, y: h * 0.30 },
          { x: w * 0.71, y: h * 0.30 },
          { x: w * 0.12, y: h * 0.66 },
          { x: w * 0.71, y: h * 0.66 }
        ];
        mx = positions[i].x; my = positions[i].y;
      } else {
        cardW = (w * 0.86 - 16 * scale) / 2; cardH = 80 * scale;
        const col = i % 2, row = Math.floor(i / 2);
        mx = w * 0.07 + col * (cardW + 16 * scale);
        my = cy + targetR + 30 * scale + row * (cardH + 14 * scale);
      }

      ctx.save();
      ctx.globalAlpha = mP;
      ctx.translate((1 - mP) * 20 * scale, 0);

      drawPanel(ctx, mx, my, cardW, cardH, 16, scale);
      ctx.fillStyle = m.color;
      roundRect(ctx, mx, my, 5 * scale, cardH, 3 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 17 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(m.label, mx + 16 * scale, my + 28 * scale);

      setFont(ctx, 800, (horizontal ? 34 : 28) * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(m.value, mx + 16 * scale, my + cardH - 18 * scale);

      ctx.restore();
    });

    // Vulnerability bar
    const vulnP = seg(t, D, 0.55, 0.3, easeOutCubic);
    if (vulnP > 0) {
      const vulnerability = clamp((shortInt / 30 + daysCover / 10 + borrowFee / 30) / 3, 0, 1);
      const barY = horizontal ? h * 0.84 : h * 0.82;
      const barX = w * 0.14, barW = w * 0.72, barH = 26 * scale;

      ctx.save();
      ctx.globalAlpha = vulnP;
      roundRect(ctx, barX, barY, barW, barH, barH / 2);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();

      const fillW = barW * vulnerability * vulnP;
      if (fillW > 0) {
        const grad = ctx.createLinearGradient(barX, 0, barX + fillW, 0);
        grad.addColorStop(0, '#f59e0b');
        grad.addColorStop(1, '#ef4444');
        roundRect(ctx, barX, barY, fillW, barH, barH / 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 20 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`SQUEEZE VULNERABILITY: ${Math.round(vulnerability * 100)}%`, barX + barW / 2, barY + barH / 2);
      ctx.restore();
    }

    // Verdict
    const verdictP = seg(t, D, 0.78, 0.15, easeOutCubic);
    if (verdictP > 0) {
      const isHighRisk = shortInt > 20 && daysCover > 5;
      ctx.save();
      ctx.globalAlpha = verdictP;
      const pulse = 0.6 + Math.sin(t * 4) * 0.4;
      drawPill(ctx,
        isHighRisk ? '🚨 HIGH SQUEEZE RISK' : '⚠ MODERATE SHORT PRESSURE',
        w / 2, horizontal ? h * 0.93 : h * 0.92, {
          fontSize: (horizontal ? 24 : 20) * scale,
          bg: withAlpha(isHighRisk ? '#ef4444' : '#f59e0b', 0.12 + 0.06 * pulse),
          color: isHighRisk ? '#ef4444' : '#f59e0b',
          weight: 800, padX: 22 * scale, padY: 8 * scale
        });
      ctx.restore();
    }
  }
};

export const VIXSpike = {
  id: 'vix-spike',
  name: 'VIX Panic Meter',
  icon: '🔴',
  category: 'Wall Street',
  duration: 5,
  defaults: {
    currentVIX: 28.5,
    dailyChange: 12.4,
    vix2008: 89.5,
    vix2020: 82.7,
    accent: '#ef4444'
  },
  fields: [
    { key: 'currentVIX',  label: 'Current VIX',           type: 'number' },
    { key: 'dailyChange', label: 'Daily Change %',        type: 'number' },
    { key: 'vix2008',     label: '2008 High',             type: 'number' },
    { key: 'vix2020',     label: '2020 High',             type: 'number' },
    { key: 'accent',      label: 'Accent Color',          type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'VIX VOLATILITY INDEX', accent, scale, t, D, 'left');

    const currentVIX = Number(p.currentVIX || 0);
    const dailyChange = Number(p.dailyChange || 0);

    // Current VIX badge
    const vixP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = vixP;
    const vixColor = currentVIX > 30 ? '#ef4444' : currentVIX > 20 ? '#f59e0b' : '#22c55e';
    drawPill(ctx, `VIX  ${currentVIX.toFixed(1)}`, w * 0.24, h * 0.22, {
      fontSize: 28 * scale, bg: withAlpha(vixColor, 0.16),
      color: vixColor, weight: 800, padX: 24 * scale, padY: 10 * scale
    });
    const chgColor = dailyChange >= 0 ? '#ef4444' : '#22c55e';
    drawPill(ctx, `${dailyChange >= 0 ? '▲' : '▼'} ${Math.abs(dailyChange).toFixed(1)}%`, w * 0.42, h * 0.22, {
      fontSize: 24 * scale, bg: withAlpha(chgColor, 0.14),
      color: chgColor, weight: 700, padX: 20 * scale, padY: 9 * scale
    });
    ctx.restore();

    // Chart area
    const left = w * 0.10, right = w * 0.92;
    const top = h * 0.30, bottom = h * 0.76;
    const chartW = right - left, chartH = bottom - top;

    // Generate synthetic VIX sparkline (spike pattern)
    const nPts = 50;
    const maxVIX = Math.max(Number(p.vix2008 || 90), Number(p.vix2020 || 85), currentVIX * 1.5, 50);
    const vixPts = [];

    for (let i = 0; i < nPts; i++) {
      const frac = i / (nPts - 1);
      const x = left + chartW * frac;

      // Build a spike: low → rising → spike → settle
      let vix;
      if (frac < 0.3) {
        vix = 12 + Math.sin(frac * 20) * 2 + frac * 10;
      } else if (frac < 0.5) {
        const spikeFrac = (frac - 0.3) / 0.2;
        vix = 15 + spikeFrac * (currentVIX - 15);
      } else if (frac < 0.65) {
        const peakFrac = (frac - 0.5) / 0.15;
        vix = currentVIX + Math.sin(peakFrac * Math.PI) * currentVIX * 0.4;
      } else {
        const settleFrac = (frac - 0.65) / 0.35;
        vix = currentVIX * 1.3 - settleFrac * currentVIX * 0.3 + Math.sin(settleFrac * 15) * 2;
      }

      const y = bottom - chartH * clamp(vix / maxVIX, 0, 1);
      vixPts.push({ x, y, vix, frac });
    }

    const chartP = seg(t, D, 0.15, 0.55, easeInOutCubic);
    const visCount = Math.max(2, Math.ceil(nPts * chartP));
    const visPts = vixPts.slice(0, visCount);

    // Threshold lines (labels inside chart)
    const thresholds = [
      { level: 20, label: 'CALM',      color: '#22c55e' },
      { level: 30, label: 'ELEVATED',  color: '#f59e0b' },
      { level: 40, label: 'HIGH FEAR', color: '#ef4444' }
    ];

    thresholds.forEach(th => {
      const y = bottom - chartH * (th.level / maxVIX);
      const thP = seg(t, D, 0.2, 0.15, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = thP;
      ctx.strokeStyle = withAlpha(th.color, 0.3);
      ctx.setLineDash([6 * scale, 8 * scale]);
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = th.color;
      ctx.fillText(`${th.label} (${th.level})`, left + 8 * scale, y - 8 * scale);
      ctx.restore();
    });

    // Crisis benchmark lines (labels inside chart)
    const crises = [
      { level: Number(p.vix2008 || 89.5), label: '2008', color: '#ef4444' },
      { level: Number(p.vix2020 || 82.7), label: '2020', color: '#f59e0b' }
    ];

    const crisisP = seg(t, D, 0.5, 0.2, easeOutCubic);
    crises.forEach(c => {
      const y = bottom - chartH * clamp(c.level / maxVIX, 0, 1);
      ctx.save();
      ctx.globalAlpha = crisisP;
      ctx.strokeStyle = withAlpha(c.color, 0.5);
      ctx.setLineDash([3 * scale, 5 * scale]);
      ctx.lineWidth = 1.5 * scale;
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 20 * scale);
      ctx.fillStyle = c.color;
      ctx.fillText(`${c.label}: ${c.level.toFixed(0)}`, right - 8 * scale, y - 8 * scale);
      ctx.restore();
    });

    // VIX line with electric red trail
    if (visPts.length > 1) {
      // Glow trail
      ctx.save();
      ctx.beginPath();
      visPts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.strokeStyle = withAlpha(accent, 0.3);
      ctx.lineWidth = 10 * scale;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();

      // Main line
      ctx.save();
      ctx.beginPath();
      visPts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 16 * scale;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.restore();
    }

    // Endpoint dot with pulse
    const lastPt = visPts[visPts.length - 1];
    const pulse = 1 + Math.sin(t * 6) * 0.15;
    ctx.save();
    ctx.beginPath();
    ctx.arc(lastPt.x, lastPt.y, 10 * scale * pulse, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 20 * scale;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Current VIX label at endpoint (clamped so it never clips right edge)
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 28 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(currentVIX.toFixed(1), Math.min(lastPt.x + 36 * scale, w * 0.96), lastPt.y - 14 * scale);
    ctx.restore();

    // Verdict
    const verdictP = seg(t, D, 0.72, 0.2, easeOutCubic);
    if (verdictP > 0) {
      let verdict, vColor;
      if (currentVIX >= 40) { verdict = '🔴 EXTREME FEAR — PANIC SELLING'; vColor = '#ef4444'; }
      else if (currentVIX >= 30) { verdict = '🟠 HIGH FEAR — ELEVATED RISK'; vColor = '#f59e0b'; }
      else if (currentVIX >= 20) { verdict = '🟡 CAUTION — ABOVE NORMAL'; vColor = '#facc15'; }
      else { verdict = '🟢 CALM — NORMAL CONDITIONS'; vColor = '#22c55e'; }

      ctx.save();
      ctx.globalAlpha = verdictP;
      drawPill(ctx, verdict, w / 2, h * 0.90, {
        fontSize: 26 * scale, bg: withAlpha(vColor, 0.14),
        color: vColor, weight: 800, padX: 26 * scale, padY: 10 * scale
      });
      ctx.restore();
    }
  }
};
