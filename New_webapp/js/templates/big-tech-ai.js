/* ============================================
   big-tech-ai.js
   Big Tech, AI & Digital Infrastructure:
   - Nvidia Chip Revenue Waterfall
   - AI Datacenter Gigawatt Pipeline
   - Inference Cost Paradox
   - Bitcoin Miner AI Pivot
   - Semiconductor Supply Chain Node
   - Big Tech CapEx Tracker
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines,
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
   13. Nvidia Chip Revenue Waterfall
   ========================================================== */
export const NvidiaRevenueWaterfall = {
  id: 'nvidia-revenue-waterfall',
  name: 'Nvidia Revenue Waterfall',
  icon: '🟢',
  category: 'Big Tech & AI',
  duration: 5,
  defaults: {
    dataCenter: 35.1,
    gaming: 3.8,
    enterprise: 1.2,
    automotive: 0.5,
    totalRevenue: 40.6,
    yoyGrowth: 122,
    quarter: 'Q4 FY2026',
    accent: '#76b900'
  },
  fields: [
    { key: 'quarter',      label: 'Quarter Label',       type: 'text' },
    { key: 'dataCenter',   label: 'Data Center ($B)',    type: 'number' },
    { key: 'gaming',       label: 'Gaming ($B)',         type: 'number' },
    { key: 'enterprise',   label: 'Enterprise ($B)',     type: 'number' },
    { key: 'automotive',   label: 'Automotive ($B)',     type: 'number' },
    { key: 'totalRevenue', label: 'Total Revenue ($B)',  type: 'number' },
    { key: 'yoyGrowth',    label: 'YoY Growth %',        type: 'number' },
    { key: 'accent',       label: 'Accent Color',        type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#76b900';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'NVIDIA REVENUE BREAKDOWN', accent, scale, t, D, 'left');

    // Quarter + YoY badges
    const headP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = headP;
    drawPill(ctx, p.quarter || 'Q4 FY2026', w * 0.28, h * 0.22, {
      fontSize: 24 * scale, bg: 'rgba(255,255,255,0.06)',
      color: '#94a3b8', weight: 700, padX: 20 * scale, padY: 8 * scale
    });
    const yoyColor = Number(p.yoyGrowth) >= 0 ? '#22c55e' : '#ef4444';
    drawPill(ctx, `YoY ${Number(p.yoyGrowth) >= 0 ? '+' : ''}${p.yoyGrowth}%`, w * 0.48, h * 0.22, {
      fontSize: 24 * scale, bg: withAlpha(yoyColor, 0.16),
      color: yoyColor, weight: 800, padX: 20 * scale, padY: 8 * scale
    });
    ctx.restore();

    // Waterfall segments
    const segments = [
      { label: 'Data Center', value: Number(p.dataCenter || 0), color: '#76b900', highlight: true },
      { label: 'Gaming',      value: Number(p.gaming || 0),     color: '#38bdf8', highlight: false },
      { label: 'Enterprise',  value: Number(p.enterprise || 0), color: '#a78bfa', highlight: false },
      { label: 'Automotive',  value: Number(p.automotive || 0), color: '#f59e0b', highlight: false }
    ];
    const total = Number(p.totalRevenue || 0);

    const left = w * 0.10, right = w * 0.90;
    const top = h * 0.30, bottom = h * 0.78;
    const chartW = right - left, chartH = bottom - top;
    const maxV = Math.max(total, 1) * 1.15;

    // Baseline
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    ctx.restore();

    // Y-axis
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1 * scale;
    setFont(ctx, 500, 20 * scale);
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= 4; i++) {
      const val = (maxV * i) / 4;
      const y = bottom - chartH * (val / maxV);
      ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
      ctx.fillText('$' + val.toFixed(0) + 'B', left - 12 * scale, y);
    }
    ctx.restore();

    // Build waterfall columns
    const nCols = segments.length + 1; // +1 for total
    const colGap = 30 * scale;
    const colW = (chartW - colGap * (nCols - 1)) / nCols;
    let runBase = 0;

    segments.forEach((seg_, i) => {
      const colP = seg(t, D, 0.12 + i * 0.1, 0.3, easeOutCubic);
      if (colP <= 0) return;

      const x = left + i * (colW + colGap);
      const colH = (seg_.value / maxV) * chartH * colP;
      const y = bottom - colH;

      ctx.save();
      popIn(ctx, colP, 16 * scale);

      // Column
      const grad = ctx.createLinearGradient(0, y, 0, bottom);
      grad.addColorStop(0, seg_.color);
      grad.addColorStop(1, withAlpha(seg_.color, 0.5));
      roundRect(ctx, x, y, colW, colH, 10 * scale);
      ctx.fillStyle = grad;

      if (seg_.highlight) {
        ctx.shadowColor = seg_.color;
        ctx.shadowBlur = 24 * scale * pulse(t, 1.15, 0.55, 1);
      }
      ctx.fill();
      ctx.shadowBlur = 0;
      if (colH > 4 * scale) drawSheen(ctx, x, y, colW, colH, t + i * 0.22, 0.32);
      sparkAlong(ctx, x + 8 * scale, y + colH * 0.15, x + colW - 8 * scale, y + colH * 0.85, t + i, '#ffffff', scale, 3);

      // Value label
      const liveSeg = seg_.value * colP * (colP >= 1 ? pulse(t, 0.45, 0.997, 1.003) : 1);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 30 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('$' + liveSeg.toFixed(1) + 'B', x + colW / 2, y - 14 * scale + drift(t, 2 * scale, 0.8, i));

      // Segment label
      setFont(ctx, 600, 22 * scale);
      ctx.fillStyle = seg_.highlight ? seg_.color : '#94a3b8';
      ctx.fillText(truncate(seg_.label, 14), x + colW / 2, bottom + 30 * scale);

      // % of total
      const pct = total > 0 ? ((seg_.value / total) * 100).toFixed(0) : 0;
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText(pct + '%', x + colW / 2, bottom + 56 * scale);

      ctx.restore();

      // Connector line to next column
      if (i < segments.length - 1) {
        const nextX = left + (i + 1) * (colW + colGap);
        const connP = seg(t, D, 0.2 + i * 0.1, 0.15, easeOutCubic);
        if (connP > 0) {
          ctx.save();
          ctx.globalAlpha = connP;
          ctx.strokeStyle = 'rgba(255,255,255,0.15)';
          ctx.setLineDash([4 * scale, 4 * scale]);
          ctx.lineWidth = 1.5 * scale;
          ctx.beginPath();
          ctx.moveTo(x + colW, y);
          ctx.lineTo(nextX, y);
          ctx.stroke();
          ctx.setLineDash([]);
          sparkAlong(ctx, x + colW, y, nextX, y, t, seg_.color, scale, 3);
          ctx.restore();
        }
      }
      runBase += seg_.value;
    });

    // Total column
    const totalIdx = segments.length;
    const totalP = seg(t, D, 0.55, 0.3, easeOutCubic);
    if (totalP > 0) {
      const x = left + totalIdx * (colW + colGap);
      const colH = (total / maxV) * chartH * totalP;
      const y = bottom - colH;

      const tcx = x + colW / 2, tcy = y + colH / 2;
      ctx.save();
      ctx.translate(tcx, tcy);
      const ts = slamScale(totalP);
      ctx.scale(ts, ts);
      ctx.translate(-tcx, -tcy);
      ctx.globalAlpha = totalP;

      const grad = ctx.createLinearGradient(0, y, 0, bottom);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(1, 'rgba(255,255,255,0.4)');
      roundRect(ctx, x, y, colW, colH, 10 * scale);
      ctx.fillStyle = grad;
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 18 * scale * pulse(t, 1.05, 0.55, 1);
      ctx.fill();
      ctx.shadowBlur = 0;
      if (colH > 4 * scale) drawSheen(ctx, x, y, colW, colH, t, 0.4);

      const liveTotal = total * totalP * (totalP >= 1 ? pulse(t, 0.4, 0.997, 1.003) : 1);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 34 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('$' + liveTotal.toFixed(1) + 'B', tcx, y - 16 * scale + drift(t, 2.2 * scale, 0.7));

      setFont(ctx, 800, 24 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('TOTAL', x + colW / 2, bottom + 30 * scale);

      ctx.restore();
      drawImpactRing(ctx, tcx, y, seg(t, D, 0.58, 0.16, easeOutCubic), '#ffffff', scale);
    }

    // Data center dominance callout
    const dcPct = total > 0 ? ((Number(p.dataCenter) / total) * 100).toFixed(0) : 0;
    const calloutP = seg(t, D, 0.72, 0.2, easeOutCubic);
    if (calloutP > 0) {
      ctx.save();
      ctx.globalAlpha = calloutP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx,
        `🟢 DATA CENTER = ${dcPct}% OF REVENUE`,
        w / 2, h * 0.92 + drift(t, 2 * scale, 0.65), {
          fontSize: 26 * scale, bg: withAlpha(accent, 0.16),
          color: accent, weight: 800, padX: 26 * scale, padY: 10 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   14. AI Datacenter Gigawatt Pipeline
   ========================================================== */
export const AIDatacenterPipeline = {
  id: 'ai-datacenter-pipeline',
  name: 'AI Power Pipeline',
  icon: '⚡',
  category: 'Big Tech & AI',
  duration: 5,
  defaults: {
    companies: 'Microsoft | 6.5 | 80\nGoogle | 5.8 | 75\nAmazon | 5.2 | 78\nMeta | 4.1 | 60\nOpenAI | 3.0 | 45',
    totalGW: 24.6,
    projected2030: 45,
    accent: '#06b6d4'
  },
  fields: [
    { key: 'companies',     label: 'Rows (Name | GW | CapEx $B)', type: 'textarea' },
    { key: 'totalGW',       label: 'Total Pipeline (GW)',         type: 'number' },
    { key: 'projected2030', label: 'Projected 2030 (GW)',         type: 'number' },
    { key: 'accent',        label: 'Accent Color',                type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#06b6d4';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'AI DATACENTER POWER PIPELINE', accent, scale, t, D, 'left');

    // Total + 2030 projection badges
    const headP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = headP;
    drawPill(ctx, `⚡ ${formatNumber(p.totalGW, '', ' GW', 1)} TOTAL`, w * 0.30, h * 0.22, {
      fontSize: 26 * scale, bg: withAlpha(accent, 0.16),
      color: accent, weight: 800, padX: 22 * scale, padY: 9 * scale
    });
    drawPill(ctx, `2030 → ${formatNumber(p.projected2030, '', ' GW', 0)}`, w * 0.55, h * 0.22, {
      fontSize: 24 * scale, bg: 'rgba(255,255,255,0.06)',
      color: '#94a3b8', weight: 700, padX: 20 * scale, padY: 8 * scale
    });
    ctx.restore();

    // Parse companies
    const rows = parseLines(p.companies).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return {
        name: parts[0] || '',
        gw: parseFloat(parts[1]) || 0,
        capex: parseFloat(parts[2]) || 0
      };
    }).slice(0, 6);

    if (!rows.length) return;

    const maxGW = Math.max(...rows.map(r => r.gw), 1);
    const barX = w * 0.28;
    const barMaxW = w * 0.48;
    const barH = 70 * scale;
    const rowGap = 26 * scale;
    const startY = h * 0.30;

    const companyColors = ['#06b6d4', '#38bdf8', '#a78bfa', '#f59e0b', '#ef4444', '#22c55e'];

    rows.forEach((row, i) => {
      const y = startY + i * (barH + rowGap);
      const delay = 0.12 + i * 0.1;
      const barP = seg(t, D, delay, 0.35, easeOutCubic);
      const countP = seg(t, D, delay + 0.1, 0.35, easeOutExpo);
      const animatedGW = row.gw * countP;
      const barW = (row.gw / maxGW) * barMaxW * barP;
      const color = companyColors[i % companyColors.length];

      ctx.save();
      popIn(ctx, barP, 14 * scale);

      // Company name
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 28 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(truncate(row.name, 12), barX - 24 * scale, y + barH / 2);

      // Track
      roundRect(ctx, barX, y, barMaxW, barH, 12 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.fill();

      // Electric pulse fill
      if (barW > 0) {
        const grad = ctx.createLinearGradient(barX, y, barX + barW, y);
        grad.addColorStop(0, withAlpha(color, 0.5));
        grad.addColorStop(0.7, color);
        grad.addColorStop(1, withAlpha(color, 0.9));
        roundRect(ctx, barX, y, barW, barH, 12 * scale);
        ctx.fillStyle = grad;
        ctx.shadowColor = color;
        ctx.shadowBlur = 16 * scale * pulse(t, 1.1 + i * 0.08, 0.5, 1);
        ctx.fill();
        ctx.shadowBlur = 0;
        drawSheen(ctx, barX, y, barW, barH, t + i * 0.18, 0.38);
        sparkAlong(ctx, barX + 6 * scale, y + barH / 2, barX + barW - 6 * scale, y + barH / 2, t + i * 0.4, '#ffffff', scale, 3);
      }

      // GW value — inside the bar when it fits, outside otherwise
      const liveGW = animatedGW * (countP >= 1 ? pulse(t, 0.5, 0.997, 1.003) : 1);
      const gwText = liveGW.toFixed(1) + ' GW';
      setFont(ctx, 800, 28 * scale);
      const gwW = ctx.measureText(gwText).width;
      ctx.textBaseline = 'middle';
      if (barW > gwW + 40 * scale) {
        ctx.textAlign = 'right';
        ctx.fillStyle = '#050a12';
        ctx.fillText(gwText, barX + barW - 16 * scale, y + barH / 2);
      } else {
        ctx.textAlign = 'left';
        ctx.fillStyle = color;
        ctx.fillText(gwText, barX + barW + 16 * scale, y + barH / 2);
      }

      // CapEx badge in a FIXED right column (never collides)
      const capexP = seg(t, D, delay + 0.25, 0.15, easeOutCubic);
      ctx.globalAlpha = barP * capexP;
      drawPill(ctx, `CapEx $${row.capex}B`, w * 0.87, y + barH / 2, {
        fontSize: 20 * scale, bg: withAlpha(color, 0.12),
        color: color, weight: 700, padX: 14 * scale, padY: 6 * scale
      });

      ctx.restore();
    });

    // Cumulative total counter
    const totalP = seg(t, D, 0.65, 0.25, easeOutExpo);
    const liveTotalGW = Number(p.totalGW || 0) * totalP * (totalP >= 1 ? pulse(t, 0.45, 0.997, 1.003) : 1);
    const totX = w * 0.72, totY = h * 0.84 + drift(t, 3 * scale, 0.6);
    ctx.save();
    ctx.translate(totX, totY);
    const totS = slamScale(totalP);
    ctx.scale(totS, totS);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 80 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 20 * scale * pulse(t, 1.05, 0.5, 1);
    ctx.fillText(liveTotalGW.toFixed(1) + ' GW', 0, 0);
    ctx.shadowBlur = 0;
    setFont(ctx, 600, 26 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('COMMITTED PIPELINE', 0, h * 0.89 - totY);
    ctx.restore();
    drawImpactRing(ctx, totX, totY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   15. Inference Cost Paradox
   ========================================================== */
export const InferenceCostParadox = {
  id: 'inference-cost-paradox',
  name: 'Inference Cost Paradox',
  icon: '📈',
  category: 'Big Tech & AI',
  duration: 5,
  defaults: {
    trainingCost: 100,
    inferencePerQuery: 0.04,
    enterpriseARPU: 20,
    queryVolume: 5000,
    accent: '#ef4444'
  },
  fields: [
    { key: 'trainingCost',     label: 'Training Cost ($M)',    type: 'number' },
    { key: 'inferencePerQuery',label: 'Inference $/Query',     type: 'number' },
    { key: 'enterpriseARPU',   label: 'Enterprise ARPU ($/mo)',type: 'number' },
    { key: 'queryVolume',      label: 'Monthly Queries (M)',   type: 'number' },
    { key: 'accent',           label: 'Accent Color',          type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'THE INFERENCE COST PARADOX', accent, scale, t, D, 'left');

    const trainCost = Number(p.trainingCost || 0);
    const infPerQ   = Number(p.inferencePerQuery || 0);
    const arpu      = Number(p.enterpriseARPU || 0);
    const volume    = Number(p.queryVolume || 0);

    const left = w * 0.12, right = w * 0.88;
    const top = h * 0.30, bottom = h * 0.78;
    const chartW = right - left, chartH = bottom - top;

    // Axes
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    ctx.restore();

    // X labels (months)
    const months = ['Mo 0', 'Mo 6', 'Mo 12', 'Mo 18', 'Mo 24'];
    months.forEach((m, i) => {
      const x = left + (chartW * i) / (months.length - 1);
      ctx.save();
      ctx.textAlign = 'center';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText(m, x, bottom + 30 * scale);
      ctx.restore();
    });

    // Build curves
    const nPts = 40;
    const maxMonths = 24;
    const maxCost = Math.max(trainCost * 1.5, infPerQ * volume * maxMonths * 0.3, arpu * maxMonths * 0.3, 1);
    drawSheen(ctx, left, top, chartW, chartH, t, 0.14);

    const yOf = v => bottom - chartH * clamp(v / maxCost, 0, 1);

    const trainingPts = [];
    const inferencePts = [];
    const revenuePts = [];

    for (let i = 0; i < nPts; i++) {
      const frac = i / (nPts - 1);
      const months = frac * maxMonths;
      const x = left + chartW * frac;

      // Training: one-off fixed cost
      trainingPts.push({ x, y: yOf(trainCost), value: trainCost });

      // Inference: compounding cost = infPerQ * volume * months
      const infCost = infPerQ * volume * months;
      inferencePts.push({ x, y: yOf(infCost), value: infCost });

      // Revenue: ARPU * months (linear)
      const rev = arpu * months;
      revenuePts.push({ x, y: yOf(rev), value: rev });
    }

    const chartP = seg(t, D, 0.15, 0.55, easeInOutCubic);
    const visCount = Math.max(2, Math.ceil(nPts * chartP));
    drawSheen(ctx, left, top, chartW, chartH, t, 0.14);

    // Find breakeven (where inference crosses revenue)
    let breakIdx = -1;
    for (let i = 0; i < nPts; i++) {
      if (inferencePts[i].value > revenuePts[i].value && revenuePts[i].value > 0) {
        breakIdx = i;
        break;
      }
    }

    // Shade "Unprofitable Zone" after breakeven
    if (breakIdx > 0 && breakIdx < visCount) {
      const zoneP = seg(t, D, 0.45, 0.25, easeOutCubic);
      if (zoneP > 0) {
        ctx.save();
        ctx.globalAlpha = zoneP * 0.25;
        ctx.beginPath();
        for (let i = breakIdx; i < visCount; i++) {
          const pt = inferencePts[i];
          if (i === breakIdx) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        for (let i = visCount - 1; i >= breakIdx; i--) {
          ctx.lineTo(revenuePts[i].x, revenuePts[i].y);
        }
        ctx.closePath();
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        ctx.restore();

        // Zone label
        const midIdx = Math.min(breakIdx + Math.floor((visCount - breakIdx) / 2), visCount - 1);
        const zoneX = inferencePts[midIdx].x;
        const zoneY = (inferencePts[midIdx].y + revenuePts[midIdx].y) / 2;
        ctx.save();
        ctx.globalAlpha = zoneP;
        drawPill(ctx, '⚠ UNPROFITABLE ZONE', zoneX, zoneY + drift(t, 2 * scale, 0.8), {
          fontSize: 22 * scale, bg: withAlpha('#ef4444', 0.25 * pulse(t, 1.3, 0.7, 1)),
          color: '#ef4444', weight: 800, padX: 18 * scale, padY: 8 * scale
        });
        ctx.restore();
      }
    }

    // Draw curves
    function drawCurve(pts, color, width, dash) {
      const vis = pts.slice(0, visCount);
      ctx.save();
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      vis.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.strokeStyle = color;
      ctx.lineWidth = width * scale;
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Training (flat, dashed)
    drawCurve(trainingPts, '#94a3b8', 3, [8 * scale, 6 * scale]);

    // Revenue (green)
    drawCurve(revenuePts, '#22c55e', 4);

    // Inference (red, exponential)
    drawCurve(inferencePts, '#ef4444', 5);

    if (visCount > 3) {
      const a = inferencePts[0], b = inferencePts[visCount - 1];
      sparkAlong(ctx, a.x, a.y, b.x, b.y, t, '#ef4444', scale, 5);
      const ra = revenuePts[0], rb = revenuePts[visCount - 1];
      sparkAlong(ctx, ra.x, ra.y, rb.x, rb.y, t * 0.85, '#22c55e', scale, 3);
    }
    if (breakIdx > 0 && breakIdx < visCount) {
      const bp = inferencePts[breakIdx];
      drawImpactRing(ctx, bp.x, bp.y, seg(t, D, 0.58, 0.16, easeOutCubic), '#ef4444', scale);
    }

    // Labels
    const lastInf = inferencePts[visCount - 1];
    const lastRev = revenuePts[visCount - 1];
    const lastTrain = trainingPts[visCount - 1];

    ctx.save();
    popIn(ctx, chartP, 8 * scale);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    setFont(ctx, 700, 22 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText('INFERENCE COST', w * 0.98, lastInf.y + drift(t, 2 * scale, 0.9));

    ctx.fillStyle = '#22c55e';
    ctx.fillText('REVENUE', w * 0.98, lastRev.y + drift(t, 2 * scale, 0.7, 1.2));

    ctx.fillStyle = '#94a3b8';
    ctx.fillText('TRAINING (FIXED)', w * 0.98, lastTrain.y);
    ctx.restore();

    // Hold-tick needles at curve heads
    [lastInf, lastRev].forEach((pt, i) => {
      const ang = -Math.PI / 2 + drift(t, 0.18, 1.4, i);
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(ang);
      ctx.strokeStyle = i === 0 ? '#ef4444' : '#22c55e';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -14 * scale * pulse(t, 1.2, 0.85, 1));
      ctx.stroke();
      ctx.restore();
    });

    // Training cost pill
    const pillP = seg(t, D, 0.3, 0.2, easeOutCubic);
    if (pillP > 0) {
      ctx.save();
      ctx.globalAlpha = pillP;
      drawPill(ctx, `TRAINING: $${trainCost}M (ONE-TIME)`, w * 0.5, h * 0.24, {
        fontSize: 22 * scale, bg: 'rgba(255,255,255,0.06)',
        color: '#94a3b8', weight: 700, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }

    // Summary
    const sumP = seg(t, D, 0.72, 0.2, easeOutCubic);
    if (sumP > 0) {
      const monthlyInfCost = infPerQ * volume;
      ctx.save();
      ctx.translate(w / 2, h * 0.92);
      const ss = slamScale(sumP);
      ctx.scale(ss, ss);
      ctx.globalAlpha = sumP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx,
        `📉 MONTHLY BURN: $${(monthlyInfCost / 1000000).toFixed(1)}M INFERENCE vs $${(arpu / 1000000).toFixed(1)}M REVENUE`,
        0, 0, {
          fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.14),
          color: '#ef4444', weight: 800, padX: 24 * scale, padY: 10 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   16. Bitcoin Miner AI Pivot
   ========================================================== */
export const BitcoinMinerPivot = {
  id: 'bitcoin-miner-pivot',
  name: 'Miner AI Pivot',
  icon: '⛏️',
  category: 'Big Tech & AI',
  duration: 5,
  defaults: {
    minerTicker: 'CORZ',
    btcHashrate: 32.5,
    aiComputeMW: 21,
    totalMW: 100,
    leaseRevenue: 45,
    btcMargin: 40,
    aiMargin: 80,
    accent: '#f7931a'
  },
  fields: [
    { key: 'minerTicker', label: 'Miner Ticker',        type: 'text' },
    { key: 'btcHashrate', label: 'BTC Hashrate (EH/s)', type: 'number' },
    { key: 'aiComputeMW', label: 'AI Compute (MW)',     type: 'number' },
    { key: 'totalMW',     label: 'Total Capacity (MW)', type: 'number' },
    { key: 'leaseRevenue',label: 'AI Lease Rev ($M)',   type: 'number' },
    { key: 'btcMargin',   label: 'BTC Margin %',        type: 'number' },
    { key: 'aiMargin',    label: 'AI Margin %',         type: 'number' },
    { key: 'accent',      label: 'Accent Color',        type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f7931a';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'MINER → AI PIVOT', accent, scale, t, D, 'left');

    // Ticker + hashrate badges
    const headP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = headP;
    drawPill(ctx, `⛏️ ${p.minerTicker || 'CORZ'}`, w * 0.22, h * 0.22, {
      fontSize: 26 * scale, bg: withAlpha(accent, 0.16),
      color: accent, weight: 800, padX: 22 * scale, padY: 9 * scale
    });
    drawPill(ctx, `${formatNumber(p.btcHashrate, '', ' EH/s', 1)}`, w * 0.42, h * 0.22, {
      fontSize: 24 * scale, bg: 'rgba(255,255,255,0.06)',
      color: '#94a3b8', weight: 700, padX: 20 * scale, padY: 8 * scale
    });
    ctx.restore();

    const aiMW = Number(p.aiComputeMW || 0);
    const totalMW = Number(p.totalMW || 100);
    const btcMW = totalMW - aiMW;
    const aiFrac = clamp(aiMW / totalMW, 0, 1);

    // Donut chart
    const cx = w * 0.35, cy = h * 0.56;
    const radius = Math.min(w, h) * 0.18;
    const lineWidth = radius * 0.35;

    // Track
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = lineWidth;
    ctx.stroke();
    ctx.restore();

    // Animated transition
    const transP = seg(t, D, 0.15, 0.5, easeInOutCubic);
    const animatedAIFrac = aiFrac * transP;

    // BTC slice (orange)
    const btcAngle = Math.PI * 2 * (1 - animatedAIFrac);
    if (btcAngle > 0.01) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + btcAngle);
      ctx.strokeStyle = accent;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'butt';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale * pulse(t, 0.9, 0.55, 1);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.restore();
    }

    // AI slice (cyan)
    const aiAngle = Math.PI * 2 * animatedAIFrac;
    if (aiAngle > 0.01) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, -Math.PI / 2 + btcAngle, -Math.PI / 2 + btcAngle + aiAngle);
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'butt';
      ctx.shadowColor = '#06b6d4';
      ctx.shadowBlur = 12 * scale * pulse(t, 1.25, 0.5, 1);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.restore();
    }

    // Traveling particles around the ring
    const ringR = radius;
    for (let i = 0; i < 8; i++) {
      const u = (t * (0.18 + hash01(i * 2.4) * 0.12) + hash01(i * 6.1)) % 1;
      const ang = -Math.PI / 2 + u * Math.PI * 2;
      ctx.save();
      ctx.globalAlpha = transP * 0.75;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(ang) * ringR, cy + Math.sin(ang) * ringR, (2 + hash01(i) * 2.4) * scale, 0, Math.PI * 2);
      ctx.fillStyle = u * 2 % 1 < animatedAIFrac ? '#06b6d4' : accent;
      ctx.fill();
      ctx.restore();
    }

    // Oscillating needle on AI slice
    if (aiAngle > 0.05) {
      const needleAng = -Math.PI / 2 + btcAngle + aiAngle * 0.5 + drift(t, 0.08, 1.6);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(needleAng);
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 3 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(radius - lineWidth * 0.55, 0);
      ctx.lineTo(radius + lineWidth * 0.55, 0);
      ctx.stroke();
      ctx.restore();
    }

    // Center label
    const centerP = seg(t, D, 0.35, 0.25, easeOutCubic);
    ctx.save();
    ctx.translate(cx, cy);
    const cs = slamScale(centerP);
    ctx.scale(cs, cs);
    popIn(ctx, centerP, 0);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 56 * scale);
    ctx.fillStyle = '#ffffff';
    const livePct = Math.round(animatedAIFrac * 100 * (centerP >= 1 ? pulse(t, 0.4, 0.997, 1.003) : 1));
    ctx.fillText(livePct + '%', 0, -10 * scale + drift(t, 2 * scale, 0.7));
    setFont(ctx, 600, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('AI HPC', 0, 36 * scale);
    ctx.restore();
    drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.16, easeOutCubic), '#06b6d4', scale);
    drawSheen(ctx, cx - radius, cy - radius, radius * 2, radius * 2, t, 0.28);

    // Legend + margin badges
    const legendP = seg(t, D, 0.5, 0.25, easeOutCubic);
    if (legendP > 0) {
      const items = [
        { label: 'BTC MINING', pct: 100 - Math.round(animatedAIFrac * 100), color: accent, margin: Number(p.btcMargin || 0) },
        { label: 'AI COMPUTE', pct: Math.round(animatedAIFrac * 100),       color: '#06b6d4', margin: Number(p.aiMargin || 0) }
      ];

      items.forEach((item, i) => {
        const ly = h * 0.38 + i * 110 * scale;
        const lx = w * 0.62;

        ctx.save();
        popIn(ctx, legendP, 12 * scale);

        // Color dot
        ctx.beginPath();
        ctx.arc(lx, ly, 10 * scale * pulse(t, 1.2 + i * 0.2, 0.92, 1.08), 0, Math.PI * 2);
        ctx.fillStyle = item.color;
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        setFont(ctx, 700, 28 * scale);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText(item.label, lx + 26 * scale, ly);
        const labelW = ctx.measureText(item.label).width;

        setFont(ctx, 600, 24 * scale);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(`${item.pct}% of MW`, lx + 26 * scale, ly + 36 * scale);

        // Margin badge placed right after the label text (never overlaps)
        const marginColor = item.margin > 60 ? '#22c55e' : '#f59e0b';
        const mText = `${item.margin}% margin`;
        setFont(ctx, 800, 20 * scale);
        const mW = ctx.measureText(mText).width;
        const padX = 14 * scale, padY = 6 * scale;
        const pillX = lx + 26 * scale + labelW + 18 * scale;
        const pillH = 20 * scale * 1.25 + padY * 2;
        roundRect(ctx, pillX, ly - pillH / 2, mW + padX * 2, pillH, pillH / 2);
        ctx.fillStyle = withAlpha(marginColor, 0.16);
        ctx.fill();
        ctx.fillStyle = marginColor;
        ctx.fillText(mText, pillX + padX, ly);

        ctx.restore();
      });
    }

    // Lease revenue callout
    const leaseP = seg(t, D, 0.68, 0.22, easeOutCubic);
    if (leaseP > 0) {
      ctx.save();
      ctx.globalAlpha = leaseP * pulse(t, 0.85, 0.88, 1);
      drawPill(ctx,
        `💰 AI LEASE REVENUE: $${Number(p.leaseRevenue || 0)}M/yr`,
        w * 0.65, h * 0.82 + drift(t, 2 * scale, 0.6), {
          fontSize: 24 * scale, bg: withAlpha('#06b6d4', 0.14),
          color: '#06b6d4', weight: 800, padX: 22 * scale, padY: 9 * scale
        });
      ctx.restore();
    }

    // Verdict
    const verdictP = seg(t, D, 0.8, 0.15, easeOutCubic);
    if (verdictP > 0) {
      const aiBetter = Number(p.aiMargin || 0) > Number(p.btcMargin || 0);
      ctx.save();
      ctx.globalAlpha = verdictP;
      drawPill(ctx,
        aiBetter ? '🚀 AI HOSTING 2× MORE PROFITABLE THAN MINING' : '⛏️ MINING STILL MORE PROFITABLE',
        w / 2, h * 0.93, {
          fontSize: 24 * scale,
          bg: aiBetter ? withAlpha('#22c55e', 0.14) : withAlpha(accent, 0.14),
          color: aiBetter ? '#22c55e' : accent,
          weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   17. Semiconductor Supply Chain Node
   ========================================================== */
export const SemiSupplyChain = {
  id: 'semi-supply-chain',
  name: 'Chip Supply Chain',
  icon: '🔗',
  category: 'Big Tech & AI',
  duration: 5,
  defaults: {
    node1: 'ASML\nLithography\n95% share\nNetherlands',
    node2: 'TSMC\nFoundry\n62% share\nTaiwan',
    node3: 'NVDA\nDesign\n80% AI share\nUSA',
    node4: 'Cloud\nDeployment\nHyperscalers\nGlobal',
    leadTime: 18,
    accent: '#a78bfa'
  },
  fields: [
    { key: 'node1',    label: 'Node 1 (Name\\nRole\\nShare\\nGeo)', type: 'textarea' },
    { key: 'node2',    label: 'Node 2 (Name\\nRole\\nShare\\nGeo)', type: 'textarea' },
    { key: 'node3',    label: 'Node 3 (Name\\nRole\\nShare\\nGeo)', type: 'textarea' },
    { key: 'node4',    label: 'Node 4 (Name\\nRole\\nShare\\nGeo)', type: 'textarea' },
    { key: 'leadTime', label: 'Lead Time (months)',                 type: 'number' },
    { key: 'accent',   label: 'Accent Color',                       type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'SEMICONDUCTOR SUPPLY CHAIN', accent, scale, t, D, 'center');

    // Lead time badge
    const ltP = seg(t, D, 0.08, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = ltP;
    drawPill(ctx, `⏱ ${p.leadTime || 18} MONTH LEAD TIME`, w / 2, h * 0.22, {
      fontSize: 24 * scale, bg: withAlpha('#f59e0b', 0.14),
      color: '#f59e0b', weight: 700, padX: 22 * scale, padY: 9 * scale
    });
    ctx.restore();

    // Parse nodes
    const nodeTexts = [p.node1, p.node2, p.node3, p.node4].map(txt => {
      const lines = String(txt || '').split('\n').map(s => s.trim()).filter(Boolean);
      return {
        name:  lines[0] || '',
        role:  lines[1] || '',
        share: lines[2] || '',
        geo:   lines[3] || ''
      };
    });

    const nodeColors = ['#a78bfa', '#38bdf8', '#76b900', '#f59e0b'];
    const nNodes = 4;
    const nodeW = Math.min(w * 0.16, 260 * scale);
    const nodeH = h * 0.28;
    const gap = 40 * scale;
    const totalW = nNodes * nodeW + (nNodes - 1) * gap;
    const startX = (w - totalW) / 2;
    const nodeY = h * 0.38;

    // Draw connecting arrows first
    for (let i = 0; i < nNodes - 1; i++) {
      const arrowP = seg(t, D, 0.2 + i * 0.12, 0.2, easeOutCubic);
      if (arrowP <= 0) continue;

      const fromX = startX + i * (nodeW + gap) + nodeW;
      const toX = startX + (i + 1) * (nodeW + gap);
      const midY = nodeY + nodeH / 2;

      ctx.save();
      ctx.globalAlpha = arrowP;

      // Glowing pulse along arrow
      const pulseFrac = (t * 1.5 + i * 0.3) % 1;
      const pulseX = fromX + (toX - fromX) * pulseFrac;

      // Line
      ctx.strokeStyle = withAlpha(nodeColors[i], 0.4);
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(fromX, midY);
      ctx.lineTo(toX, midY);
      ctx.stroke();

      // Arrow head
      ctx.beginPath();
      ctx.moveTo(toX - 12 * scale, midY - 8 * scale);
      ctx.lineTo(toX, midY);
      ctx.lineTo(toX - 12 * scale, midY + 8 * scale);
      ctx.strokeStyle = nodeColors[i];
      ctx.lineWidth = 3 * scale;
      ctx.stroke();

      // Pulse dot
      ctx.beginPath();
      ctx.arc(pulseX, midY, 6 * scale * pulse(t, 1.6, 0.85, 1.12), 0, Math.PI * 2);
      ctx.fillStyle = nodeColors[i];
      ctx.shadowColor = nodeColors[i];
      ctx.shadowBlur = 14 * scale;
      ctx.fill();
      ctx.shadowBlur = 0;
      sparkAlong(ctx, fromX, midY, toX, midY, t + i * 0.3, nodeColors[i], scale, 3);

      ctx.restore();
    }

    // Draw nodes
    nodeTexts.forEach((node, i) => {
      const nodeP = seg(t, D, 0.12 + i * 0.1, 0.28, easeOutBack);
      if (nodeP <= 0) return;

      const x = startX + i * (nodeW + gap);
      const color = nodeColors[i];

      ctx.save();
      popIn(ctx, nodeP, 30 * scale);
      const ncx = x + nodeW / 2, ncy = nodeY + nodeH / 2;
      ctx.translate(ncx, ncy);
      const ns = i === 1 ? slamScale(nodeP) : 1;
      ctx.scale(ns, ns);
      ctx.translate(-ncx, -ncy);

      // Card
      drawPanel(ctx, x, nodeY, nodeW, nodeH, 20, scale);
      drawSheen(ctx, x, nodeY, nodeW, nodeH, t + i * 0.25, 0.3);

      // Top accent
      ctx.fillStyle = color;
      roundRect(ctx, x, nodeY, nodeW, 8 * scale, 4 * scale);
      ctx.fill();

      // Icon circle
      const iconR = 28 * scale;
      const iconX = x + nodeW / 2;
      const iconY = nodeY + 50 * scale;
      ctx.beginPath();
      ctx.arc(iconX, iconY, iconR * pulse(t, 1.1 + i * 0.15, 0.94, 1.06), 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(color, 0.15);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5 * scale;
      ctx.stroke();

      // Step number
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 28 * scale);
      ctx.fillStyle = color;
      ctx.fillText(String(i + 1), iconX, iconY);

      // Name
      setFont(ctx, 800, 30 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(truncate(node.name, 12), x + nodeW / 2, nodeY + 105 * scale);

      // Role
      setFont(ctx, 600, 22 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(truncate(node.role, 16), x + nodeW / 2, nodeY + 140 * scale);

      // Share pill
      if (node.share) {
        drawPill(ctx, node.share, x + nodeW / 2, nodeY + 180 * scale, {
          fontSize: 18 * scale, bg: withAlpha(color, 0.15),
          color: color, weight: 800, padX: 12 * scale, padY: 5 * scale
        });
      }

      // Geo
      setFont(ctx, 500, 20 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText(truncate(node.geo, 16), x + nodeW / 2, nodeY + nodeH - 22 * scale);

      ctx.restore();
      if (i === 1) {
        drawImpactRing(ctx, x + nodeW / 2, nodeY + 50 * scale, seg(t, D, 0.58, 0.16, easeOutCubic), color, scale);
      }
    });

    // Risk callout
    const riskP = seg(t, D, 0.7, 0.22, easeOutCubic);
    if (riskP > 0) {
      ctx.save();
      ctx.globalAlpha = riskP;
      drawPill(ctx,
        '⚠ SINGLE POINT OF FAILURE AT EACH NODE',
        w / 2, h * 0.82, {
          fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.14),
          color: '#ef4444', weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   18. Big Tech CapEx Tracker
   ========================================================== */
export const BigTechCapEx = {
  id: 'big-tech-capex',
  name: 'Big Tech CapEx Tracker',
  icon: '💰',
  category: 'Big Tech & AI',
  duration: 5,
  defaults: {
    companies: 'MSFT | 19 | 21 | 22 | 24\nGOOGL | 17 | 18 | 19 | 21\nAMZN | 18 | 20 | 21 | 23\nMETA | 12 | 13 | 14 | 16\nAAPL | 3 | 3 | 4 | 4\nNVDA | 2 | 3 | 3 | 4\nTSLA | 2 | 2 | 3 | 3',
    year: '2026',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'companies', label: 'Rows (Ticker | Q1 | Q2 | Q3 | Q4)', type: 'textarea' },
    { key: 'year',      label: 'Year',                               type: 'text' },
    { key: 'accent',    label: 'Accent Color',                       type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, `BIG TECH CAPEX — ${p.year || '2026'}`, accent, scale, t, D, 'left');

    // Parse companies
    const rows = parseLines(p.companies).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return {
        ticker: parts[0] || '',
        q: [
          parseFloat(parts[1]) || 0,
          parseFloat(parts[2]) || 0,
          parseFloat(parts[3]) || 0,
          parseFloat(parts[4]) || 0
        ]
      };
    }).slice(0, 7);

    if (!rows.length) return;

    const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
    const allVals = rows.flatMap(r => r.q);
    const maxQ = Math.max(...allVals, 1);
    const grandTotal = rows.reduce((s, r) => s + r.q.reduce((a, b) => a + b, 0), 0);

    // Cumulative total counter (top right)
    const totalP = seg(t, D, 0.15, 0.45, easeOutExpo);
    const liveCapex = grandTotal * totalP * (totalP >= 1 ? pulse(t, 0.4, 0.997, 1.003) : 1);
    const capX = w * 0.90, capY = h * 0.20 + drift(t, 2.5 * scale, 0.65);
    ctx.save();
    ctx.translate(capX, capY);
    const capS = slamScale(totalP);
    ctx.scale(capS, capS);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 64 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 18 * scale * pulse(t, 1.05, 0.5, 1);
    ctx.fillText('$' + liveCapex.toFixed(0) + 'B', 0, 0);
    ctx.shadowBlur = 0;
    setFont(ctx, 600, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('TOTAL ANNUAL CAPEX', 0, h * 0.24 - capY);
    ctx.restore();
    drawImpactRing(ctx, capX - 40 * scale, capY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    // Chart area
    const left = w * 0.14, right = w * 0.90;
    const top = h * 0.32, bottom = h * 0.76;
    const chartW = right - left, chartH = bottom - top;

    // Y-axis
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1 * scale;
    setFont(ctx, 500, 20 * scale);
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= 4; i++) {
      const val = (maxQ * i) / 4;
      const y = bottom - chartH * (val / maxQ);
      ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
      ctx.fillText('$' + val.toFixed(0) + 'B', left - 14 * scale, y);
    }
    ctx.restore();

    // Grouped columns
    const nCompanies = rows.length;
    const nQuarters = 4;
    const groupW = chartW / nCompanies;
    const barGap = 4 * scale;
    const barW = (groupW - barGap * (nQuarters + 1)) / nQuarters;

    const qColors = ['#94a3b8', '#38bdf8', '#a78bfa', '#f59e0b'];

    rows.forEach((row, ci) => {
      const groupX = left + ci * groupW;
      const companyP = seg(t, D, 0.12 + ci * 0.06, 0.2, easeOutCubic);

      row.q.forEach((qVal, qi) => {
        const delay = 0.15 + ci * 0.06 + qi * 0.04;
        const barP = seg(t, D, delay, 0.3, easeOutCubic);
        if (barP <= 0) return;

        const x = groupX + barGap + qi * (barW + barGap);
        const barH = (qVal / maxQ) * chartH * barP;
        const y = bottom - barH;
        const color = qColors[qi];

        ctx.save();
        popIn(ctx, barP * companyP, 10 * scale);

        const grad = ctx.createLinearGradient(0, y, 0, bottom);
        grad.addColorStop(0, color);
        grad.addColorStop(1, withAlpha(color, 0.5));
        roundRect(ctx, x, y, barW, barH, 6 * scale);
        ctx.fillStyle = grad;
        if (qi === 3) {
          ctx.shadowColor = color;
          ctx.shadowBlur = 10 * scale * pulse(t, 1.2, 0.45, 1);
        }
        ctx.fill();
        ctx.shadowBlur = 0;
        if (barH > 8 * scale) drawSheen(ctx, x, y, barW, barH, t + qi * 0.15, 0.3);
        if (barH > 16 * scale) {
          sparkAlong(ctx, x + barW / 2, bottom - 4 * scale, x + barW / 2, y + 4 * scale, t + ci * 0.2 + qi, '#ffffff', scale, 2);
        }

        ctx.restore();
      });

      // Company ticker label
      const labelP = seg(t, D, 0.2 + ci * 0.06, 0.2, easeOutCubic);
      if (labelP > 0) {
        ctx.save();
        ctx.globalAlpha = labelP;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        setFont(ctx, 700, 24 * scale);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText(row.ticker, groupX + groupW / 2, bottom + 32 * scale);

        // Annual total
        const annual = row.q.reduce((a, b) => a + b, 0);
        setFont(ctx, 600, 20 * scale);
        ctx.fillStyle = '#64748b';
        ctx.fillText('$' + annual + 'B', groupX + groupW / 2, bottom + 58 * scale);
        ctx.restore();
      }
    });

    // Quarter legend
    const legP = seg(t, D, 0.5, 0.2, easeOutCubic);
    if (legP > 0) {
      ctx.save();
      ctx.globalAlpha = legP;
      const legY = h * 0.86;
      quarters.forEach((q, i) => {
        const lx = w * 0.30 + i * 120 * scale;
        ctx.fillStyle = qColors[i];
        roundRect(ctx, lx, legY, 16 * scale, 16 * scale, 4 * scale);
        ctx.fill();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        setFont(ctx, 600, 22 * scale);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(q, lx + 24 * scale, legY + 8 * scale);
      });
      ctx.restore();
    }

    // Verdict
    const verdictP = seg(t, D, 0.75, 0.18, easeOutCubic);
    if (verdictP > 0) {
      ctx.save();
      ctx.globalAlpha = verdictP * pulse(t, 0.85, 0.88, 1);
      drawPill(ctx,
        `💸 MAG 7 COLLECTIVELY SPENDING $${grandTotal.toFixed(0)}B ON AI INFRASTRUCTURE`,
        w / 2, h * 0.94 + drift(t, 2 * scale, 0.6), {
          fontSize: 24 * scale, bg: withAlpha(accent, 0.14),
          color: accent, weight: 800, padX: 24 * scale, padY: 9 * scale
        });
      ctx.restore();
    }
  }
};
