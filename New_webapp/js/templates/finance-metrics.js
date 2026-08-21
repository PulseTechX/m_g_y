/* ============================================
   finance-metrics.js
   - Stock Ticker Card (live quote + ticker strip)
   - Crypto Sparkline (small line + 24h change)
   - Waterfall P&L (stacked positive/negative bars)
   ============================================ */

import {
  seg, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, parseNumbers,
  truncate, easeOutCubic, easeInOutCubic, easeOutExpo, lerp, fitFont,
  pulse, drawSheen, drawImpactRing
} from '../engine/renderer.js';

export const StockTicker = {
  id: 'stock-ticker',
  name: 'Stock Ticker Card',
  icon: '💹',
  category: 'Finance Metrics',
  duration: 5,
  defaults: {
    symbol: 'ACME', company: 'Acme Technologies Inc.', price: 184.25,
    change: '+3.42%', decimals: 2,
    tickerText: 'ACME +3.42%   NASDAQ 100 +1.2%   S&P 500 +0.8%   BTC +2.1%',
    accent: '#22c55e'
  },
  fields: [
    { key: 'symbol',     label: 'Symbol',            type: 'text' },
    { key: 'company',    label: 'Company',           type: 'text' },
    { key: 'price',      label: 'Price',             type: 'number' },
    { key: 'change',     label: 'Change',            type: 'text' },
    { key: 'decimals',   label: 'Price Decimals',    type: 'number' },
    { key: 'tickerText', label: 'Ticker Strip Text', type: 'text' },
    { key: 'accent',     label: 'Accent Color',      type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cardW = Math.min(w * 0.80, 1020 * scale);
    const cardH = 330 * scale;
    const x = (w - cardW) / 2;
    const y = h * 0.26;
    const cardP = seg(t, D, 0.08, 0.3, easeOutCubic);

    // ---- AUTO-FIT symbol + price so they never collide ----
    const symStr = truncate(p.symbol || '', 10);
    const priceStr = formatNumber(Number(p.price) || 0, '$', '', p.decimals ?? 2);
    const innerW = cardW - 116 * scale;
    let symSize = 94 * scale, priceSize = 90 * scale;
    setFont(ctx, 800, symSize);   const sw = ctx.measureText(symStr).width;
    setFont(ctx, 800, priceSize); const pw = ctx.measureText(priceStr).width;
    if (sw + pw > innerW) {
      const f = innerW / (sw + pw);
      symSize = Math.max(44 * scale, symSize * f);
      priceSize = Math.max(44 * scale, priceSize * f);
    }

    ctx.save();
    ctx.globalAlpha = cardP;
    ctx.translate(0, (1 - cardP) * 50 * scale);
    drawPanel(ctx, x, y, cardW, cardH, 30, scale);

    const livePulse = 0.65 + Math.sin(t * 5) * 0.35;
    ctx.beginPath();
    ctx.arc(x + 60 * scale, y + 62 * scale, 10 * scale, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, livePulse); ctx.fill();

    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 32 * scale); ctx.fillStyle = '#94a3b8';
    ctx.fillText('LIVE', x + 88 * scale, y + 72 * scale);

    // Symbol (fitted)
    const symbolP = seg(t, D, 0.14, 0.26, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cardP * symbolP;
    setFont(ctx, 800, symSize); ctx.fillStyle = '#ffffff';
    ctx.fillText(symStr, x + 58 * scale, y + 172 * scale);
    ctx.restore();

    const companyP = seg(t, D, 0.2, 0.26, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cardP * companyP;
    setFont(ctx, 500, 34 * scale); ctx.fillStyle = '#94a3b8';
    ctx.fillText(truncate(p.company || '', 42), x + 60 * scale, y + 232 * scale);
    ctx.restore();

    // Price (fitted, right-aligned)
    const priceP = seg(t, D, 0.18, 0.5, easeOutExpo);
    const price = lerp(0, Number(p.price) || 0, priceP);
    ctx.textAlign = 'right';
    setFont(ctx, 800, priceSize); ctx.fillStyle = '#ffffff';
    ctx.fillText(formatNumber(price, '$', '', p.decimals ?? 2), x + cardW - 58 * scale, y + 172 * scale);

    const changeNum = parseFloat(String(p.change || '').replace(/[^0-9.-]/g, '')) || 0;
    const changeColor = changeNum >= 0 ? '#22c55e' : '#ef4444';
    const changeP = seg(t, D, 0.42, 0.24, easeOutCubic);
    if (p.change) {
      ctx.globalAlpha = cardP * changeP;
      drawPill(ctx, p.change, x + cardW - 155 * scale, y + 245 * scale, {
        fontSize: 40 * scale, bg: withAlpha(changeColor, 0.16), color: changeColor,
        weight: 800, padX: 28 * scale, padY: 12 * scale
      });
    }
    ctx.restore();

    // Ticker strip
    const tickerText = String(p.tickerText || '').trim();
    if (tickerText) {
      const stripH = 74 * scale;
      const stripY = h - stripH;
      const stripP = seg(t, D, 0.35, 0.3, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = stripP;
      ctx.fillStyle = 'rgba(4,8,16,0.82)';
      ctx.fillRect(0, stripY, w, stripH);
      ctx.fillStyle = withAlpha(accent, 0.5);
      ctx.fillRect(0, stripY, w, 2.5 * scale);
      ctx.beginPath(); ctx.rect(0, stripY, w, stripH); ctx.clip();
      setFont(ctx, 600, 32 * scale); ctx.fillStyle = '#cbd5e1';
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      const text = tickerText + '      ';
      const tw = ctx.measureText(text).width || 1;
      const offset = -((t * 120 * scale) % tw);
      for (let tx = offset; tx < w + tw; tx += tw)
        ctx.fillText(text, tx, stripY + stripH / 2);
      ctx.restore();
    }
  }
};

export const CryptoSparkline = {
  id: 'crypto-sparkline',
  name: 'Crypto Sparkline',
  icon: '🪙',
  category: 'Finance Metrics',
  duration: 4,
  defaults: {
    symbol: 'BTC', name: 'Bitcoin', price: 67420, change: '+4.18%',
    values: '62000, 62800, 63100, 62400, 63800, 64200, 65000, 64600, 65800, 66200, 66800, 67400',
    prefix: '$', suffix: '', decimals: 0, accent: '#f59e0b'
  },
  fields: [
    { key: 'symbol',   label: 'Symbol',  type: 'text' },
    { key: 'name',     label: 'Name',    type: 'text' },
    { key: 'price',    label: 'Price',   type: 'number' },
    { key: 'change',   label: '24h Change', type: 'text' },
    { key: 'values',   label: 'Sparkline values (comma separated)', type: 'text' },
    { key: 'prefix',   label: 'Prefix',  type: 'text' },
    { key: 'suffix',   label: 'Suffix',  type: 'text' },
    { key: 'decimals', label: 'Decimals',type: 'number' },
    { key: 'accent',   label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const values = parseNumbers(p.values);
    if (values.length < 2) return;

    const cardW = Math.min(w * 0.72, 920 * scale);
    const cardH = 380 * scale;
    const x = (w - cardW) / 2;
    const y = h * 0.24;
    const cardP = seg(t, D, 0.08, 0.28, easeOutCubic);

    ctx.save();
    ctx.globalAlpha = cardP;
    ctx.translate(0, (1 - cardP) * 40 * scale);
    drawPanel(ctx, x, y, cardW, cardH, 30, scale);
    ctx.save();
    roundRect(ctx, x, y, cardW, cardH, 30 * scale);
    ctx.clip();
    drawSheen(ctx, x, y, cardW, cardH, t, 0.4);
    ctx.restore();

    // Symbol badge (left)
    drawPill(ctx, p.symbol || 'BTC', x + 80 * scale, y + 70 * scale, {
      fontSize: 30 * scale, bg: withAlpha(accent, 0.18), color: accent,
      weight: 800, padX: 24 * scale, padY: 10 * scale
    });

    // Change pill (TOP-RIGHT, away from price)
    const changeNum = parseFloat(String(p.change || '').replace(/[^0-9.-]/g, '')) || 0;
    const changeColor = changeNum >= 0 ? '#22c55e' : '#ef4444';
    drawPill(ctx, p.change || '', x + cardW - 100 * scale, y + 70 * scale, {
      fontSize: 28 * scale, bg: withAlpha(changeColor, 0.18), color: changeColor,
      weight: 800, padX: 22 * scale, padY: 10 * scale
    });

    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    setFont(ctx, 600, 32 * scale); ctx.fillStyle = '#94a3b8';
    ctx.fillText(truncate(p.name || '', 32), x + 160 * scale, y + 78 * scale);

    // Price (auto-fit so it never hits the pill)
    const priceP = seg(t, D, 0.16, 0.4, easeOutExpo);
    const price = lerp(0, Number(p.price) || 0, priceP);
    const priceText = formatNumber(price, p.prefix || '', p.suffix || '', p.decimals);
    ctx.textAlign = 'left';
    fitFont(ctx, 800, 82 * scale, priceText, cardW - 120 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(priceText, x + 50 * scale, y + 170 * scale);

    // Sparkline
    const chartX = x + 50 * scale;
    const chartY = y + 210 * scale;
    const chartW = cardW - 100 * scale;
    const chartH = cardH - 260 * scale;
    const minV = Math.min(...values), maxV = Math.max(...values);
    const range = maxV - minV || 1;

    const points = values.map((v, i) => ({
      x: chartX + (chartW * i) / (values.length - 1),
      y: chartY + chartH - (chartH * ((v - minV) / range))
    }));

    const progress = seg(t, D, 0.2, 0.65, easeInOutCubic);
    const currentX = chartX + chartW * progress;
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
      ctx.beginPath();
      ctx.moveTo(pts[0].x, chartY + chartH);
      pts.forEach(pt => ctx.lineTo(pt.x, pt.y));
      ctx.lineTo(pts[pts.length - 1].x, chartY + chartH);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, chartY, 0, chartY + chartH);
      grad.addColorStop(0, withAlpha(accent, 0.38));
      grad.addColorStop(1, withAlpha(accent, 0.02));
      ctx.fillStyle = grad; ctx.fill();

      ctx.beginPath();
      pts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.strokeStyle = accent; ctx.lineWidth = 5 * scale;
      ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
    }

    const last = pts[pts.length - 1] || points[0];
    const hp = pulse(t, 1.6, 0.85, 1.18);
    ctx.beginPath();
    ctx.arc(last.x, last.y, 8 * scale * hp, 0, Math.PI * 2);
    ctx.fillStyle = accent; ctx.fill();
    ctx.beginPath();
    ctx.arc(last.x, last.y, 18 * scale * hp, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.16); ctx.fill();

    ctx.restore();
    drawImpactRing(ctx, last.x, last.y, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

/**
 * Waterfall P&L
 * Shows a stacked positive/negative flow from Revenue → Net Income.
 * Format: "label,value; label,value; ..."
 * First and last are total bars; middle ones are changes.
 */
export const WaterfallPL = {
  id: 'waterfall-pl',
  name: 'Waterfall P&L',
  icon: '🌊',
  category: 'Finance Metrics',
  duration: 6,
  defaults: {
    title: 'P&L Bridge',
    rows: 'Revenue, 1000; COGS, -400; OpEx, -280; Tax, -90; Net Income, 230',
    prefix: '$', suffix: 'K', decimals: 0,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',    label: 'Title',                                  type: 'text' },
    { key: 'rows',     label: 'Rows (label,value separated by `;`)',    type: 'text' },
    { key: 'prefix',   label: 'Prefix',                                 type: 'text' },
    { key: 'suffix',   label: 'Suffix',                                 type: 'text' },
    { key: 'decimals', label: 'Decimals',                               type: 'number' },
    { key: 'accent',   label: 'Accent Color',                           type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const rows = String(p.rows || '')
      .split(';')
      .map(s => s.trim())
      .filter(Boolean)
      .map(s => {
        const [label, raw] = s.split(',').map(x => x.trim());
        const value = parseFloat(String(raw || '').replace(/[^0-9.-]/g, '')) || 0;
        return { label: label || '', value };
      });
    if (rows.length < 2) return;

    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'left');

    // Build waterfall levels
    let run = 0;
    const bars = rows.map((r, i) => {
      const isFirst = i === 0;
      const isLast  = i === rows.length - 1;
      let start, end;
      if (isFirst) { start = 0; end = r.value; run = r.value; }
      else if (isLast) { start = run; end = run + r.value; run = end; }
      else {
        start = run;
        end = run + r.value;
        run = end;
      }
      return { ...r, start, end, isFirst, isLast };
    });

    const allVals = bars.flatMap(b => [b.start, b.end]);
    const minV = Math.min(0, ...allVals);
    const maxV = Math.max(...allVals);
    const range = maxV - minV || 1;

    const left = w * 0.12, right = w * 0.88;
    const top = h * 0.28,  bottom = h * 0.78;
    const chartW = right - left;
    const chartH = bottom - top;
    const yOf = v => bottom - chartH * ((v - minV) / range);

    const n = bars.length;
    const gap = Math.min(40 * scale, chartW / (n * 2.5));
    const barW = (chartW - gap * (n - 1)) / n;

    // baseline (0)
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(left, yOf(0));
    ctx.lineTo(right, yOf(0));
    ctx.stroke();
    ctx.restore();

    bars.forEach((bar, i) => {
      const itemP = seg(t, D, 0.1 + i * (0.5 / n), 0.35, easeOutCubic);
      const x = left + i * (barW + gap);
      const animEnd = lerp(bar.start, bar.end, itemP);

      const bodyTop = Math.min(bar.start, animEnd);
      const bodyBottom = Math.max(bar.start, animEnd);
      const y1 = yOf(bodyBottom);
      const y2 = yOf(bodyTop);
      const bh = Math.max(4 * scale, y1 - y2);

      let color;
      if (bar.isFirst || bar.isLast) color = accent;
      else color = bar.value >= 0 ? '#22c55e' : '#ef4444';

      ctx.save();
      ctx.globalAlpha = itemP;
      const isLast = bar.isLast;
      if (isLast) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 14 * scale * pulse(t, 1.3, 0.4, 1);
      }
      roundRect(ctx, x, y2, barW, bh, 8 * scale);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.shadowBlur = 0;
      if (isLast) {
        ctx.save();
        roundRect(ctx, x, y2, barW, bh, 8 * scale);
        ctx.clip();
        drawSheen(ctx, x, y2, barW, bh, t, 0.45);
        ctx.restore();
      }

      // Connector line to next bar (except last)
      if (i < n - 1 && itemP > 0.7) {
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.setLineDash([6 * scale, 6 * scale]);
        ctx.lineWidth = 2 * scale;
        ctx.beginPath();
        ctx.moveTo(x + barW, yOf(animEnd));
        ctx.lineTo(x + barW + gap, yOf(animEnd));
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Label below
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 26 * scale);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(truncate(bar.label, 12), x + barW / 2, bottom + 42 * scale);

      // Value above bar
      setFont(ctx, 800, 28 * scale);
      ctx.fillStyle = '#ffffff';
      const valY = Math.min(y2, y1) - 16 * scale;
      const sign = bar.value >= 0 && !bar.isFirst ? '+' : '';
      ctx.fillText(
        formatNumber(animEnd - (bar.isFirst || bar.isLast ? 0 : bar.start), sign ? sign : (p.prefix || ''), p.suffix || '', p.decimals),
        x + barW / 2, valY
      );

      ctx.restore();
    });
    const lastBar = bars[n - 1];
    const lastX = left + (n - 1) * (barW + gap) + barW / 2;
    const lastY = yOf((lastBar.start + lastBar.end) / 2);
    drawImpactRing(ctx, lastX, lastY, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};
