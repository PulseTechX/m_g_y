/* ============================================
   corporate-finance.js
   Corporate Finance, Earnings & Valuation:
   - P/E Multiple Benchmark
   - EPS Beat / Miss
   - Free Cash Flow Drain
   - M&A Consolidation Map
   - Debt Maturity Wall
   - Dividend Safety Score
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
   25. P/E Valuation Multiple Benchmark
   ========================================================== */
export const PEValuationBenchmark = {
  id: 'pe-valuation',
  name: 'P/E Multiple Benchmark',
  icon: '📐',
  category: 'Corporate Finance',
  duration: 5,
  defaults: {
    peers: 'NVDA | 45 | 38\nMSFT | 32 | 28\nAAPL | 28 | 24\nGOOGL | 22 | 25\nMETA | 24 | 20\nAMZN | 38 | 42\nTSLA | 65 | 55',
    industryMedian: 28,
    metric: 'Forward P/E',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'peers',          label: 'Rows (Ticker | PE | 5yrAvg)', type: 'textarea' },
    { key: 'industryMedian', label: 'Industry Median',             type: 'number' },
    { key: 'metric',         label: 'Metric Label',                type: 'text' },
    { key: 'accent',         label: 'Accent Color',                type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, `${p.metric || 'Forward P/E'} BENCHMARK`, accent, scale, t, D, 'left');

    const peers = parseLines(p.peers).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return {
        ticker: parts[0] || '',
        pe: parseFloat(parts[1]) || 0,
        avg: parseFloat(parts[2]) || 0
      };
    }).slice(0, 8);
    if (!peers.length) return;

    const median = Number(p.industryMedian || 0);
    const maxPE = Math.max(...peers.map(x => Math.max(x.pe, x.avg)), median, 1) * 1.2;

    const left = w * 0.22, right = w * 0.90;
    const top = h * 0.28, bottom = h * 0.78;
    const chartW = right - left, chartH = bottom - top;
    const rowH = chartH / peers.length;

    // X-axis
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    ctx.restore();

    // Industry median line
    const medX = left + chartW * (median / maxPE);
    const medP = seg(t, D, 0.15, 0.25, easeOutCubic);
    if (medP > 0) {
      ctx.save();
      ctx.globalAlpha = medP;
      ctx.strokeStyle = withAlpha('#f59e0b', 0.7);
      ctx.setLineDash([6 * scale, 6 * scale]);
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.moveTo(medX, top - 10 * scale);
      ctx.lineTo(medX, bottom + 10 * scale);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = '#f59e0b';
      ctx.fillText(`MEDIAN ${median.toFixed(0)}x`, medX, top - 26 * scale);
      ctx.restore();
    }

    peers.forEach((peer, i) => {
      const y = top + i * rowH + rowH / 2;
      const delay = 0.12 + i * 0.07;
      const barP = seg(t, D, delay, 0.3, easeOutCubic);
      if (barP <= 0) return;

      const peW = (peer.pe / maxPE) * chartW * barP;
      const avgW = (peer.avg / maxPE) * chartW;
      const isAbove = peer.pe > median;
      const color = isAbove ? '#ef4444' : '#22c55e';

      ctx.save();
      popIn(ctx, barP, 10 * scale);

      // Ticker label
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 26 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(peer.ticker, left - 18 * scale, y);

      // 5yr avg marker (thin line) — oscillating needle
      ctx.save();
      ctx.translate(left + avgW, y);
      ctx.rotate(drift(t, 0.08, 1.3, i));
      ctx.strokeStyle = withAlpha('#94a3b8', 0.5);
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(0, -14 * scale);
      ctx.lineTo(0, 14 * scale);
      ctx.stroke();
      ctx.restore();

      // PE bar
      const barH = 22 * scale;
      roundRect(ctx, left, y - barH / 2, peW, barH, 8 * scale);
      const grad = ctx.createLinearGradient(left, 0, left + peW, 0);
      grad.addColorStop(0, withAlpha(color, 0.5));
      grad.addColorStop(1, color);
      ctx.fillStyle = grad;
      if (peer.pe === Math.max(...peers.map(x => x.pe))) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 12 * scale * pulse(t, 1.15, 0.45, 1);
      }
      ctx.fill();
      ctx.shadowBlur = 0;
      if (peW > 8 * scale) {
        drawSheen(ctx, left, y - barH / 2, peW, barH, t + i * 0.18, 0.32);
        sparkAlong(ctx, left + 6 * scale, y, left + peW - 6 * scale, y, t + i, color, scale, 2);
      }

      // PE value
      const livePE = peer.pe * barP * (barP >= 1 ? pulse(t, 0.45, 0.997, 1.003) : 1);
      ctx.textAlign = 'left';
      setFont(ctx, 800, 24 * scale);
      ctx.fillStyle = color;
      ctx.fillText(livePE.toFixed(0) + 'x', left + peW + 14 * scale, y + drift(t, 1.5 * scale, 0.7, i));

      // Above/below pill
      const pillP = seg(t, D, delay + 0.2, 0.15, easeOutCubic);
      ctx.globalAlpha = barP * pillP;
      drawPill(ctx, isAbove ? 'RICH' : 'CHEAP', left + peW + 80 * scale, y, {
        fontSize: 16 * scale, bg: withAlpha(color, 0.16),
        color: color, weight: 800, padX: 10 * scale, padY: 5 * scale
      });

      ctx.restore();
      if (peer.pe === Math.max(...peers.map(x => x.pe))) {
        const cxb = left + peW;
        ctx.save();
        ctx.translate(cxb, y);
        ctx.rotate(drift(t, 0.14, 1.5));
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5 * scale;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -12 * scale * slamScale(barP));
        ctx.stroke();
        ctx.restore();
        drawImpactRing(ctx, cxb, y, seg(t, D, 0.58, 0.16, easeOutCubic), color, scale);
      }
    });

    // Legend
    const legP = seg(t, D, 0.7, 0.2, easeOutCubic);
    if (legP > 0) {
      ctx.save();
      ctx.globalAlpha = legP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('│ = 5-YR HISTORICAL AVG', w * 0.24, h * 0.86);
      ctx.restore();
    }
  }
};

