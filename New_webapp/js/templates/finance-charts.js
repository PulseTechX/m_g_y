/* ============================================
   finance-charts.js
   - Bar Chart (vertical)
   - Horizontal Bar Chart
   - Line Chart (with area fill)
   - Area Chart (filled)
   - Donut Chart (with legend)
   - Candlestick Chart (OHLC)
   ============================================ */

import {
  seg, clamp, lerp, withAlpha, setFont, roundRect, drawHeading,
  drawBase, formatNumber, parseLabels, parseNumbers, truncate,
  easeOutCubic, easeInOutCubic, easeOutBack, drawPill, pulse, drawSheen, drawImpactRing
} from '../engine/renderer.js';

function chartScan(ctx, x, y, bw, bh, t, scale) {
  const sx = x + ((t * 0.38) % 1) * bw;
  ctx.save();
  const g = ctx.createLinearGradient(sx - 16 * scale, 0, sx + 16 * scale, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.07)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(sx - 16 * scale, y, 32 * scale, bh);
  ctx.restore();
}

export const BarChart = {
  id: 'bar-chart',
  name: 'Bar Chart Reveal',
  icon: '📊',
  category: 'Charts',
  duration: 5,
  defaults: {
    title: 'Revenue by Segment',
    labels: 'SaaS, Services, Licensing, Other',
    values: '840, 520, 310, 190',
    prefix: '$', suffix: 'K', decimals: 0,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',    label: 'Title',                      type: 'text' },
    { key: 'labels',   label: 'Labels (comma separated)',   type: 'text' },
    { key: 'values',   label: 'Values (comma separated)',   type: 'text' },
    { key: 'prefix',   label: 'Prefix',                     type: 'text' },
    { key: 'suffix',   label: 'Suffix',                     type: 'text' },
    { key: 'decimals', label: 'Decimals',                   type: 'number' },
    { key: 'accent',   label: 'Accent Color',               type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const labels = parseLabels(p.labels);
    const values = parseNumbers(p.values);
    if (!values.length) return;

    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'left');

    const left = w * 0.12, right = w * 0.88;
    const top = h * 0.26,  bottom = h * 0.76;
    const chartW = right - left, chartH = bottom - top;
    const max = Math.max(...values, 1);
    const n = values.length;
    const gap = Math.min(50 * scale, chartW / (n * 3));
    const barW = (chartW - gap * (n - 1)) / n;

    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    ctx.restore();

    values.forEach((value, i) => {
      const barP = seg(t, D, 0.15 + i * (0.45 / n), 0.35, easeOutCubic);
      const animatedValue = value * barP;
      const barH = Math.max(0, (animatedValue / max) * chartH);
      const x = left + i * (barW + gap);
      const y = bottom - barH;
      const isLast = i === n - 1;

      ctx.save();
      const grad = ctx.createLinearGradient(0, y, 0, bottom);
      grad.addColorStop(0, accent);
      grad.addColorStop(1, withAlpha(accent, 0.25));
      roundRect(ctx, x, y, barW, barH, 12 * scale);
      ctx.fillStyle = grad;
      ctx.fill();
      if (isLast && barH > 0) {
        ctx.save();
        roundRect(ctx, x, y, barW, barH, 12 * scale);
        ctx.clip();
        drawSheen(ctx, x, y, barW, barH, t, 0.5);
        ctx.restore();
        ctx.strokeStyle = withAlpha('#ffffff', 0.35 * pulse(t, 1.4, 0.4, 1));
        ctx.lineWidth = 2 * scale;
        roundRect(ctx, x, y, barW, barH, 12 * scale);
        ctx.stroke();
      }

      const labelP = seg(t, D, 0.24 + i * (0.45 / n), 0.25, easeOutCubic);
      ctx.globalAlpha = labelP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 28 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(truncate(labels[i] || `Item ${i + 1}`, 12), x + barW / 2, bottom + 42 * scale);

      const valueP = seg(t, D, 0.28 + i * (0.45 / n), 0.28, easeOutCubic);
      ctx.globalAlpha = valueP;
      setFont(ctx, 800, 30 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(formatNumber(animatedValue, p.prefix || '', p.suffix || '', p.decimals), x + barW / 2, Math.min(y, bottom) - 18 * scale);
      ctx.restore();
    });
    chartScan(ctx, left, top, chartW, chartH, t, scale);
    const lastX = left + (n - 1) * (barW + gap) + barW / 2;
    const lastH = Math.max(0, (values[n - 1] / max) * chartH);
    drawImpactRing(ctx, lastX, bottom - lastH, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

export const HorizontalBar = {
  id: 'horizontal-bar',
  name: 'Horizontal Bar Chart',
  icon: '📶',
  category: 'Charts',
  duration: 5,
  defaults: {
    title: 'Market Share',
    labels: 'Acme, Nova, Vertex, Other',
    values: '42, 27, 18, 13',
    prefix: '', suffix: '%', decimals: 0,
    accent: '#a78bfa'
  },
  fields: [
    { key: 'title',    label: 'Title',                    type: 'text' },
    { key: 'labels',   label: 'Labels (comma separated)', type: 'text' },
    { key: 'values',   label: 'Values (comma separated)', type: 'text' },
    { key: 'prefix',   label: 'Prefix',                   type: 'text' },
    { key: 'suffix',   label: 'Suffix',                   type: 'text' },
    { key: 'decimals', label: 'Decimals',                 type: 'number' },
    { key: 'accent',   label: 'Accent Color',             type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const labels = parseLabels(p.labels);
    const values = parseNumbers(p.values);
    if (!values.length) return;

    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'left');

    const rows = Math.min(values.length, 6);
    const max = Math.max(...values.slice(0, rows), 1);
    const startY = h * 0.26;
    const rowH = Math.min(h * 0.09, 92 * scale);
    const labelX = w * 0.12, trackX = w * 0.34, trackW = w * 0.42, valueX = w * 0.80;

    const leader = values.slice(0, rows).reduce((best, v, i) => v > (values[best] || -Infinity) ? i : best, 0);

    values.slice(0, rows).forEach((value, i) => {
      const itemP = seg(t, D, 0.14 + i * 0.08, 0.3, easeOutBack);
      const y = startY + i * rowH;

      ctx.save();
      ctx.globalAlpha = itemP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 32 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(truncate(labels[i] || `Item ${i + 1}`, 18), labelX, y + rowH * 0.32);

      const barH = 18 * scale * (i === leader && itemP > 0.9 ? pulse(t, 1.1, 0.92, 1.12) : 1);
      roundRect(ctx, trackX, y + rowH * 0.18, trackW, barH, barH / 2);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fill();

      const barP = seg(t, D, 0.2 + i * 0.08, 0.42, easeOutCubic);
      const barW = Math.max(0, (value / max) * trackW * barP);
      if (barW > 0) {
        const grad = ctx.createLinearGradient(trackX, 0, trackX + barW, 0);
        grad.addColorStop(0, accent);
        grad.addColorStop(1, withAlpha(accent, 0.55));
        roundRect(ctx, trackX, y + rowH * 0.18, barW, barH, barH / 2);
        ctx.fillStyle = grad;
        ctx.fill();
        if (barP > 0.85) drawSheen(ctx, trackX, y + rowH * 0.18, barW, barH, t + i * 0.2, 0.55);
      }

      const animatedValue = lerp(0, value, barP);
      ctx.textAlign = 'left';
      setFont(ctx, 800, 34 * scale);
      ctx.fillStyle = i === leader ? accent : '#ffffff';
      ctx.fillText(formatNumber(animatedValue, p.prefix || '', p.suffix || '', p.decimals), valueX, y + rowH * 0.32);
      ctx.restore();
    });
  }
};

export const LineChart = {
  id: 'line-chart',
  name: 'Line Chart Reveal',
  icon: '📉',
  category: 'Charts',
  duration: 5,
  defaults: {
    title: 'ARR Growth',
    values: '120, 145, 178, 210, 262, 320',
    prefix: '$', suffix: 'K', decimals: 0,
    accent: '#22c55e'
  },
  fields: [
    { key: 'title',    label: 'Title',                    type: 'text' },
    { key: 'values',   label: 'Values (comma separated)', type: 'text' },
    { key: 'prefix',   label: 'Prefix',                   type: 'text' },
    { key: 'suffix',   label: 'Suffix',                   type: 'text' },
    { key: 'decimals', label: 'Decimals',                 type: 'number' },
    { key: 'accent',   label: 'Accent Color',             type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const values = parseNumbers(p.values);
    if (values.length < 2) return;

    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'left');

    const left = w * 0.12, right = w * 0.88, top = h * 0.26, bottom = h * 0.75;
    const chartW = right - left, chartH = bottom - top;
    const max = Math.max(...values, 1);

    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1.5 * scale;
    for (let i = 0; i <= 4; i++) {
      const y = top + (chartH * i) / 4;
      ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
    }
    ctx.restore();

    const points = values.map((v, i) => ({
      x: left + chartW * (i / (values.length - 1)),
      y: bottom - chartH * (v / max)
    }));

    const progress = seg(t, D, 0.15, 0.6, easeInOutCubic);
    const currentX = left + chartW * progress;
    const pts = [];
    let currentPoint = points[0], currentValue = values[0];

    for (let i = 0; i < points.length; i++) {
      if (points[i].x <= currentX + 0.5) {
        pts.push(points[i]);
        currentPoint = points[i];
        currentValue = values[i];
      } else if (i > 0) {
        const prev = points[i - 1], curr = points[i];
        const ratio = clamp((currentX - prev.x) / ((curr.x - prev.x) || 1), 0, 1);
        const y = prev.y + (curr.y - prev.y) * ratio;
        currentValue = values[i - 1] + (values[i] - values[i - 1]) * ratio;
        currentPoint = { x: currentX, y };
        pts.push(currentPoint);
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
      grad.addColorStop(0, withAlpha(accent, 0.22));
      grad.addColorStop(1, withAlpha(accent, 0.01));
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      pts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.strokeStyle = accent;
      ctx.lineWidth = 7 * scale;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    }

    const pulse = 1 + Math.sin(t * 6) * 0.08;
    ctx.save();
    ctx.beginPath();
    ctx.arc(currentPoint.x, currentPoint.y, 12 * scale * pulse, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(currentPoint.x, currentPoint.y, 24 * scale * pulse, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.14);
    ctx.fill();
    ctx.restore();

    const labelP = seg(t, D, 0.2, 0.3, easeOutCubic);
    if (labelP > 0) {
      ctx.save();
      ctx.globalAlpha = labelP;
      const labelX = clamp(currentPoint.x, left + 120 * scale, right - 120 * scale);
      const labelY = Math.max(top + 45 * scale, currentPoint.y - 64 * scale);
      drawPill(ctx, formatNumber(currentValue, p.prefix || '', p.suffix || '', p.decimals), labelX, labelY, {
        fontSize: 36 * scale,
        bg: 'rgba(5,10,18,0.84)',
        color: '#ffffff',
        weight: 800,
        border: withAlpha(accent, 0.35),
        padX: 26 * scale,
        padY: 12 * scale
      });
      ctx.restore();
    }
  }
};

export const AreaChart = {
  id: 'area-chart',
  name: 'Area Chart Reveal',
  icon: '🌊',
  category: 'Charts',
  duration: 5,
  defaults: {
    title: 'Monthly Active Users',
    values: '18, 24, 31, 39, 52, 68',
    prefix: '', suffix: 'K', decimals: 0,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',    label: 'Title',                    type: 'text' },
    { key: 'values',   label: 'Values (comma separated)', type: 'text' },
    { key: 'prefix',   label: 'Prefix',                   type: 'text' },
    { key: 'suffix',   label: 'Suffix',                   type: 'text' },
    { key: 'decimals', label: 'Decimals',                 type: 'number' },
    { key: 'accent',   label: 'Accent Color',             type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const values = parseNumbers(p.values);
    if (values.length < 2) return;

    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'left');

    const left = w * 0.12, right = w * 0.88, top = h * 0.26, bottom = h * 0.75;
    const chartW = right - left, chartH = bottom - top;
    const max = Math.max(...values, 1);

    const points = values.map((v, i) => ({
      x: left + chartW * (i / (values.length - 1)),
      y: bottom - chartH * (v / max)
    }));

    const progress = seg(t, D, 0.14, 0.62, easeInOutCubic);
    const currentX = left + chartW * progress;
    const pts = [];
    let currentPoint = points[0], currentValue = values[0];

    for (let i = 0; i < points.length; i++) {
      if (points[i].x <= currentX + 0.5) {
        pts.push(points[i]);
        currentPoint = points[i];
        currentValue = values[i];
      } else if (i > 0) {
        const prev = points[i - 1], curr = points[i];
        const ratio = clamp((currentX - prev.x) / ((curr.x - prev.x) || 1), 0, 1);
        const y = prev.y + (curr.y - prev.y) * ratio;
        currentValue = values[i - 1] + (values[i] - values[i - 1]) * ratio;
        currentPoint = { x: currentX, y };
        pts.push(currentPoint);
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
      grad.addColorStop(0, withAlpha(accent, 0.42));
      grad.addColorStop(1, withAlpha(accent, 0.03));
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      pts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4 * scale;
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();
    }
    chartScan(ctx, left, top, chartW, chartH, t, scale);

    const hp = pulse(t, 1.5, 0.86, 1.14);
    ctx.save();
    ctx.beginPath();
    ctx.arc(currentPoint.x, currentPoint.y, 10 * scale * hp, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(currentPoint.x, currentPoint.y, 22 * scale * hp, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.18);
    ctx.fill();
    ctx.restore();
    drawImpactRing(ctx, currentPoint.x, currentPoint.y, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);

    const labelP = seg(t, D, 0.22, 0.3, easeOutCubic);
    if (labelP > 0) {
      ctx.save();
      ctx.globalAlpha = labelP;
      drawPill(ctx, formatNumber(currentValue, p.prefix || '', p.suffix || '', p.decimals), currentPoint.x, currentPoint.y - 62 * scale, {
        fontSize: 36 * scale,
        bg: 'rgba(5,10,18,0.84)',
        color: '#ffffff',
        weight: 800,
        border: withAlpha(accent, 0.35),
        padX: 26 * scale,
        padY: 12 * scale
      });
      ctx.restore();
    }
  }
};

export const DonutChart = {
  id: 'donut-chart',
  name: 'Donut Chart',
  icon: '🍩',
  category: 'Charts',
  duration: 5,
  defaults: {
    title: 'Revenue Mix',
    labels: 'SaaS, Services, Licensing',
    values: '62, 24, 14',
    prefix: '', suffix: '%', decimals: 0,
    accent: '#a78bfa'
  },
  fields: [
    { key: 'title',    label: 'Title',                    type: 'text' },
    { key: 'labels',   label: 'Labels (comma separated)', type: 'text' },
    { key: 'values',   label: 'Values (comma separated)', type: 'text' },
    { key: 'prefix',   label: 'Prefix',                   type: 'text' },
    { key: 'suffix',   label: 'Suffix',                   type: 'text' },
    { key: 'decimals', label: 'Decimals',                 type: 'number' },
    { key: 'accent',   label: 'Accent Color',             type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const labels = parseLabels(p.labels);
    const values = parseNumbers(p.values);
    if (!values.length) return;

    const total = values.reduce((a, b) => a + b, 0) || 1;
    const palette = [accent, '#38bdf8', '#a78bfa', '#f59e0b', '#ef4444', '#22c55e'];
    const horizontal = w >= h;
    const cx = horizontal ? w * 0.36 : w / 2;
    const cy = horizontal ? h * 0.54 : h * 0.36;
    const radius = Math.min(w, h) * 0.20;
    const lineWidth = radius * 0.42;

    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'left');

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = lineWidth;
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const progress = seg(t, D, 0.15, 0.55, easeInOutCubic);
    let acc = 0;
    const big = values.reduce((b, v, i) => v > values[b] ? i : b, 0);
    let bigStart = 0, bigEnd = 0, bigColor = palette[0];

    ctx.save();
    ctx.lineCap = 'round';
    values.forEach((v, i) => {
      const startFrac = acc / total;
      const endFrac = (acc + v) / total;
      const visibleEnd = Math.min(endFrac, progress);
      if (visibleEnd > startFrac) {
        const start = -Math.PI / 2 + startFrac * Math.PI * 2;
        const end   = -Math.PI / 2 + visibleEnd * Math.PI * 2;
        ctx.beginPath();
        ctx.strokeStyle = palette[i % palette.length];
        ctx.lineWidth = lineWidth;
        ctx.arc(cx, cy, radius, start, end);
        ctx.stroke();
        if (i === big) { bigStart = start; bigEnd = end; bigColor = palette[i % palette.length]; }
      }
      acc += v;
    });
    if (progress > 0.2) {
      ctx.globalAlpha = pulse(t, 1.2, 0.25, 0.55);
      ctx.beginPath();
      ctx.strokeStyle = bigColor;
      ctx.lineWidth = lineWidth * 1.08;
      ctx.arc(cx, cy, radius, bigStart, bigEnd);
      ctx.stroke();
    }
    ctx.restore();

    const scanA = -Math.PI / 2 + ((t * 0.22) % 1) * Math.PI * 2;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx + Math.cos(scanA) * radius, cy + Math.sin(scanA) * radius, 7 * scale * pulse(t, 1.6, 0.8, 1.15), 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();
    drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);

    const countP = seg(t, D, 0.2, 0.55, (x) => x === 1 ? 1 : 1 - Math.pow(2, -10 * x));
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 62 * scale);
    ctx.fillStyle = '#ffffff';
    const totGlow = countP > 0.92 ? pulse(t, 1.15, 0.85, 1) : 1;
    ctx.shadowColor = withAlpha(accent, 0.2 * totGlow);
    ctx.shadowBlur = 16 * scale * totGlow;
    ctx.fillText(formatNumber(total * countP, p.prefix || '', p.suffix || '', p.decimals), cx, cy - 10 * scale);
    ctx.shadowBlur = 0;
    setFont(ctx, 600, 28 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('TOTAL', cx, cy + 46 * scale);
    ctx.restore();

    const legendX = horizontal ? w * 0.62 : w * 0.16;
    let legendY = horizontal ? h * 0.28 : h * 0.64;
    const itemH = 64 * scale;

    values.forEach((v, i) => {
      const itemP = seg(t, D, 0.3 + i * 0.08, 0.25, easeOutCubic);
      const y = legendY + i * itemH;
      ctx.save();
      ctx.globalAlpha = itemP;

      ctx.fillStyle = palette[i % palette.length];
      roundRect(ctx, legendX, y - 14 * scale, 28 * scale, 28 * scale, 8 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 32 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(truncate(labels[i] || `Item ${i + 1}`, 18), legendX + 46 * scale, y);

      setFont(ctx, 500, 28 * scale);
      ctx.fillStyle = '#94a3b8';
      const pct = Math.round((v / total) * 100);
      ctx.fillText(`${pct}%`, legendX + Math.min(w * 0.24, 340 * scale), y);
      ctx.restore();
    });
  }
};

/**
 * Candlestick Chart (OHLC)
 * Data format: "open,high,low,close; open,high,low,close; ..."
 */
export const CandlestickChart = {
  id: 'candlestick-chart',
  name: 'Candlestick Chart',
  icon: '🕯️',
  category: 'Charts',
  duration: 5,
  defaults: {
    title: 'Weekly OHLC',
    candles: '100,110,95,108; 108,115,104,112; 112,118,109,105; 105,112,102,110; 110,120,108,118',
    labels: 'Mon, Tue, Wed, Thu, Fri',
    prefix: '$', suffix: '', decimals: 0,
    accent: '#22c55e'
  },
  fields: [
    { key: 'title',    label: 'Title',                                        type: 'text' },
    { key: 'candles',  label: 'Candles (o,h,l,c separated by `;`)',           type: 'text' },
    { key: 'labels',   label: 'Labels (comma separated)',                     type: 'text' },
    { key: 'prefix',   label: 'Prefix',                                       type: 'text' },
    { key: 'suffix',   label: 'Suffix',                                       type: 'text' },
    { key: 'decimals', label: 'Decimals',                                     type: 'number' },
    { key: 'accent',   label: 'Accent Color',                                 type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const candles = String(p.candles || '')
      .split(';')
      .map(s => s.trim())
      .filter(Boolean)
      .map(s => {
        const parts = s.split(',').map(x => parseFloat(String(x).replace(/[^0-9.-]/g, '')));
        return {
          open:  parts[0] ?? 0,
          high:  parts[1] ?? 0,
          low:   parts[2] ?? 0,
          close: parts[3] ?? 0
        };
      });
    if (!candles.length) return;

    const labels = parseLabels(p.labels);
    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'left');

    const left = w * 0.12, right = w * 0.88, top = h * 0.26, bottom = h * 0.76;
    const chartW = right - left, chartH = bottom - top;
    const n = candles.length;

    const allVals = candles.flatMap(c => [c.high, c.low]);
    const minV = Math.min(...allVals);
    const maxV = Math.max(...allVals);
    const range = maxV - minV || 1;

    const yOf = v => bottom - chartH * ((v - minV) / range);

    // Grid lines
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1.5 * scale;
    for (let i = 0; i <= 4; i++) {
      const y = top + (chartH * i) / 4;
      ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
    }
    ctx.restore();
    chartScan(ctx, left, top, chartW, chartH, t, scale);

    const gap = Math.min(40 * scale, chartW / (n * 2.5));
    const candleW = (chartW - gap * (n - 1)) / n;

    candles.forEach((c, i) => {
      const itemP = seg(t, D, 0.1 + i * (0.5 / n), 0.3, easeOutCubic);
      if (itemP <= 0) return;

      const x = left + i * (candleW + gap);
      const cx = x + candleW / 2;
      const isGreen = c.close >= c.open;
      const color = isGreen ? (p.accent || '#22c55e') : '#ef4444';

      const topY    = yOf(Math.max(c.open, c.close));
      const bottomY = yOf(Math.min(c.open, c.close));
      const highY   = yOf(c.high);
      const lowY    = yOf(c.low);

      const bodyTop = lerp(highY, topY, itemP);
      const bodyBottom = lerp(lowY, bottomY, itemP);
      const wickTop = lerp(highY, highY, itemP);
      const wickBottom = lerp(lowY, lowY, itemP);

      ctx.save();
      ctx.globalAlpha = itemP;
      const isLast = i === n - 1;
      if (isLast) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 14 * scale * pulse(t, 1.4, 0.4, 1);
      }

      // Wick
      ctx.strokeStyle = color;
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(cx, wickTop);
      ctx.lineTo(cx, wickBottom);
      ctx.stroke();

      // Body
      const bodyH = Math.max(4 * scale, bodyBottom - bodyTop);
      roundRect(ctx, x + 4 * scale, bodyTop, candleW - 8 * scale, bodyH, 4 * scale);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.shadowBlur = 0;
      if (isLast) {
        ctx.save();
        roundRect(ctx, x + 4 * scale, bodyTop, candleW - 8 * scale, bodyH, 4 * scale);
        ctx.clip();
        drawSheen(ctx, x, bodyTop, candleW, bodyH, t, 0.5);
        ctx.restore();
      }

      // Label
      if (labels[i]) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        setFont(ctx, 600, 26 * scale);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(truncate(labels[i], 8), cx, bottom + 42 * scale);
      }
      ctx.restore();
    });
    const last = candles[n - 1];
    const lastX = left + (n - 1) * (candleW + gap) + candleW / 2;
    const lastY = yOf((last.open + last.close) / 2);
    drawImpactRing(ctx, lastX, lastY, seg(t, D, 0.58, 0.18, easeOutCubic), last.close >= last.open ? accent : '#ef4444', scale);
  }
};
