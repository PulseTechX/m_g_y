/* ============================================
   documentary-batch5.js — Batch D5 (10 templates)
   LBO Capital Stack, DSCR Gauge, Revenue Treemap,
   Insider Dump Alert, FCF Burn Clock, Single Point Failure,
   Unit Economics Waterfall, Activist Siege, CapEx Gap,
   Merger Synergy Matrix
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawSheen, hash01
} from '../engine/renderer.js';

/* ==========================================================
   1. LBO CAPITAL STACK (DEAL STRUCTURE PIE)
   ========================================================== */
export const DealStructurePie = {
  id: 'deal-structure-pie',
  name: 'LBO Capital Stack',
  icon: '🏦',
  category: 'Corporate Intelligence',
  duration: 6,
  defaults: { sponsor: 30, senior: 40, junk: 30, accent: '#ef4444' },
  fields: [
    { key: 'sponsor', label: 'Sponsor Equity %', type: 'number' },
    { key: 'senior', label: 'Senior Debt %', type: 'number' },
    { key: 'junk', label: 'Junk/Mezz Debt %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'LBO CAPITAL STACK — LEVERAGE BOMB', accent, scale, t, D, 'center');
    
    const cx = w / 2, cy = h * 0.52;
    const R = Math.min(w, h) * 0.24;
    
    const total = Number(p.sponsor || 30) + Number(p.senior || 40) + Number(p.junk || 30);
    const slices = [
      { label: 'SPONSOR EQUITY', val: Number(p.sponsor || 30), color: '#22c55e' },
      { label: 'SENIOR DEBT', val: Number(p.senior || 40), color: '#f59e0b' },
      { label: 'JUNK / MEZZ', val: Number(p.junk || 30), color: '#ef4444' }
    ];
    
    let startAngle = -Math.PI / 2;
    const expP = seg(t, D, 0.4, 0.3, easeOutBack);
    
    slices.forEach((s, i) => {
      const sliceAngle = (s.val / total) * Math.PI * 2;
      const midAngle = startAngle + sliceAngle / 2;
      const explode = expP * 20 * scale;
      const ox = cx + Math.cos(midAngle) * explode;
      const oy = cy + Math.sin(midAngle) * explode;
      
      const dP = seg(t, D, 0.1 + i * 0.1, 0.3, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = dP;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.arc(ox, oy, R, startAngle, startAngle + sliceAngle * dP);
      ctx.closePath();
      ctx.fillStyle = withAlpha(s.color, 0.8);
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      
      if (dP >= 1) {
        const lx = ox + Math.cos(midAngle) * (R * 0.65);
        const ly = oy + Math.sin(midAngle) * (R * 0.65);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 900, 22 * scale);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(Math.round((s.val / total) * 100) + '%', lx, ly);
      }
      ctx.restore();
      startAngle += sliceAngle;
    });
    
    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      const leverage = ((total - Number(p.sponsor || 30)) / Math.max(Number(p.sponsor || 30), 1)).toFixed(1);
      drawPill(ctx, `⚠ ${leverage}x LEVERAGE — HIGH DEFAULT RISK`, cx, h * 0.90, {
        fontSize: 26 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 24 * scale, padY: 10 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   2. DEBT SERVICE COVERAGE GAUGE
   ========================================================== */
export const DSCRGauge = {
  id: 'debt-service-coverage-gauge',
  name: 'Debt Service Coverage Ratio',
  icon: '⚠️',
  category: 'Corporate Intelligence',
  duration: 6,
  defaults: { noi: 120, debt: 110, threshold: 1.25, accent: '#ef4444' },
  fields: [
    { key: 'noi', label: 'Net Operating Income ($M)', type: 'number' },
    { key: 'debt', label: 'Debt Service ($M)', type: 'number' },
    { key: 'threshold', label: 'Covenant Threshold (x)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'DSCR — DEBT SERVICE COVERAGE RATIO', accent, scale, t, D, 'center');
    
    const noi = Number(p.noi || 120);
    const debt = Math.max(Number(p.debt || 110), 1);
    const dscr = noi / debt;
    const thr = Number(p.threshold || 1.25);
    const breach = dscr < thr;
    
    const cx = w / 2, cy = h * 0.60;
    const R = Math.min(w, h) * 0.28;
    const startA = Math.PI * 0.8;
    const endA = Math.PI * 2.2;
    
    const zones = [
      { from: 0, to: 1.0, c: '#ef4444' },
      { from: 1.0, to: thr, c: '#f59e0b' },
      { from: thr, to: 2.5, c: '#22c55e' }
    ];
    
    const arcP = seg(t, D, 0.1, 0.3, easeOutCubic);
    zones.forEach(z => {
      ctx.save();
      ctx.globalAlpha = arcP * 0.3;
      ctx.beginPath();
      ctx.arc(cx, cy, R, startA + (endA - startA) * (z.from / 2.5), startA + (endA - startA) * (z.to / 2.5));
      ctx.strokeStyle = z.c;
      ctx.lineWidth = 40 * scale;
      ctx.stroke();
      ctx.restore();
    });
    
    const thA = startA + (endA - startA) * (thr / 2.5);
    ctx.save();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(thA) * (R - 30 * scale), cy + Math.sin(thA) * (R - 30 * scale));
    ctx.lineTo(cx + Math.cos(thA) * (R + 30 * scale), cy + Math.sin(thA) * (R + 30 * scale));
    ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    setFont(ctx, 800, 18 * scale); ctx.fillStyle = '#ffffff';
    ctx.fillText(`COVENANT ${thr}x`, cx + Math.cos(thA) * (R + 50 * scale), cy + Math.sin(thA) * (R + 50 * scale));
    ctx.restore();
    
    const nP = seg(t, D, 0.3, 0.5, easeOutBack);
    const clampedDSCR = clamp(dscr, 0, 2.5);
    const nA = startA + (endA - startA) * (clampedDSCR / 2.5) * nP;
    
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(nA);
    ctx.beginPath();
    ctx.moveTo(-16 * scale, 0); ctx.lineTo(0, -8 * scale); ctx.lineTo(R - 50 * scale, 0); ctx.lineTo(0, 8 * scale);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.rotate(-nA);
    ctx.beginPath(); ctx.arc(0, 0, 20 * scale, 0, Math.PI * 2);
    ctx.fillStyle = breach ? '#ef4444' : '#22c55e';
    ctx.fill();
    ctx.restore();
    
    const cP = seg(t, D, 0.4, 0.4, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    setFont(ctx, 900, 80 * scale);
    ctx.fillStyle = breach ? '#ef4444' : '#22c55e';
    ctx.shadowColor = breach ? '#ef4444' : '#22c55e';
    ctx.shadowBlur = 20 * scale;
    ctx.fillText((clampedDSCR * cP).toFixed(2) + 'x', cx, cy + 60 * scale);
    ctx.shadowBlur = 0;
    ctx.restore();
    
    const vP = seg(t, D, 0.75, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, breach ? '🚨 COVENANT BREACH — TECHNICAL DEFAULT' : '✓ CASH FLOW COVERS DEBT', cx, h * 0.92, {
        fontSize: 26 * scale, bg: withAlpha(breach ? '#ef4444' : '#22c55e', 0.16), color: breach ? '#ef4444' : '#22c55e',
        weight: 900, padX: 24 * scale, padY: 10 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   3. REVENUE MIX TREEMAP
   ========================================================== */
export const RevenueMixTreemap = {
  id: 'revenue-mix-treemap',
  name: 'Revenue Mix Treemap',
  icon: '🧮',
  category: 'Corporate Intelligence',
  duration: 6,
  defaults: { segments: 'Hardware | 70 | 20\nSoftware | 20 | 60\nServices | 10 | 20', accent: '#38bdf8' },
  fields: [
    { key: 'segments', label: 'Segments (Name | Year 1 % | Year 5 %)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'PIVOT TO SAAS — REVENUE MIX SHIFT', accent, scale, t, D, 'center');
    
    const rows = parseLines(p.segments).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { name: a[0] || 'SEG', y1: parseFloat(a[1]) || 0, y5: parseFloat(a[2]) || 0 };
    }).slice(0, 4);
    
    const colors = ['#38bdf8', '#a78bfa', '#22c55e', '#f59e0b'];
    const hover = drift(t, 3 * scale, 0.5);
    
    const leftX = w * 0.1;
    const rightX = w * 0.55;
    const treemapW = w * 0.35;
    const treemapH = h * 0.55;
    const startY = h * 0.25 + hover;
    
    const mP = seg(t, D, 0.3, 0.5, easeInOutCubic);
    
    const drawTreemap = (ox, data, timeFactor, appearP) => {
      let currentY = startY;
      data.forEach((row, i) => {
        const hSegment = (treemapH * (lerp(row.y1, row.y5, timeFactor) / 100));
        if (hSegment > 0) {
          ctx.save();
          popIn(ctx, appearP, 8 * scale);
          ctx.translate(ox + treemapW / 2, currentY + hSegment / 2);
          ctx.scale(slamScale(appearP), slamScale(appearP));
          ctx.translate(-(ox + treemapW / 2), -(currentY + hSegment / 2));
          roundRect(ctx, ox, currentY, treemapW, hSegment - 4 * scale, 6 * scale);
          ctx.fillStyle = withAlpha(colors[i % colors.length], 0.62 + 0.12 * pulse(t, 0.8 + i * 0.12));
          ctx.fill();
          ctx.strokeStyle = colors[i % colors.length];
          ctx.lineWidth = 2 * scale;
          ctx.stroke();
          drawSheen(ctx, ox, currentY, treemapW, Math.max(4, hSegment - 4 * scale), t + i * 0.18, 0.3);
          
          if (hSegment > 40 * scale) {
            const pct = lerp(row.y1, row.y5, timeFactor) + drift(t, 0.15, 1.4, i);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            setFont(ctx, 800, 20 * scale);
            ctx.fillStyle = '#ffffff';
            ctx.fillText(row.name, ox + treemapW / 2, currentY + hSegment / 2 - 12 * scale);
            setFont(ctx, 900, 24 * scale);
            ctx.fillText(pct.toFixed(1) + '%', ox + treemapW / 2, currentY + hSegment / 2 + 14 * scale);
          }
          ctx.restore();
        }
        currentY += hSegment;
      });
    };
    
    const y1P = seg(t, D, 0.1, 0.2, easeOutCubic);
    ctx.save(); ctx.globalAlpha = y1P;
    setFont(ctx, 800, 24 * scale); ctx.fillStyle = '#94a3b8'; ctx.textAlign = 'center';
    ctx.fillText('YEAR 1', leftX + treemapW / 2, startY - 20 * scale);
    ctx.fillText('YEAR 5', rightX + treemapW / 2, startY - 20 * scale);
    ctx.restore();
    
    drawTreemap(leftX, rows, 0, y1P);
    drawTreemap(rightX, rows, mP, Math.max(y1P, mP));

    for (let i = 0; i < 8; i++) {
      const u = (t * 0.32 + hash01(i * 6.8)) % 1;
      const px = lerp(leftX + treemapW, rightX, u);
      const py = h * 0.52 + drift(t, 10 * scale, 1.2, i);
      ctx.save();
      ctx.globalAlpha = y1P * (0.25 + 0.4 * pulse(t, 1.4, 0.4, 1));
      ctx.beginPath();
      ctx.arc(px, py, (1.8 + hash01(i + 3) * 2.2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }
    
    const aP = seg(t, D, 0.6, 0.2, easeOutBack);
    if (aP > 0) {
      ctx.save();
      ctx.globalAlpha = aP * pulse(t, 1.1, 0.75, 1);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(leftX + treemapW + 20 * scale, h * 0.52);
      ctx.lineTo(rightX - 20 * scale, h * 0.52);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(rightX - 40 * scale, h * 0.52 - 15 * scale);
      ctx.lineTo(rightX - 20 * scale, h * 0.52);
      ctx.lineTo(rightX - 40 * scale, h * 0.52 + 15 * scale);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }
    drawImpactRing(ctx, rightX + treemapW / 2, startY + treemapH * 0.35, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   4. INSIDER DUMP ALERT
   ========================================================== */
export const InsiderDumpAlert = {
  id: 'insider-dump-alert',
  name: 'Insider Dump Alert',
  icon: '📉',
  category: 'Corporate Intelligence',
  duration: 6,
  defaults: { exec: 'CEO SMITH', amount: 45, drop: 22, accent: '#ef4444' },
  fields: [
    { key: 'exec', label: 'Executive Name', type: 'text' },
    { key: 'amount', label: 'Shares Sold ($M)', type: 'number' },
    { key: 'drop', label: 'Subsequent Price Drop %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'INSIDER ACTIVITY — THE DUMP', accent, scale, t, D, 'center');
    
    const cx = w / 2, cy = h * 0.52;
    const gW = w * 0.7, gH = h * 0.4;
    const startX = cx - gW / 2, startY = cy - gH / 2;
    
    const dP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = dP;
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 2 * scale;
    for (let i = 0; i <= 4; i++) {
      ctx.beginPath();
      ctx.moveTo(startX, startY + (gH / 4) * i);
      ctx.lineTo(startX + gW, startY + (gH / 4) * i);
      ctx.stroke();
    }
    ctx.restore();
    
    const lineP = seg(t, D, 0.2, 0.4, easeInOutCubic);
    ctx.save();
    const dumpX = startX + gW * 0.6;
    const dumpY = startY + gH * 0.3;
    
    const points = [];
    for(let i=0; i<=100; i++) {
      const px = startX + (gW * i / 100);
      let py = startY + gH * 0.3 + Math.sin(i * 0.2) * 20 * scale;
      if (px > dumpX) {
        const dropFactor = (px - dumpX) / (gW * 0.4);
        py += dropFactor * gH * 0.6;
      }
      points.push({x: px, y: py});
    }
    
    const drawLimit = Math.floor(points.length * lineP);
    if (drawLimit > 1) {
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for(let i=1; i<drawLimit; i++) ctx.lineTo(points[i].x, points[i].y);
      ctx.strokeStyle = lineP < 0.6 ? '#22c55e' : accent;
      ctx.lineWidth = 4 * scale;
      ctx.stroke();
    }
    ctx.restore();
    
    const markerP = seg(t, D, 0.55, 0.2, easeOutBack);
    if (markerP > 0) {
      ctx.save();
      ctx.globalAlpha = markerP;
      ctx.beginPath();
      ctx.arc(dumpX, dumpY, 12 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ef4444';
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 20 * scale;
      ctx.fill();
      ctx.shadowBlur = 0;
      
      drawPill(ctx, `🚨 ${p.exec || 'CEO'} DUMPS $${Number(p.amount || 0)}M`, dumpX, dumpY - 40 * scale, {
        fontSize: 20 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      
      drawPill(ctx, `📉 STOCK -${Number(p.drop || 0)}%`, startX + gW * 0.85, startY + gH * 0.8, {
        fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
        weight: 900, padX: 20 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   5. FREE CASH FLOW BURN CLOCK
   ========================================================== */
export const FCFClock = {
  id: 'free-cash-flow-burn-clock',
  name: 'Free Cash Flow Burn Clock',
  icon: '⏳',
  category: 'Corporate Intelligence',
  duration: 6,
  defaults: { cash: 120, burn: 10, accent: '#f59e0b' },
  fields: [
    { key: 'cash', label: 'Cash on Hand ($M)', type: 'number' },
    { key: 'burn', label: 'Monthly Burn ($M)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'RUNWAY COUNTDOWN — CASH BURN', accent, scale, t, D, 'center');
    
    const cash = Number(p.cash || 120);
    const burn = Math.max(Number(p.burn || 10), 0.1);
    const months = cash / burn;
    const critical = months < 12;
    
    const cx = w / 2, cy = h * 0.52;
    const R = Math.min(w, h) * 0.24;
    
    const cP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cP;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 12 * scale;
    ctx.stroke();
    
    for(let i=0; i<12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (R - 20 * scale), cy + Math.sin(a) * (R - 20 * scale));
      ctx.lineTo(cx + Math.cos(a) * (R + 10 * scale), cy + Math.sin(a) * (R + 10 * scale));
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
    }
    ctx.restore();
    
    const spinP = seg(t, D, 0.3, 0.6, easeOutExpo);
    const currentMonths = months * spinP;
    const sweepAngle = (clamp(currentMonths, 0, 24) / 24) * Math.PI * 2; 
    
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R - 10 * scale, -Math.PI / 2, -Math.PI / 2 + sweepAngle);
    ctx.closePath();
    ctx.fillStyle = withAlpha(critical ? '#ef4444' : accent, 0.4);
    ctx.fill();
    ctx.restore();
    
    const numP = seg(t, D, 0.4, 0.4, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    setFont(ctx, 900, 80 * scale);
    ctx.fillStyle = critical ? '#ef4444' : accent;
    ctx.shadowColor = critical ? '#ef4444' : accent;
    ctx.shadowBlur = 20 * scale;
    ctx.fillText(Math.round(currentMonths), cx, cy - 10 * scale);
    ctx.shadowBlur = 0;
    setFont(ctx, 800, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('MONTHS RUNWAY', cx, cy + 50 * scale);
    ctx.restore();
    
    const vP = seg(t, D, 0.8, 0.15, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, critical ? '🚨 ZERO-CASH EVENT IMMINENT' : '💰 SUFFICIENT RUNWAY', cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(critical ? '#ef4444' : accent, 0.16), color: critical ? '#ef4444' : accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   6. SUPPLY CHAIN SINGLE POINT FAILURE
   ========================================================== */
export const SinglePointFailure = {
  id: 'supply-chain-single-point-failure',
  name: 'Supply Chain Chokepoint',
  icon: '⛓️',
  category: 'Corporate Intelligence',
  duration: 6,
  defaults: { chokepoint: 'TSMC 3nm', products: 'APPLE | NVIDIA | AMD | QUALCOMM', accent: '#ef4444' },
  fields: [
    { key: 'chokepoint', label: 'Chokepoint Node', type: 'text' },
    { key: 'products', label: 'Downstream Products (| separated)', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SINGLE POINT OF FAILURE — THE CHOKEPOINT', accent, scale, t, D, 'center');
    
    const hover = drift(t, 3 * scale, 0.5);
    const cx = w * 0.3, cy = h * 0.52 + hover;
    const R = Math.min(w, h) * 0.12 * pulse(t, 0.85, 0.97, 1.04);
    
    const products = (p.products || '').split('|').map(s => s.trim()).slice(0, 5);
    
    const nP = seg(t, D, 0.1, 0.3, easeOutBack);
    ctx.save();
    popIn(ctx, nP, 12 * scale);
    ctx.translate(cx, cy);
    ctx.scale(slamScale(nP), slamScale(nP));
    ctx.translate(-cx, -cy);
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.16 + 0.1 * pulse(t, 1.2));
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4 * scale;
    ctx.stroke();
    drawSheen(ctx, cx - R, cy - R, R * 2, R * 2, t, 0.36);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    setFont(ctx, 900, 24 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.chokepoint || 'CHOKEPOINT', cx, cy);
    ctx.restore();
    
    const failP = seg(t, D, 0.5, 0.3, easeOutCubic);
    
    products.forEach((prod, i) => {
      const startX = cx + R;
      const startY = cy;
      const endX = w * 0.75;
      const endY = h * (0.25 + i * 0.12) + hover * 0.3;
      
      const lP = seg(t, D, 0.2 + i * 0.05, 0.3, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = lP;
      ctx.strokeStyle = failP > 0 ? withAlpha('#ef4444', 0.6) : withAlpha('#22c55e', 0.6);
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      
      const nPart = failP > 0 ? 3 : 5;
      for (let k = 0; k < nPart; k++) {
        const u = (t * 0.45 + hash01(i * 9 + k) * 0.3 + k * 0.18) % 1;
        const px = lerp(startX, endX, u);
        const py = lerp(startY, endY, u);
        ctx.beginPath(); ctx.arc(px, py, (3 + hash01(k + 2) * 2.5) * scale, 0, Math.PI * 2);
        ctx.fillStyle = failP > 0 ? withAlpha('#ef4444', 0.7 * (1 - u)) : '#22c55e';
        ctx.fill();
      }
      if (failP > 0) {
        const crossX = lerp(startX, endX, 0.4);
        const crossY = lerp(startY, endY, 0.4);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 4 * scale;
        ctx.beginPath();
        ctx.moveTo(crossX - 10 * scale, crossY - 10 * scale);
        ctx.lineTo(crossX + 10 * scale, crossY + 10 * scale);
        ctx.moveTo(crossX + 10 * scale, crossY - 10 * scale);
        ctx.lineTo(crossX - 10 * scale, crossY + 10 * scale);
        ctx.stroke();
      }
      
      ctx.beginPath(); ctx.arc(endX, endY, 24 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15,23,42,0.9)'; ctx.fill();
      ctx.strokeStyle = failP > 0 ? '#ef4444' : '#22c55e';
      ctx.lineWidth = 2 * scale; ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      setFont(ctx, 800, 14 * scale); ctx.fillStyle = '#ffffff';
      ctx.fillText(truncate(prod, 10), endX, endY);
      ctx.restore();
    });
    
    if (failP > 0) {
      ctx.save();
      ctx.globalAlpha = failP;
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 6 * scale;
      ctx.beginPath();
      ctx.moveTo(cx - R * 1.2, cy - R * 1.2);
      ctx.lineTo(cx + R * 1.2, cy + R * 1.2);
      ctx.stroke();
      ctx.restore();
    }
    drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.75, 1);
      drawPill(ctx, '💥 CHOKEPOINT OFFLINE — GLOBAL HALT', w / 2, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   7. UNIT ECONOMICS WATERFALL
   ========================================================== */
export const UnitEconomicsBreakdown = {
  id: 'unit-economics-breakdown',
  name: 'Unit Economics Waterfall',
  icon: '📊',
  category: 'Corporate Intelligence',
  duration: 6,
  defaults: { revenue: 100, cogs: 40, cac: 35, overhead: 15, accent: '#22c55e' },
  fields: [
    { key: 'revenue', label: 'Gross Revenue ($)', type: 'number' },
    { key: 'cogs', label: 'COGS %', type: 'number' },
    { key: 'cac', label: 'CAC (Marketing) %', type: 'number' },
    { key: 'overhead', label: 'Overhead %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'UNIT ECONOMICS — THE MARGIN SQUEEZE', accent, scale, t, D, 'center');
    
    const rev = Number(p.revenue || 100);
    const cogs = rev * (Number(p.cogs || 40) / 100);
    const cac = rev * (Number(p.cac || 35) / 100);
    const oh = rev * (Number(p.overhead || 15) / 100);
    const profit = rev - cogs - cac - oh;
    const hover = drift(t, 3 * scale, 0.5);
    
    const steps = [
      { label: 'REVENUE', val: rev, color: '#38bdf8' },
      { label: 'COGS', val: -cogs, color: '#ef4444' },
      { label: 'CAC', val: -cac, color: '#f59e0b' },
      { label: 'OVERHEAD', val: -oh, color: '#a78bfa' },
      { label: 'NET MARGIN', val: profit, color: profit >= 0 ? '#22c55e' : '#ef4444' }
    ];
    
    const startX = w * 0.1, endX = w * 0.9;
    const startY = h * 0.25 + hover, endY = h * 0.75 + hover;
    const maxH = endY - startY;
    const colW = (endX - startX) / steps.length;
    
    let currentVal = 0;
    let lastX = startX, lastTop = startY;
    
    steps.forEach((step, i) => {
      const bP = seg(t, D, 0.1 + i * 0.12, 0.3, easeOutCubic);
      if (bP <= 0) return;
      
      const prevVal = currentVal;
      currentVal += step.val;
      
      const x = startX + i * colW + colW * 0.2;
      const bw = colW * 0.6;
      
      const y1 = startY + maxH * (1 - prevVal / rev);
      const y2 = startY + maxH * (1 - currentVal / rev);
      
      const top = Math.min(y1, y2);
      const height = Math.abs(y2 - y1) * bP;
      lastX = x + bw / 2;
      lastTop = top;
      
      ctx.save();
      popIn(ctx, bP, 10 * scale);
      ctx.translate(x + bw / 2, top + height / 2);
      ctx.scale(slamScale(bP), slamScale(bP));
      ctx.translate(-(x + bw / 2), -(top + height / 2));
      roundRect(ctx, x, top, bw, height, 6 * scale);
      ctx.fillStyle = withAlpha(step.color, 0.62 + 0.12 * pulse(t, 0.85 + i * 0.1));
      ctx.fill();
      ctx.strokeStyle = step.color;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      drawSheen(ctx, x, top, bw, Math.max(4, height), t + i * 0.15, 0.32);
      
      if (i > 0 && i < steps.length - 1) {
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.setLineDash([4 * scale, 4 * scale]);
        ctx.beginPath();
        ctx.moveTo(x + bw, top);
        ctx.lineTo(x + colW * 0.2, top);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      for (let k = 0; k < 3; k++) {
        const u = (t * 0.4 + hash01(i * 8 + k)) % 1;
        ctx.beginPath();
        ctx.arc(x + hash01(k + 3) * bw, top + u * height, (1.6 + hash01(k + 5) * 2) * scale, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha('#ffffff', 0.28 + 0.3 * pulse(t, 1.5, 0.4, 1));
        ctx.fill();
      }
      
      const tickVal = Math.abs(step.val) + drift(t, 0.35, 1.5, i);
      ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 18 * scale); ctx.fillStyle = step.color;
      ctx.fillText(step.label, x + bw / 2, top - 10 * scale);
      ctx.fillText('$' + formatNumber(tickVal, '', '', 0), x + bw / 2, top + height + 24 * scale);
      ctx.restore();
    });

    drawImpactRing(ctx, lastX, lastTop, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    
    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.75, 1);
      const marginPct = ((profit / rev) * 100 + drift(t, 0.12, 1.4)).toFixed(1);
      drawPill(ctx, `💰 NET MARGIN: ${marginPct}% ${profit < 0 ? '(UNPROFITABLE)' : ''}`, w / 2, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(profit >= 0 ? '#22c55e' : '#ef4444', 0.16), color: profit >= 0 ? '#22c55e' : '#ef4444',
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   8. ACTIVIST INVESTOR SIEGE
   ========================================================== */
export const ActivistSiege = {
  id: 'activist-investor-siege',
  name: 'Activist Investor Siege',
  icon: '🏰',
  category: 'Corporate Intelligence',
  duration: 6,
  defaults: { activist: 'ELLIOTT MGMT', stake: 7.5, demand: 'SPIN-OFF DIVISION', accent: '#ef4444' },
  fields: [
    { key: 'activist', label: 'Activist Fund', type: 'text' },
    { key: 'stake', label: 'Stake Accumulated %', type: 'number' },
    { key: 'demand', label: 'Key Demand', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'ACTIVIST SIEGE — BOARDROOM BATTLE', accent, scale, t, D, 'center');
    
    const cx = w / 2, cy = h * 0.52;
    const fortR = Math.min(w, h) * 0.2;
    
    const fP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = fP;
    ctx.beginPath();
    ctx.arc(cx, cy, fortR, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56,189,248,0.15)';
    ctx.fill();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 6 * scale;
    ctx.stroke();
    
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    setFont(ctx, 400, 60 * scale); ctx.fillStyle = '#ffffff';
    ctx.fillText('🏛️', cx, cy);
    setFont(ctx, 800, 22 * scale);
    ctx.fillText('BOARD OF DIRECTORS', cx, cy + fortR + 30 * scale);
    ctx.restore();
    
    const attackers = 8;
    for (let i = 0; i < attackers; i++) {
      const ang = (i / attackers) * Math.PI * 2;
      const dist = fortR + 80 * scale + Math.sin(t * 2 + i) * 10 * scale;
      const ax = cx + Math.cos(ang) * dist;
      const ay = cy + Math.sin(ang) * dist;
      
      const aP = seg(t, D, 0.2 + i * 0.05, 0.3, easeOutBack);
      ctx.save();
      ctx.globalAlpha = aP;
      ctx.beginPath();
      ctx.arc(ax, ay, 20 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.8);
      ctx.fill();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      setFont(ctx, 900, 14 * scale); ctx.fillStyle = '#ffffff';
      ctx.fillText('$', ax, ay);
      ctx.restore();
    }
    
    const ramP = seg(t, D, 0.5, 0.3, easeInOutCubic);
    if (ramP > 0) {
      const ramDist = fortR + 80 * scale - (ramP * 70 * scale);
      const ramX = cx + ramDist;
      const ramY = cy;
      
      ctx.save();
      ctx.translate(ramX, ramY);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(0, -10 * scale, 60 * scale, 20 * scale);
      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.moveTo(-20 * scale, -15 * scale);
      ctx.lineTo(0, 0);
      ctx.lineTo(-20 * scale, 15 * scale);
      ctx.fill();
      ctx.restore();
      
      if (ramP >= 0.95) {
        ctx.save();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 8 * scale;
        ctx.beginPath();
        ctx.moveTo(cx + fortR - 20 * scale, cy - 40 * scale);
        ctx.lineTo(cx + fortR + 20 * scale, cy + 40 * scale);
        ctx.stroke();
        ctx.restore();
      }
    }
    
    const vP = seg(t, D, 0.75, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `🚩 ${p.activist || 'ACTIVIST'} TAKES ${Number(p.stake || 0)}% STAKE`, cx, h * 0.20, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      drawPill(ctx, `⚔️ DEMAND: ${p.demand || 'RESTRUCTURING'}`, cx, h * 0.90, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   9. CAPEX VS DEPRECIATION GAP
   ========================================================== */
export const CapExGap = {
  id: 'capex-vs-depreciation-gap',
  name: 'CapEx vs Depreciation Gap',
  icon: '🏗️',
  category: 'Corporate Intelligence',
  duration: 6,
  defaults: { capexGrowth: 45, deprBase: 10, accent: '#ef4444' },
  fields: [
    { key: 'capexGrowth', label: 'CapEx Growth %', type: 'number' },
    { key: 'deprBase', label: 'Depreciation Base ($B)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'CAPEX EXPLOSION — THE CASH DRAIN', accent, scale, t, D, 'center');
    
    const hover = drift(t, 3 * scale, 0.45);
    const cx = w / 2, cy = h * 0.52 + hover;
    const gW = w * 0.7, gH = h * 0.4;
    const startX = cx - gW / 2, startY = cy - gH / 2;
    
    const dP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    popIn(ctx, dP, 10 * scale);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 2 * scale;
    for (let i = 0; i <= 4; i++) {
      ctx.beginPath();
      ctx.moveTo(startX, startY + (gH / 4) * i);
      ctx.lineTo(startX + gW, startY + (gH / 4) * i);
      ctx.stroke();
    }
    ctx.restore();
    
    const lineP = seg(t, D, 0.2, 0.5, easeInOutCubic);
    
    const capexGrowth = Number(p.capexGrowth || 45) / 100;
    
    const pointsC = [];
    const pointsD = [];
    const steps = 50;
    
    for (let i = 0; i <= steps; i++) {
      const x = startX + (gW * i / steps);
      const tFactor = i / steps;
      
      const capexY = startY + gH - (gH * Math.pow(1 + capexGrowth, tFactor * 2) / Math.pow(1 + capexGrowth, 2));
      const deprY = startY + gH - (gH * 0.3);
      
      pointsC.push({x, y: capexY});
      pointsD.push({x, y: deprY});
    }
    
    const drawLimit = Math.max(2, Math.floor(pointsC.length * lineP));
    
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pointsC[0].x, pointsC[0].y);
    for (let i = 1; i < drawLimit; i++) ctx.lineTo(pointsC[i].x, pointsC[i].y);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 4 * scale;
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(pointsD[0].x, pointsD[0].y);
    for (let i = 1; i < drawLimit; i++) ctx.lineTo(pointsD[i].x, pointsD[i].y);
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 4 * scale;
    ctx.stroke();
    
    if (drawLimit > 10) {
      ctx.beginPath();
      ctx.moveTo(pointsC[drawLimit - 1].x, pointsC[drawLimit - 1].y);
      for (let i = drawLimit - 1; i >= 0; i--) ctx.lineTo(pointsD[i].x, pointsD[i].y);
      ctx.closePath();
      ctx.fillStyle = withAlpha(accent, 0.16 + 0.08 * pulse(t, 0.9));
      ctx.fill();
      const gapBox = { x: pointsC[0].x, y: Math.min(pointsC[drawLimit - 1].y, pointsD[drawLimit - 1].y), w: pointsC[drawLimit - 1].x - pointsC[0].x, h: Math.abs(pointsD[drawLimit - 1].y - pointsC[drawLimit - 1].y) };
      drawSheen(ctx, gapBox.x, gapBox.y, Math.max(4, gapBox.w), Math.max(4, gapBox.h), t, 0.3);
    }
    ctx.restore();

    for (let k = 0; k < 8; k++) {
      const u = (t * 0.28 + hash01(k * 7.3)) % 1;
      const idx = Math.min(drawLimit - 1, Math.floor(u * (drawLimit - 1)));
      const px = pointsC[idx].x;
      const py = lerp(pointsC[idx].y, pointsD[idx].y, hash01(k + 4));
      ctx.save();
      ctx.globalAlpha = dP * (0.25 + 0.4 * pulse(t, 1.4, 0.4, 1));
      ctx.beginPath();
      ctx.arc(px, py, (1.8 + hash01(k + 2) * 2.2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }
    
    const lP = seg(t, D, 0.6, 0.2, easeOutBack);
    if (lP > 0) {
      const capTick = Number(p.capexGrowth || 45) + drift(t, 0.4, 1.5);
      ctx.save();
      popIn(ctx, lP, 8 * scale);
      ctx.translate(startX + gW * 0.8, pointsC[drawLimit - 1].y - 30 * scale);
      ctx.scale(slamScale(lP), slamScale(lP));
      ctx.translate(-(startX + gW * 0.8), -(pointsC[drawLimit - 1].y - 30 * scale));
      drawPill(ctx, `🏗️ CAPEX +${capTick.toFixed(1)}%`, startX + gW * 0.8, pointsC[drawLimit - 1].y - 30 * scale, {
        fontSize: 18 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
        weight: 900, padX: 12 * scale, padY: 6 * scale
      });
      drawPill(ctx, '📉 DEPRECIATION', startX + gW * 0.8, pointsD[drawLimit - 1].y + 30 * scale, {
        fontSize: 18 * scale, bg: withAlpha('#22c55e', 0.16), color: '#22c55e',
        weight: 900, padX: 12 * scale, padY: 6 * scale
      });
      ctx.restore();
    }

    const tip = pointsC[drawLimit - 1];
    drawImpactRing(ctx, tip.x, tip.y, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    
    const vP = seg(t, D, 0.8, 0.15, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.05, 0.78, 1);
      drawPill(ctx, '⚠ CASH CONSUMPTION OUTPACING ACCOUNTING WRITE-DOWNS', cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   10. MERGER SYNERGY MATRIX
   ========================================================== */
export const MergerSynergyMatrix = {
  id: 'merger-synergy-matrix',
  name: 'Merger Synergy Matrix',
  icon: '🤝',
  category: 'Corporate Intelligence',
  duration: 6,
  defaults: { companyA: 'COMPANY A', companyB: 'COMPANY B', headcount: 20, realEstate: 30, accent: '#22c55e' },
  fields: [
    { key: 'companyA', label: 'Company A', type: 'text' },
    { key: 'companyB', label: 'Company B', type: 'text' },
    { key: 'headcount', label: 'Headcount Cut %', type: 'number' },
    { key: 'realEstate', label: 'Real Estate Cut %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'M&A SYNERGIES — THE COST CHOP', accent, scale, t, D, 'center');
    
    const hover = drift(t, 3 * scale, 0.5);
    const cx = w / 2, cy = h * 0.52 + hover;
    const R = Math.min(w, h) * 0.18;
    
    const mergeP = seg(t, D, 0.2, 0.4, easeInOutCubic);
    const dist = lerp(R * 1.5, R * 0.6, mergeP);
    
    const ax = cx - dist;
    const bx = cx + dist;
    
    const cP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    popIn(ctx, cP, 16 * scale);
    ctx.translate(cx, cy);
    ctx.scale(slamScale(cP), slamScale(cP));
    ctx.translate(-cx, -cy);
    
    ctx.beginPath();
    ctx.arc(ax, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha('#38bdf8', 0.24 + 0.1 * pulse(t, 0.9));
    ctx.fill();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4 * scale;
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(bx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha('#a78bfa', 0.24 + 0.1 * pulse(t, 1.05));
    ctx.fill();
    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 4 * scale;
    ctx.stroke();
    drawSheen(ctx, ax - R, cy - R, dist * 2 + R * 2, R * 2, t, 0.28);
    
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    setFont(ctx, 800, 20 * scale); ctx.fillStyle = '#ffffff';
    ctx.fillText(p.companyA || 'COMPANY A', ax - R * 0.28, cy - R * 0.42);
    ctx.fillText(p.companyB || 'COMPANY B', bx + R * 0.28, cy - R * 0.42);
    ctx.restore();

    for (let i = 0; i < 8; i++) {
      const u = (t * 0.3 + hash01(i * 5.9)) % 1;
      const px = lerp(ax, bx, u) + drift(t, 6 * scale, 1.2, i);
      const py = cy + Math.sin(u * Math.PI) * -18 * scale;
      ctx.save();
      ctx.globalAlpha = cP * (0.25 + 0.4 * pulse(t, 1.4, 0.4, 1));
      ctx.beginPath();
      ctx.arc(px, py, (1.8 + hash01(i + 3) * 2.2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }
    
    if (mergeP > 0.5) {
      const overlapP = seg(t, D, 0.5, 0.3, easeOutBack);
      ctx.save();
      ctx.globalAlpha = overlapP;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.7 * pulse(t, 0.9, 0.96, 1.04), 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.55 + 0.12 * pulse(t, 1.2));
      ctx.fill();
      
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      setFont(ctx, 900, 28 * scale); ctx.fillStyle = '#ffffff';
      ctx.fillText('SYNERGIES', cx, cy);
      ctx.restore();
      
      const cutP = seg(t, D, 0.65, 0.2, easeOutBack);
      if (cutP > 0) {
        ctx.save();
        ctx.globalAlpha = cutP * pulse(t, 1.05, 0.8, 1);
        const hc = Number(p.headcount || 20) + drift(t, 0.25, 1.5);
        const re = Number(p.realEstate || 30) + drift(t, 0.25, 1.3, 1);
        const cuts = [
          { label: `👥 HEADCOUNT -${hc.toFixed(1)}%`, y: cy + R + 40 * scale },
          { label: `🏢 REAL ESTATE -${re.toFixed(1)}%`, y: cy + R + 90 * scale }
        ];
        
        cuts.forEach(cut => {
          drawPill(ctx, cut.label, cx, cut.y, {
            fontSize: 22 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
            weight: 900, padX: 20 * scale, padY: 8 * scale
          });
        });
        ctx.restore();
      }
    }

    drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    
    const vP = seg(t, D, 0.85, 0.1, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.05, 0.78, 1);
      drawPill(ctx, '✂️ REDUNDANCIES ELIMINATED — MARGINS EXPAND', cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};
