/* ============================================
   labor-market.js
   Labor market & employment data templates:
   - Unemployment / NFP / Wage Phillips Curve
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, fitFont,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, drawSheen, drawImpactRing
} from '../engine/renderer.js';

export const UnemploymentPhillips = {
  id: 'unemployment-phillips',
  name: 'Labor Market Dashboard',
  icon: '👷',
  category: 'Labor Market',
  duration: 5,
  defaults: {
    unemployment: 4.2, nfp: 142, wageGrowth: 3.8,
    prevUnemployment: 4.1, prevNfp: 175, targetUnemployment: 4.0,
    accent: '#f59e0b'
  },
  fields: [
    { key: 'unemployment',      label: 'Unemployment Rate %',   type: 'number' },
    { key: 'prevUnemployment',  label: 'Prev Unemployment %',   type: 'number' },
    { key: 'nfp',               label: 'Non-Farm Payrolls (K)', type: 'number' },
    { key: 'prevNfp',           label: 'Prev NFP (K)',          type: 'number' },
    { key: 'wageGrowth',        label: 'Wage Growth YoY %',     type: 'number' },
    { key: 'targetUnemployment',label: 'Fed Target U-E %',      type: 'number' },
    { key: 'accent',            label: 'Accent Color',          type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, 'US LABOR MARKET REPORT', accent, scale, t, D, 'center');

    const unemp = Number(p.unemployment || 0);
    const nfp = Number(p.nfp || 0);
    const wage = Number(p.wageGrowth || 0);
    const prevU = Number(p.prevUnemployment || 0);
    const prevN = Number(p.prevNfp || 0);
    const target = Number(p.targetUnemployment || 4);

    const uChange = unemp - prevU; const uUp = uChange > 0;
    const nChange = nfp - prevN;   const nUp = nChange > 0;

    const cards = [
      { label: 'UNEMPLOYMENT', value: unemp, suffix: '%', decimals: 1,
        changeLabel: `${uUp ? '▲' : '▼'} ${Math.abs(uChange).toFixed(1)} pp`,
        color: uUp ? '#ef4444' : '#22c55e', dialFrac: clamp(unemp / 10, 0, 1), arrow: uUp ? '▲' : '▼' },
      { label: 'NON-FARM PAYROLLS', value: nfp, suffix: 'K', decimals: 0,
        changeLabel: `${nUp ? '▲' : '▼'} ${Math.abs(nChange)}K vs prev`,
        color: nUp ? '#22c55e' : '#ef4444', dialFrac: clamp(nfp / 400, 0, 1), arrow: nUp ? '▲' : '▼' },
      { label: 'WAGE GROWTH YoY', value: wage, suffix: '%', decimals: 1,
        changeLabel: `${wage > 3.5 ? '▲' : '▼'} ${Math.abs(wage - 3.5).toFixed(1)}% vs target`,
        color: '#f59e0b', dialFrac: clamp(wage / 8, 0, 1), arrow: wage > 3.5 ? '▲' : '▼' }
    ];

    // ---- Responsive card layout ----
    const gap = 24 * scale;
    let cardW, cardH, startX, firstY, stepY;
    if (horizontal) {
      const totalGap = gap * (cards.length - 1);
      cardW = Math.min((w * 0.88 - totalGap) / cards.length, 500 * scale);
      cardH = h * 0.40;
      startX = (w - (cardW * cards.length + totalGap)) / 2;
      firstY = h * 0.26; stepY = 0;
    } else {
      cardW = w * 0.84;
      cardH = h * 0.145;
      startX = (w - cardW) / 2;
      firstY = h * 0.24;
      stepY = cardH + h * 0.02;
    }
    const targetLineY = horizontal ? h * 0.80 : h * 0.78;
    const verdictY   = horizontal ? h * 0.93 : h * 0.92;

    cards.forEach((card, i) => {
      const delay = 0.12 + i * 0.12;
      const cardP = seg(t, D, delay, 0.3, easeOutCubic);
      if (cardP <= 0) return;

      const x = horizontal ? startX + i * (cardW + gap) : startX;
      const y = horizontal ? firstY : firstY + i * stepY;

      ctx.save();
      ctx.globalAlpha = cardP;
      ctx.translate(0, (1 - cardP) * 40 * scale + (cardP > 0.92 ? drift(t, 1.4 * scale, 0.8, i) : 0));

      drawPanel(ctx, x, y, cardW, cardH, horizontal ? 26 : 20, scale);
      ctx.save();
      roundRect(ctx, x, y, cardW, cardH, (horizontal ? 26 : 20) * scale);
      ctx.clip();
      if (cardP > 0.75) drawSheen(ctx, x, y, cardW, cardH, t + i * 0.3, 0.4);
      ctx.restore();
      ctx.fillStyle = card.color;
      roundRect(ctx, x, y, cardW, 8 * scale, 4 * scale);
      ctx.fill();

      // Label (auto-fit)
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      fitFont(ctx, 700, horizontal ? 26 : 22, card.label, cardW - 150 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(card.label, x + (horizontal ? 36 : 26) * scale, y + (horizontal ? 58 : 42) * scale);

      // Value (auto-fit so it never spills)
      const countP = seg(t, D, delay + 0.12, 0.4, easeOutExpo);
      const valText = formatNumber(card.value * countP, '', card.suffix, card.decimals);
      fitFont(ctx, 800, horizontal ? 92 : 54, valText, cardW - (horizontal ? 220 : 180) * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(valText, x + (horizontal ? 36 : 26) * scale, y + cardH * (horizontal ? 0.52 : 0.68));

      // Change pill
      const changeP = seg(t, D, delay + 0.35, 0.2, easeOutCubic);
      ctx.globalAlpha = cardP * changeP;
      drawPill(ctx, card.changeLabel, x + cardW * 0.30, y + cardH - (horizontal ? 34 : 24) * scale, {
        fontSize: (horizontal ? 22 : 17) * scale,
        bg: withAlpha(card.color, 0.16), color: card.color, weight: 700,
        padX: 14 * scale, padY: 6 * scale
      });

      // Dial (right side, sized to card)
      const dialCX = x + cardW - (horizontal ? 90 : 64) * scale;
      const dialCY = y + cardH / 2;
      const dialR = Math.min((horizontal ? 60 : 38) * scale, cardH * 0.30)
        * (i === 0 ? pulse(t, 1.15, 0.96, 1.06) : 1);
      const dialP = seg(t, D, delay + 0.2, 0.4, easeOutExpo);
      const dialAngle = Math.PI * 1.5 * (card.dialFrac * dialP);

      ctx.globalAlpha = cardP;
      ctx.beginPath();
      ctx.arc(dialCX, dialCY, dialR, Math.PI * 0.75, Math.PI * 2.25);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 9 * scale;
      ctx.lineCap = 'round';
      ctx.stroke();

      if (dialAngle > 0.01) {
        ctx.beginPath();
        ctx.arc(dialCX, dialCY, dialR, Math.PI * 0.75, Math.PI * 0.75 + dialAngle);
        ctx.strokeStyle = card.color;
        ctx.lineWidth = 9 * scale;
        ctx.stroke();
      }

      if (horizontal) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, 30 * scale);
        ctx.fillStyle = card.color;
        ctx.fillText(card.arrow, dialCX, dialCY - dialR - 22 * scale);
      }

      ctx.restore();
    });

    // ---- Target line (collision-proof) ----
    const targetP = seg(t, D, 0.6, 0.3, easeOutCubic);
    if (targetP > 0) {
      ctx.save();
      ctx.globalAlpha = targetP;
      const lineX = w * 0.12, lineW = w * 0.76;

      // Axis
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(lineX, targetLineY);
      ctx.lineTo(lineX + lineW, targetLineY);
      ctx.stroke();

      const targetX = lineX + lineW * clamp(target / 8, 0, 1);
      const currentX = lineX + lineW * clamp(unemp / 8, 0, 1);

      // TARGET = hollow ring + downward flag BELOW the line
      ctx.beginPath();
      ctx.arc(targetX, targetLineY, 10 * scale, 0, Math.PI * 2);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(targetX - 8 * scale, targetLineY + 16 * scale);
      ctx.lineTo(targetX + 8 * scale, targetLineY + 16 * scale);
      ctx.lineTo(targetX, targetLineY + 28 * scale);
      ctx.closePath();
      ctx.fillStyle = accent;
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 22 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('FED TARGET', targetX, targetLineY + 54 * scale);
      setFont(ctx, 800, 26 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(`${target.toFixed(1)}%`, targetX, targetLineY + 84 * scale);

      // CURRENT = filled dot + label ABOVE the line (separate lane)
      const mColor = unemp > target ? '#ef4444' : '#22c55e';
      const oscX = currentX + drift(t, 5 * scale, 0.9);
      const oscR = pulse(t, 1.35, 0.9, 1.14);
      ctx.beginPath();
      ctx.arc(oscX, targetLineY, 12 * scale * oscR, 0, Math.PI * 2);
      ctx.fillStyle = mColor;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(oscX, targetLineY, 19 * scale * oscR, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha(mColor, 0.28 + 0.18 * pulse(t, 1.2, 0, 1));
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      setFont(ctx, 800, 26 * scale);
      ctx.fillStyle = mColor;
      ctx.fillText(`NOW ${unemp.toFixed(1)}%`, oscX, targetLineY - 26 * scale);

      ctx.restore();
      drawImpactRing(ctx, currentX, targetLineY, seg(t, D, 0.58, 0.16, easeOutCubic), mColor, scale);
    }

    // ---- Verdict ----
    const verdictP = seg(t, D, 0.75, 0.2, easeOutCubic);
    if (verdictP > 0) {
      const hot = unemp < target && wage > 3.5;
      const verdictText = hot ? '🔥 LABOR MARKET RUNNING HOT'
        : unemp > target ? '❄️ LABOR MARKET COOLING' : '⚖️ NEAR EQUILIBRIUM';
      ctx.save();
      ctx.globalAlpha = verdictP * pulse(t, 0.85, 0.88, 1);
      drawPill(ctx, verdictText, w / 2, verdictY, {
        fontSize: (horizontal ? 26 : 22) * scale,
        bg: 'rgba(255,255,255,0.06)', color: '#e2e8f0', weight: 800,
        padX: 24 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};
