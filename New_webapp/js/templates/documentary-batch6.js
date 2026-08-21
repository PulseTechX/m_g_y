/* ============================================
   documentary-batch6.js — Batch D6 (10 templates)
   Historical Parallel, Crisis Phase Stepper,
   Event Ripple Chronometer, Market Regime Matrix,
   Yield Curve Reversion, Liquidation Cascade,
   Policy Lag Ruler, Bubble Anatomy Curve,
   + BONUS: Causality Domino Chain, Iceberg Risk
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawSheen, hash01
} from '../engine/renderer.js';

/* ==========================================================
   1. HISTORICAL PARALLEL SPLIT
   ========================================================== */
export const HistoricalParallelSplit = {
  id: 'historical-parallel-split',
  name: 'Historical Parallel Split',
  icon: '🪞',
  category: 'Crisis Anatomy',
  duration: 6,
  defaults: {
    todayLabel: 'TODAY (2026)',
    historyLabel: 'HISTORY (2008)',
    metrics: 'Bank Stress Index | 7.2 | 8.1\nYield Curve Inversion | -42bps | -51bps\nVIX Spike | +180% | +210%',
    similarity: 87,
    accent: '#f59e0b'
  },
  fields: [
    { key: 'todayLabel', label: 'Today Label', type: 'text' },
    { key: 'historyLabel', label: 'History Label', type: 'text' },
    { key: 'metrics', label: 'Rows (Metric | Today | History)', type: 'textarea' },
    { key: 'similarity', label: 'Similarity Score %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'HISTORICAL ECHO — THEN VS NOW', accent, scale, t, D, 'center');

    const rows = parseLines(p.metrics).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { m: a[0] || '', today: a[1] || '', hist: a[2] || '' };
    }).slice(0, 4);

    const hover = drift(t, 3 * scale, 0.5);
    const cardW = w * 0.36;
    const cardH = h * 0.52;
    const leftX = w * 0.5 - cardW - 20 * scale;
    const rightX = w * 0.5 + 20 * scale;
    const topY = h * 0.24 + hover;

    // Left card (Today)
    const lP = seg(t, D, 0.08, 0.25, easeOutCubic);
    ctx.save();
    popIn(ctx, lP, 14 * scale);
    ctx.translate(leftX + cardW / 2, topY + cardH / 2);
    ctx.scale(slamScale(lP), slamScale(lP));
    ctx.translate(-(leftX + cardW / 2), -(topY + cardH / 2));
    roundRect(ctx, leftX, topY, cardW, cardH, 12 * scale);
    ctx.fillStyle = 'rgba(15,23,42,0.8)';
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3 * scale;
    ctx.stroke();
    drawSheen(ctx, leftX, topY, cardW, cardH, t, 0.3);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 26 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(p.todayLabel || 'TODAY', leftX + cardW / 2, topY + 34 * scale);

    rows.forEach((r, i) => {
      const ry = topY + 80 * scale + i * 72 * scale;
      setFont(ctx, 700, 17 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.textAlign = 'left';
      ctx.fillText(truncate(r.m, 22), leftX + 24 * scale, ry);
      setFont(ctx, 900, 26 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(r.today, leftX + 24 * scale, ry + 32 * scale);
    });
    ctx.restore();

    // Right card (History)
    const rP = seg(t, D, 0.18, 0.25, easeOutCubic);
    ctx.save();
    popIn(ctx, rP, 14 * scale);
    ctx.translate(rightX + cardW / 2, topY + cardH / 2);
    ctx.scale(slamScale(rP), slamScale(rP));
    ctx.translate(-(rightX + cardW / 2), -(topY + cardH / 2));
    roundRect(ctx, rightX, topY, cardW, cardH, 12 * scale);
    ctx.fillStyle = 'rgba(15,23,42,0.8)';
    ctx.fill();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3 * scale;
    ctx.stroke();
    drawSheen(ctx, rightX, topY, cardW, cardH, t + 0.4, 0.3);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 26 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText(p.historyLabel || 'HISTORY', rightX + cardW / 2, topY + 34 * scale);

    rows.forEach((r, i) => {
      const ry = topY + 80 * scale + i * 72 * scale;
      setFont(ctx, 700, 17 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.textAlign = 'left';
      ctx.fillText(truncate(r.m, 22), rightX + 24 * scale, ry);
      setFont(ctx, 900, 26 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(r.hist, rightX + 24 * scale, ry + 32 * scale);
    });
    ctx.restore();

    for (let i = 0; i < 8; i++) {
      const u = (t * 0.3 + hash01(i * 6.1)) % 1;
      const px = lerp(leftX + cardW, rightX, u);
      const py = topY + 80 * scale + (i % 4) * 72 * scale + drift(t, 4 * scale, 1.2, i);
      ctx.save();
      ctx.globalAlpha = lP * (0.2 + 0.4 * pulse(t, 1.4, 0.4, 1));
      ctx.beginPath();
      ctx.arc(px, py, (1.6 + hash01(i + 3) * 2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    // Center VS divider
    const vP = seg(t, D, 0.35, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.8, 1);
      ctx.beginPath();
      ctx.arc(w / 2, topY + cardH / 2, 32 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('VS', w / 2, topY + cardH / 2);
      ctx.restore();
    }

    // Similarity meter
    const sP = seg(t, D, 0.55, 0.35, easeOutExpo);
    if (sP > 0) {
      const sim = clamp(Number(p.similarity || 87), 0, 100);
      const meterW = w * 0.4;
      const meterX = w / 2 - meterW / 2;
      const meterY = h * 0.86;
      const simTick = sim * sP + drift(t, 0.35, 1.5);

      ctx.save();
      ctx.globalAlpha = sP;
      roundRect(ctx, meterX, meterY - 8 * scale, meterW, 16 * scale, 8 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fill();

      const fillW = meterW * (sim / 100) * sP;
      const grad = ctx.createLinearGradient(meterX, 0, meterX + meterW, 0);
      grad.addColorStop(0, '#22c55e');
      grad.addColorStop(0.6, '#f59e0b');
      grad.addColorStop(1, '#ef4444');
      roundRect(ctx, meterX, meterY - 8 * scale, fillW, 16 * scale, 8 * scale);
      ctx.fillStyle = grad;
      ctx.fill();
      drawSheen(ctx, meterX, meterY - 8 * scale, meterW, 16 * scale, t, 0.45);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 32 * scale);
      ctx.fillStyle = sim > 75 ? '#ef4444' : '#f59e0b';
      ctx.fillText(simTick.toFixed(1) + '% PARALLEL', w / 2, meterY - 24 * scale);
      ctx.restore();
    }
    drawImpactRing(ctx, w / 2, topY + cardH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   2. CRISIS PHASE STEPPER
   ========================================================== */
export const CrisisPhaseStepper = {
  id: 'crisis-phase-stepper',
  name: 'Crisis Phase Stepper',
  icon: '🔥',
  category: 'Crisis Anatomy',
  duration: 6,
  defaults: {
    phases: 'CATALYST\nILLIQUIDITY\nCONTAGION\nBAILIUT',
    currentPhase: 3,
    accent: '#ef4444'
  },
  fields: [
    { key: 'phases', label: 'Phases (4 lines)', type: 'textarea' },
    { key: 'currentPhase', label: 'Current Phase (1-4)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'ANATOMY OF A FINANCIAL CRISIS', accent, scale, t, D, 'center');

    const phases = parseLines(p.phases).slice(0, 4);
    while (phases.length < 4) phases.push('PHASE');
    const current = clamp(Math.round(Number(p.currentPhase || 3)), 1, 4);

    const hover = drift(t, 3 * scale, 0.5);
    const startX = w * 0.12;
    const endX = w * 0.88;
    const y = h * 0.50 + hover;
    const stepW = (endX - startX) / 3;

    // Connector line
    const lineP = seg(t, D, 0.1, 0.4, easeInOutCubic);
    ctx.save();
    popIn(ctx, lineP, 8 * scale);
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(startX, y);
    ctx.lineTo(startX + (endX - startX) * lineP, y);
    ctx.stroke();
    ctx.restore();

    for (let k = 0; k < 7; k++) {
      const u = (t * 0.32 + hash01(k * 4.8)) % 1;
      const px = startX + u * (endX - startX) * lineP;
      ctx.save();
      ctx.globalAlpha = lineP * (0.25 + 0.4 * pulse(t, 1.5, 0.4, 1));
      ctx.beginPath();
      ctx.arc(px, y + drift(t, 4 * scale, 1.3, k), (1.8 + hash01(k + 2) * 2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    let focalX = startX, focalY = y;
    phases.forEach((phase, i) => {
      const x = startX + i * stepW;
      const delay = 0.15 + i * 0.12;
      const nP = seg(t, D, delay, 0.25, easeOutBack);
      if (nP <= 0) return;

      const isActive = i < current;
      const isCurrent = i === current - 1;
      const nodeR = (isCurrent ? 36 * scale : 28 * scale) * (isCurrent ? pulse(t, 1.1, 0.96, 1.05) : 1);
      if (isCurrent) { focalX = x; focalY = y; }

      ctx.save();
      popIn(ctx, nP, 10 * scale);
      ctx.translate(x, y);
      ctx.scale(slamScale(nP), slamScale(nP));
      ctx.translate(-x, -y);

      // Pulse ring for current phase
      if (isCurrent) {
        const ringU = (t * 1.5) % 1;
        ctx.beginPath();
        ctx.arc(x, y, nodeR + ringU * 24 * scale, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(accent, (1 - ringU) * 0.6);
        ctx.lineWidth = 3 * scale;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(x, y, nodeR, 0, Math.PI * 2);
      ctx.fillStyle = isActive ? withAlpha(accent, 0.8) : 'rgba(255,255,255,0.08)';
      ctx.fill();
      ctx.strokeStyle = isActive ? accent : 'rgba(255,255,255,0.2)';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      if (isCurrent) drawSheen(ctx, x - nodeR, y - nodeR, nodeR * 2, nodeR * 2, t, 0.4);

      // Phase number
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 28 * scale);
      ctx.fillStyle = isActive ? '#ffffff' : '#64748b';
      ctx.fillText(i + 1, x, y);

      // Phase label
      setFont(ctx, 800, 20 * scale);
      ctx.fillStyle = isActive ? '#ffffff' : '#64748b';
      ctx.fillText(truncate(phase, 14), x, y + 64 * scale);

      // Status icon
      if (i < current - 1) {
        setFont(ctx, 400, 24 * scale);
        ctx.fillText('✓', x, y - 50 * scale);
      } else if (isCurrent) {
        setFont(ctx, 400, 24 * scale);
        ctx.fillText('⚡', x, y - 50 * scale);
      }
      ctx.restore();
    });

    drawImpactRing(ctx, focalX, focalY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.75, 1);
      const statusMsg = current >= 3 ? '🚨 SYSTEMIC CONTAGION PHASE' : current === 2 ? '⚠ LIQUIDITY CRUNCH ESCALATING' : '🔥 CATALYST DETECTED';
      drawPill(ctx, statusMsg, w / 2, h * 0.88, {
        fontSize: 26 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 24 * scale, padY: 10 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   3. EVENT RIPPLE CHRONOMETER
   ========================================================== */
export const EventRippleChronometer = {
  id: 'event-ripple-chronometer',
  name: 'Event Ripple Chronometer',
  icon: '💥',
  category: 'Crisis Anatomy',
  duration: 6,
  defaults: {
    event: 'BANK COLLAPSE',
    day0: 'SHOCK',
    day30: 'LIQUIDITY SQUEEZE',
    day90: 'CREDIT CONTRACTION',
    accent: '#ef4444'
  },
  fields: [
    { key: 'event', label: 'Day 0 Event', type: 'text' },
    { key: 'day0', label: 'Day 0 Label', type: 'text' },
    { key: 'day30', label: 'Day 30 Label', type: 'text' },
    { key: 'day90', label: 'Day 90 Label', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SHOCKWAVE PROPAGATION — RIPPLE TIMELINE', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.52;
    const maxR = Math.min(w, h) * 0.32;

    const rings = [
      { r: maxR * 0.3, label: `DAY 0: ${p.day0 || 'SHOCK'}`, c: '#ef4444' },
      { r: maxR * 0.6, label: `DAY 30: ${p.day30 || 'SQUEEZE'}`, c: '#f59e0b' },
      { r: maxR * 0.9, label: `DAY 90: ${p.day90 || 'RECESSION'}`, c: '#94a3b8' }
    ];

    // Center event
    const cP = seg(t, D, 0.08, 0.2, easeOutBack);
    ctx.save();
    ctx.globalAlpha = cP;
    ctx.beginPath();
    ctx.arc(cx, cy, 40 * scale, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.9);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 16 * scale);
    ctx.fillStyle = '#ffffff';
    const words = String(p.event || 'EVENT').split(' ');
    words.forEach((wd, wi) => ctx.fillText(wd, cx, cy - 8 * scale + wi * 18 * scale));
    ctx.restore();

    // Ripple rings
    rings.forEach((ring, i) => {
      const rP = seg(t, D, 0.2 + i * 0.15, 0.3, easeOutCubic);
      if (rP <= 0) return;

      ctx.save();
      ctx.globalAlpha = rP * 0.6;
      ctx.beginPath();
      ctx.arc(cx, cy, ring.r * rP, 0, Math.PI * 2);
      ctx.strokeStyle = ring.c;
      ctx.lineWidth = 3 * scale;
      ctx.setLineDash([8 * scale, 6 * scale]);
      ctx.stroke();
      ctx.setLineDash([]);

      const labelAngle = [-Math.PI / 2, 0.15, Math.PI * 0.72][i];
      const lx = cx + Math.cos(labelAngle) * (ring.r * rP + 36 * scale);
      const ly = cy + Math.sin(labelAngle) * (ring.r * rP + 36 * scale);

      ctx.globalAlpha = rP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 16 * scale);
      ctx.fillStyle = ring.c;
      ctx.fillText(truncate(ring.label, 28), lx, ly);
      ctx.restore();
    });

    // Animated shockwave
    const waveP = (t * 0.3) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - waveP) * 0.3;
    ctx.beginPath();
    ctx.arc(cx, cy, waveP * maxR, 0, Math.PI * 2);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6 * scale;
    ctx.stroke();
    ctx.restore();

    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, '🌊 SECOND-ORDER EFFECTS SPREADING', cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   4. MARKET REGIME MATRIX
   ========================================================== */
export const MarketRegimeMatrix = {
  id: 'market-regime-matrix',
  name: 'Market Regime Matrix',
  icon: '🧭',
  category: 'Crisis Anatomy',
  duration: 6,
  defaults: {
    growth: -1.2,
    inflation: 4.8,
    regime: 'STAGFLATION',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'growth', label: 'Growth %', type: 'number' },
    { key: 'inflation', label: 'Inflation %', type: 'number' },
    { key: 'regime', label: 'Current Regime', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'MACRO REGIME CLASSIFICATION — 2x2 MATRIX', accent, scale, t, D, 'center');

    const hover = drift(t, 3 * scale, 0.45);
    const gx = w * 0.28, gy = h * 0.30 + hover;
    const gw = w * 0.44, gh = h * 0.44;
    const midX = gx + gw / 2, midY = gy + gh / 2;

    // Grid
    const gP = seg(t, D, 0.08, 0.25, easeOutCubic);
    ctx.save();
    popIn(ctx, gP, 12 * scale);
    ctx.translate(midX, midY);
    ctx.scale(slamScale(gP), slamScale(gP));
    ctx.translate(-midX, -midY);

    // Quadrant backgrounds
    const quads = [
      { x: gx, y: gy, label: 'STAGFLATION', c: '#ef4444' },
      { x: midX, y: gy, label: 'REFLATION', c: '#f59e0b' },
      { x: gx, y: midY, label: 'DEFLATION', c: '#38bdf8' },
      { x: midX, y: midY, label: 'GOLDILOCKS', c: '#22c55e' }
    ];

    quads.forEach((q, qi) => {
      ctx.fillStyle = withAlpha(q.c, 0.05 + 0.03 * pulse(t, 0.7 + qi * 0.1));
      ctx.fillRect(q.x, q.y, gw / 2, gh / 2);
    });
    drawSheen(ctx, gx, gy, gw, gh, t, 0.28);

    // Axis lines
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(midX, gy); ctx.lineTo(midX, gy + gh);
    ctx.moveTo(gx, midY); ctx.lineTo(gx + gw, midY);
    ctx.stroke();

    // Axis labels
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 18 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('LOW GROWTH ← → HIGH GROWTH', midX, gy + gh + 30 * scale);
    ctx.save();
    ctx.translate(gx - 30 * scale, midY);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('HIGH INFLATION ← → LOW INFLATION', 0, 0);
    ctx.restore();

    // Quadrant labels
    quads.forEach(q => {
      setFont(ctx, 900, 20 * scale);
      ctx.fillStyle = q.c;
      ctx.fillText(q.label, q.x + gw / 4, q.y + gh / 4);
    });
    ctx.restore();

    const growth = clamp(Number(p.growth || 0), -5, 5);
    const infl = clamp(Number(p.inflation || 0), -2, 8);
    const dotX = midX + (growth / 5) * (gw / 2) + drift(t, 6 * scale, 1.1);
    const dotY = midY - ((infl - 3) / 5) * (gh / 2) + drift(t, 5 * scale, 0.9, 1.2);

    for (let i = 0; i < 7; i++) {
      const u = (t * 0.28 + hash01(i * 7.2)) % 1;
      ctx.save();
      ctx.globalAlpha = gP * (0.2 + 0.35 * pulse(t, 1.4, 0.4, 1));
      ctx.beginPath();
      ctx.arc(gx + hash01(i + 2) * gw, gy + u * gh, (1.5 + hash01(i + 5) * 2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    // Current position dot
    const dP = seg(t, D, 0.4, 0.3, easeOutBack);
    if (dP > 0) {
      ctx.save();
      ctx.globalAlpha = dP;
      const ringU = (t * 2) % 1;
      ctx.beginPath();
      ctx.arc(dotX, dotY, 16 * scale + ringU * 12 * scale, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha(accent, (1 - ringU) * 0.5);
      ctx.lineWidth = 3 * scale;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(dotX, dotY, 14 * scale * pulse(t, 1.15, 0.94, 1.08), 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();

      ctx.save();
      ctx.translate(dotX, dotY);
      ctx.rotate(-Math.PI / 2 + drift(t, 0.18, 1.4));
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-1.5 * scale, -28 * scale, 3 * scale, 18 * scale);
      ctx.restore();
      ctx.restore();
    }

    drawImpactRing(ctx, dotX, dotY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.65, 0.2, easeOutBack);
    if (vP > 0) {
      const gTick = growth + drift(t, 0.06, 1.5);
      const iTick = infl + drift(t, 0.06, 1.3, 1);
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.05, 0.78, 1);
      drawPill(ctx, `📍 CURRENT REGIME: ${p.regime || 'STAGFLATION'}  ${gTick.toFixed(1)}% / ${iTick.toFixed(1)}%`, w / 2, h * 0.90, {
        fontSize: 26 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 24 * scale, padY: 10 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   5. YIELD CURVE REVERSION HISTORY
   ========================================================== */
export const YieldCurveReversion = {
  id: 'yield-curve-reversion-history',
  name: 'Yield Curve Reversion History',
  icon: '📉',
  category: 'Crisis Anatomy',
  duration: 6,
  defaults: {
    events: '2000 | 14 months\n2006 | 22 months\n2019 | 18 months\n2023 | 16 months',
    accent: '#ef4444'
  },
  fields: [
    { key: 'events', label: 'Rows (Year | Lag to Recession)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'YIELD CURVE UN-INVERSION → RECESSION LAG', accent, scale, t, D, 'center');

    const events = parseLines(p.events).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { year: a[0] || '', lag: a[1] || '' };
    }).slice(0, 5);

    const hover = drift(t, 3 * scale, 0.5);
    const startX = w * 0.12;
    const endX = w * 0.88;
    const y = h * 0.50 + hover;
    const colW = (endX - startX) / Math.max(events.length - 1, 1);

    // Timeline base
    const tP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    popIn(ctx, tP, 8 * scale);
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.moveTo(startX, y);
    ctx.lineTo(startX + (endX - startX) * tP, y);
    ctx.stroke();
    ctx.restore();

    for (let k = 0; k < 8; k++) {
      const u = (t * 0.3 + hash01(k * 5.4)) % 1;
      ctx.save();
      ctx.globalAlpha = tP * (0.22 + 0.4 * pulse(t, 1.4, 0.4, 1));
      ctx.beginPath();
      ctx.arc(startX + u * (endX - startX) * tP, y + drift(t, 5 * scale, 1.3, k), (1.6 + hash01(k + 2) * 2.2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    let lastX = startX, lastY = y;
    events.forEach((ev, i) => {
      const x = startX + i * colW;
      const delay = 0.2 + i * 0.12;
      const eP = seg(t, D, delay, 0.25, easeOutBack);
      if (eP <= 0) return;
      lastX = x; lastY = y;

      ctx.save();
      popIn(ctx, eP, 10 * scale);
      ctx.translate(x, y);
      ctx.scale(slamScale(eP), slamScale(eP));
      ctx.translate(-x, -y);

      // Inverted curve icon
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(x - 24 * scale, y - 40 * scale + drift(t, 3 * scale, 1.2, i));
      ctx.quadraticCurveTo(x, y - 60 * scale, x + 24 * scale, y - 44 * scale);
      ctx.stroke();

      // Un-inversion arrow
      ctx.strokeStyle = '#22c55e';
      ctx.beginPath();
      ctx.moveTo(x - 24 * scale, y - 20 * scale);
      ctx.quadraticCurveTo(x, y - 10 * scale, x + 24 * scale, y - 24 * scale);
      ctx.stroke();
      drawSheen(ctx, x - 28 * scale, y - 64 * scale, 56 * scale, 50 * scale, t + i * 0.15, 0.35);

      // Year
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 28 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(ev.year, x, y + 30 * scale);

      // Lag
      setFont(ctx, 800, 18 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(ev.lag, x, y + 62 * scale);

      // Recession marker
      const rP = seg(t, D, delay + 0.15, 0.2, easeOutBack);
      if (rP > 0) {
        ctx.globalAlpha = rP * pulse(t, 1.1, 0.8, 1);
        ctx.fillStyle = '#ef4444';
        ctx.font = `${28 * scale}px sans-serif`;
        ctx.fillText('📉', x, y + 100 * scale);
      }
      ctx.restore();
    });

    drawImpactRing(ctx, lastX, lastY - 40 * scale, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.75, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.05, 0.78, 1);
      drawPill(ctx, '⏱ AVERAGE LAG: 12-18 MONTHS POST UN-INVERSION', w / 2, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   6. LIQUIDATION CASCADE METER
   ========================================================== */
export const LiquidationCascadeMeter = {
  id: 'liquidation-cascade-meter',
  name: 'Liquidation Cascade Meter',
  icon: '💀',
  category: 'Crisis Anatomy',
  duration: 6,
  defaults: { volume: 8.4, rate: 340, accent: '#ef4444' },
  fields: [
    { key: 'volume', label: 'Total Liquidated ($B)', type: 'number' },
    { key: 'rate', label: 'Sell Orders / Second', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'FORCED LIQUIDATION CASCADE — MARGIN CALLS', accent, scale, t, D, 'center');

    const hover = drift(t, 3 * scale, 0.5);
    const cx = w / 2, cy = h * 0.52 + hover;

    // Cascading bars
    const bars = 12;
    const barW = w * 0.04;
    const totalW = bars * barW * 1.4;
    const startX = cx - totalW / 2;
    let lastBarX = cx, lastBarY = cy;

    for (let i = 0; i < bars; i++) {
      const delay = 0.1 + i * 0.06;
      const bP = seg(t, D, delay, 0.3, easeOutCubic);
      if (bP <= 0) continue;

      const x = startX + i * barW * 1.4;
      const maxH = (h * 0.35) * (0.3 + (i / bars) * 0.7);
      const bh = maxH * bP * pulse(t, 0.7 + i * 0.04, 0.96, 1.04);
      const y = cy + h * 0.18 - bh;
      lastBarX = x + barW / 2;
      lastBarY = y;

      ctx.save();
      popIn(ctx, bP, 8 * scale);
      ctx.translate(x + barW / 2, y + bh / 2);
      ctx.scale(slamScale(bP), slamScale(bP));
      ctx.translate(-(x + barW / 2), -(y + bh / 2));
      const intensity = i / bars;
      const grad = ctx.createLinearGradient(0, y, 0, y + bh);
      grad.addColorStop(0, withAlpha(accent, 0.9));
      grad.addColorStop(1, withAlpha(accent, 0.3 + intensity * 0.4));
      roundRect(ctx, x, y, barW, bh, 6 * scale);
      ctx.fillStyle = grad;
      ctx.fill();
      drawSheen(ctx, x, y, barW, Math.max(4, bh), t + i * 0.08, 0.4);

      // Falling particles from top bars
      for (let k = 0; k < (i > 4 ? 3 : 1); k++) {
        const u = (t * 1.05 + hash01(i * 9 + k) + k * 0.3) % 1;
        ctx.beginPath();
        ctx.arc(x + barW / 2 + drift(t, 4 * scale, 1.5, k), y - u * 48 * scale, (2.2 + hash01(k + 3) * 2.4) * scale, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha('#ffffff', (1 - u) * 0.7);
        ctx.fill();
      }
      ctx.restore();
    }

    // Volume counter
    const cP = seg(t, D, 0.4, 0.4, easeOutExpo);
    const volTick = Number(p.volume || 0) * cP + drift(t, 0.04, 1.8);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 72 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 20 * scale * pulse(t, 1.2, 0.6, 1);
    ctx.fillText('$' + volTick.toFixed(1) + 'B', cx, h * 0.20);
    ctx.shadowBlur = 0;
    setFont(ctx, 800, 22 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('FORCED LIQUIDATIONS', cx, h * 0.27);
    ctx.restore();

    drawImpactRing(ctx, lastBarX, lastBarY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    // Rate ticker
    const rP = seg(t, D, 0.6, 0.2, easeOutBack);
    if (rP > 0) {
      const rateTick = Number(p.rate || 0) + drift(t, 6, 2.2);
      ctx.save();
      ctx.globalAlpha = rP * pulse(t, 1.15, 0.75, 1);
      drawPill(ctx, `⚡ ${formatNumber(rateTick, '', '', 0)} SELL ORDERS / SEC — BID STACK GONE`, cx, h * 0.90, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   7. POLICY LAG RULER
   ========================================================== */
export const PolicyLagRuler = {
  id: 'policy-lag-ruler',
  name: 'Policy Lag Ruler',
  icon: '📏',
  category: 'Crisis Anatomy',
  duration: 6,
  defaults: { action: 'FED RATE HIKE', impact: 'REAL ECONOMY HIT', lagMonths: 15, accent: '#38bdf8' },
  fields: [
    { key: 'action', label: 'Policy Action', type: 'text' },
    { key: 'impact', label: 'Economic Impact', type: 'text' },
    { key: 'lagMonths', label: 'Lag (Months)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'MONETARY POLICY LAG — THE INVISIBLE DELAY', accent, scale, t, D, 'center');

    const hover = drift(t, 3 * scale, 0.5);
    const startX = w * 0.10, endX = w * 0.90;
    const y = h * 0.50 + hover;
    const lag = clamp(Number(p.lagMonths || 15), 6, 24);

    // Ruler line
    const lP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    popIn(ctx, lP, 8 * scale);
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.moveTo(startX, y);
    ctx.lineTo(startX + (endX - startX) * lP, y);
    ctx.stroke();

    // Month ticks
    for (let m = 0; m <= 24; m += 3) {
      const tx = startX + (m / 24) * (endX - startX);
      ctx.beginPath();
      ctx.moveTo(tx, y - 12 * scale);
      ctx.lineTo(tx, y + 12 * scale);
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      setFont(ctx, 600, 14 * scale);
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(m + 'mo', tx, y + 18 * scale);
    }
    ctx.restore();

    // Action event (left)
    const aP = seg(t, D, 0.2, 0.2, easeOutBack);
    if (aP > 0) {
      ctx.save();
      popIn(ctx, aP, 10 * scale);
      ctx.translate(startX, y);
      ctx.scale(slamScale(aP) * pulse(t, 1.05, 0.96, 1.05), slamScale(aP) * pulse(t, 1.05, 0.96, 1.05));
      ctx.translate(-startX, -y);
      ctx.beginPath();
      ctx.arc(startX, y, 24 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#22c55e';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 400, 24 * scale);
      ctx.fillText('🏦', startX, y);

      setFont(ctx, 800, 20 * scale);
      ctx.fillStyle = '#22c55e';
      ctx.fillText(p.action || 'RATE HIKE', startX, y - 44 * scale);
      ctx.restore();
    }

    // Impact event (right)
    const lagX = startX + (lag / 24) * (endX - startX);
    const iP = seg(t, D, 0.5, 0.25, easeOutBack);
    if (iP > 0) {
      ctx.save();
      popIn(ctx, iP, 10 * scale);
      ctx.translate(lagX, y);
      ctx.scale(slamScale(iP) * pulse(t, 1.15, 0.95, 1.07), slamScale(iP) * pulse(t, 1.15, 0.95, 1.07));
      ctx.translate(-lagX, -y);
      ctx.beginPath();
      ctx.arc(lagX, y, 24 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ef4444';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 400, 24 * scale);
      ctx.fillText('💥', lagX, y);

      setFont(ctx, 800, 20 * scale);
      ctx.fillStyle = '#ef4444';
      ctx.fillText(p.impact || 'IMPACT', lagX, y - 44 * scale);
      ctx.restore();
    }

    // Lag zone shading
    const zP = seg(t, D, 0.35, 0.3, easeInOutCubic);
    if (zP > 0) {
      ctx.save();
      ctx.globalAlpha = zP * (0.22 + 0.1 * pulse(t, 0.9));
      ctx.fillStyle = accent;
      ctx.fillRect(startX, y - 60 * scale, (lagX - startX) * zP, 120 * scale);
      drawSheen(ctx, startX, y - 60 * scale, (lagX - startX) * zP, 120 * scale, t, 0.35);
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = zP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 28 * scale);
      ctx.fillStyle = accent;
      const lagTick = lag + drift(t, 0.18, 1.4);
      ctx.fillText(`${lagTick.toFixed(1)} MONTH LAG`, (startX + lagX) / 2, y + 70 * scale);
      ctx.restore();
    }

    for (let k = 0; k < 8; k++) {
      const u = (t * 0.28 + hash01(k * 6.6)) % 1;
      const px = lerp(startX, lagX, u);
      ctx.save();
      ctx.globalAlpha = lP * (0.25 + 0.4 * pulse(t, 1.4, 0.4, 1));
      ctx.beginPath();
      ctx.arc(px, y + drift(t, 8 * scale, 1.2, k), (1.8 + hash01(k + 3) * 2.2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    const needleX = lerp(startX, lagX, 0.5) + drift(t, 18 * scale, 1.1);
    ctx.save();
    ctx.globalAlpha = zP;
    ctx.translate(needleX, y);
    ctx.rotate(drift(t, 0.14, 1.5));
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, -36 * scale);
    ctx.lineTo(6 * scale, -12 * scale);
    ctx.lineTo(-6 * scale, -12 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-1.5 * scale, -12 * scale, 3 * scale, 22 * scale);
    ctx.restore();

    drawImpactRing(ctx, lagX, y, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.75, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.05, 0.78, 1);
      drawPill(ctx, '⏳ POLICY WORKS WITH "LONG AND VARIABLE LAGS"', w / 2, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   8. BUBBLE ANATOMY CURVE
   ========================================================= */
export const BubbleAnatomyCurve = {
  id: 'bubble-anatomy-curve',
  name: 'Bubble Anatomy Curve',
  icon: '🫧',
  category: 'Crisis Anatomy',
  duration: 6,
  defaults: {
    stages: 'Displacement|Boom|Euphoria|Profit Taking|Panic',
    currentStage: 3,
    accent: '#f59e0b'
  },
  fields: [
    { key: 'stages', label: 'Stages (5 | separated)', type: 'text' },
    { key: 'currentStage', label: 'Current Stage (1-5)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'ANATOMY OF A BUBBLE — MINSKY MOMENT', accent, scale, t, D, 'center');

    const stages = (p.stages || '').split('|').map(s => s.trim()).slice(0, 5);
    while (stages.length < 5) stages.push('STAGE');
    const current = clamp(Math.round(Number(p.currentStage || 3)), 1, 5);

    const hover = drift(t, 3 * scale, 0.45);
    const startX = w * 0.10, endX = w * 0.90;
    const startY = h * 0.75 + hover, peakY = h * 0.28 + hover;
    const gW = endX - startX;

    // Bubble curve points
    const points = [];
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = startX + u * gW;
      let y;
      if (u < 0.6) {
        // Accelerating rise
        y = startY - (startY - peakY) * Math.pow(u / 0.6, 2.2);
      } else if (u < 0.7) {
        // Peak plateau
        y = peakY;
      } else {
        // Crash
        const crashU = (u - 0.7) / 0.3;
        y = peakY + (startY * 0.85 - peakY) * Math.pow(crashU, 1.8);
      }
      points.push({ x, y });
    }

    // Draw curve progressively
    const lineP = seg(t, D, 0.1, 0.5, easeInOutCubic);
    const drawLimit = Math.floor(points.length * lineP);

    ctx.save();
    popIn(ctx, Math.max(lineP, 0.001), 8 * scale);
    if (drawLimit > 1) {
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < drawLimit; i++) ctx.lineTo(points[i].x, points[i].y);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5 * scale;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Glow
      ctx.strokeStyle = withAlpha(accent, 0.22 + 0.12 * pulse(t, 1.1));
      ctx.lineWidth = 12 * scale;
      ctx.stroke();
    }
    ctx.restore();

    for (let k = 0; k < 8; k++) {
      if (drawLimit < 2) break;
      const u = (t * 0.26 + hash01(k * 8.4)) % 1;
      const idx = Math.min(drawLimit - 1, Math.floor(u * (drawLimit - 1)));
      ctx.save();
      ctx.globalAlpha = 0.22 + 0.4 * pulse(t, 1.5, 0.4, 1);
      ctx.beginPath();
      ctx.arc(points[idx].x, points[idx].y + drift(t, 4 * scale, 1.2, k), (1.8 + hash01(k + 2) * 2.2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    // Stage markers
    const stagePositions = [0.1, 0.35, 0.6, 0.72, 0.9];
    stages.forEach((st, i) => {
      const idx = Math.floor(stagePositions[i] * steps);
      if (idx >= drawLimit) return;
      const pt = points[idx];
      const sP = seg(t, D, 0.2 + i * 0.1, 0.2, easeOutBack);
      if (sP <= 0) return;

      const isActive = i === current - 1;

      ctx.save();
      popIn(ctx, sP, 8 * scale);
      ctx.translate(pt.x, pt.y);
      ctx.scale(slamScale(sP), slamScale(sP));
      ctx.translate(-pt.x, -pt.y);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, (isActive ? 16 : 10) * scale * (isActive ? pulse(t, 1.1, 0.94, 1.08) : 1), 0, Math.PI * 2);
      ctx.fillStyle = isActive ? accent : 'rgba(255,255,255,0.3)';
      ctx.fill();
      if (isActive) drawSheen(ctx, pt.x - 20 * scale, pt.y - 20 * scale, 40 * scale, 40 * scale, t, 0.4);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      setFont(ctx, isActive ? 900 : 700, isActive ? 20 * scale : 16 * scale);
      ctx.fillStyle = isActive ? '#ffffff' : '#94a3b8';
      ctx.fillText(truncate(st, 14), pt.x, pt.y - 24 * scale);
      ctx.restore();
    });

    // Dot tracing the curve
    const dotU = (t * 0.15) % 1;
    const dotIdx = Math.floor(dotU * (drawLimit - 1));
    let focal = points[Math.min(points.length - 1, Math.floor(stagePositions[current - 1] * steps))];
    if (drawLimit > 1 && dotIdx < drawLimit) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(points[dotIdx].x, points[dotIdx].y, 10 * scale * pulse(t, 1.3, 0.92, 1.08), 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 15 * scale;
      ctx.fill();
      ctx.restore();
    }

    drawImpactRing(ctx, focal.x, focal.y, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.05, 0.78, 1);
      const msg = current >= 4 ? '🚨 MINSKY MOMENT APPROACHING' : current === 3 ? '🫧 EUPHORIA — PEAK GREED' : '📈 SPECULATION BUILDING';
      drawPill(ctx, msg, w / 2, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   9. BONUS: CAUSALITY DOMINO CHAIN
   ========================================================== */
export const CausalityDominoChain = {
  id: 'causality-domino-chain-b6',
  name: 'Causality Domino Chain (Contagion)',
  icon: '🁢',
  category: 'Crisis Anatomy',
  duration: 6,
  defaults: {
    steps: 'Fed Rate Hike\nBank Bond Losses\nLending Contraction\nCorporate Defaults',
    accent: '#ef4444'
  },
  fields: [
    { key: 'steps', label: 'Causal Steps (4 lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SYSTEMIC CAUSALITY — THE DOMINO EFFECT', accent, scale, t, D, 'center');

    const steps = parseLines(p.steps).slice(0, 4);
    while (steps.length < 4) steps.push('STEP');

    const hover = drift(t, 4 * scale, 0.5);
    const startX = w * 0.12;
    const y = h * 0.55 + hover;
    const spacing = (w * 0.76) / 3;
    const domW = 36 * scale;
    const domH = 120 * scale;
    let lastX = startX;

    steps.forEach((step, i) => {
      const x = startX + i * spacing;
      const delay = 0.15 + i * 0.18;
      const fallP = seg(t, D, delay, 0.2, easeInOutCubic);
      const appearP = seg(t, D, delay - 0.04, 0.18, easeOutBack);
      lastX = x;

      ctx.save();
      popIn(ctx, Math.max(appearP, 0.001), 10 * scale);
      ctx.translate(x, y);
      ctx.scale(slamScale(Math.max(appearP, 0.001)), slamScale(Math.max(appearP, 0.001)));

      // Domino falling rotation
      const angle = fallP * (Math.PI / 2.2) * (i < 3 ? 1 : 0);
      ctx.rotate(angle);

      // Domino body
      roundRect(ctx, -domW / 2, -domH, domW, domH, 6 * scale);
      const grad = ctx.createLinearGradient(0, -domH, 0, 0);
      grad.addColorStop(0, withAlpha(accent, 0.9));
      grad.addColorStop(1, withAlpha(accent, 0.4));
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      drawSheen(ctx, -domW / 2, -domH, domW, domH, t + i * 0.18, 0.38);

      // Step number
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 24 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(i + 1, 0, -domH / 2);

      ctx.restore();

      // Label below
      const lP = seg(t, D, delay + 0.1, 0.2, easeOutCubic);
      if (lP > 0) {
        ctx.save();
        popIn(ctx, lP, 8 * scale);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        setFont(ctx, 800, 18 * scale);
        ctx.fillStyle = '#ffffff';
        const words = String(step).split(' ');
        words.forEach((wd, wi) => ctx.fillText(wd, x, y + 20 * scale + wi * 22 * scale));
        ctx.restore();
      }

      // Arrow between dominos
      if (i < 3) {
        const aP = seg(t, D, delay + 0.12, 0.15, easeOutCubic);
        if (aP > 0) {
          ctx.save();
          ctx.globalAlpha = aP * pulse(t, 1.2, 0.7, 1);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 3 * scale;
          const ax = x + spacing * 0.5;
          ctx.beginPath();
          ctx.moveTo(ax - 20 * scale, y - domH * 0.5);
          ctx.lineTo(ax + 14 * scale, y - domH * 0.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(ax + 4 * scale, y - domH * 0.5 - 8 * scale);
          ctx.lineTo(ax + 16 * scale, y - domH * 0.5);
          ctx.lineTo(ax + 4 * scale, y - domH * 0.5 + 8 * scale);
          ctx.fillStyle = accent;
          ctx.fill();
          for (let k = 0; k < 3; k++) {
            const u = (t * 0.45 + hash01(i * 7 + k)) % 1;
            ctx.beginPath();
            ctx.arc(lerp(x + domW / 2, x + spacing - domW / 2, u), y - domH * 0.5 + drift(t, 3 * scale, 1.4, k), (2 + hash01(k + 2) * 1.8) * scale, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
          }
          ctx.restore();
        }
      }
    });

    drawImpactRing(ctx, lastX, y - domH * 0.5, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.8, 0.15, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.75, 1);
      drawPill(ctx, '💥 CONTAGION COMPLETE — NO FIREWALL HELD', w / 2, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   10. BONUS: ICEBERG SHADOW RISK
   ========================================================== */
export const IcebergShadowRisk = {
  id: 'iceberg-shadow-risk',
  name: 'Iceberg Shadow Risk',
  icon: '🧊',
  category: 'Economic Concepts',
  duration: 6,
  defaults: {
    visible: 'ON-BALANCE SHEET\n$200B',
    hidden: 'OFF-BALANCE SHEET\n$1.8T Derivatives\n$400B Private Credit\n$300B Unfunded Liabilities',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'visible', label: 'Visible Risk', type: 'textarea' },
    { key: 'hidden', label: 'Hidden Risk (lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SHADOW RISK — THE ICEBERG PROBLEM', accent, scale, t, D, 'center');

    const cx = w / 2;
    const waterY = h * 0.44;
    const visibleH = h * 0.12;
    const hiddenH = h * 0.34;

    // Water line
    const wP = seg(t, D, 0.08, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = wP;
    ctx.strokeStyle = 'rgba(56,189,248,0.6)';
    ctx.lineWidth = 3 * scale;
    ctx.setLineDash([12 * scale, 8 * scale]);
    ctx.beginPath();
    ctx.moveTo(w * 0.08, waterY);
    ctx.lineTo(w * 0.92, waterY);
    ctx.stroke();
    ctx.setLineDash([]);
    setFont(ctx, 800, 16 * scale);
    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('WATERLINE', w * 0.08, waterY - 8 * scale);
    ctx.restore();

    // Iceberg shape
    const iP = seg(t, D, 0.15, 0.4, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = iP;

    // Visible tip (above water)
    ctx.beginPath();
    ctx.moveTo(cx - 60 * scale, waterY);
    ctx.lineTo(cx - 20 * scale, waterY - visibleH);
    ctx.lineTo(cx + 30 * scale, waterY - visibleH * 0.8);
    ctx.lineTo(cx + 70 * scale, waterY);
    ctx.closePath();
    ctx.fillStyle = 'rgba(226,232,240,0.9)';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    // Hidden mass (below water)
    ctx.beginPath();
    ctx.moveTo(cx - 70 * scale, waterY);
    ctx.lineTo(cx - 140 * scale, waterY + hiddenH * 0.4);
    ctx.lineTo(cx - 100 * scale, waterY + hiddenH);
    ctx.lineTo(cx + 120 * scale, waterY + hiddenH);
    ctx.lineTo(cx + 150 * scale, waterY + hiddenH * 0.5);
    ctx.lineTo(cx + 80 * scale, waterY);
    ctx.closePath();
    ctx.fillStyle = withAlpha(accent, 0.3);
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.6);
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.restore();

    // Visible label
    const vP = seg(t, D, 0.3, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 18 * scale);
      ctx.fillStyle = '#ffffff';
      const visLines = (p.visible || '').split('\n');
      visLines.forEach((ln, li) => ctx.fillText(ln, cx, waterY - visibleH - 20 * scale + li * 24 * scale));
      ctx.restore();
    }

    // Hidden labels
    const hidLines = (p.hidden || '').split('\n').slice(0, 4);
    hidLines.forEach((ln, i) => {
      const hP = seg(t, D, 0.45 + i * 0.08, 0.2, easeOutCubic);
      if (hP <= 0) return;
      ctx.save();
      ctx.globalAlpha = hP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 18 * scale);
      ctx.fillStyle = withAlpha('#ffffff', 0.8);
      ctx.fillText(ln, cx, waterY + 40 * scale + i * 36 * scale);
      ctx.restore();
    });

    // Danger zone pulse
    const dP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (dP > 0) {
      ctx.save();
      ctx.globalAlpha = dP * (0.5 + Math.sin(t * 3) * 0.2);
      drawPill(ctx, '⚠ 90% OF RISK IS INVISIBLE TO REGULATORS', cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};
