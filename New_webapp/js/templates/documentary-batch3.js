/* ============================================
   documentary-batch3.js — Batch D3 (10 templates)
   Shadow Bank, FX Swap Loop, Credit Multiplier,
   Run-on-the-Bank Gauge, Bloc Polarizer,
   Mineral Globe, Aid Capital Flow, Reserve
   Crosshair, SEC 10-K Highlighter, Dual Mandate
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines, wrapText,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawSheen, hash01
} from '../engine/renderer.js';

function fitText(ctx, weight, size, text, maxW) {
  setFont(ctx, weight, size);
  const tw = ctx.measureText(text).width;
  if (tw > maxW && tw > 0) setFont(ctx, weight, Math.max(12, size * (maxW / tw)));
}

function rightPill(ctx, text, rightX, cy, opts = {}) {
  const fs = opts.fontSize || 22;
  setFont(ctx, opts.weight || 800, fs);
  const tw = ctx.measureText(text).width;
  const padX = opts.padX ?? fs * 0.7;
  const padY = opts.padY ?? fs * 0.38;
  const w = tw + padX * 2;
  const h = fs * 1.25 + padY * 2;
  roundRect(ctx, rightX - w, cy - h / 2, w, h, h / 2);
  ctx.fillStyle = opts.bg || 'rgba(255,255,255,0.08)';
  ctx.fill();
  ctx.fillStyle = opts.color || '#fff';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, rightX - w + padX, cy);
  return w;
}

function qPoint(p0, p1, p2, u) {
  const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u;
  return { x: a * p0.x + b * p1.x + c * p2.x, y: a * p0.y + b * p1.y + c * p2.y };
}

/* ==========================================================
   1. SHADOW BANK INTERMEDIARY
   ========================================================== */
