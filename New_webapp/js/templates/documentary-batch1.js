/* ============================================
   documentary-batch1.js — Batch D1 (10 templates)
   Tier 1: causality dominoes, trade-route map,
   chiplet exploded view, iceberg risk, fed redline
   Tier 2: liquidity pipes, feedback loop,
   memory-bus highway, court ruling, K-shaped fork
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines, wrapText,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawSheen, hash01
} from '../engine/renderer.js';

const easeInCubic = p => p * p * p;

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
   1. CAUSALITY DOMINO CHAIN
   ========================================================== */
export const CausalityDominoChain = {
  id: 'causality-domino-chain',
  name: 'Causality Domino Chain',
  icon: '🁣',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: {
    title: 'HOW THE CRISIS PROPAGATES',
    steps: 'Fed Rate Hike\nBank Bond Losses\nLending Contraction\nCorporate Defaults',
    accent: '#ef4444'
  },
  fields: [
    { key: 'title', label: 'Title', type: 'text' },
    { key: 'steps', label: 'Chain Steps (one per line, max 5)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, p.title || 'CHAIN REACTION', accent, scale, t, D, 'center');

    const steps = parseLines(p.steps).slice(0, 5);
    const n = steps.length;
    if (!n) return;

    const left = w * 0.10, right = w * 0.90;
    const baseY = h * 0.62;
    const tileW = Math.min(110 * scale, ((right - left) / n) * 0.42);
    const tileH = 190 * scale;

    steps.forEach((s, i) => {
      const cx = left + ((right - left) * (i + 0.5)) / n;
      const fallP = seg(t, D, 0.14 + i * 0.14, 0.16, easeInCubic);
      const angle = fallP * (Math.PI / 2) * 0.88;

      // Domino tile (pivots at bottom, falls right)
      ctx.save();
      ctx.translate(cx, baseY);
      ctx.rotate(angle);
      const grad = ctx.createLinearGradient(0, -tileH, 0, 0);
      grad.addColorStop(0, i === 0 ? accent : withAlpha(accent, 0.85));
      grad.addColorStop(1, withAlpha(accent, 0.45));
      roundRect(ctx, -tileW / 2, -tileH, tileW, tileH, 10 * scale);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      if (fallP >= 1) {
        ctx.shadowColor = accent;
        ctx.shadowBlur = 16 * scale * pulse(t, 1.1, 0.4, 1);
        ctx.strokeStyle = withAlpha('#ffffff', 0.4);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      // Number on tile
      ctx.rotate(-angle);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 40 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(String(i + 1), cx, baseY - tileH / 2);
      ctx.restore();

      // Label below
      const lP = seg(t, D, 0.1 + i * 0.14, 0.2, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = lP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      fitText(ctx, 700, 24 * scale, s, (right - left) / n - 10 * scale);
      ctx.fillStyle = i === 0 ? accent : '#e2e8f0';
      ctx.fillText(s, cx, baseY + 44 * scale + drift(t, 2 * scale, 0.85, i));
      ctx.restore();

      // Impact chevron when this domino hits the next
      if (i < n - 1) {
        const hitP = seg(t, D, 0.14 + i * 0.14 + 0.14, 0.1, easeOutCubic);
        if (hitP > 0) {
          const ax = cx + tileW / 2 + ((right - left) / n - tileW) / 2;
          ctx.save();
          ctx.globalAlpha = hitP * pulse(t, 1.4, 0.7, 1);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 5 * scale;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(ax - 10 * scale, baseY - tileH * 0.6);
          ctx.lineTo(ax + 8 * scale, baseY - tileH * 0.45);
          ctx.lineTo(ax - 10 * scale, baseY - tileH * 0.3);
          ctx.stroke();
          ctx.restore();
        }
      }
    });

    // Shock label on first + impact flash on last
    const shockP = seg(t, D, 0.06, 0.15, easeOutBack);
    if (shockP > 0) {
      ctx.save();
      ctx.globalAlpha = shockP * pulse(t, 1.2, 0.78, 1);
      drawPill(ctx, '⚡ SHOCK', left + ((right - left) * 0.5) / n, baseY - tileH - 40 * scale, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.9), color: '#050a12',
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
    const lastX = right - ((right - left) * 0.5) / n;
    const endP = seg(t, D, 0.14 + (n - 1) * 0.14 + 0.16, 0.15, easeOutBack);
    if (endP > 0) {
      ctx.save();
      ctx.globalAlpha = endP * pulse(t, 1.3, 0.75, 1);
      drawPill(ctx, '💥 CONTAGION', lastX, baseY - tileH - 40 * scale, {
        fontSize: 22 * scale, bg: withAlpha('#f59e0b', 0.9), color: '#050a12',
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, lastX, baseY - tileH * 0.5, ringP, accent, scale);
  }
};

/* ==========================================================
   2. TRADE ROUTE DIVERT MAP
   ========================================================= */
export const TradeRouteDivert = {
  id: 'trade-route-divert',
  name: 'Trade Route Divert Map',
  icon: '🚢',
  category: 'Geopolitics & Supply Chains',
  duration: 6,
  defaults: {
    routeA: 'SUEZ CANAL', daysA: 12,
    routeB: 'CAPE OF GOOD HOPE', daysB: 26,
    extraCost: 1.0,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'routeA', label: 'Route A (blocked)', type: 'text' },
    { key: 'daysA', label: 'Route A Days', type: 'number' },
    { key: 'routeB', label: 'Route B (divert)', type: 'text' },
    { key: 'daysB', label: 'Route B Days', type: 'number' },
    { key: 'extraCost', label: 'Extra Cost ($M/voyage)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'GLOBAL TRADE ROUTE DIVERSION', accent, scale, t, D, 'left');

    const mapP = seg(t, D, 0.08, 0.25, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = mapP;

    // Landmasses
    const landHover = drift(t, 3 * scale, 0.45);
    roundRect(ctx, w * 0.06, h * 0.28 + landHover, w * 0.34, h * 0.40, 30 * scale);
    ctx.fillStyle = 'rgba(148,163,184,0.10)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148,163,184,0.2)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, w * 0.06, h * 0.28 + landHover, w * 0.34, h * 0.40, 30 * scale);
    ctx.clip();
    drawSheen(ctx, w * 0.06, h * 0.28 + landHover, w * 0.34, h * 0.40, t, 0.28);
    ctx.restore();

    roundRect(ctx, w * 0.60, h * 0.28 - landHover, w * 0.34, h * 0.40, 30 * scale);
    ctx.fillStyle = 'rgba(148,163,184,0.10)';
    ctx.fill();
    ctx.stroke();
    ctx.save();
    roundRect(ctx, w * 0.60, h * 0.28 - landHover, w * 0.34, h * 0.40, 30 * scale);
    ctx.clip();
    drawSheen(ctx, w * 0.60, h * 0.28 - landHover, w * 0.34, h * 0.40, t + 0.4, 0.28);
    ctx.restore();

    // Route A (blocked canal straight)
    const aY = h * 0.42;
    ctx.strokeStyle = withAlpha('#ef4444', 0.5);
    ctx.setLineDash([8 * scale, 8 * scale]);
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.moveTo(w * 0.40, aY);
    ctx.lineTo(w * 0.60, aY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Blockade X
    const bx = w * 0.50;
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 6 * scale;
    ctx.lineCap = 'round';
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = 14 * scale * pulse(t, 1.6, 0.45, 1);
    ctx.beginPath();
    ctx.moveTo(bx - 16 * scale, aY - 16 * scale);
    ctx.lineTo(bx + 16 * scale, aY + 16 * scale);
    ctx.moveTo(bx + 16 * scale, aY - 16 * scale);
    ctx.lineTo(bx - 16 * scale, aY + 16 * scale);
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 22 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText(`${p.routeA || 'SUEZ'} — BLOCKED`, bx, aY - 30 * scale);

    // Route B (long divert curve)
    const p0 = { x: w * 0.30, y: h * 0.62 };
    const p1 = { x: w * 0.50, y: h * 0.92 };
    const p2 = { x: w * 0.70, y: h * 0.62 };
    ctx.strokeStyle = withAlpha(accent, 0.7);
    ctx.setLineDash([10 * scale, 8 * scale]);
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Moving ship + packet trail
    const u = (t * 0.12) % 1;
    const ship = qPoint(p0, p1, p2, u);
    ctx.beginPath();
    ctx.arc(ship.x, ship.y, 10 * scale * pulse(t, 1.15, 0.92, 1.08), 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 14 * scale * pulse(t, 1.1, 0.6, 1);
    ctx.fill();
    ctx.shadowBlur = 0;
    for (let k = 0; k < 4; k++) {
      const pu = (t * 0.18 + hash01(k * 4.2) * 0.1 + k * 0.22) % 1;
      const pkt = qPoint(p0, p1, p2, pu);
      ctx.beginPath();
      ctx.arc(pkt.x, pkt.y, 3.2 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha('#ffffff', 0.35 + 0.4 * pulse(t, 1.8, 0.4, 1));
      ctx.fill();
    }
    ctx.textAlign = 'center';
    setFont(ctx, 400, 22 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('🚢', ship.x, ship.y - 20 * scale + drift(t, 2 * scale, 1.1));

    ctx.textAlign = 'center';
    setFont(ctx, 800, 24 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(p.routeB || 'CAPE ROUTE', w * 0.50, h * 0.86);

    ctx.restore();

    // Counters
    const cP = seg(t, D, 0.4, 0.25, easeOutBack);
    if (cP > 0) {
      const extra = Number(p.daysB || 0) - Number(p.daysA || 0);
      ctx.save();
      ctx.globalAlpha = cP * pulse(t, 0.9, 0.86, 1);
      rightPill(ctx, `+${extra} DAYS TRANSIT`, w * 0.94, h * 0.24, {
        fontSize: 26 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
        weight: 900, padX: 20 * scale, padY: 9 * scale
      });
      rightPill(ctx, `+$${Number(p.extraCost || 0).toFixed(1)}M FUEL / VOYAGE`, w * 0.94, h * 0.30, {
        fontSize: 24 * scale, bg: withAlpha('#f59e0b', 0.16), color: '#f59e0b',
        weight: 800, padX: 18 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, bx, aY, ringP, '#ef4444', scale);
  }
};

/* ==========================================================
   3. 3D CHIPLET EXPLODED VIEW
   ========================================================== */
export const ChipletExploded = {
  id: 'chiplet-exploded',
  name: 'Chiplet Exploded View',
  icon: '🧩',
  category: 'Hardware & Silicon',
  duration: 6,
  defaults: {
    layers: 'Heatsink | vapor chamber\nLogic Die | 4nm compute\nHBM4 Stack | 8-high memory\nSilicon Interposer | 2.5D fabric\nGlass Substrate | TGV core',
    accent: '#76b900'
  },
  fields: [
    { key: 'layers', label: 'Rows (Layer | Spec)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#76b900';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'ADVANCED PACKAGE — EXPLODED VIEW', accent, scale, t, D, 'left');

    const layers = parseLines(p.layers).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { name: parts[0] || '', spec: parts[1] || '' };
    }).slice(0, 6);
    const n = layers.length;
    if (!n) return;

    const portrait = h > w * 1.15;
    const cx = portrait ? w * 0.42 : w * 0.36;
    const explode = seg(t, D, 0.10, 0.48, easeOutCubic);
    const hover = drift(t, 6 * scale, 0.5);
    const gap = lerp(10, 58, explode) * scale;
    const colors = ['#94a3b8', accent, '#a78bfa', '#38bdf8', '#f59e0b', '#64748b'];
    const stackH = (n - 1) * gap;
    const baseY = h * 0.62 + hover;

    layers.forEach((L, i) => {
      const z = n - 1 - i;
      const eP = seg(t, D, 0.08 + i * 0.07, 0.22, easeOutCubic);
      if (eP <= 0) return;
      const col = colors[i % colors.length];
      const bw = (portrait ? w * 0.46 : w * 0.34) * (1 - i * 0.04);
      const th = 16 * scale;
      const skew = 22 * scale;
      const y = baseY - z * gap;
      const x = cx + z * 6 * scale;

      ctx.save();
      popIn(ctx, eP, 12 * scale);
      ctx.translate(x, y);
      ctx.scale(slamScale(eP), slamScale(eP));
      ctx.translate(-x, -y);
      ctx.beginPath();
      ctx.moveTo(x - bw / 2 + skew, y - th);
      ctx.lineTo(x + bw / 2 + skew, y - th);
      ctx.lineTo(x + bw / 2, y);
      ctx.lineTo(x - bw / 2, y);
      ctx.closePath();
      ctx.fillStyle = withAlpha(col, 0.55);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x - bw / 2, y);
      ctx.lineTo(x + bw / 2, y);
      ctx.lineTo(x + bw / 2, y + 22 * scale);
      ctx.lineTo(x - bw / 2, y + 22 * scale);
      ctx.closePath();
      ctx.fillStyle = withAlpha(col, 0.28);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + bw / 2, y);
      ctx.lineTo(x + bw / 2 + skew, y - th);
      ctx.lineTo(x + bw / 2 + skew, y - th + 22 * scale);
      ctx.lineTo(x + bw / 2, y + 22 * scale);
      ctx.closePath();
      ctx.fillStyle = withAlpha(col, 0.18);
      ctx.fill();
      ctx.strokeStyle = withAlpha('#ffffff', 0.35);
      ctx.lineWidth = 1.4 * scale;
      ctx.stroke();
      ctx.save();
      ctx.beginPath();
      ctx.rect(x - bw / 2, y, bw + skew, 22 * scale);
      ctx.clip();
      drawSheen(ctx, x - bw / 2, y - th, bw + skew, 40 * scale, t + i * 0.15, 0.3);
      ctx.restore();

      if (i === n - 2 || String(L.name).toLowerCase().includes('interposer')) {
        for (let k = 0; k < 9; k++) {
          const tx = x - bw / 2 + 16 * scale + k * ((bw - 32 * scale) / 8);
          ctx.strokeStyle = withAlpha('#e2e8f0', 0.35);
          ctx.lineWidth = 1 * scale;
          ctx.beginPath();
          ctx.moveTo(tx, y + 4 * scale);
          ctx.lineTo(tx + (k % 2 ? 18 : -18) * scale, y + 18 * scale);
          ctx.stroke();
        }
      }

      if (i < n - 1) {
        for (let v = 0; v < 5; v++) {
          const vx = x - bw * 0.32 + hash01(i * 11 + v) * bw * 0.64;
          ctx.strokeStyle = withAlpha(col, 0.45);
          ctx.lineWidth = 1.5 * scale;
          ctx.setLineDash([3 * scale, 4 * scale]);
          ctx.beginPath();
          ctx.moveTo(vx, y + 22 * scale);
          ctx.lineTo(vx - 6 * scale, y + gap);
          ctx.stroke();
          ctx.setLineDash([]);
          const u = (t * 0.4 + v * 0.18 + i * 0.1) % 1;
          ctx.beginPath();
          ctx.arc(vx - 6 * scale * u, y + 22 * scale + u * (gap - 8 * scale), 2.2 * scale, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }
      }

      const labP = seg(t, D, 0.22 + i * 0.07, 0.18, easeOutCubic);
      if (labP > 0) {
        const lx = portrait ? x + bw / 2 + skew + 12 * scale : w * 0.62;
        ctx.globalAlpha = labP;
        ctx.strokeStyle = withAlpha('#ffffff', 0.28);
        ctx.lineWidth = 1.5 * scale;
        ctx.beginPath();
        ctx.moveTo(x + bw / 2 + skew, y - th / 2);
        ctx.lineTo(lx, y - th / 2);
        ctx.stroke();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, 16 * scale);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(L.name, lx + 8 * scale, y - th / 2 - 10 * scale);
        setFont(ctx, 600, 13 * scale);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(L.spec, lx + 8 * scale, y - th / 2 + 10 * scale);
      }
      ctx.restore();
    });

    const vP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'HETEROGENEOUS INTEGRATION — CHIPLET ERA', w / 2, h * 0.92, {
        fontSize: 16 * scale, bg: withAlpha(accent, 0.16 * pulse(t, 1.1, 0.7, 1)), color: accent,
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, cx, baseY - stackH, vP, accent, scale);
    }
  }
};

/* ==========================================================
   4. ICEBERG SHADOW RISK
   ========================================================== */
export const IcebergRisk = {
  id: 'iceberg-risk',
  name: 'Iceberg Shadow Risk',
  icon: '🧊',
  category: 'Economic Concepts',
  duration: 6,
  defaults: {
    visibleLabel: 'ON-BALANCE-SHEET DEBT', visiblePct: 10,
    hidden: 'Private credit — $2.1T\nDerivatives — $380T notional\nOff-balance-sheet SPVs',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'visibleLabel', label: 'Visible Label', type: 'text' },
    { key: 'visiblePct', label: 'Visible %', type: 'number' },
    { key: 'hidden', label: 'Hidden Items (one per line)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const waterY = h * 0.44;

    // Sea overlay
    const sea = ctx.createLinearGradient(0, waterY, 0, h);
    sea.addColorStop(0, 'rgba(8,40,70,0.55)');
    sea.addColorStop(1, 'rgba(2,10,25,0.9)');
    ctx.fillStyle = sea;
    ctx.fillRect(0, waterY, w, h - waterY);

    // Waves
    ctx.save();
    ctx.strokeStyle = withAlpha(accent, 0.5);
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 10 * scale) {
      const y = waterY + Math.sin(x / (60 * scale) + t * 2) * 5 * scale;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    const cx = w * 0.36;

    // Iceberg tip (above)
    const tipP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = tipP;
    ctx.beginPath();
    ctx.moveTo(cx - 90 * scale, waterY);
    ctx.lineTo(cx - 20 * scale, waterY - 120 * scale);
    ctx.lineTo(cx + 40 * scale, waterY - 70 * scale);
    ctx.lineTo(cx + 90 * scale, waterY);
    ctx.closePath();
    ctx.fillStyle = 'rgba(226,240,255,0.9)';
    ctx.fill();
    ctx.restore();

    // Hidden mass (below, much bigger)
    const massP = seg(t, D, 0.25, 0.4, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = massP * 0.85;
    ctx.beginPath();
    ctx.moveTo(cx - 90 * scale, waterY);
    ctx.lineTo(cx - 220 * scale, waterY + 260 * scale);
    ctx.lineTo(cx - 60 * scale, waterY + 420 * scale);
    ctx.lineTo(cx + 160 * scale, waterY + 380 * scale);
    ctx.lineTo(cx + 220 * scale, waterY + 140 * scale);
    ctx.lineTo(cx + 90 * scale, waterY);
    ctx.closePath();
    const massGrad = ctx.createLinearGradient(0, waterY, 0, waterY + 420 * scale);
    massGrad.addColorStop(0, withAlpha(accent, 0.5));
    massGrad.addColorStop(1, withAlpha(accent, 0.12));
    ctx.fillStyle = massGrad;
    ctx.fill();
    ctx.restore();

    // Pills
    const vP = seg(t, D, 0.35, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `${Number(p.visiblePct || 10)}% VISIBLE — ${p.visibleLabel || ''}`, cx, waterY - 170 * scale, {
        fontSize: 22 * scale, bg: 'rgba(255,255,255,0.9)', color: '#050a12',
        weight: 900, padX: 18 * scale, padY: 8 * scale
      });
      drawPill(ctx, `${100 - Number(p.visiblePct || 10)}% HIDDEN RISK`, cx, waterY + 60 * scale, {
        fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.85), color: '#ffffff',
        weight: 900, padX: 20 * scale, padY: 9 * scale
      });
      ctx.restore();
    }

    // Hidden items list (right, underwater)
    const hidden = parseLines(p.hidden).slice(0, 4);
    hidden.forEach((hh, i) => {
      const iP = seg(t, D, 0.45 + i * 0.12, 0.25, easeOutCubic);
      if (iP <= 0) return;
      const y = waterY + 120 * scale + i * 76 * scale;
      ctx.save();
      ctx.globalAlpha = iP;
      ctx.translate((1 - iP) * 40 * scale, 0);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 400, 22 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('🔻', w * 0.62, y);
      fitText(ctx, 700, 26 * scale, hh, w * 0.32);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(hh, w * 0.65, y);
      ctx.restore();
    });
  }
};

/* ==========================================================
   5. FED STATEMENT DIFF REDLINE
   ========================================================== */
export const FedStatementDiff = {
  id: 'fed-statement-diff',
  name: 'Fed Statement Redline',
  icon: '🖊️',
  category: 'Regulatory & Law',
  duration: 6,
  defaults: {
    title: 'FOMC STATEMENT — REDLINE vs LAST MEETING',
    lines: '- Inflation remains highly elevated.\n+ The Committee judges risks are moving into better balance.\n= The Committee maintains the target range at 5.25–5.50%.',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title', label: 'Title', type: 'text' },
    { key: 'lines', label: 'Lines (+ added / - removed / = unchanged)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, p.title || 'STATEMENT REDLINE', accent, scale, t, D, 'left');

    // Legend
    const legP = seg(t, D, 0.08, 0.2, easeOutCubic);
    if (legP > 0) {
      ctx.save();
      ctx.globalAlpha = legP * pulse(t, 0.7, 0.86, 1);
      drawPill(ctx, '+ ADDED', w * 0.62, h * 0.205, { fontSize: 16 * scale, bg: withAlpha('#22c55e', 0.16), color: '#22c55e', weight: 900, padX: 12 * scale, padY: 5 * scale });
      drawPill(ctx, '– REMOVED', w * 0.76, h * 0.205, { fontSize: 16 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444', weight: 900, padX: 12 * scale, padY: 5 * scale });
      drawPill(ctx, '= UNCHANGED', w * 0.91, h * 0.205, { fontSize: 16 * scale, bg: 'rgba(255,255,255,0.08)', color: '#94a3b8', weight: 700, padX: 12 * scale, padY: 5 * scale });
      ctx.restore();
    }

    const rows = parseLines(p.lines).map(line => {
      const marker = line.charAt(0);
      const text = line.slice(1).trim();
      return { marker, text };
    }).slice(0, 5);

    const docW = Math.min(w * 0.84, 1400 * scale);
    const docX = (w - docW) / 2;
    let yCursor = h * 0.27;

    rows.forEach((r, i) => {
      const color = r.marker === '+' ? '#22c55e' : r.marker === '-' ? '#ef4444' : '#94a3b8';
      setFont(ctx, 600, 28 * scale);
      const lines = wrapText(ctx, r.text, docW - 140 * scale).slice(0, 3);
      const blockH = lines.length * 42 * scale + 34 * scale;

      const rP = seg(t, D, 0.15 + i * 0.18, 0.25, easeOutCubic);
      if (rP > 0) {
        const rowY = yCursor + drift(t, 1.5 * scale, 0.7, i);
        ctx.save();
        popIn(ctx, rP, 10 * scale);
        ctx.translate(docX + docW / 2, rowY + blockH / 2);
        ctx.scale(slamScale(rP), slamScale(rP));
        ctx.translate(-(docX + docW / 2), -(rowY + blockH / 2));

        // Marker chip
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 900, 26 * scale);
        ctx.fillStyle = color;
        ctx.fillText(r.marker, docX + 40 * scale, rowY + blockH / 2 - 10 * scale);

        // Text lines
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        setFont(ctx, 600, 28 * scale);
        ctx.fillStyle = r.marker === '=' ? '#94a3b8' : '#f8fafc';
        lines.forEach((ln, li) => {
          ctx.fillText(ln, docX + 80 * scale, rowY + 30 * scale + li * 42 * scale);
        });

        // Added: green highlight sweep
        if (r.marker === '+') {
          const sw = seg(t, D, 0.15 + i * 0.18 + 0.15, 0.2, easeInOutCubic);
          ctx.save();
          ctx.globalAlpha = rP * (0.14 + 0.08 * pulse(t, 1.1, 0.5, 1));
          ctx.fillStyle = '#22c55e';
          roundRect(ctx, docX + 70 * scale, rowY, (docW - 120 * scale) * sw, blockH - 12 * scale, 8 * scale);
          ctx.fill();
          ctx.clip();
          drawSheen(ctx, docX + 70 * scale, rowY, docW - 120 * scale, blockH - 12 * scale, t + i * 0.2, 0.4);
          ctx.restore();
        }

        // Removed: strike-through draw
        if (r.marker === '-') {
          const sw = seg(t, D, 0.15 + i * 0.18 + 0.15, 0.2, easeInOutCubic);
          ctx.globalAlpha = rP * pulse(t, 1.2, 0.75, 1);
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 4 * scale;
          ctx.beginPath();
          ctx.moveTo(docX + 80 * scale, rowY + blockH / 2 - 10 * scale);
          ctx.lineTo(docX + 80 * scale + (docW - 160 * scale) * sw, rowY + blockH / 2 - 10 * scale);
          ctx.stroke();
        }

        ctx.restore();
      }
      yCursor += blockH + 10 * scale;
    });
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, docX + 40 * scale, h * 0.32, ringP, accent, scale);
  }
};

/* ==========================================================
   6. LIQUIDITY CONDUIT PIPES
   ========================================================== */
export const LiquidityPipes = {
  id: 'liquidity-pipes',
  name: 'Liquidity Conduit Pipes',
  icon: '🚰',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: {
    nodes: 'Fed RRP | 0.3\nPrimary Dealers | 1.1\nInterbank Repo | 2.4\nBank Reserves | 3.2',
    valve: 0.4,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'nodes', label: 'Rows (Node | $T)', type: 'textarea' },
    { key: 'valve', label: 'Valve Openness (0-1)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'LIQUIDITY PLUMBING — WHERE THE CASH FLOWS', accent, scale, t, D, 'left');

    const nodes = parseLines(p.nodes).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { name: parts[0] || '', val: parseFloat(parts[1]) || 0 };
    }).slice(0, 4);
    const n = nodes.length;
    if (n < 2) return;
    const valve = clamp(Number(p.valve ?? 0.5), 0, 1);
    const maxV = Math.max(...nodes.map(x => x.val), 0.1);

    const y = h * 0.52;
    const xs = nodes.map((_, i) => w * 0.12 + ((w * 0.76) * i) / (n - 1));

    // Pipes + flow particles
    for (let i = 0; i < n - 1; i++) {
      const x1 = xs[i], x2 = xs[i + 1];
      ctx.save();
      roundRect(ctx, x1, y - 16 * scale, x2 - x1, 32 * scale, 16 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.07)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.3);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, x1, y - 16 * scale, x2 - x1, 32 * scale, 16 * scale);
      ctx.clip();
      drawSheen(ctx, x1, y - 16 * scale, x2 - x1, 32 * scale, t + i * 0.2, 0.45);
      ctx.restore();

      // Particles (speed scales with valve)
      const K = 6;
      for (let k = 0; k < K; k++) {
        const u = (t * (0.10 + valve * 0.35) + k / K) % 1;
        const px = x1 + (x2 - x1) * u;
        ctx.beginPath();
        ctx.arc(px, y, (4 + valve * 4) * scale, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha(accent, 0.35 + valve * 0.5);
        ctx.fill();
      }

      // Valve wheel mid-pipe
      const vx = (x1 + x2) / 2;
      ctx.save();
      ctx.translate(vx, y - 34 * scale + drift(t, 2 * scale, 1.1, i));
      ctx.rotate(t * valve * 2);
      ctx.strokeStyle = valve < 0.5 ? '#ef4444' : '#22c55e';
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, 14 * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-14 * scale, 0); ctx.lineTo(14 * scale, 0);
      ctx.moveTo(0, -14 * scale); ctx.lineTo(0, 14 * scale);
      ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(vx, y - 20 * scale);
      ctx.lineTo(vx, y - 34 * scale);
      ctx.stroke();
      ctx.restore();
    }

    // Nodes + gauges
    nodes.forEach((nd, i) => {
      const nP = seg(t, D, 0.12 + i * 0.1, 0.25, easeOutBack);
      if (nP <= 0) return;
      ctx.save();
      ctx.globalAlpha = nP;

      ctx.beginPath();
      ctx.arc(xs[i], y, 34 * scale * pulse(t, 0.9, 0.97, 1.03), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(8,15,30,0.95)';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 10 * scale * pulse(t, 1.1, 0.4, 1);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Mini gauge above
      const gY = y - 90 * scale;
      ctx.beginPath();
      ctx.arc(xs[i], gY, 26 * scale, Math.PI, 2 * Math.PI);
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 6 * scale;
      ctx.stroke();
      const frac = nd.val / maxV;
      ctx.beginPath();
      ctx.arc(xs[i], gY, 26 * scale, Math.PI, Math.PI + Math.PI * frac * nP);
      ctx.strokeStyle = frac > 0.6 ? '#22c55e' : frac > 0.3 ? '#f59e0b' : '#ef4444';
      ctx.stroke();
      const needleA = Math.PI + Math.PI * frac * nP + (nP >= 1 ? drift(t, 0.06, 2.2, i) : 0);
      ctx.save();
      ctx.translate(xs[i], gY);
      ctx.rotate(needleA);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(20 * scale, 0);
      ctx.stroke();
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 20 * scale);
      ctx.fillStyle = '#ffffff';
      const shown = nd.val * nP;
      ctx.fillText('$' + shown.toFixed(1) + 'T', xs[i], y);

      ctx.textBaseline = 'alphabetic';
      fitText(ctx, 700, 22 * scale, nd.name, (w * 0.76) / (n - 1));
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(nd.name, xs[i], y + 70 * scale);
      ctx.restore();
    });

    // QT warning
    const wP = seg(t, D, 0.6, 0.2, easeOutCubic);
    if (wP > 0) {
      ctx.save();
      ctx.globalAlpha = wP * pulse(t, 1.15, 0.78, 1);
      drawPill(ctx, valve < 0.5 ? '⚠ QT — VALVE THROTTLING LIQUIDITY' : '✓ QE — VALVE OPEN, LIQUIDITY FLOWING', w / 2, h * 0.84, {
        fontSize: 24 * scale,
        bg: valve < 0.5 ? withAlpha('#ef4444', 0.16) : withAlpha('#22c55e', 0.14),
        color: valve < 0.5 ? '#ef4444' : '#22c55e',
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, xs[0], y, ringP, accent, scale);
  }
};

/* ==========================================================
   7. VICIOUS FEEDBACK LOOP
   ========================================================== */
export const FeedbackLoop = {
  id: 'feedback-loop',
  name: 'Vicious Feedback Loop',
  icon: '🌀',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: {
    title: 'WAGE–PRICE SPIRAL',
    nodes: 'Prices rise\nWorkers demand pay\nCosts push higher\nPrices rise again',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'title', label: 'Loop Title', type: 'text' },
    { key: 'nodes', label: 'Loop Nodes (4, one per line)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, (p.title || 'FEEDBACK LOOP').toUpperCase(), accent, scale, t, D, 'center');

    const nodes = parseLines(p.nodes).slice(0, 4);
    const n = Math.max(nodes.length, 3);
    const cx = w / 2, cy = h * 0.54;
    const R = Math.min(w, h) * 0.26;

    // Rotating dashed ring
    ctx.save();
    ctx.strokeStyle = withAlpha(accent, 0.35);
    ctx.lineWidth = 4 * scale;
    ctx.setLineDash([14 * scale, 12 * scale]);
    ctx.lineDashOffset = -t * 60 * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Traveling pulse
    const pa = t * 1.1;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx + Math.cos(pa) * R, cy + Math.sin(pa) * R, 12 * scale, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 20 * scale;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();

    // Arrowheads on ring
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI / 2) * i + Math.PI / 4;
      const ax = cx + Math.cos(a) * R, ay = cy + Math.sin(a) * R;
      const tang = a + Math.PI / 2;
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(tang);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.moveTo(-10 * scale, -10 * scale);
      ctx.lineTo(10 * scale, 0);
      ctx.lineTo(-10 * scale, 10 * scale);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Node chips
    nodes.forEach((nd, i) => {
      const a = -Math.PI / 2 + (Math.PI * 2 * i) / n;
      const nx = cx + Math.cos(a) * (R + 90 * scale);
      const ny = cy + Math.sin(a) * (R + 70 * scale);
      const nP = seg(t, D, 0.15 + i * 0.12, 0.25, easeOutBack);
      if (nP <= 0) return;

      ctx.save();
      ctx.globalAlpha = nP;
      setFont(ctx, 700, 24 * scale);
      const tw = ctx.measureText(nd).width;
      const pw = tw + 40 * scale, ph = 52 * scale;
      roundRect(ctx, nx - pw / 2, ny - ph / 2, pw, ph, ph / 2);
      ctx.fillStyle = 'rgba(8,15,30,0.95)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.5);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(nd, nx, ny);
      ctx.restore();
    });

    // Center label
    const cP = seg(t, D, 0.5, 0.25, easeOutBack);
    if (cP > 0) {
      ctx.save();
      ctx.globalAlpha = cP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 30 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('SELF-REINFORCING', cx, cy - 16 * scale);
      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('NO NATURAL BRAKE', cx, cy + 20 * scale);
      ctx.restore();
    }
  }
};

/* ==========================================================
   8. MEMORY BUS HIGHWAY
   ========================================================== */
export const MemoryBusHighway = {
  id: 'memory-bus-highway',
  name: 'Memory Bus Highway',
  icon: '🛣️',
  category: 'Hardware & Silicon',
  duration: 5,
  defaults: {
    busA: 1024, thrA: '512 GB/s',
    busB: 2048, thrB: '1.2 TB/s',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'busA', label: 'Bus A width (bit)', type: 'number' },
    { key: 'thrA', label: 'Bus A throughput', type: 'text' },
    { key: 'busB', label: 'Bus B width (bit)', type: 'number' },
    { key: 'thrB', label: 'Bus B throughput', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'DATA HIGHWAY — BUS WIDTH = BANDWIDTH', accent, scale, t, D, 'left');

    function road(y, roadH, label, thr, cars, speed, color, delay) {
      const rP = seg(t, D, delay, 0.25, easeOutCubic);
      if (rP <= 0) return;
      ctx.save();
      ctx.globalAlpha = rP;

      const rx = w * 0.24, rw = w * 0.66;
      roundRect(ctx, rx, y, rw, roadH, 12 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, rx, y, rw, roadH, 12 * scale);
      ctx.clip();
      drawSheen(ctx, rx, y, rw, roadH, t, 0.38);
      ctx.restore();

      // Center dashes
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.setLineDash([16 * scale, 14 * scale]);
      ctx.lineDashOffset = -t * 80 * scale;
      ctx.beginPath();
      ctx.moveTo(rx + 10 * scale, y + roadH / 2);
      ctx.lineTo(rx + rw - 10 * scale, y + roadH / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Cars (data packets)
      for (let c = 0; c < cars; c++) {
        const u = (t * speed + c / cars) % 1;
        const cxp = rx + rw * u;
        const lane = c % 2 === 0 ? y + roadH * 0.28 : y + roadH * 0.72;
        roundRect(ctx, cxp - 20 * scale, lane - 8 * scale, 40 * scale, 16 * scale, 6 * scale);
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 8 * scale * pulse(t, 1.4, 0.55, 1);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Labels
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      fitText(ctx, 900, 30 * scale, label, w * 0.20);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(label, w * 0.21, y + roadH / 2);

      rightPill(ctx, thr, w * 0.96, y + roadH / 2, {
        fontSize: 24 * scale, bg: withAlpha(color, 0.16), color,
        weight: 900, padX: 18 * scale, padY: 8 * scale
      });
      ctx.restore();
    }

    const hA = 70 * scale, hB = 120 * scale;
    road(h * 0.34, hA, `${p.busA}-BIT`, p.thrA || '', 3, 0.25, '#94a3b8', 0.12);
    road(h * 0.58, hB, `${p.busB}-BIT`, p.thrB || '', 7, 0.45, accent, 0.3);

    const cP = seg(t, D, 0.6, 0.22, easeOutBack);
    if (cP > 0) {
      ctx.save();
      ctx.globalAlpha = cP * pulse(t, 1.1, 0.8, 1);
      drawPill(ctx, '🚀 2.3× MORE DATA PER CLOCK', w / 2, h * 0.86 + drift(t, 2 * scale, 0.9), {
        fontSize: 26 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 10 * scale
      });
      ctx.restore();
    }
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, w * 0.57, h * 0.58 + hB / 2, ringP, accent, scale);
  }
};

/* ==========================================================
   9. COURT DOCKET RULING
   ========================================================== */
export const CourtDocket = {
  id: 'court-docket',
  name: 'Court Docket Ruling',
  icon: '⚖️',
  category: 'Regulatory & Law',
  duration: 6,
  defaults: {
    court: 'U.S. DISTRICT COURT',
    caseName: 'United States v. TechCorp Inc.',
    ruling: 'The Court finds the defendant has willfully maintained monopoly power in the relevant market.',
    verdict: 'ANTITRUST VIOLATION FOUND',
    accent: '#a78bfa'
  },
  fields: [
    { key: 'court', label: 'Court Name', type: 'text' },
    { key: 'caseName', label: 'Case Name', type: 'text' },
    { key: 'ruling', label: 'Ruling Clause', type: 'textarea' },
    { key: 'verdict', label: 'Verdict Stamp', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const docW = Math.min(w * 0.62, 1000 * scale);
    const docH = h * 0.62;
    const docX = (w - docW) / 2;
    const docY = h * 0.20;

    const docP = seg(t, D, 0.06, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = docP;
    ctx.translate(0, (1 - docP) * -60 * scale);

    // Paper
    roundRect(ctx, docX, docY, docW, docH, 10 * scale);
    ctx.fillStyle = 'rgba(248,250,252,0.97)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 22 * scale);
    ctx.fillStyle = '#64748b';
    ctx.fillText(String(p.court || '').toUpperCase(), docX + docW / 2, docY + 50 * scale);
    setFont(ctx, 900, 32 * scale);
    ctx.fillStyle = '#0f172a';
    ctx.fillText(truncate(p.caseName || '', 44), docX + docW / 2, docY + 96 * scale);

    // Filler lines
    ctx.strokeStyle = 'rgba(100,116,139,0.3)';
    ctx.lineWidth = 2 * scale;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(docX + 50 * scale, docY + 140 * scale + i * 26 * scale);
      ctx.lineTo(docX + docW - 50 * scale, docY + 140 * scale + i * 26 * scale);
      ctx.stroke();
    }

    // Ruling clause with yellow highlight sweep
    setFont(ctx, 700, 26 * scale);
    const lines = wrapText(ctx, p.ruling || '', docW - 120 * scale).slice(0, 3);
    const hlP = seg(t, D, 0.35, 0.3, easeInOutCubic);
    lines.forEach((ln, li) => {
      const ly = docY + 250 * scale + li * 40 * scale;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#0f172a';
      ctx.fillText(ln, docX + 60 * scale, ly);
      if (hlP > 0) {
        const lw = ctx.measureText(ln).width * hlP;
        ctx.globalAlpha = docP * 0.4;
        ctx.fillStyle = '#facc15';
        ctx.fillRect(docX + 56 * scale, ly - 26 * scale, lw, 32 * scale);
        ctx.globalAlpha = docP;
      }
    });
    ctx.restore();

    // Gavel strike
    const strikeT = 0.62;
    const gP = seg(t, D, strikeT - 0.1, 0.1, easeOutCubic);
    if (gP > 0) {
      const gx = docX + docW - 90 * scale, gy = docY + docH - 90 * scale;
      const swing = t < D * strikeT ? -0.9 : 0.15;
      ctx.save();
      ctx.globalAlpha = gP;
      ctx.translate(gx, gy);
      ctx.rotate(swing);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 400, 70 * scale);
      ctx.fillStyle = '#0f172a';
      ctx.fillText('🔨', 0, 0);
      ctx.restore();

      // Impact star
      if (t >= D * strikeT) {
        const iP = seg(t, D, strikeT, 0.12, easeOutBack);
        ctx.save();
        ctx.globalAlpha = 1 - iP * 0.5;
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4 * scale;
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i;
          ctx.beginPath();
          ctx.moveTo(gx + Math.cos(a) * 30 * scale * iP, gy + Math.sin(a) * 30 * scale * iP);
          ctx.lineTo(gx + Math.cos(a) * 55 * scale * iP, gy + Math.sin(a) * 55 * scale * iP);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // Verdict stamp slam
    const sP = seg(t, D, 0.75, 0.18, easeOutBack);
    if (sP > 0) {
      ctx.save();
      ctx.globalAlpha = sP;
      ctx.translate(docX + docW / 2, docY + docH * 0.62);
      ctx.rotate(-0.10);
      ctx.scale(1.6 - 0.6 * sP, 1.6 - 0.6 * sP);
      setFont(ctx, 900, 40 * scale);
      const stText = String(p.verdict || 'VIOLATION FOUND').toUpperCase();
      const stW = ctx.measureText(stText).width + 60 * scale;
      roundRect(ctx, -stW / 2, -40 * scale, stW, 80 * scale, 10 * scale);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 5 * scale;
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(stText, 0, 0);
      ctx.restore();
    }
  }
};

/* ==========================================================
   10. K-SHAPED DIVERGENCE FORK
   ========================================================== */
export const KShapedDivergence = {
  id: 'k-shaped-divergence',
  name: 'K-Shaped Divergence',
  icon: '🔀',
  category: 'Economic Concepts',
  duration: 6,
  defaults: {
    trunk: 'PRE-2020 SHARED TREND',
    upLabel: 'ASSET OWNERS', upStat: '+37%',
    downLabel: 'DEBT-STRAPPED RENTERS', downStat: '-11%',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'trunk', label: 'Trunk Label', type: 'text' },
    { key: 'upLabel', label: 'Up Branch Label', type: 'text' },
    { key: 'upStat', label: 'Up Stat', type: 'text' },
    { key: 'downLabel', label: 'Down Branch Label', type: 'text' },
    { key: 'downStat', label: 'Down Stat', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'THE K-SHAPED ECONOMY', accent, scale, t, D, 'left');

    const fork = { x: w * 0.42, y: h * 0.52 };
    const start = { x: w * 0.08, y: h * 0.52 };
    const upEnd = { x: w * 0.90, y: h * 0.24 };
    const downEnd = { x: w * 0.90, y: h * 0.80 };

    // Trunk
    const trunkP = seg(t, D, 0.1, 0.25, easeInOutCubic);
    ctx.save();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 6 * scale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(lerp(start.x, fork.x, trunkP), fork.y);
    ctx.stroke();
    ctx.restore();

    // Trunk label
    const tP = seg(t, D, 0.15, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = tP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 22 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.trunk || '', (start.x + fork.x) / 2, fork.y + 44 * scale);
    ctx.restore();

    // Fork node
    const fP = seg(t, D, 0.32, 0.15, easeOutBack);
    if (fP > 0) {
      ctx.save();
      ctx.globalAlpha = fP;
      ctx.beginPath();
      ctx.arc(fork.x, fork.y, 14 * scale * pulse(t, 1.05, 0.94, 1.08), 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 10 * scale * pulse(t, 1.2, 0.4, 1);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();
    }

    // Branches
    function branch(end, color, label, stat, delay, above) {
      const bP = seg(t, D, delay, 0.35, easeInOutCubic);
      if (bP <= 0) return;
      const mid = { x: (fork.x + end.x) / 2, y: (fork.y + end.y) / 2 + (above ? -40 : 40) * scale };

      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 7 * scale;
      ctx.lineCap = 'round';
      ctx.shadowColor = color;
      ctx.shadowBlur = 14 * scale;
      ctx.beginPath();
      ctx.moveTo(fork.x, fork.y);
      // partial quadratic draw
      const steps = 24;
      const upto = Math.floor(steps * bP);
      for (let s = 1; s <= upto; s++) {
        const pt = qPoint(fork, mid, end, s / steps);
        ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      for (let k = 0; k < 3; k++) {
        const u = (t * 0.22 + k * 0.3) % 1;
        if (u > bP) continue;
        const pt = qPoint(fork, mid, end, u);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.5 * scale, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha(color, 0.45 + 0.4 * pulse(t, 1.6, 0.4, 1));
        ctx.fill();
      }

      // End dot + labels
      if (bP > 0.9) {
        const eP = seg(t, D, delay + 0.3, 0.2, easeOutBack);
        ctx.globalAlpha = eP;
        ctx.beginPath();
        ctx.arc(end.x, end.y, 12 * scale * pulse(t, 1.1, 0.94, 1.08), 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        ctx.textAlign = 'right';
        ctx.textBaseline = 'alphabetic';
        setFont(ctx, 800, 28 * scale);
        ctx.fillStyle = color;
        ctx.fillText(stat, end.x, end.y + (above ? -46 : 62) * scale + drift(t, 2 * scale, 0.8));
        setFont(ctx, 700, 24 * scale);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText(label, end.x, end.y + (above ? -80 : 96) * scale);
      }
      ctx.restore();
    }

    branch(upEnd, '#22c55e', p.upLabel || '', p.upStat || '', 0.4, true);
    branch(downEnd, '#ef4444', p.downLabel || '', p.downStat || '', 0.5, false);

    // Big K watermark
    const kP = seg(t, D, 0.2, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = kP * (0.06 + 0.04 * pulse(t, 0.6, 0.4, 1));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 420 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('K', w * 0.78, h * 0.5);
    ctx.restore();
    const ringP = seg(t, D, 0.58, 0.18, easeOutCubic);
    drawImpactRing(ctx, fork.x, fork.y, ringP, accent, scale);
  }
};
