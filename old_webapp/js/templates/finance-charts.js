/**
 * Finance Charts & Trading Graph Templates
 */

import {
  clamp, lerp, seg, easeOutCubic, easeInOutCubic, easeOutExpo,
  withAlpha, setFont, roundRect, drawPill, formatNumber,
  parseLabels, parseNumbers, truncate, drawBase
} from '../engine/renderer.js';

/**
 * 1. Bar Chart Reveal Template
 */
export const barChartTemplate = {
  id: 'bar-chart',
  name: 'Bar Chart Reveal',
  icon: '📊',
  category: 'Charts',
  duration: 5,
  defaults: {
    title: 'Revenue Breakdown by Segment',
    labels: 'SaaS, Enterprise, Services, API Licensing',
    values: '840, 560, 320, 210',
    prefix: '$',
    suffix: 'K',
    decimals: 0,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title', label: 'Chart Title', type: 'text' },
    { key: 'labels', label: 'Segment Labels (comma separated)', type: 'text' },
    { key: 'values', label: 'Segment Values (comma separated)', type: 'text' },
    { key: 'prefix', label: 'Prefix', type: 'text' },
    { key: 'suffix', label: 'Suffix', type: 'text' },
    { key: 'decimals', label: 'Decimals', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;

    const labels = parseLabels(p.labels);
    const values = parseNumbers(p.values);
    if (!values.length) return;

    // Header Title
    const titleP = seg(t, D, 0.05, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = titleP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 56 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.title || '', w * 0.12, h * 0.14);
    ctx.fillStyle = accent;
    roundRect(ctx, w * 0.12, h * 0.165, 120 * scale * titleP, 7 * scale, 3 * scale);
    ctx.fill();
    ctx.restore();

    // Chart Dimensions
    const left = w * 0.12;
    const right = w * 0.88;
    const top = h * 0.26;
    const bottom = h * 0.76;
    const chartW = right - left;
    const chartH = bottom - top;
    const max = Math.max(...values, 1);
    const n = values.length;
    const gap = Math.min(50 * scale, chartW / (n * 3));
    const barW = (chartW - gap * (n - 1)) / n;

    // Grid baseline
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    ctx.restore();

    values.forEach((value, i) => {
      const barP = seg(t, D, 0.14 + i * (0.4 / n), 0.35, easeOutCubic);
      const animatedValue = value * barP;
      const barH = Math.max(0, (animatedValue / max) * chartH);
      const x = left + i * (barW + gap);
      const y = bottom - barH;

      ctx.save();
      const grad = ctx.createLinearGradient(0, y, 0, bottom);
      grad.addColorStop(0, accent);
      grad.addColorStop(1, withAlpha(accent, 0.22));
      roundRect(ctx, x, y, barW, barH, 12 * scale);
      ctx.fillStyle = grad;
      ctx.fill();

      // Top bar highlight border
      ctx.strokeStyle = withAlpha(accent, 0.6);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      // Bottom category label
      const labelP = seg(t, D, 0.24 + i * (0.4 / n), 0.25, easeOutCubic);
      ctx.globalAlpha = labelP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 28 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(truncate(labels[i] || `Item ${i + 1}`, 14), x + barW / 2, bottom + 42 * scale);

      // Top value badge
      const valueP = seg(t, D, 0.28 + i * (0.4 / n), 0.28, easeOutCubic);
      ctx.globalAlpha = valueP;
      setFont(ctx, 800, 30 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(
        formatNumber(animatedValue, p.prefix || '', p.suffix || '', p.decimals),
        x + barW / 2,
        Math.min(y, bottom) - 18 * scale
      );
      ctx.restore();
    });
  }
};

/**
 * 2. Line Chart / Growth Trend Curve
 */
export const lineChartTemplate = {
  id: 'line-chart',
  name: 'Line Chart & Trend Reveal',
  icon: '📉',
  category: 'Charts',
  duration: 5,
  defaults: {
    title: 'ARR Growth Acceleration',
    values: '120, 145, 178, 220, 285, 370, 490',
    prefix: '$',
    suffix: 'K',
    decimals: 0,
    accent: '#22c55e'
  },
  fields: [
    { key: 'title', label: 'Chart Title', type: 'text' },
    { key: 'values', label: 'Values Progression (comma separated)', type: 'text' },
    { key: 'prefix', label: 'Prefix', type: 'text' },
    { key: 'suffix', label: 'Suffix', type: 'text' },
    { key: 'decimals', label: 'Decimals', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;
    const values = parseNumbers(p.values);
    if (values.length < 2) return;

    // Header Title
    const titleP = seg(t, D, 0.05, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = titleP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 56 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.title || '', w * 0.12, h * 0.14);
    ctx.fillStyle = accent;
    roundRect(ctx, w * 0.12, h * 0.165, 120 * scale * titleP, 7 * scale, 3 * scale);
    ctx.fill();
    ctx.restore();

    const left = w * 0.12;
    const right = w * 0.88;
    const top = h * 0.26;
    const bottom = h * 0.75;
    const chartW = right - left;
    const chartH = bottom - top;
    const max = Math.max(...values, 1);

    // Horizontal Guide Lines
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.lineWidth = 1.5 * scale;
    for (let i = 0; i <= 4; i++) {
      const y = top + (chartH * i) / 4;
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
    }
    ctx.restore();

    const points = values.map((v, i) => ({
      x: left + chartW * (i / (values.length - 1)),
      y: bottom - chartH * (v / max)
    }));

    const progress = seg(t, D, 0.15, 0.6, easeInOutCubic);
    const currentX = left + chartW * progress;
    const pts = [];
    let currentPoint = points[0];
    let currentValue = values[0];

    for (let i = 0; i < points.length; i++) {
      if (points[i].x <= currentX + 0.5) {
        pts.push(points[i]);
        currentPoint = points[i];
        currentValue = values[i];
      } else if (i > 0) {
        const prev = points[i - 1];
        const curr = points[i];
        const ratio = clamp((currentX - prev.x) / ((curr.x - prev.x) || 1), 0, 1);
        const y = prev.y + (curr.y - prev.y) * ratio;
        currentValue = values[i - 1] + (values[i] - values[i - 1]) * ratio;
        currentPoint = { x: currentX, y };
        pts.push(currentPoint);
        break;
      }
    }

    // Gradient Area under curve
    if (pts.length > 1) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pts[0].x, bottom);
      pts.forEach(pt => ctx.lineTo(pt.x, pt.y));
      ctx.lineTo(pts[pts.length - 1].x, bottom);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, top, 0, bottom);
      grad.addColorStop(0, withAlpha(accent, 0.28));
      grad.addColorStop(1, withAlpha(accent, 0.01));
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      // Main line stroke
      ctx.save();
      ctx.beginPath();
      pts.forEach((pt, i) => {
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.strokeStyle = accent;
      ctx.lineWidth = 7 * scale;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.shadowColor = withAlpha(accent, 0.5);
      ctx.shadowBlur = 20 * scale;
      ctx.stroke();
      ctx.restore();
    }

    // Glowing current tracing dot
    const pulse = 1 + Math.sin(t * 6) * 0.12;
    ctx.save();
    ctx.beginPath();
    ctx.arc(currentPoint.x, currentPoint.y, 13 * scale * pulse, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(currentPoint.x, currentPoint.y, 28 * scale * pulse, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.18);
    ctx.fill();
    ctx.restore();

    // Floating Tooltip Badge
    const labelP = seg(t, D, 0.2, 0.3, easeOutCubic);
    if (labelP > 0) {
      ctx.save();
      ctx.globalAlpha = labelP;
      const labelX = clamp(currentPoint.x, left + 130 * scale, right - 130 * scale);
      const labelY = Math.max(top + 45 * scale, currentPoint.y - 65 * scale);
      drawPill(ctx, formatNumber(currentValue, p.prefix || '', p.suffix || '', p.decimals), labelX, labelY, {
        fontSize: 36 * scale,
        bg: 'rgba(6, 12, 24, 0.9)',
        color: '#ffffff',
        weight: 800,
        border: withAlpha(accent, 0.45),
        padX: 26 * scale,
        padY: 12 * scale
      });
      ctx.restore();
    }
  }
};

/**
 * 3. Donut Chart / Revenue Mix
 */
export const donutChartTemplate = {
  id: 'donut-chart',
  name: 'Donut Revenue Mix',
  icon: '🍩',
  category: 'Charts',
  duration: 5,
  defaults: {
    title: 'Revenue Contribution Mix',
    labels: 'Subscription SaaS, Enterprise Custom, Marketplaces, Support',
    values: '54, 26, 12, 8',
    prefix: '',
    suffix: '%',
    decimals: 0,
    accent: '#a78bfa'
  },
  fields: [
    { key: 'title', label: 'Chart Title', type: 'text' },
    { key: 'labels', label: 'Categories (comma separated)', type: 'text' },
    { key: 'values', label: 'Weights (comma separated)', type: 'text' },
    { key: 'prefix', label: 'Prefix', type: 'text' },
    { key: 'suffix', label: 'Suffix', type: 'text' },
    { key: 'decimals', label: 'Decimals', type: 'number' },
    { key: 'accent', label: 'Primary Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;
    const labels = parseLabels(p.labels);
    const values = parseNumbers(p.values);
    if (!values.length) return;

    const total = values.reduce((a, b) => a + b, 0) || 1;
    const palette = [accent, '#38bdf8', '#34d399', '#f59e0b', '#ef4444', '#ec4899'];
    const horizontal = w >= h;
    const cx = horizontal ? w * 0.36 : w / 2;
    const cy = horizontal ? h * 0.54 : h * 0.36;
    const radius = Math.min(w, h) * 0.21;
    const lineWidth = radius * 0.42;

    // Header Title
    const titleP = seg(t, D, 0.05, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = titleP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 56 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.title || '', w * 0.12, h * 0.13);
    ctx.fillStyle = accent;
    roundRect(ctx, w * 0.12, h * 0.155, 120 * scale * titleP, 7 * scale, 3 * scale);
    ctx.fill();
    ctx.restore();

    // Background track ring
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.lineWidth = lineWidth;
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Donut Slices Animation
    const progress = seg(t, D, 0.15, 0.55, easeInOutCubic);
    let acc = 0;

    ctx.save();
    ctx.lineCap = 'butt';
    values.forEach((v, i) => {
      const startFrac = acc / total;
      const endFrac = (acc + v) / total;
      const visibleEnd = Math.min(endFrac, progress);
      if (visibleEnd > startFrac) {
        const start = -Math.PI / 2 + startFrac * Math.PI * 2;
        const end = -Math.PI / 2 + visibleEnd * Math.PI * 2;
        ctx.beginPath();
        ctx.strokeStyle = palette[i % palette.length];
        ctx.lineWidth = lineWidth;
        ctx.arc(cx, cy, radius, start, end);
        ctx.stroke();
      }
      acc += v;
    });
    ctx.restore();

    // Center Total Count
    const countP = seg(t, D, 0.2, 0.55, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 62 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(formatNumber(total * countP, p.prefix || '', p.suffix || '', p.decimals), cx, cy - 10 * scale);
    setFont(ctx, 700, 26 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('TOTAL', cx, cy + 46 * scale);
    ctx.restore();

    // Legend Breakdown
    const legendX = horizontal ? w * 0.62 : w * 0.16;
    const legendY = horizontal ? h * 0.32 : h * 0.65;
    const itemH = 62 * scale;

    values.forEach((v, i) => {
      const itemP = seg(t, D, 0.28 + i * 0.07, 0.25, easeOutCubic);
      const y = legendY + i * itemH;
      ctx.save();
      ctx.globalAlpha = itemP;

      ctx.fillStyle = palette[i % palette.length];
      roundRect(ctx, legendX, y - 14 * scale, 26 * scale, 26 * scale, 7 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 32 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(truncate(labels[i] || `Item ${i + 1}`, 18), legendX + 44 * scale, y);

      setFont(ctx, 700, 30 * scale);
      ctx.fillStyle = '#ffffff';
      const pct = Math.round((v / total) * 100);
      ctx.fillText(`${pct}%`, legendX + Math.min(w * 0.24, 320 * scale), y);
      ctx.restore();
    });
  }
};

/**
 * 4. Candlestick Trading Chart Template (OHLC)
 */
export const candlestickChartTemplate = {
  id: 'candlestick-chart',
  name: 'Candlestick Trading Chart',
  icon: '🕯️',
  category: 'Charts',
  duration: 5,
  defaults: {
    title: 'BTC / USD 4H Bullish Breakout',
    pair: 'BTC / USD',
    timeframe: '4H TIMEFRAME',
    candles: '100,108,98,106 | 106,114,104,112 | 112,113,105,108 | 108,122,107,120 | 120,126,118,125 | 125,134,122,132 | 132,130,124,127 | 127,142,126,140',
    accent: '#22c55e'
  },
  fields: [
    { key: 'title', label: 'Header Title', type: 'text' },
    { key: 'pair', label: 'Trading Pair', type: 'text' },
    { key: 'timeframe', label: 'Timeframe Tag', type: 'text' },
    { key: 'candles', label: 'Candles (Open,High,Low,Close | ...)', type: 'textarea' },
    { key: 'accent', label: 'Bullish Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const bullColor = p.accent || '#22c55e';
    const bearColor = '#ef4444';
    drawBase(ctx, w, h, bullColor, t, logo, settings);
    const scale = Math.min(w, h) / 1080;

    // Header Title & Pair
    const titleP = seg(t, D, 0.05, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = titleP;
    ctx.textAlign = 'left';
    setFont(ctx, 800, 52 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.title || 'Market Chart', w * 0.1, h * 0.14);

    drawPill(ctx, p.timeframe || '4H', w * 0.88, h * 0.125, {
      fontSize: 24 * scale,
      bg: 'rgba(255, 255, 255, 0.08)',
      color: '#94a3b8',
      weight: 700
    });
    ctx.restore();

    // Parse Candles
    const rawCandles = String(p.candles || '')
      .split('|')
      .map(item => {
        const parts = item.split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
        if (parts.length >= 4) {
          return { open: parts[0], high: parts[1], low: parts[2], close: parts[3] };
        }
        return null;
      })
      .filter(Boolean);

    if (!rawCandles.length) return;

    let minVal = Infinity;
    let maxVal = -Infinity;
    rawCandles.forEach(c => {
      minVal = Math.min(minVal, c.low);
      maxVal = Math.max(maxVal, c.high);
    });
    const range = (maxVal - minVal) || 1;

    const left = w * 0.1;
    const right = w * 0.9;
    const top = h * 0.26;
    const bottom = h * 0.78;
    const chartW = right - left;
    const chartH = bottom - top;
    const n = rawCandles.length;
    const candleW = (chartW / n) * 0.65;
    const step = chartW / n;

    // Grid lines
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1.5 * scale;
    for (let i = 0; i <= 4; i++) {
      const y = top + (chartH * i) / 4;
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
    }
    ctx.restore();

    // Draw Candles sequentially
    rawCandles.forEach((c, i) => {
      const candleP = seg(t, D, 0.12 + i * (0.5 / n), 0.28, easeOutCubic);
      if (candleP <= 0) return;

      const isBull = c.close >= c.open;
      const color = isBull ? bullColor : bearColor;
      const cx = left + i * step + step / 2;

      const curOpen = c.open;
      const curClose = lerp(c.open, c.close, candleP);
      const curHigh = lerp(c.open, c.high, candleP);
      const curLow = lerp(c.open, c.low, candleP);

      const yHigh = bottom - ((curHigh - minVal) / range) * chartH;
      const yLow = bottom - ((curLow - minVal) / range) * chartH;
      const yOpen = bottom - ((curOpen - minVal) / range) * chartH;
      const yClose = bottom - ((curClose - minVal) / range) * chartH;

      const bodyTop = Math.min(yOpen, yClose);
      const bodyH = Math.max(3 * scale, Math.abs(yClose - yOpen));

      ctx.save();
      ctx.globalAlpha = candleP;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.5 * scale;

      // Wick
      ctx.beginPath();
      ctx.moveTo(cx, yHigh);
      ctx.lineTo(cx, yLow);
      ctx.stroke();

      // Body
      roundRect(ctx, cx - candleW / 2, bodyTop, candleW, bodyH, 4 * scale);
      ctx.fill();
      ctx.restore();
    });
  }
};