export const ShadowBank = {
  id: 'shadow-bank',
  name: 'Shadow Bank Intermediary',
  icon: '🌑',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: {
    source: 'INSURANCE DEPOSITS', intermediary: 'PRIVATE CREDIT FUNDS', borrower: 'CORPORATE BORROWERS',
    yieldA: 5, yieldB: 11,
    accent: '#a78bfa'
  },
  fields: [
    { key: 'source', label: 'Source', type: 'text' },
    { key: 'intermediary', label: 'Intermediary', type: 'text' },
    { key: 'borrower', label: 'Borrower', type: 'text' },
    { key: 'yieldA', label: 'Source Yield %', type: 'number' },
    { key: 'yieldB', label: 'Borrower Rate %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'THE SHADOW INTERMEDIARY', accent, scale, t, D, 'left');

    const y = h * 0.52;
    const nodes = [
      { x: w * 0.16, label: p.source || 'SOURCE', c: '#38bdf8', dash: false },
      { x: w * 0.50, label: p.intermediary || 'PRIVATE CREDIT', c: accent, dash: true },
      { x: w * 0.84, label: p.borrower || 'BORROWERS', c: '#f59e0b', dash: false }
    ];

    // Pipes + particles
    for (let i = 0; i < 2; i++) {
      const x1 = nodes[i].x + 60 * scale, x2 = nodes[i + 1].x - 60 * scale;
      ctx.save();
      roundRect(ctx, x1, y - 12 * scale, x2 - x1, 24 * scale, 12 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      for (let k = 0; k < 5; k++) {
        const u = (t * 0.3 + k / 5) % 1;
        ctx.beginPath();
        ctx.arc(lerp(x1, x2, u), y + drift(t, 2 * scale, 1.4, k), 6 * scale * pulse(t, 1.4, 0.88, 1.12), 0, Math.PI * 2);
        ctx.fillStyle = withAlpha('#22c55e', 0.4 + u * 0.5);
        ctx.fill();
      }
      ctx.restore();
    }

    // Nodes
    nodes.forEach((nd, i) => {
      const nP = seg(t, D, 0.12 + i * 0.12, 0.25, easeOutBack);
      if (nP <= 0) return;
      ctx.save();
      popIn(ctx, nP, 10 * scale);
      ctx.translate(nd.x, y);
      ctx.scale(slamScale(nP), slamScale(nP));
      ctx.translate(-nd.x, -y);
      ctx.beginPath();
      ctx.arc(nd.x, y, 52 * scale * pulse(t, 0.9, 0.97, 1.04), 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(nd.c, 0.14);
      ctx.fill();
      ctx.setLineDash(nd.dash ? [8 * scale, 6 * scale] : []);
      if (nd.dash) ctx.lineDashOffset = -t * 28 * scale;
      ctx.strokeStyle = nd.c;
      ctx.lineWidth = 3 * scale;
      ctx.shadowColor = nd.c;
      ctx.shadowBlur = 10 * scale * pulse(t, 1.1, 0.4, 1);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.setLineDash([]);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 18 * scale);
      ctx.fillStyle = nd.c;
      const words = String(nd.label).split(' ').slice(0, 2);
      words.forEach((wd, wi) => ctx.fillText(wd, nd.x, y - 10 * scale + wi * 22 * scale));

      ctx.textBaseline = 'alphabetic';
      fitText(ctx, 700, 20 * scale, nd.label, w * 0.26);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(nd.label, nd.x, y + 86 * scale);
      ctx.restore();
    });

    // Unregulated tag + spread
    const uP = seg(t, D, 0.5, 0.22, easeOutBack);
    if (uP > 0) {
      const spread = Number(p.yieldB || 0) - Number(p.yieldA || 0);
      ctx.save();
      ctx.globalAlpha = uP * pulse(t, 1.2, 0.78, 1);
      drawPill(ctx, '⚠ UNREGULATED — NO LENDER OF LAST RESORT', w * 0.50, y - 110 * scale, {
        fontSize: 22 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      drawPill(ctx, `SPREAD ${spread.toFixed(0)}% (${p.yieldA}% → ${p.yieldB}%)`, w * 0.50, h * 0.80, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 20 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, nodes[1].x, y, ringP, accent, scale);
  }
};

/* ==========================================================
   2. FOREIGN EXCHANGE SWAP LOOP
   ========================================================== */
export const FXSwapLoop = {
  id: 'fx-swap-loop',
  name: 'FX Swap Dollar Loop',
  icon: '💱',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: { basis: -45, volume: 400, accent: '#38bdf8' },
  fields: [
    { key: 'basis',  label: 'Cross-Currency Basis (bps)', type: 'number' },
    { key: 'volume', label: 'Swap Volume ($B)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'DOLLAR FUNDING — CROSS-CURRENCY SWAP LOOP', accent, scale, t, D, 'left');

    const L = { x: w * 0.26, y: h * 0.52 }, R = { x: w * 0.74, y: h * 0.52 };

    // Nodes
    const nP = seg(t, D, 0.08, 0.25, easeOutBack);
    ctx.save();
    ctx.globalAlpha = nP;
    [[L, 'FOREIGN BANKS', '#a78bfa'], [R, 'NY FED / US', '#22c55e']].forEach(([pt, label, c], i) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y + drift(t, 2 * scale, 0.6, i), 56 * scale * pulse(t, 0.85, 0.97, 1.04), 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(c, 0.14);
      ctx.fill();
      ctx.strokeStyle = c;
      ctx.lineWidth = 3 * scale;
      ctx.shadowColor = c;
      ctx.shadowBlur = 12 * scale * pulse(t, 1.1, 0.4, 1);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 18 * scale);
      ctx.fillStyle = c;
      String(label).split(' ').forEach((wd, wi) => ctx.fillText(wd, pt.x, pt.y - 10 * scale + wi * 22 * scale));
    });
    ctx.restore();

    // Top arc: dollars out; bottom arc: collateral back
    const top0 = { x: L.x, y: L.y - 60 * scale }, top1 = { x: w / 2, y: h * 0.30 }, top2 = { x: R.x, y: R.y - 60 * scale };
    const bot0 = { x: R.x, y: R.y + 60 * scale }, bot1 = { x: w / 2, y: h * 0.74 }, bot2 = { x: L.x, y: L.y + 60 * scale };

    const aP = seg(t, D, 0.2, 0.3, easeInOutCubic);
    ctx.save();
    ctx.globalAlpha = aP;
    ctx.strokeStyle = withAlpha(accent, 0.6);
    ctx.lineWidth = 4 * scale;
    ctx.beginPath(); ctx.moveTo(top0.x, top0.y); ctx.quadraticCurveTo(top1.x, top1.y, top2.x, top2.y); ctx.stroke();
    ctx.strokeStyle = withAlpha('#f59e0b', 0.6);
    ctx.beginPath(); ctx.moveTo(bot0.x, bot0.y); ctx.quadraticCurveTo(bot1.x, bot1.y, bot2.x, bot2.y); ctx.stroke();

    // Labels
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 22 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('💵 DOLLARS OUT', w / 2, h * 0.27);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('🔒 COLLATERAL BACK', w / 2, h * 0.80);

    // Traveling pulses
    for (let k = 0; k < 3; k++) {
      const u = (t * 0.22 + k / 3) % 1;
      const pt = qPoint(top0, top1, top2, u);
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 7 * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent; ctx.fill();
      const pb = qPoint(bot0, bot1, bot2, u);
      ctx.beginPath(); ctx.arc(pb.x, pb.y, 7 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#f59e0b'; ctx.fill();
    }
    ctx.restore();

    // Basis gauge pill
    const bP = seg(t, D, 0.55, 0.25, easeOutBack);
    if (bP > 0) {
      const basis = Number(p.basis || 0);
      const stress = basis < -30;
      ctx.save();
      ctx.globalAlpha = bP * pulse(t, stress ? 1.4 : 0.9, 0.78, 1);
      drawPill(ctx, `CROSS-CURRENCY BASIS ${basis} bps`, w / 2, h * 0.52, {
        fontSize: 26 * scale,
        bg: stress ? withAlpha('#ef4444', 0.16) : withAlpha('#22c55e', 0.14),
        color: stress ? '#ef4444' : '#22c55e',
        weight: 900, padX: 22 * scale, padY: 10 * scale
      });
      drawPill(ctx, `SWAP VOLUME $${Number(p.volume || 0)}B`, w / 2, h * 0.60, {
        fontSize: 22 * scale, bg: 'rgba(255,255,255,0.06)', color: '#e2e8f0',
        weight: 700, padX: 18 * scale, padY: 8 * scale
      });
      if (stress) {
        drawPill(ctx, '⚠ GLOBAL DOLLAR SHORTAGE', w / 2, h * 0.90, {
          fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
          weight: 900, padX: 22 * scale, padY: 9 * scale
        });
      }
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, L.x, L.y, ringP, accent, scale);
  }
};

/* ==========================================================
   3. CREDIT CREATION MULTIPLIER
   ========================================================== */
export const CreditMultiplier = {
  id: 'credit-multiplier',
  name: 'Credit Creation Multiplier',
  icon: '✖️',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: { base: 100, reserveRatio: 10, rounds: 4, accent: '#22c55e' },
  fields: [
    { key: 'base', label: 'Base Deposit ($)', type: 'number' },
    { key: 'reserveRatio', label: 'Reserve Ratio %', type: 'number' },
    { key: 'rounds', label: 'Lending Rounds', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'FRACTIONAL RESERVE — MONEY MULTIPLIER', accent, scale, t, D, 'left');

    const base = Number(p.base || 100);
    const r = clamp(Number(p.reserveRatio || 10), 1, 100) / 100;
    const rounds = clamp(Math.round(Number(p.rounds || 4)), 2, 5);

    const vals = [];
    for (let i = 0; i < rounds; i++) vals.push(base * Math.pow(1 - r, i));
    const total = vals.reduce((s, v) => s + v, 0);

    const left = w * 0.08, right = w * 0.92;
    const bottom = h * 0.70, top = h * 0.30;
    const colW = (right - left) / rounds;
    const maxV = vals[0];

    vals.forEach((v, i) => {
      const bP = seg(t, D, 0.12 + i * 0.14, 0.28, easeOutCubic);
      if (bP <= 0) return;
      const x = left + i * colW + colW * 0.2;
      const bw = colW * 0.6;
      const bH = (v / maxV) * (bottom - top) * easeOutCubic(bP);
      const y = bottom - bH;

      ctx.save();
      popIn(ctx, bP, 10 * scale);
      const grad = ctx.createLinearGradient(0, y, 0, bottom);
      grad.addColorStop(0, withAlpha(accent, 0.9 - i * 0.15));
      grad.addColorStop(1, withAlpha(accent, 0.3));
      roundRect(ctx, x, y, bw, bH, 12 * scale);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.save();
      roundRect(ctx, x, y, bw, bH, 12 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, bw, bH, t + i * 0.12, 0.35);
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 28 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('$' + Math.round(v * bP), x + bw / 2, y - 16 * scale + drift(t, 2 * scale, 0.85, i));
      setFont(ctx, 700, 20 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('ROUND ' + (i + 1), x + bw / 2, bottom + 30 * scale);
      ctx.restore();

      // Arrow to next
      if (i < rounds - 1) {
        const aP = seg(t, D, 0.2 + i * 0.14, 0.15, easeOutCubic);
        if (aP > 0) {
          const ax = left + (i + 1) * colW;
          ctx.save();
          ctx.globalAlpha = aP;
          ctx.strokeStyle = accent;
          ctx.lineWidth = 4 * scale;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(ax - 14 * scale, bottom - bH * 0.5);
          ctx.lineTo(ax + 10 * scale, bottom - bH * 0.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(ax + 2 * scale, bottom - bH * 0.5 - 9 * scale);
          ctx.lineTo(ax + 14 * scale, bottom - bH * 0.5);
          ctx.lineTo(ax + 2 * scale, bottom - bH * 0.5 + 9 * scale);
          ctx.stroke();
          const u = (t * 0.35 + i * 0.2) % 1;
          ctx.beginPath();
          ctx.arc(lerp(ax - 14 * scale, ax + 10 * scale, u), bottom - bH * 0.5, 3 * scale, 0, Math.PI * 2);
          ctx.fillStyle = withAlpha(accent, 0.5 + 0.4 * pulse(t, 1.6, 0.4, 1));
          ctx.fill();
          ctx.restore();
        }
      }
    });

    const tP = seg(t, D, 0.7, 0.22, easeOutBack);
    if (tP > 0) {
      ctx.save();
      ctx.globalAlpha = tP * pulse(t, 1.1, 0.8, 1);
      drawPill(ctx, `💥 $${Math.round(base)} BASE → $${Math.round(total)} DEPOSITS CREATED`, w / 2, h * 0.86, {
        fontSize: 26 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 24 * scale, padY: 10 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, left + (rounds - 0.5) * colW, bottom - (bottom - top) * 0.4, ringP, accent, scale);
  }
};

/* ==========================================================
   4. RUN ON THE BANK GAUGE
   ========================================================== */
export const RunOnBankGauge = {
  id: 'run-on-bank',
  name: 'Run on the Bank Gauge',
  icon: '🏃',
  category: 'Financial Plumbing',
  duration: 5,
  defaults: { outflow: 18, threshold: 20, name: 'REGIONAL BANKS', accent: '#ef4444' },
  fields: [
    { key: 'outflow', label: 'Deposit Outflow %/day', type: 'number' },
    { key: 'threshold', label: 'Panic Threshold %', type: 'number' },
    { key: 'name', label: 'Bank Group', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const out = clamp(Number(p.outflow || 0), 0, 40);
    const thr = clamp(Number(p.threshold || 20), 1, 40);
    const panic = out >= thr;
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'DEPOSIT OUTFLOW SPEEDOMETER', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.58;
    const radius = Math.min(w, h) * 0.27;
    const startA = Math.PI, endA = 2 * Math.PI;
    const maxV = 40;

    // Zones
    const zones = [
      { to: 10, c: '#22c55e', l: 'STABLE' },
      { to: thr, c: '#f59e0b', l: 'STRAIN' },
      { to: 40, c: '#ef4444', l: 'RUN' }
    ];
    let from = 0;
    const arcP = seg(t, D, 0.1, 0.3, easeOutCubic);
    zones.forEach(z => {
      ctx.save();
      ctx.globalAlpha = arcP * 0.4;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startA + (endA - startA) * (from / maxV), startA + (endA - startA) * (z.to / maxV));
      ctx.strokeStyle = z.c;
      ctx.lineWidth = 30 * scale;
      ctx.stroke();
      const midA = startA + (endA - startA) * ((from + z.to) / 2 / maxV);
      ctx.globalAlpha = arcP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 18 * scale);
      ctx.fillStyle = z.c;
      ctx.fillText(z.l, cx + Math.cos(midA) * (radius + 56 * scale), cy + Math.sin(midA) * (radius + 56 * scale));
      ctx.restore();
      from = z.to;
    });

    // Threshold tick
    const thA = startA + (endA - startA) * (thr / maxV);
    ctx.save();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(thA) * (radius - 24 * scale), cy + Math.sin(thA) * (radius - 24 * scale));
    ctx.lineTo(cx + Math.cos(thA) * (radius + 24 * scale), cy + Math.sin(thA) * (radius + 24 * scale));
    ctx.stroke();
    ctx.restore();

    // Needle
    const nP = seg(t, D, 0.25, 0.5, easeOutBack);
    const nA = startA + (endA - startA) * (out / maxV) * nP;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(nA);
    ctx.beginPath();
    ctx.moveTo(-12 * scale, 0); ctx.lineTo(0, -6 * scale); ctx.lineTo(radius - 40 * scale, 0); ctx.lineTo(0, 6 * scale);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.rotate(-nA);
    ctx.beginPath(); ctx.arc(0, 0, 14 * scale, 0, Math.PI * 2);
    ctx.fillStyle = panic ? '#ef4444' : '#f59e0b';
    ctx.fill();
    ctx.restore();

    // Readout
    const cP = seg(t, D, 0.35, 0.4, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 84 * scale);
    ctx.fillStyle = panic ? '#ef4444' : '#f59e0b';
    ctx.shadowColor = panic ? '#ef4444' : '#f59e0b';
    ctx.shadowBlur = 20 * scale;
    ctx.fillText((out * cP).toFixed(0) + '%', cx, cy + 76 * scale);
    ctx.shadowBlur = 0;
    setFont(ctx, 600, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('DEPOSITS OUT / DAY — ' + (p.name || ''), cx, cy + 126 * scale);
    ctx.restore();

    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, panic ? '🚨 BANK RUN IN PROGRESS' : '⚠ APPROACHING PANIC THRESHOLD', cx, h * 0.90, {
        fontSize: 26 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
        weight: 900, padX: 24 * scale, padY: 10 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   5. SOVEREIGN BLOC POLARIZER
   ========================================================== */
export const BlocPolarizer = {
  id: 'bloc-polarizer',
  name: 'Sovereign Bloc Polarizer',
  icon: '🧲',
  category: 'Geopolitics & Supply Chains',
  duration: 6,
  defaults: {
    g7: 44, brics: 37, nonAligned: 19,
    shifters: '+3 countries joined BRICS in 2024',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'g7', label: 'G7 Share %', type: 'number' },
    { key: 'brics', label: 'BRICS+ Share %', type: 'number' },
    { key: 'nonAligned', label: 'Non-Aligned %', type: 'number' },
    { key: 'shifters', label: 'Shift Note', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'THE MULTIPOLAR SHIFT — BLOC GRAVITY', accent, scale, t, D, 'center');

    const g7 = Number(p.g7 || 44), br = Number(p.brics || 37);
    const rG = Math.min(w, h) * 0.13 * (g7 / 44);
    const rB = Math.min(w, h) * 0.15 * (br / 37);
    const G = { x: w * 0.26, y: h * 0.52 }, B = { x: w * 0.74, y: h * 0.52 };

    // Blocs
    const bP = seg(t, D, 0.1, 0.3, easeOutBack);
    ctx.save();
    ctx.globalAlpha = bP;
    const gY = G.y + drift(t, 3 * scale, 0.5);
    const bY = B.y + drift(t, 3 * scale, 0.55, 1);
    ctx.beginPath(); ctx.arc(G.x, gY, rG * pulse(t, 0.7, 0.97, 1.04), 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56,189,248,0.15)';
    ctx.fill();
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3 * scale;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 12 * scale * pulse(t, 1.0, 0.4, 1);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    setFont(ctx, 900, 34 * scale); ctx.fillStyle = '#38bdf8';
    ctx.fillText('G7', G.x, gY - 12 * scale);
    setFont(ctx, 800, 26 * scale);
    ctx.fillText(g7 + '%', G.x, gY + 26 * scale);

    ctx.beginPath(); ctx.arc(B.x, bY, rB * pulse(t, 0.75, 0.97, 1.05), 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.15);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale * pulse(t, 1.05, 0.4, 1);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = accent;
    setFont(ctx, 900, 34 * scale);
    ctx.fillText('BRICS+', B.x, bY - 12 * scale);
    setFont(ctx, 800, 26 * scale);
    ctx.fillText(br + '%', B.x, bY + 26 * scale);
    ctx.restore();

    // Migrating country dots (G7 → BRICS)
    const m0 = { x: G.x + rG, y: G.y - 30 * scale };
    const m1 = { x: w / 2, y: h * 0.30 };
    const m2 = { x: B.x - rB, y: B.y - 30 * scale };
    for (let k = 0; k < 3; k++) {
      const u = (t * 0.14 + k * 0.33) % 1;
      const pt = qPoint(m0, m1, m2, u);
      ctx.save();
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 9 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent; ctx.shadowBlur = 12 * scale;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();
    }

    // Non-aligned small circle top
    const nP = seg(t, D, 0.3, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = nP;
    ctx.beginPath(); ctx.arc(w / 2, h * 0.78, 40 * scale, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(148,163,184,0.12)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148,163,184,0.4)'; ctx.lineWidth = 2 * scale; ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    setFont(ctx, 700, 16 * scale); ctx.fillStyle = '#94a3b8';
    ctx.fillText('NON-ALIGNED', w / 2, h * 0.78 - 8 * scale);
    setFont(ctx, 800, 20 * scale); ctx.fillStyle = '#e2e8f0';
    ctx.fillText(Number(p.nonAligned || 19) + '%', w / 2, h * 0.78 + 14 * scale);
    ctx.restore();

    const sP = seg(t, D, 0.6, 0.22, easeOutBack);
    if (sP > 0) {
      ctx.save();
      ctx.globalAlpha = sP * pulse(t, 1.1, 0.8, 1);
      drawPill(ctx, '🧲 ' + (p.shifters || ''), w / 2, h * 0.24, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, B.x, B.y, ringP, accent, scale);
  }
};

/* ==========================================================
   6. MINERAL CONCENTRATION GLOBE
   ========================================================== */
export const MineralGlobe = {
  id: 'mineral-globe',
  name: 'Mineral Concentration Globe',
  icon: '🌐',
  category: 'Geopolitics & Supply Chains',
  duration: 6,
  defaults: {
    minerals: 'Lithium | Chile | 44\nCobalt | DRC | 70\nGraphite | China | 68',
    accent: '#22c55e'
  },
  fields: [
    { key: 'minerals', label: 'Rows (Mineral | Origin | Share %)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'CRITICAL MINERALS — WHO HOLDS THE ORE', accent, scale, t, D, 'left');

    const gx = w * 0.30, gy = h * 0.54, gr = Math.min(w, h) * 0.24;

    // Globe
    const gP = seg(t, D, 0.08, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = gP;
    ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56,189,248,0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148,163,184,0.4)';
    ctx.lineWidth = 2.5 * scale;
    ctx.stroke();

    // Rotating meridians
    for (let m = 0; m < 3; m++) {
      const ph = Math.sin(t * 0.8 + m * 1.05);
      ctx.beginPath();
      ctx.ellipse(gx, gy, Math.abs(ph) * gr, gr, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(148,163,184,0.2)';
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(gx, gy, gr, gr * 0.35, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const rows = parseLines(p.minerals).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { m: a[0] || '', o: a[1] || '', s: parseFloat(a[2]) || 0 };
    }).slice(0, 3);
    const ANG = [-2.2, -0.6, 0.9];
    const F = { x: w * 0.84, y: h * 0.54 };

    rows.forEach((r, i) => {
      const a = ANG[i % ANG.length];
      const ox = gx + Math.cos(a) * gr * 0.8;
      const oy = gy + Math.sin(a) * gr * 0.8;
      const rP = seg(t, D, 0.25 + i * 0.14, 0.25, easeOutCubic);
      if (rP <= 0) return;

      ctx.save();
      ctx.globalAlpha = rP;

      // Origin pulse
      for (let q = 0; q < 2; q++) {
        const ph = ((t * 0.7 + q * 0.5) % 1);
        ctx.beginPath(); ctx.arc(ox, oy, ph * 30 * scale, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(accent, (1 - ph) * 0.5);
        ctx.lineWidth = 2 * scale;
        ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(ox, oy, 8 * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent; ctx.fill();

      // Flow line to factory
      ctx.strokeStyle = withAlpha(accent, 0.5);
      ctx.setLineDash([8 * scale, 6 * scale]);
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.quadraticCurveTo((ox + F.x) / 2, Math.min(oy, F.y) - 60 * scale, F.x, F.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Label chip
      setFont(ctx, 800, 20 * scale);
      const txt = `${r.m} — ${r.o} ${r.s}%`;
      const tw = ctx.measureText(txt).width;
      roundRect(ctx, ox - tw / 2 - 12 * scale, oy + 24 * scale, tw + 24 * scale, 36 * scale, 8 * scale);
      ctx.fillStyle = 'rgba(8,15,30,0.92)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.4);
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(txt, ox, oy + 42 * scale);
      ctx.restore();
    });

    // Factory node
    const fP = seg(t, D, 0.5, 0.25, easeOutBack);
    if (fP > 0) {
      ctx.save();
      ctx.globalAlpha = fP;
      ctx.beginPath(); ctx.arc(F.x, F.y, 46 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.15);
      ctx.fill();
      ctx.strokeStyle = accent; ctx.lineWidth = 3 * scale; ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      setFont(ctx, 400, 40 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('🏭', F.x, F.y);
      setFont(ctx, 800, 18 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('GIGAFACTORIES', F.x, F.y + 70 * scale);
      ctx.restore();
    }
  }
};

/* ==========================================================
   7. FOREIGN AID CAPITAL FLOW
   ========================================================== */
export const AidCapitalFlow = {
  id: 'aid-capital-flow',
  name: 'Sovereign Capital Flow',
  icon: '🕌',
  category: 'Geopolitics & Supply Chains',
  duration: 6,
  defaults: {
    fund: 'GULF SWFs', amount: 62,
    targets: 'Morocco | 12\nEgypt | 18\nIndia | 32',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'fund', label: 'Fund Name', type: 'text' },
    { key: 'amount', label: 'Total ($B)', type: 'number' },
    { key: 'targets', label: 'Rows (Country | $B)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'SOVEREIGN CAPITAL — FDI FLOWS', accent, scale, t, D, 'left');

    const S = { x: w * 0.16, y: h * 0.34 };
    const targets = parseLines(p.targets).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { n: a[0] || '', v: parseFloat(a[1]) || 0 };
    }).slice(0, 4);
    const maxV = Math.max(...targets.map(x => x.v), 1);

    // Source node
    const sP = seg(t, D, 0.08, 0.25, easeOutBack);
    ctx.save();
    ctx.globalAlpha = sP;
    ctx.beginPath(); ctx.arc(S.x, S.y, 52 * scale * pulse(t, 0.9, 0.96, 1.05), 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.15);
    ctx.fill();
    ctx.strokeStyle = accent; ctx.lineWidth = 3 * scale;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale * pulse(t, 1.1, 0.4, 1);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    setFont(ctx, 900, 20 * scale); ctx.fillStyle = accent;
    ctx.fillText(p.fund || 'FUND', S.x, S.y + drift(t, 1.5 * scale, 0.7));
    ctx.restore();

    targets.forEach((tg, i) => {
      const T = { x: w * 0.82, y: h * (0.30 + i * 0.16) };
      const fP = seg(t, D, 0.2 + i * 0.12, 0.3, easeInOutCubic);
      if (fP <= 0) return;

      const width = 3 * scale + (tg.v / maxV) * 9 * scale;
      const mid = { x: (S.x + T.x) / 2, y: (S.y + T.y) / 2 - 40 * scale };

      ctx.save();
      ctx.globalAlpha = fP;
      ctx.strokeStyle = withAlpha(accent, 0.6);
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      const steps = 20;
      for (let s = 0; s <= steps * fP; s++) {
        const pt = qPoint(S, mid, T, s / steps);
        if (s === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Flow pulse
      const u = (t * 0.25 + i * 0.2) % 1;
      const pt = qPoint(S, mid, T, u);
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 7 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent; ctx.shadowBlur = 10 * scale;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Target node + amount
      ctx.beginPath(); ctx.arc(T.x, T.y, 30 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(8,15,30,0.95)';
      ctx.fill();
      ctx.strokeStyle = accent; ctx.lineWidth = 2.5 * scale; ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      setFont(ctx, 800, 16 * scale); ctx.fillStyle = '#f8fafc';
      ctx.fillText(truncate(tg.n, 10), T.x, T.y);

      rightPill(ctx, `$${(tg.v * fP).toFixed(0)}B`, T.x - 60 * scale, T.y, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 14 * scale, padY: 7 * scale
      });
      ctx.restore();
    });

    const tP = seg(t, D, 0.65, 0.22, easeOutBack);
    if (tP > 0) {
      ctx.save();
      ctx.globalAlpha = tP * pulse(t, 1.1, 0.8, 1);
      drawPill(ctx, `💰 TOTAL DEPLOYED $${Number(p.amount || 0)}B`, w / 2, h * 0.88, {
        fontSize: 26 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 24 * scale, padY: 10 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, S.x, S.y, ringP, accent, scale);
  }
};

/* ==========================================================
   8. STRATEGIC RESERVE CROSSHAIR
   ========================================================== */
export const ReserveCrosshair = {
  id: 'reserve-crosshair',
  name: 'Reserve Days Crosshair',
  icon: '🎯',
  category: 'Geopolitics & Supply Chains',
  duration: 5,
  defaults: { name: 'US SPR', stock: 347, daily: 2.4, accent: '#ef4444' },
  fields: [
    { key: 'name', label: 'Reserve Name', type: 'text' },
    { key: 'stock', label: 'Stock (M)', type: 'number' },
    { key: 'daily', label: 'Daily Consumption (M)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const days = Number(p.stock || 0) / Math.max(Number(p.daily || 1), 0.01);
    const critical = days < 30;
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'STRATEGIC RESERVE — DAYS OF COVER', accent, scale, t, D, 'left');

    const cx = w * 0.36, cy = h * 0.54;
    const R = Math.min(w, h) * 0.22;

    // Barrel circle
    const bP = seg(t, D, 0.08, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = bP;
    ctx.beginPath(); ctx.arc(cx, cy, R * pulse(t, 0.7, 0.98, 1.03), 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.10);
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.6);
    ctx.lineWidth = 4 * scale;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 14 * scale * pulse(t, 1.05, 0.4, 1);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();

    // Rotating crosshair
    const rot = t * 0.6 + drift(t, 0.08, 1.4);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.strokeStyle = critical ? '#ef4444' : '#22c55e';
    ctx.lineWidth = 3 * scale;
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(R * 0.75, 0);
      ctx.lineTo(R * 1.15, 0);
      ctx.stroke();
    }
    ctx.restore();

    // Days count-up
    const cP = seg(t, D, 0.25, 0.5, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 90 * scale);
    ctx.fillStyle = critical ? '#ef4444' : '#22c55e';
    ctx.shadowColor = critical ? '#ef4444' : '#22c55e';
    ctx.shadowBlur = 24 * scale * pulse(t, 1.15, 0.55, 1);
    ctx.fillText(Math.round(days * cP), cx, cy - 8 * scale + drift(t, 2 * scale, 0.6));
    ctx.shadowBlur = 0;
    setFont(ctx, 700, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('DAYS OF CONSUMPTION', cx, cy + 48 * scale);
    ctx.restore();

    // Right readout
    const rP = seg(t, D, 0.5, 0.25, easeOutCubic);
    if (rP > 0) {
      ctx.save();
      ctx.globalAlpha = rP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 30 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(p.name || 'RESERVE', w * 0.62, h * 0.44);
      setFont(ctx, 600, 24 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`STOCK ${Number(p.stock || 0)}M  •  BURN ${Number(p.daily || 0)}M/DAY`, w * 0.62, h * 0.52);

      ctx.globalAlpha = rP * pulse(t, critical ? 1.4 : 0.9, 0.78, 1);
      drawPill(ctx, critical ? '🚨 CRITICAL — UNDER 30 DAYS' : '✓ ADEQUATE COVER', w * 0.74, h * 0.62, {
        fontSize: 24 * scale,
        bg: critical ? withAlpha('#ef4444', 0.16) : withAlpha('#22c55e', 0.14),
        color: critical ? '#ef4444' : '#22c55e',
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, cx, cy, ringP, accent, scale);
  }
};

/* ==========================================================
   9. SEC 10-K RISK HIGHLIGHTER
   ========================================================== */
export const SECRiskHighlighter = {
  id: 'sec-10k-highlighter',
  name: 'SEC 10-K Risk Highlighter',
  icon: '🔍',
  category: 'Regulatory & Law',
  duration: 6,
  defaults: {
    company: 'ACME CORP — 10-K',
    risk: 'The Company may be unable to refinance $4.2B of senior notes maturing in 2026.',
    page: 'p. 47',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'company', label: 'Filing Name', type: 'text' },
    { key: 'risk', label: 'Buried Risk Factor', type: 'textarea' },
    { key: 'page', label: 'Page Ref', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const docW = Math.min(w * 0.56, 900 * scale);
    const docH = h * 0.66;
    const docX = (w - docW) / 2;
    const docY = h * 0.18;

    const dP = seg(t, D, 0.06, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = dP;
    roundRect(ctx, docX, docY, docW, docH, 10 * scale);
    ctx.fillStyle = 'rgba(248,250,252,0.97)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, docX, docY, docW, docH, 10 * scale);
    ctx.clip();
    drawSheen(ctx, docX, docY, docW, docH, t, 0.28);
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 26 * scale);
    ctx.fillStyle = '#0f172a';
    ctx.fillText(truncate(p.company || '10-K FILING', 40), docX + docW / 2, docY + 46 * scale);

    // Filler lines
    const riskIdx = 7;
    for (let i = 0; i < 11; i++) {
      const ly = docY + 84 * scale + i * 34 * scale;
      if (i === riskIdx) continue;
      ctx.fillStyle = 'rgba(100,116,139,0.35)';
      const lw = docW * (0.6 + hash01(i * 3.1) * 0.3);
      ctx.fillRect(docX + 40 * scale, ly, lw, 8 * scale);
    }

    // Risk line (small text)
    const ry = docY + 84 * scale + riskIdx * 34 * scale;
    setFont(ctx, 600, 15 * scale);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#334155';
    ctx.fillText(truncate(p.risk || '', 70), docX + 40 * scale, ry + 8 * scale);

    // Yellow highlight sweep
    const hlP = seg(t, D, 0.45, 0.25, easeInOutCubic);
    if (hlP > 0) {
      ctx.globalAlpha = dP * (0.4 + 0.18 * pulse(t, 1.2, 0.5, 1));
      ctx.fillStyle = '#facc15';
      ctx.fillRect(docX + 36 * scale, ry - 6 * scale, (docW - 80 * scale) * hlP, 22 * scale);
      ctx.globalAlpha = dP;
    }
    ctx.restore();

    // Magnifier traveling to the risk line
    const lensR = 80 * scale;
    const lensPath = seg(t, D, 0.2, 0.3, easeInOutCubic);
    const hold = lensPath >= 1;
    const lx = lerp(docX + docW * 0.7, docX + docW * 0.45, lensPath) + (hold ? drift(t, 3 * scale, 0.7) : 0);
    const ly = lerp(docY + docH * 0.25, ry, lensPath) + (hold ? drift(t, 2 * scale, 0.85, 1) : 0);

    ctx.save();
    // Lens interior (zoomed text)
    ctx.beginPath();
    ctx.arc(lx, ly, lensR, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.98)';
    ctx.fill();
    ctx.clip();
    setFont(ctx, 700, 22 * scale);
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const zoomLines = wrapText(ctx, p.risk || '', lensR * 1.7).slice(0, 4);
    zoomLines.forEach((ln, li) => {
      ctx.fillText(ln, lx - lensR * 0.85, ly - lensR * 0.5 + li * 30 * scale);
    });
    ctx.restore();

    // Lens rim + handle
    ctx.save();
    ctx.beginPath();
    ctx.arc(lx, ly, lensR, 0, Math.PI * 2);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6 * scale;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(lx + lensR * 0.72, ly + lensR * 0.72);
    ctx.lineTo(lx + lensR * 1.25, ly + lensR * 1.25);
    ctx.lineWidth = 10 * scale;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // Page pill
    const pP = seg(t, D, 0.6, 0.2, easeOutBack);
    if (pP > 0) {
      ctx.save();
      ctx.globalAlpha = pP * pulse(t, 1.1, 0.8, 1);
      drawPill(ctx, '📄 BURIED ON ' + (p.page || 'p. 47'), docX + docW - 110 * scale, docY + 40 * scale, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.9), color: '#050a12',
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      drawPill(ctx, '⚠ READ THE FINE PRINT', w / 2, h * 0.90, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, docX + docW * 0.45, ry, ringP, accent, scale);
  }
};

/* ==========================================================
   10. CENTRAL BANK DUAL MANDATE
   ========================================================== */
export const DualMandate = {
  id: 'dual-mandate',
  name: 'Dual Mandate Scale',
  icon: '⚖️',
  category: 'Regulatory & Law',
  duration: 5,
  defaults: {
    inflation: 3.1, inflTarget: 2.0,
    unemployment: 4.2, unempTarget: 4.0,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'inflation', label: 'Inflation %', type: 'number' },
    { key: 'inflTarget', label: 'Inflation Target %', type: 'number' },
    { key: 'unemployment', label: 'Unemployment %', type: 'number' },
    { key: 'unempTarget', label: 'Full-Employment %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'THE DUAL MANDATE — MISSION BALANCE', accent, scale, t, D, 'center');

    const infl = Number(p.inflation || 0), iT = Number(p.inflTarget || 2);
    const unemp = Number(p.unemployment || 0), uT = Number(p.unempTarget || 4);
    const inflDev = infl - iT, unempDev = unemp - uT;
    const tilt = clamp((inflDev - unempDev) / 3, -1, 1) * 0.18;

    const pivotX = w / 2, pivotY = h * 0.56;
    const beamLen = Math.min(w * 0.32, 500 * scale);
    const tP = seg(t, D, 0.15, 0.4, easeOutCubic);
    const ang = tilt * tP;

    const LX = pivotX - Math.cos(ang) * beamLen;
    const LY = pivotY + Math.sin(ang) * beamLen;
    const RX = pivotX + Math.cos(ang) * beamLen;
    const RY = pivotY - Math.sin(ang) * beamLen;

    // Pedestal
    const pP = seg(t, D, 0.08, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = pP;
    ctx.beginPath();
    ctx.moveTo(pivotX - 100 * scale, h * 0.80);
    ctx.lineTo(pivotX + 100 * scale, h * 0.80);
    ctx.lineTo(pivotX + 60 * scale, pivotY + 20 * scale);
    ctx.lineTo(pivotX - 60 * scale, pivotY + 20 * scale);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    ctx.restore();

    // Beam
    ctx.save();
    ctx.globalAlpha = tP;
    ctx.beginPath();
    ctx.moveTo(LX, LY); ctx.lineTo(RX, RY);
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 10 * scale;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.beginPath(); ctx.arc(pivotX, pivotY, 16 * scale, 0, Math.PI * 2);
    ctx.fillStyle = accent; ctx.fill();
    ctx.restore();

    // Pans
    function pan(x, y, title, value, target, color, delay) {
      const cP = seg(t, D, delay, 0.25, easeOutBack);
      if (cP <= 0) return;
      const drop = 70 * scale;
      const panY = y + drop;
      ctx.save();
      ctx.globalAlpha = cP;
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x - 60 * scale, panY);
      ctx.moveTo(x, y); ctx.lineTo(x + 60 * scale, panY);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(x, panY, 80 * scale, 20 * scale, 0, 0, Math.PI);
      ctx.fillStyle = withAlpha(color, 0.25);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 26 * scale);
      ctx.fillStyle = color;
      ctx.fillText(title, x, panY + 46 * scale);
      setFont(ctx, 900, 34 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(value.toFixed(1) + '%', x, panY + 84 * scale);
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('target ' + target.toFixed(1) + '%', x, panY + 114 * scale);
      ctx.restore();
    }

    pan(LX, LY, '🔥 INFLATION', infl, iT, '#ef4444', 0.3);
    pan(RX, RY, '👷 EMPLOYMENT', unemp, uT, '#22c55e', 0.42);

    // Verdict
    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      const msg = inflDev > 0.5 && unempDev <= 0.2
        ? '⚖️ PRICE-STABILITY PRESSURE — HAWKISH BIAS'
        : unempDev > 0.5 && inflDev <= 0.2
          ? '⚖️ LABOR-MARKET PRESSURE — DOVISH BIAS'
          : '⚖️ MANDATES IN TENSION';
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, msg, w / 2, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.14), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};