/* ==========================================================
   26. EPS Beat / Miss
   ========================================================== */
export const EPSBeatMiss = {
  id: 'eps-beat-miss',
  name: 'Earnings Beat / Miss',
  icon: '📋',
  category: 'Corporate Finance',
  duration: 5,
  defaults: {
    company: 'Apple Inc.',
    ticker: 'AAPL',
    epsExpected: 1.62,
    epsActual: 1.84,
    revExpected: 94.5,
    revActual: 96.2,
    accent: '#22c55e'
  },
  fields: [
    { key: 'company',     label: 'Company Name',        type: 'text' },
    { key: 'ticker',      label: 'Ticker',              type: 'text' },
    { key: 'epsExpected', label: 'EPS Expected ($)',    type: 'number' },
    { key: 'epsActual',   label: 'EPS Actual ($)',      type: 'number' },
    { key: 'revExpected', label: 'Revenue Exp. ($B)',   type: 'number' },
    { key: 'revActual',   label: 'Revenue Act. ($B)',   type: 'number' },
    { key: 'accent',      label: 'Accent Color',        type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const epsExp = Number(p.epsExpected || 0);
    const epsAct = Number(p.epsActual || 0);
    const revExp = Number(p.revExpected || 0);
    const revAct = Number(p.revActual || 0);
    const epsBeat = epsAct >= epsExp;
    const revBeat = revAct >= revExp;
    const accent = epsBeat ? '#22c55e' : '#ef4444';

    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'QUARTERLY EARNINGS REPORT', accent, scale, t, D, 'center');

    // Company + ticker
    const compP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = compP;
    drawPill(ctx, `${p.ticker || ''} — ${p.company || ''}`, w / 2, h * 0.22, {
      fontSize: 26 * scale, bg: 'rgba(255,255,255,0.06)',
      color: '#e2e8f0', weight: 700, padX: 24 * scale, padY: 9 * scale
    });
    ctx.restore();

    /* ===== EPS Card ===== */
    const cardW = w * 0.38;
    const cardH = h * 0.30;
    const epsX = (w - cardW * 2 - 40 * scale) / 2;
    const cardY = h * 0.30;

    function drawEarningsCard(x, label, expected, actual, isBeat) {
      const cardP = seg(t, D, 0.15, 0.28, easeOutCubic);
      const countP = seg(t, D, 0.25, 0.35, easeOutExpo);
      const stampP = seg(t, D, 0.5, 0.2, easeOutBack);
      const color = isBeat ? '#22c55e' : '#ef4444';

      ctx.save();
      popIn(ctx, cardP, 30 * scale);
      const ecx = x + cardW / 2, ecy = cardY + cardH / 2;
      ctx.translate(ecx, ecy);
      ctx.scale(slamScale(cardP), slamScale(cardP));
      ctx.translate(-ecx, -ecy);

      drawPanel(ctx, x, cardY, cardW, cardH, 24, scale);
      drawSheen(ctx, x, cardY, cardW, cardH, t, 0.32);

      // Label
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 28 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(label, x + cardW / 2, cardY + 50 * scale);

      // Expected
      setFont(ctx, 600, 24 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText('EXPECTED', x + cardW / 2, cardY + 95 * scale);
      setFont(ctx, 800, 52 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('$' + expected.toFixed(2), x + cardW / 2, cardY + 140 * scale);

      // Actual (counting up)
      const animAct = actual * countP * (countP >= 1 ? pulse(t, 0.45, 0.997, 1.003) : 1);
      setFont(ctx, 600, 24 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText('REPORTED', x + cardW / 2, cardY + 185 * scale);
      setFont(ctx, 800, 60 * scale);
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 14 * scale * pulse(t, 1.1, 0.5, 1);
      ctx.fillText('$' + animAct.toFixed(2), x + cardW / 2, cardY + 240 * scale + drift(t, 2 * scale, 0.7));
      ctx.shadowBlur = 0;

      // Beat / Miss stamp
      if (stampP > 0) {
        ctx.save();
        ctx.globalAlpha = cardP * stampP;
        const beatPct = expected !== 0 ? ((actual - expected) / Math.abs(expected) * 100).toFixed(1) : 0;
        const stampText = isBeat ? `BEAT +${Math.abs(beatPct)}%` : `MISS ${beatPct}%`;

        ctx.translate(x + cardW / 2, cardY + cardH - 40 * scale);
        ctx.rotate(-0.08);
        drawPill(ctx, stampText, 0, 0, {
          fontSize: 28 * scale, bg: withAlpha(color, 0.2),
          color: color, weight: 900, padX: 24 * scale, padY: 10 * scale
        });
        ctx.restore();
      }

      ctx.restore();
    }

    drawEarningsCard(epsX, 'EPS (DILUTED)', epsExp, epsAct, epsBeat);
    drawEarningsCard(epsX + cardW + 40 * scale, 'REVENUE', revExp, revAct, revBeat);
    sparkAlong(ctx, epsX + cardW, cardY + cardH / 2, epsX + cardW + 40 * scale, cardY + cardH / 2, t, accent, scale, 4);
    drawImpactRing(ctx, epsX + cardW / 2, cardY + cardH - 40 * scale, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    /* ===== Summary verdict ===== */
    const verdictP = seg(t, D, 0.72, 0.2, easeOutCubic);
    if (verdictP > 0) {
      const bothBeat = epsBeat && revBeat;
      const verdictText = bothBeat
        ? '✅ DOUBLE BEAT — BULLISH EARNINGS'
        : epsBeat ? '⚠ MIXED — EPS BEAT, REVENUE MISS'
        : revBeat ? '⚠ MIXED — REVENUE BEAT, EPS MISS'
        : '❌ DOUBLE MISS — BEARISH EARNINGS';
      const vColor = bothBeat ? '#22c55e' : (!epsBeat && !revBeat) ? '#ef4444' : '#f59e0b';

      ctx.save();
      ctx.globalAlpha = verdictP;
      drawPill(ctx, verdictText, w / 2, h * 0.90, {
        fontSize: 26 * scale, bg: withAlpha(vColor, 0.14),
        color: vColor, weight: 800, padX: 26 * scale, padY: 10 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   27. Free Cash Flow Drain
   ========================================================== */
export const FCFDrain = {
  id: 'fcf-drain',
  name: 'FCF Yield Drain',
  icon: '🚿',
  category: 'Corporate Finance',
  duration: 5,
  defaults: {
    netIncome: 25.0, opCashFlow: 28.5, capex: 12.0, sbc: 4.5,
    trueFCF: 12.0, fcfYield: 3.2, accent: '#38bdf8'
  },
  fields: [
    { key: 'netIncome',  label: 'Net Income ($B)',       type: 'number' },
    { key: 'opCashFlow', label: 'Operating CF ($B)',     type: 'number' },
    { key: 'capex',      label: 'CapEx ($B)',            type: 'number' },
    { key: 'sbc',        label: 'Stock-Based Comp ($B)', type: 'number' },
    { key: 'trueFCF',    label: 'True FCF ($B)',         type: 'number' },
    { key: 'fcfYield',   label: 'FCF Yield %',           type: 'number' },
    { key: 'accent',     label: 'Accent Color',          type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, 'GAAP PROFIT vs REAL CASH FLOW', accent, scale, t, D, 'left');

    const netInc = Number(p.netIncome || 0);
    const capex = Number(p.capex || 0);
    const sbc = Number(p.sbc || 0);
    const trueFCF = Number(p.trueFCF || 0);
    const fcfYield = Number(p.fcfYield || 0);

    const cardW = horizontal ? w * 0.38 : w * 0.84;
    const cardH = 340 * scale;
    const gap = horizontal ? 80 * scale : 70 * scale;
    const leftX = horizontal ? (w - (cardW * 2 + gap)) / 2 : (w - cardW) / 2;
    const leftY = horizontal ? h * 0.28 : h * 0.22;
    const rightX = horizontal ? leftX + cardW + gap : leftX;
    const rightY = horizontal ? leftY : leftY + cardH + gap;

    /* ===== LEFT CARD — full P&L bridge (no dead space) ===== */
    const niP = seg(t, D, 0.12, 0.28, easeOutCubic);
    ctx.save();
    popIn(ctx, niP, 30 * scale);

    drawPanel(ctx, leftX, leftY, cardW, cardH, 22, scale);
    drawSheen(ctx, leftX, leftY, cardW, cardH, t, 0.28);
    ctx.fillStyle = '#94a3b8';
    roundRect(ctx, leftX, leftY, cardW, 8 * scale, 4 * scale);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 26 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('GAAP NET INCOME', leftX + cardW / 2, leftY + 52 * scale);

    const niCount = seg(t, D, 0.2, 0.35, easeOutExpo);
    const niText = '$' + (netInc * niCount * (niCount >= 1 ? pulse(t, 0.4, 0.997, 1.003) : 1)).toFixed(1) + 'B';
    fitFont(ctx, 800, 76 * scale, niText, cardW - 60 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(niText, leftX + cardW / 2, leftY + 128 * scale);

    setFont(ctx, 600, 22 * scale);
    ctx.fillStyle = '#64748b';
    ctx.fillText('Accounting Profit', leftX + cardW / 2, leftY + 164 * scale);

    // Divider
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(leftX + 30 * scale, leftY + 190 * scale);
    ctx.lineTo(leftX + cardW - 30 * scale, leftY + 190 * scale);
    ctx.stroke();

    // Deductions
    [{ l: '- CapEx', v: capex, c: '#ef4444' }, { l: '- SBC', v: sbc, c: '#f59e0b' }]
      .forEach((d, i) => {
        const dP = seg(t, D, 0.35 + i * 0.1, 0.2, easeOutCubic);
        ctx.globalAlpha = niP * dP;
        const dy = leftY + 228 * scale + i * 44 * scale;
        ctx.textAlign = 'left';
        setFont(ctx, 700, 24 * scale);
        ctx.fillStyle = d.c;
        ctx.fillText(d.l, leftX + 30 * scale, dy);
        ctx.textAlign = 'right';
        ctx.fillText('-$' + d.v.toFixed(1) + 'B', leftX + cardW - 30 * scale, dy);
      });

    // Result row
    const resP = seg(t, D, 0.55, 0.2, easeOutCubic);
    ctx.globalAlpha = niP * resP;
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.beginPath();
    ctx.moveTo(leftX + 30 * scale, leftY + 292 * scale);
    ctx.lineTo(leftX + cardW - 30 * scale, leftY + 292 * scale);
    ctx.stroke();
    ctx.textAlign = 'left';
    setFont(ctx, 700, 24 * scale);
    ctx.fillStyle = '#22c55e';
    ctx.fillText('= REAL CASH', leftX + 30 * scale, leftY + 324 * scale);
    ctx.textAlign = 'right';
    ctx.fillText('$' + trueFCF.toFixed(1) + 'B', leftX + cardW - 30 * scale, leftY + 324 * scale);
    ctx.restore();

    /* ===== ARROW ===== */
    const arrowP = seg(t, D, 0.4, 0.2, easeOutCubic);
    if (arrowP > 0) {
      ctx.save();
      ctx.globalAlpha = arrowP;
      ctx.strokeStyle = withAlpha(accent, 0.7);
      ctx.lineWidth = 3 * scale;
      if (horizontal) {
        const ax = leftX + cardW + gap / 2, ay = leftY + cardH / 2;
        ctx.beginPath(); ctx.moveTo(ax - 20 * scale, ay); ctx.lineTo(ax + 20 * scale, ay); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ax + 10 * scale, ay - 10 * scale); ctx.lineTo(ax + 22 * scale, ay); ctx.lineTo(ax + 10 * scale, ay + 10 * scale); ctx.stroke();
      } else {
        const ax = w / 2, ay = leftY + cardH + gap / 2;
        ctx.beginPath(); ctx.moveTo(ax, ay - 20 * scale); ctx.lineTo(ax, ay + 20 * scale); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ax - 10 * scale, ay + 10 * scale); ctx.lineTo(ax, ay + 22 * scale); ctx.lineTo(ax + 10 * scale, ay + 10 * scale); ctx.stroke();
      }
      ctx.restore();
    }

    /* ===== RIGHT CARD — FCF + yield + reality bar ===== */
    const fcfP = seg(t, D, 0.45, 0.28, easeOutCubic);
    ctx.save();
    popIn(ctx, fcfP, 30 * scale);
    const fcx = rightX + cardW / 2, fcy = rightY + 128 * scale;
    ctx.translate(fcx, fcy);
    ctx.scale(slamScale(fcfP), slamScale(fcfP));
    ctx.translate(-fcx, -fcy);

    drawPanel(ctx, rightX, rightY, cardW, cardH, 22, scale);
    drawSheen(ctx, rightX, rightY, cardW, cardH, t + 0.35, 0.32);
    ctx.fillStyle = '#22c55e';
    roundRect(ctx, rightX, rightY, cardW, 8 * scale, 4 * scale);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 26 * scale);
    ctx.fillStyle = '#22c55e';
    ctx.fillText('TRUE FREE CASH FLOW', rightX + cardW / 2, rightY + 52 * scale);

    const fcfCount = seg(t, D, 0.55, 0.35, easeOutExpo);
    const fcfText = '$' + (trueFCF * fcfCount * (fcfCount >= 1 ? pulse(t, 0.4, 0.997, 1.003) : 1)).toFixed(1) + 'B';
    fitFont(ctx, 800, 76 * scale, fcfText, cardW - 60 * scale);
    ctx.fillStyle = '#22c55e';
    ctx.shadowColor = '#22c55e';
    ctx.shadowBlur = 16 * scale * pulse(t, 1.1, 0.5, 1);
    ctx.fillText(fcfText, rightX + cardW / 2, rightY + 128 * scale + drift(t, 2.5 * scale, 0.65));
    ctx.shadowBlur = 0;

    setFont(ctx, 600, 22 * scale);
    ctx.fillStyle = '#64748b';
    ctx.fillText('What Actually Hits the Bank', rightX + cardW / 2, rightY + 164 * scale);

    const yP = seg(t, D, 0.65, 0.2, easeOutCubic);
    ctx.globalAlpha = fcfP * yP;
    drawPill(ctx, `FCF YIELD: ${fcfYield.toFixed(1)}%`, rightX + cardW / 2, rightY + 208 * scale, {
      fontSize: 24 * scale, bg: withAlpha('#22c55e', 0.14), color: '#22c55e',
      weight: 800, padX: 20 * scale, padY: 9 * scale
    });

    // Reality bar: how much of reported profit is real cash
    const mbX = rightX + 30 * scale, mbW = cardW - 60 * scale;
    const mbY = rightY + 252 * scale, mbH = 22 * scale;
    roundRect(ctx, mbX, mbY, mbW, mbH, mbH / 2);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fill();
    const frac = clamp(netInc > 0 ? trueFCF / netInc : 0, 0, 1);
    if (frac > 0) {
      roundRect(ctx, mbX, mbY, mbW * frac * yP, mbH, mbH / 2);
      ctx.fillStyle = '#22c55e';
      ctx.fill();
      sparkAlong(ctx, mbX, mbY + mbH / 2, mbX + mbW * frac * yP, mbY + mbH / 2, t, '#22c55e', scale, 3);
    }
    setFont(ctx, 600, 18 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(frac * 100)}% OF REPORTED PROFIT IS REAL CASH`, rightX + cardW / 2, rightY + 312 * scale);
    ctx.restore();
    drawImpactRing(ctx, rightX + cardW / 2, rightY + 128 * scale, seg(t, D, 0.58, 0.16, easeOutCubic), '#22c55e', scale);

    /* ===== Verdict ===== */
    const drainPct = netInc > 0 ? (1 - trueFCF / netInc) * 100 : 0;
    const vP = seg(t, D, 0.78, 0.18, easeOutCubic);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx,
        `⚠ ${drainPct.toFixed(0)}% OF GAAP PROFIT NEVER BECOMES REAL CASH`,
        w / 2, horizontal ? h * 0.88 : h * 0.94, {
          fontSize: 24 * scale, bg: withAlpha('#f59e0b', 0.14), color: '#f59e0b',
          weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   28. M&A Consolidation Map
   ========================================================== */
export const MAMap = {
  id: 'ma-map',
  name: 'M&A Deal Card',
  icon: '🤝',
  category: 'Corporate Finance',
  duration: 5,
  defaults: {
    acquirer: 'Microsoft',
    acquirerTicker: 'MSFT',
    target: 'Activision',
    targetTicker: 'ATVI',
    dealValue: 68.7,
    premium: 45,
    cashPct: 100,
    stockPct: 0,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'acquirer',       label: 'Acquirer Name',     type: 'text' },
    { key: 'acquirerTicker', label: 'Acquirer Ticker',   type: 'text' },
    { key: 'target',         label: 'Target Name',       type: 'text' },
    { key: 'targetTicker',   label: 'Target Ticker',     type: 'text' },
    { key: 'dealValue',      label: 'Deal Value ($B)',   type: 'number' },
    { key: 'premium',        label: 'Premium %',         type: 'number' },
    { key: 'cashPct',        label: 'Cash %',            type: 'number' },
    { key: 'stockPct',       label: 'Stock %',           type: 'number' },
    { key: 'accent',         label: 'Accent Color',      type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'MERGER & ACQUISITION', accent, scale, t, D, 'center');

    const cardW = w * 0.30;
    const cardH = h * 0.32;
    const mergedW = w * 0.50;
    const centerX = w / 2;
    const cardY = h * 0.30;

    // Phase 1: Two separate cards
    const sepP = seg(t, D, 0.1, 0.25, easeOutCubic);
    // Phase 2: Cards slide toward center
    const mergeP = seg(t, D, 0.35, 0.3, easeInOutCubic);
    // Phase 3: Merged entity appears
    const mergedP = seg(t, D, 0.6, 0.25, easeOutBack);

    const sepOffset = w * 0.22;
    const slideOffset = lerp(sepOffset, 0, mergeP);

    function drawCompanyCard(x, name, ticker, color, isAcquirer) {
      ctx.save();
      popIn(ctx, sepP * (1 - mergedP), 18 * scale);

      drawPanel(ctx, x, cardY, cardW, cardH, 22, scale);
      drawSheen(ctx, x, cardY, cardW, cardH, t + (isAcquirer ? 0 : 0.3), 0.28);

      ctx.fillStyle = color;
      roundRect(ctx, x, cardY, cardW, 8 * scale, 4 * scale);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 36 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(truncate(name, 14), x + cardW / 2, cardY + cardH * 0.35);

      setFont(ctx, 700, 26 * scale);
      ctx.fillStyle = color;
      ctx.fillText(ticker, x + cardW / 2, cardY + cardH * 0.55);

      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText(isAcquirer ? 'ACQUIRER' : 'TARGET', x + cardW / 2, cardY + cardH * 0.75);

      ctx.restore();
    }

    if (mergedP < 1) {
      drawCompanyCard(centerX - sepOffset - cardW / 2 - slideOffset, p.acquirer, p.acquirerTicker, accent, true);
      drawCompanyCard(centerX + sepOffset - cardW / 2 + slideOffset, p.target, p.targetTicker, '#a78bfa', false);

      // Arrow between cards
      if (sepP > 0.5) {
        ctx.save();
        ctx.globalAlpha = sepP * (1 - mergedP);
        const ay = cardY + cardH / 2;
        ctx.strokeStyle = withAlpha('#ffffff', 0.3);
        ctx.lineWidth = 3 * scale;
        ctx.setLineDash([6 * scale, 6 * scale]);
        ctx.beginPath();
        ctx.moveTo(centerX - 40 * scale, ay);
        ctx.lineTo(centerX + 40 * scale, ay);
        ctx.stroke();
        ctx.setLineDash([]);
        sparkAlong(ctx, centerX - 40 * scale, ay, centerX + 40 * scale, ay, t, accent, scale, 4);
        ctx.restore();
      }
    }

    // Merged entity card
    if (mergedP > 0) {
      const mx = centerX - mergedW / 2;
      const mH = cardH * 1.1;
      const my = cardY - (mH - cardH) / 2;

      ctx.save();
      popIn(ctx, mergedP, 20 * scale);
      ctx.translate(centerX, my + mH / 2);
      ctx.scale(slamScale(mergedP), slamScale(mergedP));
      ctx.translate(-centerX, -(my + mH / 2));

      drawPanel(ctx, mx, my, mergedW, mH, 26, scale);
      drawSheen(ctx, mx, my, mergedW, mH, t, 0.4);

      const mergedGrad = ctx.createLinearGradient(mx, my, mx + mergedW, my);
      mergedGrad.addColorStop(0, withAlpha(accent, 0.15));
      mergedGrad.addColorStop(1, withAlpha('#a78bfa', 0.15));
      roundRect(ctx, mx, my, mergedW, mH, 26 * scale);
      ctx.fillStyle = mergedGrad;
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 40 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`${p.acquirer || ''} + ${p.target || ''}`, centerX, my + mH * 0.25);

      setFont(ctx, 700, 28 * scale);
      ctx.fillStyle = accent;
      const liveDeal = Number(p.dealValue || 0) * (mergedP >= 1 ? pulse(t, 0.4, 0.997, 1.003) : mergedP);
      ctx.fillText(`ENTERPRISE VALUE: $${liveDeal.toFixed(1)}B`, centerX, my + mH * 0.45 + drift(t, 2 * scale, 0.7));

      // Deal structure pills
      const prem = Number(p.premium || 0);
      drawPill(ctx, `PREMIUM +${prem}%`, centerX - 120 * scale, my + mH * 0.65, {
        fontSize: 22 * scale, bg: withAlpha('#22c55e', 0.14),
        color: '#22c55e', weight: 800, padX: 16 * scale, padY: 8 * scale
      });

      const cash = Number(p.cashPct || 0);
      const stock = Number(p.stockPct || 0);
      drawPill(ctx, `${cash}% CASH / ${stock}% STOCK`, centerX + 120 * scale, my + mH * 0.65, {
        fontSize: 22 * scale, bg: withAlpha('#38bdf8', 0.14),
        color: '#38bdf8', weight: 700, padX: 16 * scale, padY: 8 * scale
      });

      ctx.restore();
      drawImpactRing(ctx, centerX, my + mH * 0.35, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    }

    // Deal metrics at bottom
    const metricsP = seg(t, D, 0.75, 0.2, easeOutCubic);
    if (metricsP > 0) {
      ctx.save();
      ctx.globalAlpha = metricsP * pulse(t, 0.85, 0.88, 1);
      drawPill(ctx,
        `💰 ${formatNumber(p.dealValue, '$', 'B', 1)} ALL-${Number(p.cashPct) > 50 ? 'CASH' : 'STOCK'} DEAL`,
        w / 2, h * 0.88 + drift(t, 2 * scale, 0.6), {
          fontSize: 26 * scale, bg: withAlpha(accent, 0.14),
          color: accent, weight: 800, padX: 26 * scale, padY: 10 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   29. Debt Maturity Wall
   ========================================================== */
export const DebtMaturityWall = {
  id: 'debt-maturity-wall',
  name: 'Debt Maturity Wall',
  icon: '🧱',
  category: 'Corporate Finance',
  duration: 5,
  defaults: {
    maturities: '2025 | 450 | 2.5 | 6.8\n2026 | 680 | 2.8 | 7.0\n2027 | 820 | 3.0 | 7.2\n2028 | 540 | 3.2 | 6.9\n2029 | 390 | 3.5 | 6.5',
    accent: '#ef4444'
  },
  fields: [
    { key: 'maturities', label: 'Rows (Year | $B | OldRate | NewRate)', type: 'textarea' },
    { key: 'accent',     label: 'Accent Color',                          type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'CORPORATE DEBT MATURITY WALL', accent, scale, t, D, 'left');

    const rows = parseLines(p.maturities).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return {
        year: parts[0] || '',
        amount: parseFloat(parts[1]) || 0,
        oldRate: parseFloat(parts[2]) || 0,
        newRate: parseFloat(parts[3]) || 0
      };
    }).slice(0, 6);
    if (!rows.length) return;

    const maxAmt = Math.max(...rows.map(r => r.amount), 1) * 1.2;
    const left = w * 0.12, right = w * 0.88;
    const top = h * 0.30, bottom = h * 0.76;
    const chartW = right - left, chartH = bottom - top;
    const nBars = rows.length;
    const gap = 30 * scale;
    const barW = (chartW - gap * (nBars - 1)) / nBars;

    // Baseline
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    ctx.restore();

    rows.forEach((row, i) => {
      const delay = 0.12 + i * 0.1;
      const barP = seg(t, D, delay, 0.35, easeOutCubic);
      if (barP <= 0) return;

      const x = left + i * (barW + gap);
      const barH = (row.amount / maxAmt) * chartH * barP;
      const y = bottom - barH;
      const isNearTerm = i <= 1;
      const color = isNearTerm ? '#ef4444' : '#f59e0b';

      ctx.save();
      ctx.globalAlpha = barP;

      // Bar
      const grad = ctx.createLinearGradient(0, y, 0, bottom);
      grad.addColorStop(0, color);
      grad.addColorStop(1, withAlpha(color, 0.4));
      roundRect(ctx, x, y, barW, barH, 12 * scale);
      ctx.fillStyle = grad;

      if (isNearTerm) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 18 * scale;
      }
      ctx.fill();
      ctx.shadowBlur = 0;

      // Year label
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 26 * scale);
      ctx.fillStyle = isNearTerm ? '#ef4444' : '#94a3b8';
      ctx.fillText(row.year, x + barW / 2, bottom + 34 * scale);

      // Amount
      setFont(ctx, 800, 28 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('$' + row.amount.toFixed(0) + 'B', x + barW / 2, y - 16 * scale);

      // Rate jump tag
      const rateP = seg(t, D, delay + 0.25, 0.2, easeOutCubic);
      if (rateP > 0) {
        ctx.globalAlpha = barP * rateP;
        const rateJump = row.newRate - row.oldRate;
        const rateColor = rateJump > 3 ? '#ef4444' : '#f59e0b';
        drawPill(ctx,
          `${row.oldRate.toFixed(1)}% → ${row.newRate.toFixed(1)}%`,
          x + barW / 2, y - 62 * scale, {
            fontSize: 18 * scale, bg: withAlpha(rateColor, 0.18),
            color: rateColor, weight: 800, padX: 12 * scale, padY: 6 * scale
          });
      }

      // Subtle pulsing top edge for near-term (no boxy outline)
      if (isNearTerm) {
        const pulse = 0.5 + Math.sin(t * 4 + i) * 0.5;
        ctx.globalAlpha = barP * (0.4 + pulse * 0.4);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.moveTo(x + 8 * scale, y);
        ctx.lineTo(x + barW - 8 * scale, y);
        ctx.stroke();
      }

      ctx.restore();
    });

    // Total + verdict
    const totalDebt = rows.reduce((s, r) => s + r.amount, 0);
    const totalP = seg(t, D, 0.65, 0.25, easeOutCubic);
    if (totalP > 0) {
      ctx.save();
      ctx.globalAlpha = totalP;
      drawPill(ctx,
        `🧱 $${totalDebt.toFixed(0)}B REFINANCING AT 2× HIGHER RATES`,
        w / 2, h * 0.90, {
          fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.14),
          color: '#ef4444', weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   30. Dividend Safety Score
   ========================================================== */
export const DividendSafety = {
  id: 'dividend-safety',
  name: 'Dividend Safety Score',
  icon: '🛡️',
  category: 'Corporate Finance',
  duration: 5,
  defaults: {
    ticker: 'JNJ', divYield: 3.2, payoutRatio: 48,
    annualFCF: 18500, safetyScore: 78, accent: '#22c55e'
  },
  fields: [
    { key: 'ticker',      label: 'Ticker',               type: 'text' },
    { key: 'divYield',    label: 'Dividend Yield %',     type: 'number' },
    { key: 'payoutRatio', label: 'Payout Ratio %',       type: 'number' },
    { key: 'annualFCF',   label: 'Annual FCF ($M)',      type: 'number' },
    { key: 'safetyScore', label: 'Safety Score (0-100)', type: 'number' },
    { key: 'accent',      label: 'Accent Color',         type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const score = clamp(Number(p.safetyScore || 50), 0, 100);
    let autoColor;
    if (score >= 70) autoColor = '#22c55e';
    else if (score >= 40) autoColor = '#f59e0b';
    else autoColor = '#ef4444';
    const accent = p.accent || autoColor;

    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'DIVIDEND SAFETY ANALYSIS', accent, scale, t, D, 'center');

    // Single centered badge (top, clear of gauge)
    const headP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = headP;
    drawPill(ctx,
      `${p.ticker || 'JNJ'}  •  YIELD ${Number(p.divYield || 0).toFixed(1)}%`,
      w / 2, h * 0.20, {
        fontSize: 24 * scale, bg: 'rgba(255,255,255,0.06)', color: '#e2e8f0',
        weight: 700, padX: 22 * scale, padY: 9 * scale
      });
    ctx.restore();

    /* ===== Gauge (pushed down for badge clearance) ===== */
    const cx = w / 2;
    const cy = h * 0.55;
    const radius = Math.min(w, h) * 0.19;
    const startAngle = Math.PI * 0.75;
    const endAngle = Math.PI * 2.25;
    const totalAngle = endAngle - startAngle;

    // Track
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 26 * scale;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // Multi-color gradient fill (red → amber → green across the sweep)
    const gaugeP = seg(t, D, 0.2, 0.5, easeOutExpo);
    const fillAngle = startAngle + totalAngle * (score / 100) * gaugeP;
    if (fillAngle > startAngle + 0.01) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startAngle, fillAngle);
      const gGrad = ctx.createLinearGradient(cx - radius, cy, cx + radius, cy);
      gGrad.addColorStop(0, '#ef4444');
      gGrad.addColorStop(0.45, '#f59e0b');
      gGrad.addColorStop(0.75, '#84cc16');
      gGrad.addColorStop(1, '#22c55e');
      ctx.strokeStyle = gGrad;
      ctx.lineWidth = 26 * scale;
      ctx.lineCap = 'round';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 18 * scale;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.restore();
    }

    // Zone labels — radiate outward by angle (never touch arc or badge)
    const zones = [
      { text: 'HIGH RISK', frac: 0.08, color: '#ef4444' },
      { text: 'CAUTION',   frac: 0.32, color: '#f59e0b' },
      { text: 'SAFE',      frac: 0.64, color: '#84cc16' },
      { text: 'VERY SAFE', frac: 0.92, color: '#22c55e' }
    ];
    const zoneP = seg(t, D, 0.3, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = zoneP;
    zones.forEach(z => {
      const a = startAngle + totalAngle * z.frac;
      const cos = Math.cos(a), sin = Math.sin(a);
      const lx = cx + cos * (radius + 52 * scale);
      const ly = cy + sin * (radius + 52 * scale);
      setFont(ctx, 600, 16 * scale);
      ctx.fillStyle = z.color;
      ctx.textBaseline = 'middle';
      if (cos < -0.35) {
        ctx.textAlign = 'right';
        ctx.fillText(z.text, lx - 6 * scale, ly);
      } else if (cos > 0.35) {
        ctx.textAlign = 'left';
        ctx.fillText(z.text, lx + 6 * scale, ly);
      } else {
        ctx.textAlign = 'center';
        ctx.fillText(z.text, lx, ly + (sin < 0 ? -8 * scale : 8 * scale));
      }
    });
    ctx.restore();

    // Score counter (center of the ring)
    const countP = seg(t, D, 0.3, 0.4, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 96 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 22 * scale;
    ctx.fillText(Math.round(score * countP), cx, cy - 10 * scale);
    ctx.shadowBlur = 0;
    setFont(ctx, 600, 26 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('SAFETY SCORE', cx, cy + 48 * scale);
    ctx.restore();

    /* ===== Payout ratio bar (label above, never straddles) ===== */
    const payout = Number(p.payoutRatio || 0);
    const barX = w * 0.20, barY = h * 0.80, barW = w * 0.60, barH = 32 * scale;
    const barP = seg(t, D, 0.55, 0.3, easeOutCubic);

    if (barP > 0) {
      ctx.save();
      ctx.globalAlpha = barP;

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(`PAYOUT RATIO: ${payout.toFixed(0)}%`, barX + barW / 2, barY - 12 * scale);

      roundRect(ctx, barX, barY, barW, barH, barH / 2);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();

      const pColor = payout > 80 ? '#ef4444' : payout > 60 ? '#f59e0b' : '#22c55e';
      const fillW = barW * clamp(payout / 100, 0, 1) * barP;
      if (fillW > 0) {
        roundRect(ctx, barX, barY, fillW, barH, barH / 2);
        ctx.fillStyle = pColor;
        ctx.fill();
      }
      ctx.restore();
    }

    /* ===== Bottom pills (robust FCF formatting) ===== */
    const infoP = seg(t, D, 0.7, 0.22, easeOutCubic);
    if (infoP > 0) {
      const fcf = Number(p.annualFCF || 0);
      const fcfText = fcf >= 1000
        ? '$' + (fcf / 1000).toFixed(1) + 'B'
        : '$' + Math.round(fcf) + 'M';

      ctx.save();
      ctx.globalAlpha = infoP;

      drawPill(ctx, `ANNUAL FCF: ${fcfText}`, w * 0.35, h * 0.90, {
        fontSize: 22 * scale, bg: 'rgba(255,255,255,0.06)', color: '#94a3b8',
        weight: 700, padX: 20 * scale, padY: 8 * scale
      });

      const statusText = score >= 70 ? '🛡️ DIVIDEND SECURE' : score >= 40 ? '⚠ MONITOR CLOSELY' : '🚨 HIGH CUT RISK';
      drawPill(ctx, statusText, w * 0.68, h * 0.90, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.14), color: accent,
        weight: 800, padX: 22 * scale, padY: 9 * scale
      });

      ctx.restore();
    }
  }
};
