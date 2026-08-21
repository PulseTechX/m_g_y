/**
 * Stock Ticker, Crypto Sparklines & Financial Waterfall Breakdown Templates
 */

import {
  clamp, lerp, seg, easeOutCubic, easeInOutCubic, easeOutExpo,
  withAlpha, setFont, roundRect, drawPill, formatNumber,
  parseStats, truncate, drawBase
} from '../engine/renderer.js';

/**
 * 1. Stock Ticker Card & Live Market Strip
 */
export const stockTickerTemplate = {
  id: 'stock-ticker',
  name: 'Stock Ticker & Live Strip',
  icon: '💹',
  category: 'Finance',
  duration: 5,
  defaults: {
    symbol: 'NVDA',
    company: 'NVIDIA Corporation',
    price: 138.45,
    change: '+4.82%',
    decimals: 2,
    tickerText: 'NVDA +4.82%   AAPL +1.15%   MSFT +0.94%   BTC $64,280 +3.1%   ETH $3,450 +2.8%',
    accent: '#22c55e'
  },
  fields: [
    { key: 'symbol', label: 'Ticker Symbol', type: 'text' },
    { key: 'company', label: 'Company Name', type: 'text' },
    { key: 'price', label: 'Current Price', type: 'number' },
    { key: 'change', label: 'Price Change (+/- %)', type: 'text' },
    { key: 'decimals', label: 'Price Decimals', type: 'number' },
    { key: 'tickerText', label: 'Bottom Scrolling News Tape', type: 'text' },
    { key: 'accent', label: 'Theme Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;

    const cardW = Math.min(w * 0.78, 1060 * scale);
    const cardH = 340 * scale;
    const x = (w - cardW) / 2;
    const y = h * 0.25;
    const cardP = seg(t, D, 0.08, 0.3, easeOutCubic);

    ctx.save();
    ctx.globalAlpha = cardP;
    ctx.translate(0, (1 - cardP) * 45 * scale);

    // Card Glass Background
    roundRect(ctx, x, y, cardW, cardH, 28 * scale);
    ctx.fillStyle = 'rgba(8, 15, 30, 0.86)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    // LIVE Status Indicator
    const livePulse = 0.65 + Math.sin(t * 6) * 0.35;
    ctx.beginPath();
    ctx.arc(x + 56 * scale, y + 58 * scale, 9 * scale, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, livePulse);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 30 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('LIVE MARKET', x + 80 * scale, y + 68 * scale);

    // Symbol Text
    const symbolP = seg(t, D, 0.14, 0.26, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cardP * symbolP;
    setFont(ctx, 800, 92 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(truncate(p.symbol || '', 10), x + 54 * scale, y + 170 * scale);
    ctx.restore();

    // Company Name
    const companyP = seg(t, D, 0.2, 0.26, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cardP * companyP;
    setFont(ctx, 500, 36 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(truncate(p.company || '', 44), x + 56 * scale, y + 234 * scale);
    ctx.restore();

    // Price Counter
    const priceP = seg(t, D, 0.18, 0.5, easeOutExpo);
    const price = lerp(0, Number(p.price) || 0, priceP);
    ctx.textAlign = 'right';
    setFont(ctx, 800, 88 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(formatNumber(price, '$', '', p.decimals ?? 2), x + cardW - 56 * scale, y + 170 * scale);

    // Change Pill
    const changeNum = parseFloat(String(p.change || '').replace(/[^0-9.-]/g, '')) || 0;
    const changeColor = changeNum >= 0 ? '#22c55e' : '#ef4444';
    const changeP = seg(t, D, 0.4, 0.24, easeOutCubic);
    if (p.change) {
      ctx.globalAlpha = cardP * changeP;
      drawPill(ctx, p.change, x + cardW - 150 * scale, y + 242 * scale, {
        fontSize: 38 * scale,
        bg: withAlpha(changeColor, 0.16),
        color: changeColor,
        border: withAlpha(changeColor, 0.35),
        weight: 800,
        padX: 28 * scale,
        padY: 12 * scale
      });
    }
    ctx.restore();

    // Scrolling News / Market Tape at Bottom
    const tickerText = String(p.tickerText || '').trim();
    if (tickerText) {
      const stripH = 72 * scale;
      const stripY = h - stripH;
      const stripP = seg(t, D, 0.3, 0.3, easeOutCubic);

      ctx.save();
      ctx.globalAlpha = stripP;
      ctx.fillStyle = 'rgba(4, 8, 18, 0.9)';
      ctx.fillRect(0, stripY, w, stripH);
      ctx.fillStyle = withAlpha(accent, 0.6);
      ctx.fillRect(0, stripY, w, 2.5 * scale);

      ctx.beginPath();
      ctx.rect(0, stripY, w, stripH);
      ctx.clip();

      setFont(ctx, 600, 30 * scale);
      ctx.fillStyle = '#cbd5e1';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      const text = tickerText + '      ';
      const tw = ctx.measureText(text).width || 1;
      const offset = -((t * 120 * scale) % tw);
      for (let tx = offset; tx < w + tw; tx += tw) {
        ctx.fillText(text, tx, stripY + stripH / 2);
      }
      ctx.restore();
    }
  }
};

/**
 * 2. Crypto / Currency Sparkline Card
 */
export const cryptoSparklineTemplate = {
  id: 'crypto-sparkline',
  name: 'Crypto / Forex Sparkline',
  icon: '🪙',
  category: 'Finance',
  duration: 4.5,
  defaults: {
    symbol: 'ETH / USD',
    network: 'Ethereum Mainnet',
    price: 3485.50,
    high24h: 3560.00,
    low24h: 3340.00,
    accent: '#6366f1'
  },
  fields: [
    { key: 'symbol', label: 'Token / Pair Name', type: 'text' },
    { key: 'network', label: 'Network / Exchange', type: 'text' },
    { key: 'price', label: 'Current Price', type: 'number' },
    { key: 'high24h', label: '24h High Price', type: 'number' },
    { key: 'low24h', label: '24h Low Price', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#6366f1';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;

    const cardW = Math.min(w * 0.78, 1020 * scale);
    const cardH = 400 * scale;
    const x = (w - cardW) / 2;
    const y = (h - cardH) / 2;

    const cardP = seg(t, D, 0.08, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cardP;
    ctx.translate(0, (1 - cardP) * 40 * scale);

    // Card Glass
    roundRect(ctx, x, y, cardW, cardH, 28 * scale);
    ctx.fillStyle = 'rgba(8, 16, 32, 0.86)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    // Top Header info
    setFont(ctx, 800, 52 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.fillText(p.symbol || 'COIN', x + 50 * scale, y + 80 * scale);

    setFont(ctx, 500, 28 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.network || '', x + 50 * scale, y + 125 * scale);

    // Live Price Counter
    const priceP = seg(t, D, 0.15, 0.5, easeOutExpo);
    const price = lerp(0, Number(p.price) || 0, priceP);
    ctx.textAlign = 'right';
    setFont(ctx, 800, 68 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(formatNumber(price, '$', '', 2), x + cardW - 50 * scale, y + 85 * scale);

    // 24H Range pill
    const rangeText = `24H: $${Number(p.low24h || 0).toLocaleString()} - $${Number(p.high24h || 0).toLocaleString()}`;
    setFont(ctx, 600, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(rangeText, x + cardW - 50 * scale, y + 125 * scale);

    // Animated Sparkline in Lower Half of Card
    const sparkLeft = x + 50 * scale;
    const sparkRight = x + cardW - 50 * scale;
    const sparkBottom = y + cardH - 45 * scale;
    const sparkHeight = 130 * scale;
    const sparkW = sparkRight - sparkLeft;

    const sparkProg = seg(t, D, 0.2, 0.6, easeInOutCubic);

    ctx.save();
    ctx.beginPath();
    const wavePoints = 12;
    for (let i = 0; i <= wavePoints; i++) {
      const frac = i / wavePoints;
      if (frac > sparkProg) break;
      const px = sparkLeft + frac * sparkW;
      const py = sparkBottom - sparkHeight * 0.5 + Math.sin(i * 1.4 + t * 2) * (sparkHeight * 0.35) - (i * 4 * scale);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5 * scale;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = withAlpha(accent, 0.4);
    ctx.shadowBlur = 18 * scale;
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }
};

/**
 * 3. Financial Waterfall Chart (P&L Breakdown)
 */
export const waterfallTemplate = {
  id: 'waterfall-pnl',
  name: 'Financial Waterfall (P&L)',
  icon: '🌊',
  category: 'Finance',
  duration: 5,
  defaults: {
    title: 'Income Statement Waterfall',
    steps: 'Gross Revenue | 100 | + | $M\nCost of Goods | -30 | - | $M\nGross Profit | 70 | = | $M\nOperating OpEx | -42 | - | $M\nNet Income | 28 | = | $M',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title', label: 'Waterfall Title', type: 'text' },
    { key: 'steps', label: 'Steps (Label | Value | Type(+/-/=) | Suffix)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;

    // Header Title
    const titleP = seg(t, D, 0.05, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = titleP;
    ctx.textAlign = 'left';
    setFont(ctx, 800, 52 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.title || 'Waterfall', w * 0.1, h * 0.14);
    ctx.restore();

    // Parse Steps
    const rawSteps = String(p.steps || '').split(/\r?\n/).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return {
        label: parts[0] || '',
        value: parseFloat(parts[1]) || 0,
        type: parts[2] || '+',
        suffix: parts[3] || ''
      };
    }).filter(s => s.label);

    if (!rawSteps.length) return;

    const left = w * 0.1;
    const right = w * 0.9;
    const top = h * 0.26;
    const bottom = h * 0.78;
    const chartW = right - left;
    const chartH = bottom - top;
    const n = rawSteps.length;
    const barW = (chartW / n) * 0.65;
    const stepX = chartW / n;

    let maxVal = 100;
    rawSteps.forEach(s => {
      if (Math.abs(s.value) > maxVal) maxVal = Math.abs(s.value);
    });

    let runningTotal = 0;

    rawSteps.forEach((step, i) => {
      const barP = seg(t, D, 0.12 + i * (0.45 / n), 0.32, easeOutCubic);
      if (barP <= 0) return;

      const isSubtotal = step.type === '=';
      const isPositive = step.value >= 0;
      let startVal = isSubtotal ? 0 : runningTotal;
      let endVal = isSubtotal ? step.value : runningTotal + step.value;

      if (!isSubtotal) {
        runningTotal += step.value;
      } else {
        runningTotal = step.value;
      }

      const yStart = bottom - (startVal / maxVal) * chartH;
      const yEnd = bottom - (endVal / maxVal) * chartH;
      const curYEnd = lerp(yStart, yEnd, barP);

      const barTop = Math.min(yStart, curYEnd);
      const barHeight = Math.max(4 * scale, Math.abs(curYEnd - yStart));
      const bx = left + i * stepX + (stepX - barW) / 2;

      // Color coding: Subtotals use accent, positive green, negative red
      let barColor = accent;
      if (!isSubtotal) {
        barColor = isPositive ? '#22c55e' : '#ef4444';
      }

      ctx.save();
      ctx.globalAlpha = barP;
      roundRect(ctx, bx, barTop, barW, barHeight, 8 * scale);
      ctx.fillStyle = barColor;
      ctx.fill();

      // Label below
      ctx.textAlign = 'center';
      setFont(ctx, 600, 24 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(truncate(step.label, 14), bx + barW / 2, bottom + 38 * scale);

      // Value label on top
      setFont(ctx, 800, 26 * scale);
      ctx.fillStyle = '#ffffff';
      const valStr = `${step.value > 0 && !isSubtotal ? '+' : ''}${step.value}${step.suffix}`;
      ctx.fillText(valStr, bx + barW / 2, barTop - 14 * scale);
      ctx.restore();
    });
  }
};
