/* ============================================
   consumer-housing.js
   Consumer Health & Housing Market:
   - Credit Delinquency Cliff
   - Mortgage Rate Lock-In Freeze
   - Savings Rate Depletion Meter
   - Cost of Living Essential Basket
   - Retail Trade-Down Index
   - Corporate Layoff Tracker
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
   37. Consumer Credit Delinquency Cliff
   ========================================================== */
export const DelinquencyCliff = {
  id: 'delinquency-cliff',
  name: 'Credit Delinquency Cliff',
  icon: '💳',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: {
    ccDelinquency: 3.1,
    autoDelinquency: 2.9,
    totalCardDebt: 1.14,
    level2008: 2.7,
    level2019: 2.1,
    accent: '#ef4444'
  },
  fields: [
    { key: 'ccDelinquency',   label: 'Credit Card Delinq %', type: 'number' },
    { key: 'autoDelinquency', label: 'Auto Loan Delinq %',   type: 'number' },
    { key: 'totalCardDebt',   label: 'Total Card Debt ($T)', type: 'number' },
    { key: 'level2008',       label: '2008 Peak %',          type: 'number' },
    { key: 'level2019',       label: '2019 Pre-Pandemic %',  type: 'number' },
    { key: 'accent',          label: 'Accent Color',         type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'CONSUMER CREDIT DELINQUENCY', accent, scale, t, D, 'left');

    const ccNow = Number(p.ccDelinquency || 0);
    const autoNow = Number(p.autoDelinquency || 0);
    const debt = Number(p.totalCardDebt || 0);
    const lvl08 = Number(p.level2008 || 2.7);
    const lvl19 = Number(p.level2019 || 2.1);

    // Badges
    const headP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = headP;
    drawPill(ctx, `TOTAL CARD DEBT $${debt.toFixed(2)}T`, w * 0.34, h * 0.22, {
      fontSize: 24 * scale, bg: withAlpha(accent, 0.14),
      color: accent, weight: 800, padX: 22 * scale, padY: 9 * scale
    });
    ctx.restore();

    // Chart area
    const left = w * 0.12, right = w * 0.88;
    const top = h * 0.30, bottom = h * 0.76;
    const chartW = right - left, chartH = bottom - top;

    const maxRate = Math.max(ccNow, autoNow, lvl08, lvl19, 1) * 1.3;
    const yOf = v => bottom - chartH * clamp(v / maxRate, 0, 1);

    // X labels (years)
    const years = ['2019', '2020', '2021', '2022', '2023', '2024', '2025'];
    years.forEach((yr, i) => {
      const x = left + (chartW * i) / (years.length - 1);
      ctx.save();
      ctx.textAlign = 'center';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText(yr, x, bottom + 30 * scale);
      ctx.restore();
    });

    // Reference lines
    const refs = [
      { level: lvl08, label: '2008 PEAK', color: '#ef4444' },
      { level: lvl19, label: '2019 PRE-PANDEMIC', color: '#f59e0b' }
    ];

    refs.forEach(ref => {
      const refP = seg(t, D, 0.15, 0.2, easeOutCubic);
      if (refP <= 0) return;
      const y = yOf(ref.level);
      ctx.save();
      ctx.globalAlpha = refP;
      ctx.strokeStyle = withAlpha(ref.color, 0.4);
      ctx.setLineDash([6 * scale, 8 * scale]);
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
      ctx.setLineDash([]);

      const refText = `${ref.label} (${ref.level}%)`;
      setFont(ctx, 600, 18 * scale);
      const rW = ctx.measureText(refText).width;
      roundRect(ctx, left + 8 * scale, y - 28 * scale, rW + 16 * scale, 24 * scale, 6 * scale);
      ctx.fillStyle = 'rgba(5,10,18,0.88)';
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = ref.color;
      ctx.fillText(refText, left + 16 * scale, y - 10 * scale);
      ctx.restore();
    });

    // Build step curves
    const nPts = 30;
    function buildStepCurve(startVal, endVal, dipYear) {
      const pts = [];
      for (let i = 0; i < nPts; i++) {
        const frac = i / (nPts - 1);
        const x = left + chartW * frac;
        let val;
        if (frac < 0.2) {
          val = startVal;
        } else if (frac < 0.35) {
          // Pandemic dip
          const dipFrac = (frac - 0.2) / 0.15;
          val = startVal - dipFrac * startVal * 0.4;
        } else if (frac < 0.5) {
          // Recovery
          const recFrac = (frac - 0.35) / 0.15;
          val = startVal * 0.6 + recFrac * (endVal * 0.7 - startVal * 0.6);
        } else {
          // Climb to current
          const climbFrac = (frac - 0.5) / 0.5;
          val = endVal * 0.7 + climbFrac * (endVal - endVal * 0.7);
        }
        pts.push({ x, y: yOf(val), val, frac });
      }
      return pts;
    }

    const ccPts = buildStepCurve(lvl19, ccNow, 0.25);
    const autoPts = buildStepCurve(lvl19 * 0.9, autoNow, 0.25);

    const chartP = seg(t, D, 0.2, 0.5, easeInOutCubic);
    const visCount = Math.max(2, Math.ceil(nPts * chartP));

    function drawStepLine(pts, color, label, labelDy) {
      const vis = pts.slice(0, visCount);
      if (vis.length < 2) return;

      ctx.save();
      ctx.beginPath();
      vis.forEach((pt, i) => {
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else {
          // Step effect: horizontal then vertical
          ctx.lineTo(pt.x, vis[i - 1].y);
          ctx.lineTo(pt.x, pt.y);
        }
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = 4 * scale;
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Endpoint dot
      const lastPt = vis[vis.length - 1];
      ctx.beginPath();
      ctx.arc(lastPt.x, lastPt.y, 8 * scale, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      // Label (right-aligned BEFORE the dot, offset per line)
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = color;
      ctx.fillText(label, lastPt.x - 18 * scale, lastPt.y + (labelDy || 0));

      ctx.restore();
    }

    drawStepLine(ccPts, '#ef4444', `CC ${ccNow.toFixed(1)}%`, -22 * scale);
    drawStepLine(autoPts, '#f59e0b', `AUTO ${autoNow.toFixed(1)}%`, 26 * scale);

    // Warning badge if above 2008
    const warnP = seg(t, D, 0.6, 0.2, easeOutCubic);
    const isAbove08 = ccNow > lvl08 || autoNow > lvl08;
    if (warnP > 0 && isAbove08) {
      const pulse = 0.6 + Math.sin(t * 4) * 0.4;
      ctx.save();
      ctx.globalAlpha = warnP;
      drawPill(ctx, '🚨 DELINQUENCY ABOVE 2008 LEVELS', w * 0.65, h * 0.24, {
        fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.12 + 0.06 * pulse),
        color: '#ef4444', weight: 800, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }

    // Verdict
    const verdictP = seg(t, D, 0.75, 0.18, easeOutCubic);
    if (verdictP > 0) {
      ctx.save();
      ctx.globalAlpha = verdictP;
      drawPill(ctx,
        `💳 CONSUMER STRESS: $${debt.toFixed(2)}T DEBT AT RECORD DELINQUENCY`,
        w / 2, h * 0.92, {
          fontSize: 24 * scale, bg: withAlpha(accent, 0.14),
          color: accent, weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   38. Mortgage Rate Lock-In Freeze
   ========================================================== */
export const MortgageLockIn = {
  id: 'mortgage-lock-in',
  name: 'Mortgage Payment Shock',
  icon: '🏠',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: { homePrice: 400000, lowRate: 3.0, highRate: 7.0, loanTerm: 30, accent: '#ef4444' },
  fields: [
    { key: 'homePrice', label: 'Home Price ($)',    type: 'number' },
    { key: 'lowRate',   label: 'Low Rate %',        type: 'number' },
    { key: 'highRate',  label: 'High Rate %',       type: 'number' },
    { key: 'loanTerm',  label: 'Loan Term (years)', type: 'number' },
    { key: 'accent',    label: 'Accent Color',      type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    // Local auto-fit (no imports needed)
    const fit = (weight, size, text, maxW) => {
      setFont(ctx, weight, size);
      const tw = ctx.measureText(text).width;
      if (tw > maxW && tw > 0) setFont(ctx, weight, Math.max(12, size * (maxW / tw)));
    };

    drawHeading(ctx, w, h, 'MORTGAGE RATE LOCK-IN', accent, scale, t, D, 'center');

    const price = Number(p.homePrice || 400000);
    const years = Number(p.loanTerm || 30);
    const nMonths = years * 12;
    const lowR = Number(p.lowRate || 3) / 100 / 12;
    const highR = Number(p.highRate || 7) / 100 / 12;

    function monthlyPayment(principal, r, n) {
      if (r === 0) return principal / n;
      const f = Math.pow(1 + r, n);
      return principal * r * f / (f - 1);
    }
    const payLow = monthlyPayment(price, lowR, nMonths);
    const payHigh = monthlyPayment(price, highR, nMonths);
    const intLow = payLow * nMonths - price;
    const intHigh = payHigh * nMonths - price;
    const shock = payLow > 0 ? ((payHigh - payLow) / payLow * 100) : 0;
    const diff = payHigh - payLow;
    const fmtK = v => v >= 1000 ? '$' + Math.round(v / 1000) + 'K' : '$' + Math.round(v);

    // Home badge
    const headP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = headP;
    drawPill(ctx, `🏠 $${(price / 1000).toFixed(0)}K HOME  •  ${years}YR FIXED`, w / 2, h * 0.21, {
      fontSize: 24 * scale, bg: 'rgba(255,255,255,0.06)', color: '#e2e8f0',
      weight: 700, padX: 22 * scale, padY: 9 * scale
    });
    ctx.restore();

    // ---- Cards ----
    const cardW = horizontal ? w * 0.34 : w * 0.84;
    const cardH = 290 * scale;
    const gap = horizontal ? 60 * scale : 70 * scale;
    const leftX = horizontal ? (w - (cardW * 2 + gap)) / 2 : (w - cardW) / 2;
    const leftY = horizontal ? h * 0.29 : h * 0.25;
    const rightX = horizontal ? leftX + cardW + gap : leftX;
    const rightY = horizontal ? leftY : leftY + cardH + gap;

    function drawPaymentCard(x, y, label, rate, payment, totalInt, color, delay) {
      const cardP = seg(t, D, delay, 0.28, easeOutCubic);
      const countP = seg(t, D, delay + 0.12, 0.35, easeOutExpo);

      ctx.save();
      popIn(ctx, cardP, 30 * scale);
      if (color === '#ef4444') {
        ctx.translate(x + cardW / 2, y + cardH / 2);
        ctx.scale(slamScale(cardP), slamScale(cardP));
        ctx.translate(-(x + cardW / 2), -(y + cardH / 2));
      }

      drawPanel(ctx, x, y, cardW, cardH, 24, scale);
      drawSheen(ctx, x, y, cardW, cardH, t + delay, 0.32);
      ctx.fillStyle = color;
      roundRect(ctx, x, y, cardW, 8 * scale, 4 * scale);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 44 * scale);
      ctx.fillStyle = color;
      ctx.fillText(rate.toFixed(1) + '%', x + cardW / 2, y + 56 * scale);

      setFont(ctx, 600, 24 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(label, x + cardW / 2, y + 90 * scale);

      const livePay = payment * countP * (countP >= 1 ? pulse(t, 0.4, 0.997, 1.003) : 1);
      const payText = '$' + Math.round(livePay).toLocaleString();
      fit(800, 66 * scale, payText, cardW - 60 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = color;
      ctx.shadowBlur = 14 * scale * pulse(t, 1.1, 0.5, 1);
      ctx.fillText(payText, x + cardW / 2, y + 162 * scale + drift(t, 2 * scale, 0.7, delay));
      ctx.shadowBlur = 0;

      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText('/month', x + cardW / 2, y + 194 * scale);

      // Divider + total interest
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(x + 30 * scale, y + 218 * scale);
      ctx.lineTo(x + cardW - 30 * scale, y + 218 * scale);
      ctx.stroke();

      const intP = seg(t, D, delay + 0.3, 0.2, easeOutCubic);
      ctx.globalAlpha = cardP * intP;
      ctx.textAlign = 'left';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('TOTAL INTEREST', x + 30 * scale, y + 256 * scale);
      ctx.textAlign = 'right';
      setFont(ctx, 800, 24 * scale);
      ctx.fillStyle = color;
      ctx.fillText(fmtK(totalInt), x + cardW - 30 * scale, y + 256 * scale);

      ctx.restore();
    }

    drawPaymentCard(leftX, leftY, 'PANDEMIC RATE', Number(p.lowRate || 3), payLow, intLow, '#22c55e', 0.15);
    drawPaymentCard(rightX, rightY, 'CURRENT RATE', Number(p.highRate || 7), payHigh, intHigh, '#ef4444', 0.30);
    sparkAlong(ctx, leftX + cardW, leftY + cardH / 2, rightX, rightY + cardH / 2, t, accent, scale, 4);
    drawImpactRing(ctx, rightX + cardW / 2, rightY + 162 * scale, seg(t, D, 0.58, 0.16, easeOutCubic), '#ef4444', scale);

    // VS badge
    const vsP = seg(t, D, 0.4, 0.2, easeOutBack);
    if (vsP > 0) {
      const vx = w / 2;
      const vy = horizontal ? leftY + cardH / 2 : leftY + cardH + gap / 2;
      ctx.save();
      ctx.globalAlpha = vsP * pulse(t, 1.1, 0.85, 1);
      ctx.beginPath();
      ctx.arc(vx, vy, 34 * scale * pulse(t, 1.2, 0.96, 1.06), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 22 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('VS', vx, vy);
      ctx.restore();
    }

    // Shock pills
    const pillBaseY = horizontal ? leftY + cardH + 44 * scale : rightY + cardH + 40 * scale;
    const shockP = seg(t, D, 0.55, 0.25, easeOutBack);
    if (shockP > 0) {
      ctx.save();
      ctx.globalAlpha = shockP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx, `+${shock.toFixed(0)}% MONTHLY PAYMENT SHOCK`, w / 2, pillBaseY + drift(t, 2 * scale, 0.6), {
        fontSize: 28 * scale, bg: withAlpha('#ef4444', 0.18), color: '#ef4444',
        weight: 900, padX: 26 * scale, padY: 11 * scale
      });
      drawPill(ctx, `+$${Math.round(diff).toLocaleString()}/mo  =  $${Math.round(diff * 12).toLocaleString()}/yr`, w / 2, pillBaseY + 50 * scale, {
        fontSize: 22 * scale, bg: 'rgba(255,255,255,0.06)', color: '#f59e0b',
        weight: 700, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }

    // Verdict (moved up) + disclaimer footnote (fills former dead zone)
    const verdictY = horizontal ? h * 0.80 : h * 0.86;
    const footY = horizontal ? h * 0.88 : h * 0.92;

    const verdictP = seg(t, D, 0.72, 0.18, easeOutCubic);
    if (verdictP > 0) {
      ctx.save();
      ctx.globalAlpha = verdictP;
      drawPill(ctx, '🔒 HOMEOWNERS TRAPPED — NO ONE CAN AFFORD TO SELL AND REBUY', w / 2, verdictY, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.14), color: accent,
        weight: 800, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }

    const footP = seg(t, D, 0.8, 0.15, easeOutCubic);
    if (footP > 0) {
      ctx.save();
      ctx.globalAlpha = footP * 0.7;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 18 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText('ASSUMES 20% DOWN  •  EXCLUDES TAXES & INSURANCE', w / 2, footY);
      ctx.restore();
    }
  }
};

/* ==========================================================
   39. Savings Rate Depletion Meter
   ========================================================== */
export const SavingsDepletion = {
  id: 'savings-depletion',
  name: 'Savings Rate Depletion',
  icon: '📉',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: {
    currentRate: 3.4,
    peakRate: 32,
    histAvg: 7.5,
    excessSavings: 180,
    accent: '#f59e0b'
  },
  fields: [
    { key: 'currentRate',   label: 'Current Savings Rate %',   type: 'number' },
    { key: 'peakRate',      label: 'Pandemic Peak %',          type: 'number' },
    { key: 'histAvg',       label: 'Historical Average %',     type: 'number' },
    { key: 'excessSavings', label: 'Excess Savings Left ($B)', type: 'number' },
    { key: 'accent',        label: 'Accent Color',             type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'PERSONAL SAVINGS RATE', accent, scale, t, D, 'left');

    const current = Number(p.currentRate || 0);
    const peak = Number(p.peakRate || 30);
    const histAvg = Number(p.histAvg || 7.5);
    const excess = Number(p.excessSavings || 0);

    // Build timeline of savings rate
    const dataPoints = [
      { year: '2020', rate: peak },
      { year: '2021', rate: peak * 0.55 },
      { year: '2022', rate: peak * 0.25 },
      { year: '2023', rate: histAvg * 0.8 },
      { year: '2024', rate: histAvg * 0.6 },
      { year: '2025', rate: current }
    ];

    const maxRate = Math.max(peak, histAvg, current, 1) * 1.2;
    const left = w * 0.12, right = w * 0.88;
    const top = h * 0.30, bottom = h * 0.74;
    const chartW = right - left, chartH = bottom - top;
    const nBars = dataPoints.length;
    const gap = 24 * scale;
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

    // Historical average line
    const avgY = bottom - chartH * (histAvg / maxRate);
    const avgP = seg(t, D, 0.15, 0.2, easeOutCubic);
    if (avgP > 0) {
      ctx.save();
      ctx.globalAlpha = avgP;
      ctx.strokeStyle = withAlpha('#38bdf8', 0.5);
      ctx.setLineDash([6 * scale, 6 * scale]);
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(left, avgY);
      ctx.lineTo(right, avgY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`AVG ${histAvg}%`, left - 14 * scale, avgY);
      ctx.restore();
    }

    dataPoints.forEach((dp, i) => {
      const delay = 0.12 + i * 0.08;
      const barP = seg(t, D, delay, 0.3, easeOutCubic);
      if (barP <= 0) return;

      const x = left + i * (barW + gap);
      const barH = (dp.rate / maxRate) * chartH * barP;
      const y = bottom - barH;

      // Color based on rate level
      let color;
      if (dp.rate > histAvg * 1.5) color = '#38bdf8';       // Blue: high savings
      else if (dp.rate > histAvg * 0.7) color = '#f59e0b';  // Amber: moderate
      else color = '#ef4444';                                // Crimson: low

      ctx.save();
      ctx.globalAlpha = barP;

      const grad = ctx.createLinearGradient(0, y, 0, bottom);
      grad.addColorStop(0, color);
      grad.addColorStop(1, withAlpha(color, 0.4));
      roundRect(ctx, x, y, barW, barH, 10 * scale);
      ctx.fillStyle = grad;
      ctx.fill();

      // Year label
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 22 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(dp.year, x + barW / 2, bottom + 30 * scale);

      // Rate value
      const countP = seg(t, D, delay + 0.15, 0.25, easeOutExpo);
      setFont(ctx, 800, 26 * scale);
      ctx.fillStyle = color;
      ctx.fillText((dp.rate * countP).toFixed(1) + '%', x + barW / 2, y - 14 * scale);

      // Warning pulse on last bar if below average
      if (i === nBars - 1 && dp.rate < histAvg) {
        const pulse = 0.4 + Math.sin(t * 4) * 0.3;
        ctx.globalAlpha = barP * pulse;
        roundRect(ctx, x - 4 * scale, y - 4 * scale, barW + 8 * scale, barH + 8 * scale, 12 * scale);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3 * scale;
        ctx.stroke();
      }

      ctx.restore();
    });

    /* ===== Excess savings + verdict ===== */
    const infoP = seg(t, D, 0.6, 0.25, easeOutCubic);
    if (infoP > 0) {
      ctx.save();
      ctx.globalAlpha = infoP;

      drawPill(ctx,
        `💰 EXCESS SAVINGS REMAINING: $${excess}B`,
        w * 0.35, h * 0.86, {
          fontSize: 22 * scale, bg: 'rgba(255,255,255,0.06)',
          color: '#94a3b8', weight: 700, padX: 20 * scale, padY: 8 * scale
        });

      const isLow = current < histAvg * 0.6;
      drawPill(ctx,
        isLow ? '🚨 SAVINGS BELOW HISTORIC LOWS' : '⚠ SAVINGS DECLINING',
        w * 0.72, h * 0.86, {
          fontSize: 24 * scale,
          bg: isLow ? withAlpha('#ef4444', 0.14) : withAlpha('#f59e0b', 0.14),
          color: isLow ? '#ef4444' : '#f59e0b',
          weight: 800, padX: 22 * scale, padY: 9 * scale
        });

      ctx.restore();
    }
  }
};

/* ==========================================================
   40. Cost of Living Essential Basket
   ========================================================== */
export const CostOfLiving = {
  id: 'cost-of-living',
  name: 'Cost of Living Gap',
  icon: '🛒',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: {
    housing: 38,
    groceries: 28,
    energy: 32,
    healthcare: 24,
    wages: 18,
    period: '2021-2025',
    accent: '#ef4444'
  },
  fields: [
    { key: 'housing',    label: 'Housing %',     type: 'number' },
    { key: 'groceries',  label: 'Groceries %',   type: 'number' },
    { key: 'energy',     label: 'Energy %',      type: 'number' },
    { key: 'healthcare', label: 'Healthcare %',  type: 'number' },
    { key: 'wages',      label: 'Wage Growth %', type: 'number' },
    { key: 'period',     label: 'Period Label',  type: 'text' },
    { key: 'accent',     label: 'Accent Color',  type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'ESSENTIALS vs WAGES', accent, scale, t, D, 'left');

    // Period badge
    const headP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = headP;
    drawPill(ctx, p.period || '2021-2025', w * 0.28, h * 0.22, {
      fontSize: 22 * scale, bg: 'rgba(255,255,255,0.06)',
      color: '#94a3b8', weight: 700, padX: 20 * scale, padY: 8 * scale
    });
    ctx.restore();

    const items = [
      { label: 'HOUSING',    value: Number(p.housing || 0),    color: '#ef4444', icon: '🏠' },
      { label: 'ENERGY',     value: Number(p.energy || 0),     color: '#f59e0b', icon: '⚡' },
      { label: 'GROCERIES',  value: Number(p.groceries || 0),  color: '#a78bfa', icon: '🛒' },
      { label: 'HEALTHCARE', value: Number(p.healthcare || 0), color: '#38bdf8', icon: '🏥' },
      { label: 'WAGES',      value: Number(p.wages || 0),      color: '#22c55e', icon: '💵' }
    ];

    const maxVal = Math.max(...items.map(i => i.value), 1) * 1.2;
    const barX = w * 0.28;
    const barMaxW = w * 0.44;
    const barH = 64 * scale;
    const rowGap = 26 * scale;
    const startY = h * 0.30;

    items.forEach((item, i) => {
      const y = startY + i * (barH + rowGap);
      const delay = 0.12 + i * 0.1;
      const barP = seg(t, D, delay, 0.35, easeOutCubic);
      const countP = seg(t, D, delay + 0.1, 0.3, easeOutExpo);
      const animVal = item.value * countP;
      const barW = (item.value / maxVal) * barMaxW * barP;

      ctx.save();
      popIn(ctx, barP, 12 * scale);

      // Label
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 26 * scale);
      ctx.fillStyle = item.color;
      ctx.fillText(`${item.icon} ${item.label}`, barX - 20 * scale, y + barH / 2);

      // Track
      roundRect(ctx, barX, y, barMaxW, barH, 12 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.fill();

      // Fill
      if (barW > 0) {
        const grad = ctx.createLinearGradient(barX, y, barX + barW, y);
        grad.addColorStop(0, withAlpha(item.color, 0.5));
        grad.addColorStop(1, item.color);
        roundRect(ctx, barX, y, barW, barH, 12 * scale);
        ctx.fillStyle = grad;

        // Wages bar gets a special treatment (outlined)
        if (item.label === 'WAGES') {
          ctx.strokeStyle = item.color;
          ctx.lineWidth = 3 * scale;
          ctx.setLineDash([6 * scale, 4 * scale]);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          ctx.shadowColor = item.color;
          ctx.shadowBlur = 10 * scale * pulse(t, 1.05 + i * 0.08, 0.45, 1);
        }
        ctx.fill();
        ctx.shadowBlur = 0;
        drawSheen(ctx, barX, y, barW, barH, t + i * 0.18, 0.32);
        sparkAlong(ctx, barX + 6 * scale, y + barH / 2, barX + barW - 6 * scale, y + barH / 2, t + i, '#ffffff', scale, 3);
      }

      // Value
      const liveVal = animVal * (countP >= 1 ? pulse(t, 0.45, 0.997, 1.003) : 1);
      ctx.textAlign = 'left';
      setFont(ctx, 800, 28 * scale);
      ctx.fillStyle = item.color;
      ctx.fillText(`+${liveVal.toFixed(0)}%`, barX + barW + 16 * scale, y + barH / 2 + drift(t, 1.5 * scale, 0.7, i));

      if (item.label === 'HOUSING' && barW > 8 * scale) {
        ctx.save();
        ctx.translate(barX + barW, y + barH / 2);
        ctx.rotate(drift(t, 0.16, 1.5));
        ctx.strokeStyle = item.color;
        ctx.lineWidth = 2.5 * scale;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -14 * scale * pulse(t, 1.3, 0.85, 1));
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
      if (item.label === 'HOUSING') {
        drawImpactRing(ctx, barX + barW, y + barH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), item.color, scale);
      }
    });

    /* ===== Purchasing power gap ===== */
    const gapP = seg(t, D, 0.65, 0.25, easeOutCubic);
    if (gapP > 0) {
      const wages = Number(p.wages || 0);
      const avgEssential = (Number(p.housing) + Number(p.groceries) + Number(p.energy) + Number(p.healthcare)) / 4;
      const gap = avgEssential - wages;

      ctx.save();
      ctx.translate(w / 2, h * 0.86);
      ctx.scale(slamScale(gapP), slamScale(gapP));
      ctx.globalAlpha = gapP * pulse(t, 0.9, 0.88, 1);

      drawPill(ctx,
        `📉 PURCHASING POWER GAP: ${gap.toFixed(0)} pp`,
        0, 0, {
          fontSize: 28 * scale, bg: withAlpha('#ef4444', 0.16),
          color: '#ef4444', weight: 900, padX: 26 * scale, padY: 11 * scale
        });

      ctx.restore();
    }

    // Verdict
    const verdictP = seg(t, D, 0.8, 0.15, easeOutCubic);
    if (verdictP > 0) {
      ctx.save();
      ctx.globalAlpha = verdictP * pulse(t, 0.85, 0.88, 1);
      drawPill(ctx,
        '🛒 MIDDLE CLASS SQUEEZE: ESSENTIALS OUTPACING WAGES',
        w / 2, h * 0.94 + drift(t, 2 * scale, 0.6), {
          fontSize: 22 * scale, bg: withAlpha('#f59e0b', 0.12),
          color: '#f59e0b', weight: 700, padX: 22 * scale, padY: 8 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   41. Retail Trade-Down Index
   ========================================================== */
export const TradeDownIndex = {
  id: 'trade-down-index',
  name: 'Retail Trade-Down',
  icon: '🛍️',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: {
    premiumShare: 62,
    privateLabelGrowth: 8.5,
    discountRetailer: 'Aldi',
    discountRevenue: 142,
    savingsPerBasket: 23,
    accent: '#f59e0b'
  },
  fields: [
    { key: 'premiumShare',      label: 'Premium Brand Share %',    type: 'number' },
    { key: 'privateLabelGrowth',label: 'Private Label Growth %',   type: 'number' },
    { key: 'discountRetailer',  label: 'Discount Retailer Name',   type: 'text' },
    { key: 'discountRevenue',   label: 'Discount Revenue ($B)',    type: 'number' },
    { key: 'savingsPerBasket',  label: 'Savings / Basket ($)',     type: 'number' },
    { key: 'accent',            label: 'Accent Color',             type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'CONSUMER TRADE-DOWN INDEX', accent, scale, t, D, 'center');

    const premiumShare = Number(p.premiumShare || 60);
    const plGrowth = Number(p.privateLabelGrowth || 0);
    const privateShare = 100 - premiumShare;

    /* ===== Migration split bar ===== */
    const barX = w * 0.10;
    const barW = w * 0.80;
    const barH = 90 * scale;
    const barY = h * 0.32;

    const splitP = seg(t, D, 0.12, 0.35, easeOutCubic);
    const premW = barW * (premiumShare / 100) * splitP;
    const privW = barW * splitP - premW;

    // Premium segment
    if (premW > 0) {
      ctx.save();
      popIn(ctx, splitP, 10 * scale);
      const grad = ctx.createLinearGradient(barX, 0, barX + premW, 0);
      grad.addColorStop(0, '#a78bfa');
      grad.addColorStop(1, withAlpha('#a78bfa', 0.6));
      roundRect(ctx, barX, barY, premW, barH, 16 * scale);
      ctx.fillStyle = grad;
      ctx.fill();
      drawSheen(ctx, barX, barY, premW, barH, t, 0.3);
      sparkAlong(ctx, barX + 8 * scale, barY + barH / 2, barX + premW - 8 * scale, barY + barH / 2, t, '#ffffff', scale, 3);

      if (premW > 140 * scale) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, 28 * scale);
        ctx.fillStyle = '#050a12';
        ctx.fillText('NAME BRANDS', barX + premW / 2, barY + barH * 0.35);
        setFont(ctx, 700, 24 * scale);
        ctx.fillText(`${premiumShare.toFixed(0)}%`, barX + premW / 2, barY + barH * 0.65);
      }
      ctx.restore();
    }

    // Private label segment
    if (privW > 0) {
      const px = barX + premW;
      ctx.save();
      popIn(ctx, splitP, 8 * scale);
      const grad = ctx.createLinearGradient(px, 0, px + privW, 0);
      grad.addColorStop(0, withAlpha(accent, 0.6));
      grad.addColorStop(1, accent);
      roundRect(ctx, px, barY, privW, barH, 16 * scale);
      ctx.fillStyle = grad;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale * pulse(t, 1.15, 0.45, 1);
      ctx.fill();
      ctx.shadowBlur = 0;
      drawSheen(ctx, px, barY, privW, barH, t + 0.35, 0.36);
      sparkAlong(ctx, px + 6 * scale, barY + barH / 2, px + privW - 6 * scale, barY + barH / 2, t, '#ffffff', scale, 3);

      if (privW > 140 * scale) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, 28 * scale);
        ctx.fillStyle = '#050a12';
        ctx.fillText('PRIVATE LABEL', px + privW / 2, barY + barH * 0.35);
        setFont(ctx, 700, 24 * scale);
        ctx.fillText(`${privateShare.toFixed(0)}%`, px + privW / 2, barY + barH * 0.65);
      }
      ctx.restore();
    }

    /* ===== Migration arrow ===== */
    const arrowP = seg(t, D, 0.35, 0.25, easeOutCubic);
    if (arrowP > 0) {
      const arrowY = barY + barH + 96 * scale;
      const arrowStartX = barX + premW * 0.7;
      const arrowEndX = barX + premW + privW * 0.5;

      ctx.save();
      ctx.globalAlpha = arrowP;

      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      ctx.setLineDash([8 * scale, 6 * scale]);
      ctx.beginPath();
      ctx.moveTo(arrowStartX, arrowY);
      ctx.quadraticCurveTo((arrowStartX + arrowEndX) / 2, arrowY - 30 * scale, arrowEndX, arrowY);
      ctx.stroke();
      ctx.setLineDash([]);
      sparkAlong(ctx, arrowStartX, arrowY, arrowEndX, arrowY, t, accent, scale, 4);

      // Arrowhead
      ctx.beginPath();
      ctx.moveTo(arrowEndX - 14 * scale, arrowY - 10 * scale);
      ctx.lineTo(arrowEndX, arrowY);
      ctx.lineTo(arrowEndX - 14 * scale, arrowY + 10 * scale);
      ctx.strokeStyle = accent;
      ctx.stroke();

      drawPill(ctx, `SHIFTING +${plGrowth.toFixed(1)}%`, (arrowStartX + arrowEndX) / 2, arrowY - 52 * scale, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.16),
        color: accent, weight: 800, padX: 18 * scale, padY: 8 * scale
      });

      ctx.restore();
    }

    /* ===== Metric cards ===== */
    const metrics = [
      { label: 'PRIVATE LABEL GROWTH', value: `+${plGrowth.toFixed(1)}%`, color: accent },
      { label: `${(p.discountRetailer || 'Aldi').toUpperCase()} REVENUE`, value: `$${Number(p.discountRevenue || 0)}B`, color: '#22c55e' },
      { label: 'AVG SAVINGS / BASKET', value: `$${Number(p.savingsPerBasket || 0)}`, color: '#38bdf8' }
    ];

    metrics.forEach((m, i) => {
      const mP = seg(t, D, 0.5 + i * 0.08, 0.25, easeOutCubic);
      const mx = w * 0.10 + i * (w * 0.28);
      const my = h * 0.58;
      const mw = w * 0.24, mh = 90 * scale;

      ctx.save();
      popIn(ctx, mP, 20 * scale);
      if (i === 0) {
        ctx.translate(mx + mw / 2, my + mh / 2);
        ctx.scale(slamScale(mP), slamScale(mP));
        ctx.translate(-(mx + mw / 2), -(my + mh / 2));
      }

      drawPanel(ctx, mx, my, mw, mh, 16, scale);
      drawSheen(ctx, mx, my, mw, mh, t + i * 0.22, 0.3);
      ctx.fillStyle = m.color;
      roundRect(ctx, mx, my, 5 * scale, mh, 3 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 18 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(m.label, mx + 20 * scale, my + 30 * scale);

      setFont(ctx, 800, 34 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(m.value, mx + 20 * scale, my + 68 * scale + drift(t, 1.6 * scale, 0.7, i));

      ctx.restore();
    });
    drawImpactRing(ctx, barX + premW, barY + barH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    if (splitP > 0.5) {
      ctx.save();
      ctx.translate(barX + premW, barY - 8 * scale);
      ctx.rotate(drift(t, 0.14, 1.6));
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -16 * scale * pulse(t, 1.3, 0.85, 1));
      ctx.stroke();
      ctx.restore();
    }

    // Verdict
    const verdictP = seg(t, D, 0.75, 0.18, easeOutCubic);
    if (verdictP > 0) {
      ctx.save();
      ctx.globalAlpha = verdictP * pulse(t, 0.85, 0.88, 1);
      drawPill(ctx,
        '🛍️ CONSUMERS TRADING DOWN — PREMIUM BRANDS LOSING SHARE',
        w / 2, h * 0.92 + drift(t, 2 * scale, 0.6), {
          fontSize: 24 * scale, bg: withAlpha(accent, 0.14),
          color: accent, weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   42. Corporate Layoff Tracker
   ========================================================== */
export const LayoffTracker = {
  id: 'layoff-tracker',
  name: 'Layoff Tracker',
  icon: '📋',
  category: 'Consumer & Housing',
  duration: 5,
  defaults: {
    monthlyData: 'Jan | 42000\nFeb | 38000\nMar | 51000\nApr | 35000\nMay | 48000\nJun | 62000',
    topCompanies: 'Amazon, Meta, Microsoft',
    sectorSplit: 'Tech 52%, Finance 22%, Retail 14%, Other 12%',
    totalYTD: 276000,
    accent: '#ef4444'
  },
  fields: [
    { key: 'monthlyData',  label: 'Rows (Month | Layoffs)', type: 'textarea' },
    { key: 'topCompanies', label: 'Top Companies (comma sep)', type: 'text' },
    { key: 'sectorSplit',  label: 'Sector Split',              type: 'text' },
    { key: 'totalYTD',     label: 'Total YTD',                 type: 'number' },
    { key: 'accent',       label: 'Accent Color',              type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'CORPORATE LAYOFF TRACKER', accent, scale, t, D, 'left');

    // YTD total counter
    const totalYTD = Number(p.totalYTD || 0);
    const totalP = seg(t, D, 0.1, 0.35, easeOutExpo);
    const animTotal = totalYTD * totalP * (totalP >= 1 ? pulse(t, 0.4, 0.997, 1.003) : 1);
    const totX = w * 0.90, totY = h * 0.20 + drift(t, 2.5 * scale, 0.65);

    ctx.save();
    ctx.translate(totX, totY);
    ctx.scale(slamScale(totalP), slamScale(totalP));
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 64 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 16 * scale * pulse(t, 1.05, 0.5, 1);
    ctx.fillText(Math.round(animTotal).toLocaleString(), 0, 0);
    ctx.shadowBlur = 0;
    setFont(ctx, 600, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('TOTAL YTD LAYOFFS', 0, h * 0.24 - totY);
    ctx.restore();
    drawImpactRing(ctx, totX - 50 * scale, totY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    // Parse monthly data
    const months = parseLines(p.monthlyData).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return {
        month: parts[0] || '',
        count: parseFloat(parts[1]) || 0
      };
    }).slice(0, 8);
    if (!months.length) return;

    const maxCount = Math.max(...months.map(m => m.count), 1) * 1.2;
    const left = w * 0.10, right = w * 0.90;
    const top = h * 0.32, bottom = h * 0.72;
    const chartW = right - left, chartH = bottom - top;
    const nBars = months.length;
    const gap = 20 * scale;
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

    let cumulative = 0;
    months.forEach((m, i) => {
      const delay = 0.15 + i * 0.07;
      const barP = seg(t, D, delay, 0.3, easeOutCubic);
      if (barP <= 0) return;

      cumulative += m.count;
      const x = left + i * (barW + gap);
      const barH = (m.count / maxCount) * chartH * barP;
      const y = bottom - barH;

      ctx.save();
      popIn(ctx, barP, 12 * scale);

      const grad = ctx.createLinearGradient(0, y, 0, bottom);
      grad.addColorStop(0, accent);
      grad.addColorStop(1, withAlpha(accent, 0.4));
      roundRect(ctx, x, y, barW, barH, 10 * scale);
      ctx.fillStyle = grad;
      ctx.fill();
      if (barH > 8 * scale) {
        drawSheen(ctx, x, y, barW, barH, t + i * 0.15, 0.3);
        sparkAlong(ctx, x + barW / 2, bottom - 4 * scale, x + barW / 2, y + 4 * scale, t + i, '#ffffff', scale, 2);
      }

      // Month label
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(m.month, x + barW / 2, bottom + 28 * scale);

      // Count
      const countP = seg(t, D, delay + 0.15, 0.2, easeOutExpo);
      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = '#ffffff';
      const liveC = m.count * countP * (countP >= 1 ? pulse(t, 0.45, 0.997, 1.003) : 1);
      ctx.fillText(Math.round(liveC / 1000) + 'K', x + barW / 2, y - 12 * scale + drift(t, 1.5 * scale, 0.8, i));

      ctx.restore();
    });

    /* ===== Top companies + sector split ===== */
    const infoP = seg(t, D, 0.6, 0.25, easeOutCubic);
    if (infoP > 0) {
      ctx.save();
      ctx.globalAlpha = infoP;

      // Top companies
      const companies = String(p.topCompanies || '').split(',').map(s => s.trim()).filter(Boolean).slice(0, 3);
      const compY = h * 0.78;

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('TOP CUTTERS:', w * 0.10, compY);

      companies.forEach((comp, i) => {
        drawPill(ctx, comp, w * 0.28 + i * w * 0.14, compY, {
          fontSize: 20 * scale, bg: withAlpha(accent, 0.12),
          color: accent, weight: 700, padX: 14 * scale, padY: 6 * scale
        });
      });

      // Sector split
      drawPill(ctx, p.sectorSplit || '', w / 2, h * 0.86, {
        fontSize: 22 * scale, bg: 'rgba(255,255,255,0.06)',
        color: '#cbd5e1', weight: 700, padX: 20 * scale, padY: 8 * scale
      });

      ctx.restore();
    }

    // Verdict
    const verdictP = seg(t, D, 0.78, 0.15, easeOutCubic);
    if (verdictP > 0) {
      ctx.save();
      ctx.globalAlpha = verdictP * pulse(t, 0.85, 0.88, 1);
      drawPill(ctx,
        `📋 ${Math.round(totalYTD / 1000)}K JOBS CUT THIS YEAR — COST-CUTTING CYCLE`,
        w / 2, h * 0.94 + drift(t, 2 * scale, 0.6), {
          fontSize: 24 * scale, bg: withAlpha(accent, 0.14),
          color: accent, weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};
