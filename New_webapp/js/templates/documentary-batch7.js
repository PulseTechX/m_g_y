/* ============================================
   documentary-batch7.js — Batch D7 (10 templates)
   FINAL BATCH — Vicious Loop, Seniority Waterfall,
   Margin Call Cascade, Trade Route Divert,
   Sanctions Iron Curtain, Tariff Ladder,
   3D Chiplet Exploded, Memory Bus Highway,
   Datacenter Thermal, Inference Cost Collapse
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPill,
  drawBase, drawHeading, truncate, parseLines,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawSheen, hash01
} from '../engine/renderer.js';

function qPoint(p0, p1, p2, u) {
  const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u;
  return { x: a * p0.x + b * p1.x + c * p2.x, y: a * p0.y + b * p1.y + c * p2.y };
}

/* ==========================================================
   1. VICIOUS FEEDBACK LOOP
   ========================================================== */
export const ViciousFeedbackLoop = {
  id: 'vicious-feedback-loop',
  name: 'Vicious Feedback Loop',
  icon: '🔄',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: {
    nodes: 'Asset Prices Fall\nCollateral Shrinks\nMargin Calls\nForced Selling',
    accent: '#ef4444'
  },
  fields: [
    { key: 'nodes', label: 'Loop Nodes (4 lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'VISCIOUS CYCLE — SELF-REINFORCING COLLAPSE', accent, scale, t, D, 'center');

    const nodes = parseLines(p.nodes).slice(0, 4);
    while (nodes.length < 4) nodes.push('NODE');

    const cx = w / 2, cy = h * 0.52;
    const R = Math.min(w, h) * 0.24;
    const rotSpeed = 0.3 + t * 0.08;
    const rot = t * rotSpeed;

    // Circular track
    const trP = seg(t, D, 0.08, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = trP * 0.3;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3 * scale;
    ctx.setLineDash([10 * scale, 8 * scale]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Nodes on the circle
    nodes.forEach((n, i) => {
      const ang = (i / 4) * Math.PI * 2 - Math.PI / 2;
      const nx = cx + Math.cos(ang) * R;
      const ny = cy + Math.sin(ang) * R;

      const nP = seg(t, D, 0.15 + i * 0.1, 0.25, easeOutBack);
      if (nP <= 0) return;

      ctx.save();
      ctx.globalAlpha = nP;
      ctx.beginPath();
      ctx.arc(nx, ny, 40 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15,23,42,0.9)';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 14 * scale);
      ctx.fillStyle = '#ffffff';
      const words = String(n).split(' ');
      words.forEach((wd, wi) => ctx.fillText(wd, nx, ny - 10 * scale + wi * 18 * scale));
      ctx.restore();

      // Arrow to next node
      const nextAng = ((i + 1) / 4) * Math.PI * 2 - Math.PI / 2;
      const midAng = (ang + nextAng) / 2;
      const ax = cx + Math.cos(midAng) * (R + 24 * scale);
      const ay = cy + Math.sin(midAng) * (R + 24 * scale);

      ctx.save();
      ctx.globalAlpha = nP;
      ctx.translate(ax, ay);
      ctx.rotate(midAng + Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-10 * scale, -8 * scale);
      ctx.lineTo(8 * scale, 0);
      ctx.lineTo(-10 * scale, 8 * scale);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    });

    // Rotating pulse
    const pulseAng = rot % (Math.PI * 2);
    const px = cx + Math.cos(pulseAng - Math.PI / 2) * R;
    const py = cy + Math.sin(pulseAng - Math.PI / 2) * R;
    ctx.save();
    ctx.beginPath();
    ctx.arc(px, py, 10 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 20 * scale;
    ctx.fill();
    ctx.restore();

    // Center label
    const cP = seg(t, D, 0.5, 0.2, easeOutBack);
    if (cP > 0) {
      ctx.save();
      ctx.globalAlpha = cP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 32 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('DEATH', cx, cy - 14 * scale);
      ctx.fillText('SPIRAL', cx, cy + 22 * scale);
      ctx.restore();
    }

    const vP = seg(t, D, 0.75, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, '🔄 EACH CYCLE AMPLIFIES THE NEXT — NO BOTTOM', cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   2. WATERFALL SENIORITY STACK
   ========================================================== */
export const WaterfallSeniorityStack = {
  id: 'waterfall-seniority-stack',
  name: 'Capital Structure Waterfall',
  icon: '🪜',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: {
    tiers: 'Senior Debt | 80\nMezzanine | 60\nPreferred Equity | 40\nCommon Equity | 10',
    recovery: 55,
    accent: '#f59e0b'
  },
  fields: [
    { key: 'tiers', label: 'Tiers (Name | Claim $)', type: 'textarea' },
    { key: 'recovery', label: 'Total Recovery Pool ($)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'LIQUIDATION WATERFALL — WHO GETS PAID FIRST', accent, scale, t, D, 'center');

    const tiers = parseLines(p.tiers).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { name: a[0] || 'TIER', claim: parseFloat(a[1]) || 0 };
    }).slice(0, 4);

    const recovery = Number(p.recovery || 55);
    const cx = w / 2;
    const startY = h * 0.24;
    const tierH = h * 0.12;
    const maxW = w * 0.5;
    const maxClaim = Math.max(...tiers.map(t => t.claim), 1);

    let remaining = recovery;
    let wipedFocal = null;

    tiers.forEach((tier, i) => {
      const y = startY + i * (tierH + 16 * scale);
      const delay = 0.1 + i * 0.14;
      const tP = seg(t, D, delay, 0.25, easeOutCubic);
      if (tP <= 0) return;

      const barW = (tier.claim / maxClaim) * maxW;
      const paid = Math.min(remaining, tier.claim);
      const paidW = (paid / maxClaim) * maxW;
      remaining -= paid;
      const isWiped = paid < tier.claim;
      if (isWiped && !wipedFocal) wipedFocal = { x: cx, y: y + tierH / 2 };

      ctx.save();
      popIn(ctx, tP, 8 * scale);
      ctx.translate(cx, y + tierH / 2);
      ctx.scale(slamScale(tP), slamScale(tP));
      ctx.translate(-cx, -(y + tierH / 2));
      ctx.translate(0, drift(t, 2 * scale, 0.7, i));

      // Full claim bar (ghost)
      roundRect(ctx, cx - barW / 2, y, barW * tP, tierH, 8 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      // Paid portion
      if (paidW > 0) {
        roundRect(ctx, cx - barW / 2, y, paidW * tP, tierH, 8 * scale);
        ctx.fillStyle = withAlpha(isWiped ? '#ef4444' : '#22c55e', 0.6 * (isWiped ? pulse(t, 1.4, 0.72, 1) : 1));
        ctx.fill();
        ctx.save();
        roundRect(ctx, cx - barW / 2, y, paidW * tP, tierH, 8 * scale);
        ctx.clip();
        drawSheen(ctx, cx - barW / 2, y, paidW * tP, tierH, t + i * 0.18, 0.4);
        ctx.restore();
      }

      // Label
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 20 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(tier.name, cx + barW / 2 + 20 * scale, y + tierH / 2);

      // Amount
      ctx.textAlign = 'right';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = isWiped ? '#ef4444' : '#22c55e';
      ctx.fillText(`$${Math.round(paid)}M / $${tier.claim}M`, cx - barW / 2 - 20 * scale, y + tierH / 2);

      // Wiped stamp
      if (isWiped && tP > 0.8) {
        ctx.globalAlpha = clamp(tP * pulse(t, 1.5, 0.55, 1), 0, 1);
        ctx.textAlign = 'center';
        setFont(ctx, 900, 16 * scale);
        ctx.fillStyle = '#ef4444';
        ctx.fillText('✗ WIPED OUT', cx, y + tierH / 2);
      }
      ctx.restore();
    });

    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.75, 1);
      drawPill(ctx, `💧 RECOVERY POOL: $${recovery}M — JUNIOR TRANCHED ZEROED`, cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    const hitP = seg(t, D, 0.58, 0.18, easeOutCubic);
    const fx = wipedFocal || { x: cx, y: startY + tierH / 2 };
    drawImpactRing(ctx, fx.x, fx.y, hitP, wipedFocal ? '#ef4444' : accent, scale);
  }
};

/* ==========================================================
   3. MARGIN CALL CASCADE
   ========================================================== */
export const MarginCallCascade = {
  id: 'margin-call-cascade-b7',
  name: 'Margin Call Cascade (Deleveraging)',
  icon: '📉',
  category: 'Financial Plumbing',
  duration: 6,
  defaults: { drop: 15, haircut: 30, accent: '#ef4444' },
  fields: [
    { key: 'drop', label: 'Initial Asset Drop %', type: 'number' },
    { key: 'haircut', label: 'Collateral Haircut %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'MARGIN CALL CASCADE — FORCED DELEVERAGING', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.50;
    const levels = 4;
    const labels = ['ASSET DROP', 'MARGIN CALL', 'FORCED SALE', 'PRICE CRASH'];
    const startY = h * 0.26;
    const stepH = h * 0.14;

    for (let i = 0; i < levels; i++) {
      const y = startY + i * stepH;
      const delay = 0.1 + i * 0.15;
      const lP = seg(t, D, delay, 0.25, easeOutBack);
      if (lP <= 0) continue;

      const width = w * (0.3 + i * 0.12);
      const isLast = i === levels - 1;

      ctx.save();
      popIn(ctx, lP, 10 * scale);
      ctx.translate(cx, y + stepH * 0.35);
      ctx.scale(slamScale(lP), slamScale(lP));
      ctx.translate(-cx, -(y + stepH * 0.35));
      ctx.translate(0, drift(t, 2 * scale, 0.85, i));

      // Cascading block
      roundRect(ctx, cx - width / 2, y, width, stepH * 0.7, 10 * scale);
      const intensity = i / levels;
      ctx.fillStyle = withAlpha(accent, (0.15 + intensity * 0.25) * (isLast ? pulse(t, 1.3, 0.7, 1) : 1));
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, isLast ? pulse(t, 1.3, 0.55, 1) : 1);
      ctx.lineWidth = (isLast ? 3.6 : 3) * scale;
      ctx.stroke();
      if (isLast) {
        ctx.save();
        roundRect(ctx, cx - width / 2, y, width, stepH * 0.7, 10 * scale);
        ctx.clip();
        drawSheen(ctx, cx - width / 2, y, width, stepH * 0.7, t, 0.42);
        ctx.restore();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 24 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(labels[i], cx, y + stepH * 0.35);

      // Arrow down
      if (i < levels - 1) {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.moveTo(cx, y + stepH * 0.7);
        ctx.lineTo(cx, y + stepH);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - 8 * scale, y + stepH - 8 * scale);
        ctx.lineTo(cx, y + stepH);
        ctx.lineTo(cx + 8 * scale, y + stepH - 8 * scale);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Side stats
    const sP = seg(t, D, 0.5, 0.3, easeOutCubic);
    if (sP > 0) {
      ctx.save();
      ctx.globalAlpha = sP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 22 * scale);
      ctx.fillStyle = '#ef4444';
      ctx.fillText(`📉 -${Number(p.drop || 15)}%`, w * 0.82, h * 0.35);
      ctx.fillText(`✂️ HAIRCUT ${Number(p.haircut || 30)}%`, w * 0.82, h * 0.50);
      ctx.fillText(`💀 LIQUIDATION`, w * 0.82, h * 0.65);
      ctx.restore();
    }

    const vP = seg(t, D, 0.75, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.75, 1);
      drawPill(ctx, '🔥 SELLING BEGETS MORE SELLING — LIQUIDITY EVAPORATES', cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    const lastY = startY + (levels - 1) * stepH;
    drawImpactRing(ctx, cx, lastY + stepH * 0.35, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   4. TRADE ROUTE DIVERT MAP
   ========================================================== */
export const TradeRouteDivertMap = {
  id: 'trade-route-divert-map',
  name: 'Trade Route Divert Map',
  icon: '🚢',
  category: 'Geopolitics & Supply Chains',
  duration: 6,
  defaults: {
    route1: 'SUEZ CANAL',
    route2: 'CAPE OF GOOD HOPE',
    extraDays: 14,
    extraCost: 45,
    accent: '#f59e0b'
  },
  fields: [
    { key: 'route1', label: 'Original Route', type: 'text' },
    { key: 'route2', label: 'Diverted Route', type: 'text' },
    { key: 'extraDays', label: 'Extra Transit Days', type: 'number' },
    { key: 'extraCost', label: 'Extra Fuel Cost %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'TRADE ROUTE DISRUPTION — REROUTING', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.52;

    // Route 1: Suez (shorter, direct)
    const r1P = seg(t, D, 0.1, 0.3, easeInOutCubic);
    const r1Start = { x: w * 0.15, y: h * 0.45 };
    const r1Mid = { x: w * 0.5, y: h * 0.35 };
    const r1End = { x: w * 0.85, y: h * 0.40 };

    ctx.save();
    ctx.globalAlpha = r1P;
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 5 * scale;
    ctx.setLineDash([12 * scale, 8 * scale]);
    ctx.beginPath();
    ctx.moveTo(r1Start.x, r1Start.y);
    ctx.quadraticCurveTo(r1Mid.x, r1Mid.y, r1End.x, r1End.y);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.textAlign = 'center';
    setFont(ctx, 800, 20 * scale);
    ctx.fillStyle = '#22c55e';
    ctx.fillText(p.route1 || 'SUEZ', w * 0.5, h * 0.30);
    ctx.restore();

    // Route 2: Cape (longer, diverted)
    const r2P = seg(t, D, 0.3, 0.35, easeInOutCubic);
    const r2Mid = { x: w * 0.5, y: h * 0.72 };
    const r2End = { x: w * 0.85, y: h * 0.55 };

    ctx.save();
    ctx.globalAlpha = r2P;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6 * scale;
    ctx.beginPath();
    const steps = 30;
    for (let s = 0; s <= steps * r2P; s++) {
      const pt = qPoint(r1Start, r2Mid, r2End, s / steps);
      if (s === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();

    ctx.textAlign = 'center';
    setFont(ctx, 800, 20 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(p.route2 || 'CAPE OF GOOD HOPE', w * 0.5, h * 0.78);
    ctx.restore();

    // Ship on diverted route
    const shipU = (t * 0.12) % 1;
    const shipPt = qPoint(r1Start, r2Mid, r2End, shipU);
    ctx.save();
    ctx.font = `${36 * scale}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 18 * scale * pulse(t, 1.4, 0.45, 1);
    ctx.fillText('🚢', shipPt.x, shipPt.y - 20 * scale + drift(t, 3 * scale, 1.1));
    ctx.restore();

    // X mark on original route
    const xx = w * 0.5, xy = h * 0.42;
    const xP = seg(t, D, 0.5, 0.2, easeOutBack);
    if (xP > 0) {
      ctx.save();
      ctx.globalAlpha = xP * pulse(t, 1.5, 0.6, 1);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 6 * scale;
      ctx.beginPath();
      ctx.moveTo(xx - 16 * scale, xy - 16 * scale);
      ctx.lineTo(xx + 16 * scale, xy + 16 * scale);
      ctx.moveTo(xx + 16 * scale, xy - 16 * scale);
      ctx.lineTo(xx - 16 * scale, xy + 16 * scale);
      ctx.stroke();
      ctx.restore();
    }
    drawImpactRing(ctx, xx, xy, seg(t, D, 0.58, 0.18, easeOutCubic), '#ef4444', scale);

    // Stats
    const sP = seg(t, D, 0.65, 0.2, easeOutBack);
    if (sP > 0) {
      ctx.save();
      ctx.globalAlpha = sP * pulse(t, 1.1, 0.8, 1);
      drawPill(ctx, `⏱ +${Number(p.extraDays || 14)} DAYS TRANSIT`, w * 0.3, h * 0.90, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 8 * scale
      });
      drawPill(ctx, `⛽ +${Number(p.extraCost || 45)}% FUEL COST`, w * 0.7, h * 0.90, {
        fontSize: 22 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
        weight: 900, padX: 18 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   5. SANCTIONS IRON CURTAIN
   ========================================================== */
export const SanctionsIronCurtain = {
  id: 'sanctions-iron-curtain',
  name: 'Sanctions Iron Curtain',
  icon: '🚫',
  category: 'Geopolitics & Supply Chains',
  duration: 6,
  defaults: {
    target: 'RUSSIA',
    restricted: 'Semiconductors\nAerospace Parts\nAI Chips\nPrecision Optics',
    accent: '#ef4444'
  },
  fields: [
    { key: 'target', label: 'Sanctioned Country', type: 'text' },
    { key: 'restricted', label: 'Restricted Items (lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'EXPORT BLACKLIST — THE IRON CURTAIN', accent, scale, t, D, 'center');

    const cx = w / 2;
    const wallTop = h * 0.26;
    const wallBot = h * 0.80;
    const wallH = wallBot - wallTop;

    // Descending wall
    const wP = seg(t, D, 0.1, 0.4, easeInOutCubic);
    const currentH = wallH * wP;

    ctx.save();
    ctx.globalAlpha = wP;
    ctx.fillStyle = withAlpha(accent, 0.15 * pulse(t, 0.9, 0.7, 1));
    ctx.fillRect(cx - 8 * scale, wallTop, 16 * scale, currentH);
    ctx.save();
    ctx.beginPath();
    ctx.rect(cx - 8 * scale, wallTop, 16 * scale, currentH);
    ctx.clip();
    drawSheen(ctx, cx - 8 * scale, wallTop, 16 * scale, currentH, t, 0.28);
    ctx.restore();

    // Digital grid on wall
    ctx.strokeStyle = withAlpha(accent, 0.4);
    ctx.lineWidth = 1 * scale;
    for (let gy = wallTop; gy < wallTop + currentH; gy += 24 * scale) {
      ctx.beginPath();
      ctx.moveTo(cx - 8 * scale, gy);
      ctx.lineTo(cx + 8 * scale, gy);
      ctx.stroke();
    }
    ctx.restore();

    // Country labels
    const lP = seg(t, D, 0.2, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = lP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 28 * scale);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('WESTERN BLOC', w * 0.25, h * 0.32);
    ctx.fillStyle = accent;
    ctx.fillText(p.target || 'TARGET', w * 0.75, h * 0.32);
    ctx.restore();

    // Restricted items falling / blocked
    const items = parseLines(p.restricted).slice(0, 4);
    items.forEach((item, i) => {
      const delay = 0.35 + i * 0.1;
      const iP = seg(t, D, delay, 0.2, easeOutCubic);
      if (iP <= 0) return;

      const y = h * 0.40 + i * 72 * scale;
      const x = w * 0.30;

      ctx.save();
      popIn(ctx, iP, 8 * scale);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 18 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(item, x - 60 * scale, y);

      // Red X
      ctx.globalAlpha = iP * pulse(t + i, 1.5, 0.55, 1);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 4 * scale;
      const xx = cx + 40 * scale;
      ctx.beginPath();
      ctx.moveTo(xx - 10 * scale, y - 10 * scale);
      ctx.lineTo(xx + 10 * scale, y + 10 * scale);
      ctx.moveTo(xx + 10 * scale, y - 10 * scale);
      ctx.lineTo(xx - 10 * scale, y + 10 * scale);
      ctx.stroke();
      ctx.restore();
    });

    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.75, 1);
      drawPill(ctx, '🚫 HIGH-TECH EXPORT BAN — FULL BLOCKADE', cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    drawImpactRing(ctx, cx, wallTop + currentH * 0.5, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   6. TARIFF ESCALATION LADDER
   ========================================================== */
export const TariffEscalationLadder = {
  id: 'tariff-escalation-ladder',
  name: 'Tariff Escalation Ladder',
  icon: '🪜',
  category: 'Geopolitics & Supply Chains',
  duration: 6,
  defaults: {
    countryA: 'US',
    countryB: 'CHINA',
    rounds: '10% | 5%\n25% | 15%\n45% | 30%\n60% | 45%',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'countryA', label: 'Country A', type: 'text' },
    { key: 'countryB', label: 'Country B', type: 'text' },
    { key: 'rounds', label: 'Rounds (A tariff | B tariff)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'TRADE WAR — TARIFF ESCALATION LADDER', accent, scale, t, D, 'center');

    const rounds = parseLines(p.rounds).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { a: parseFloat(a[0]) || 0, b: parseFloat(a[1]) || 0 };
    }).slice(0, 4);

    const cx = w / 2;
    const startY = h * 0.78;
    const stepH = h * 0.13;
    const barMaxW = w * 0.28;

    rounds.forEach((r, i) => {
      const y = startY - i * stepH;
      const delay = 0.12 + i * 0.14;
      const rP = seg(t, D, delay, 0.25, easeOutBack);
      if (rP <= 0) return;

      const barWA = (r.a / 60) * barMaxW * rP;
      const barWB = (r.b / 60) * barMaxW * rP;
      const isTop = i === rounds.length - 1;
      const glow = isTop ? pulse(t, 1.3, 0.7, 1) : 1;

      ctx.save();
      popIn(ctx, rP, 8 * scale);
      ctx.translate(cx, y + stepH * 0.3);
      ctx.scale(slamScale(rP), slamScale(rP));
      ctx.translate(-cx, -(y + stepH * 0.3));
      ctx.translate(0, drift(t, 1.5 * scale, 0.8, i));

      // Country A bar (left)
      roundRect(ctx, cx - 20 * scale - barWA, y, barWA, stepH * 0.6, 6 * scale);
      ctx.fillStyle = withAlpha('#38bdf8', 0.7 * glow);
      ctx.fill();

      // Country B bar (right)
      roundRect(ctx, cx + 20 * scale, y, barWB, stepH * 0.6, 6 * scale);
      ctx.fillStyle = withAlpha(accent, 0.7 * glow);
      ctx.fill();
      if (isTop) {
        ctx.save();
        roundRect(ctx, cx + 20 * scale, y, barWB, stepH * 0.6, 6 * scale);
        ctx.clip();
        drawSheen(ctx, cx + 20 * scale, y, barWB, stepH * 0.6, t, 0.4);
        ctx.restore();
      }

      // Labels
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(r.a + '%', cx - 30 * scale - barWA, y + stepH * 0.3);

      ctx.textAlign = 'left';
      ctx.fillText(r.b + '%', cx + 30 * scale + barWB, y + stepH * 0.3);

      // Round number
      ctx.textAlign = 'center';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('R' + (i + 1), cx, y - 10 * scale);
      ctx.restore();
    });

    // Country labels
    const cP = seg(t, D, 0.1, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 26 * scale);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(p.countryA || 'US', cx - barMaxW * 0.55, h * 0.24);
    ctx.fillStyle = accent;
    ctx.fillText(p.countryB || 'CHINA', cx + barMaxW * 0.55, h * 0.24);
    ctx.restore();

    const vP = seg(t, D, 0.75, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.75, 1);
      drawPill(ctx, '⚔️ TIT-FOR-TAT — BOTH ECONOMIES BLEED', cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    const topI = Math.max(0, rounds.length - 1);
    const topY = startY - topI * stepH;
    drawImpactRing(ctx, cx, topY + stepH * 0.3, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   7. 3D CHIPLET EXPLODED VIEW
   ========================================================== */
export const ChipletExplodedView = {
  id: '3d-chiplet-exploded-view',
  name: '3D Chiplet Exploded View',
  icon: '🧱',
  category: 'Hardware & Silicon',
  duration: 6,
  defaults: {
    layers: 'Heatsink\nLogic Die\nHBM4 Stacks\nSilicon Interposer\nGlass Substrate\nMotherboard',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'layers', label: 'Layers (top to bottom, lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'ADVANCED PACKAGING — EXPLODED VIEW', accent, scale, t, D, 'center');

    const layers = parseLines(p.layers).slice(0, 6);
    while (layers.length < 6) layers.push('LAYER');
    const n = layers.length;
    const portrait = h > w * 1.15;
    const cx = portrait ? w * 0.42 : w * 0.38;
    const explode = seg(t, D, 0.10, 0.48, easeOutCubic);
    const hover = drift(t, 6 * scale, 0.5);
    const gap = lerp(10, 54, explode) * scale;
    const colors = ['#94a3b8', '#22c55e', '#a78bfa', '#38bdf8', '#f59e0b', '#64748b'];
    const baseY = h * 0.64 + hover;

    layers.forEach((layer, i) => {
      const z = n - 1 - i;
      const eP = seg(t, D, 0.08 + i * 0.07, 0.22, easeOutCubic);
      if (eP <= 0) return;
      const col = colors[i % colors.length];
      const bw = (portrait ? w * 0.48 : w * 0.36) * (1 - i * 0.035);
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

      if (String(layer).toLowerCase().includes('interposer')) {
        for (let k = 0; k < 8; k++) {
          const tx = x - bw / 2 + 14 * scale + k * ((bw - 28 * scale) / 7);
          ctx.strokeStyle = withAlpha('#e2e8f0', 0.35);
          ctx.beginPath();
          ctx.moveTo(tx, y + 4 * scale);
          ctx.lineTo(tx + (k % 2 ? 16 : -16) * scale, y + 18 * scale);
          ctx.stroke();
        }
      }
      if (i < n - 1) {
        for (let v = 0; v < 5; v++) {
          const vx = x - bw * 0.32 + hash01(i * 11 + v) * bw * 0.64;
          ctx.strokeStyle = withAlpha(col, 0.45);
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
        const lx = x + bw / 2 + skew + 14 * scale;
        ctx.globalAlpha = labP;
        ctx.strokeStyle = withAlpha('#ffffff', 0.28);
        ctx.beginPath();
        ctx.moveTo(x + bw / 2 + skew, y - th / 2);
        ctx.lineTo(lx, y - th / 2);
        ctx.stroke();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, 15 * scale);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(truncate(layer, 18), lx + 8 * scale, y - th / 2);
      }
      ctx.restore();
    });

    const vP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.75, 1);
      drawPill(ctx, 'HETEROGENEOUS INTEGRATION — CHIPLET ERA', w / 2, h * 0.92, {
        fontSize: 16 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, cx, baseY - (n - 1) * gap, vP, accent, scale);
    }
  }
};

/* ==========================================================
   8. MEMORY BUS HIGHWAY
   ========================================================== */
export const MemoryBusHighway = {
  id: 'memory-bus-highway-b7',
  name: 'Memory Bus Highway (Bandwidth)',
  icon: '🛣️',
  category: 'Hardware & Silicon',
  duration: 6,
  defaults: {
    narrow: '1024-bit',
    wide: '2048-bit',
    throughput: 819,
    accent: '#22c55e'
  },
  fields: [
    { key: 'narrow', label: 'Narrow Bus', type: 'text' },
    { key: 'wide', label: 'Wide Bus', type: 'text' },
    { key: 'throughput', label: 'Throughput (GB/s)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'MEMORY BANDWIDTH — BUS WIDTH HIGHWAY', accent, scale, t, D, 'center');

    const cx = w / 2;
    const roadY = h * 0.52;
    const roadLen = w * 0.7;
    const startX = cx - roadLen / 2;

    // Narrow road (top)
    const nP = seg(t, D, 0.1, 0.25, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = nP;
    const narrowH = 30 * scale;
    roundRect(ctx, startX, roadY - 80 * scale, roadLen * nP, narrowH, 6 * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, startX, roadY - 80 * scale, roadLen * nP, narrowH, 6 * scale);
    ctx.clip();
    drawSheen(ctx, startX, roadY - 80 * scale, roadLen * nP, narrowH, t, 0.35);
    ctx.restore();

    // Few cars on narrow
    for (let c = 0; c < 3; c++) {
      const u = (t * 0.3 + c * 0.33) % 1;
      const carX = startX + u * roadLen * nP;
      ctx.fillStyle = '#f59e0b';
      roundRect(ctx, carX, roadY - 80 * scale + 8 * scale, 20 * scale, 14 * scale, 3 * scale);
      ctx.fill();
    }

    ctx.textAlign = 'center';
    setFont(ctx, 800, 20 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.narrow || '1024-bit', cx, roadY - 100 * scale);
    ctx.restore();

    // Wide road (bottom)
    const wP = seg(t, D, 0.3, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = wP;
    const wideH = 70 * scale;
    roundRect(ctx, startX, roadY + 20 * scale, roadLen * wP, wideH, 8 * scale);
    ctx.fillStyle = withAlpha(accent, 0.1 * pulse(t, 1.15, 0.75, 1));
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, pulse(t, 1.15, 0.6, 1));
    ctx.lineWidth = 3 * scale;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, startX, roadY + 20 * scale, roadLen * wP, wideH, 8 * scale);
    ctx.clip();
    drawSheen(ctx, startX, roadY + 20 * scale, roadLen * wP, wideH, t, 0.4);
    ctx.restore();

    // Lane dividers
    for (let lane = 1; lane < 4; lane++) {
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 1 * scale;
      ctx.setLineDash([10 * scale, 8 * scale]);
      ctx.beginPath();
      ctx.moveTo(startX, roadY + 20 * scale + (wideH / 4) * lane);
      ctx.lineTo(startX + roadLen * wP, roadY + 20 * scale + (wideH / 4) * lane);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Many cars on wide
    for (let c = 0; c < 8; c++) {
      const u = (t * 0.4 + c * 0.125) % 1;
      const lane = c % 4;
      const carX = startX + u * roadLen * wP;
      const carY = roadY + 20 * scale + (wideH / 4) * lane + 4 * scale;
      ctx.fillStyle = accent;
      roundRect(ctx, carX, carY, 20 * scale, 12 * scale, 3 * scale);
      ctx.fill();
    }

    ctx.textAlign = 'center';
    setFont(ctx, 800, 20 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(p.wide || '2048-bit', cx, roadY + 110 * scale);
    ctx.restore();

    const vP = seg(t, D, 0.65, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.75, 1);
      drawPill(ctx, `🚀 ${Number(p.throughput || 819)} GB/s BANDWIDTH — 2x LANES`, cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    drawImpactRing(ctx, cx, roadY + 20 * scale + wideH / 2, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   9. DATACENTER THERMAL COOLING
   ========================================================== */
export const DatacenterThermalCooling = {
  id: 'datacenter-thermal-cooling',
  name: 'Datacenter Thermal Cooling',
  icon: '❄️',
  category: 'Hardware & Silicon',
  duration: 6,
  defaults: { temp: 92, method: 'LIQUID COOLING', accent: '#38bdf8' },
  fields: [
    { key: 'temp', label: 'GPU Temp (°C)', type: 'number' },
    { key: 'method', label: 'Cooling Method', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'AI CLUSTER THERMALS — COOLING FLOW', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.52;
    const gpuW = w * 0.4, gpuH = h * 0.25;
    const gpuX = cx - gpuW / 2, gpuY = cy - gpuH / 2;

    // GPU cluster
    const gP = seg(t, D, 0.1, 0.25, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = gP;
    roundRect(ctx, gpuX, gpuY, gpuW, gpuH, 12 * scale);
    ctx.fillStyle = 'rgba(15,23,42,0.9)';
    ctx.fill();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3 * scale;
    ctx.stroke();

    // GPU chips inside
    for (let gx = 0; gx < 4; gx++) {
      for (let gy = 0; gy < 2; gy++) {
        const chipX = gpuX + 30 * scale + gx * (gpuW - 60 * scale) / 4;
        const chipY = gpuY + 30 * scale + gy * (gpuH - 60 * scale) / 2;
        roundRect(ctx, chipX, chipY, 40 * scale, 40 * scale, 4 * scale);
        ctx.fillStyle = withAlpha('#ef4444', 0.4 + Math.sin(t * 3 + gx + gy) * 0.2);
        ctx.fill();
      }
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 22 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('AI COMPUTE CLUSTER', cx, gpuY - 20 * scale);
    ctx.restore();

    // Coolant flow (blue particles)
    const fP = seg(t, D, 0.3, 0.4, easeInOutCubic);
    if (fP > 0) {
      for (let i = 0; i < 6; i++) {
        const u = (t * 0.5 + i * 0.16) % 1;
        const px = gpuX - 30 * scale;
        const py = gpuY + (gpuH / 6) * i + u * gpuH;
        ctx.save();
        ctx.globalAlpha = fP * (1 - u * 0.5);
        ctx.beginPath();
        ctx.arc(px, py, 5 * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fill();
        ctx.restore();
      }
      for (let i = 0; i < 6; i++) {
        const u = (t * 0.5 + i * 0.16 + 0.5) % 1;
        const px = gpuX + gpuW + 30 * scale;
        const py = gpuY + gpuH - u * gpuH;
        ctx.save();
        ctx.globalAlpha = fP * (1 - u * 0.5);
        ctx.beginPath();
        ctx.arc(px, py, 5 * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        ctx.restore();
      }
    }

    // Temp gauge
    const tP = seg(t, D, 0.5, 0.3, easeOutExpo);
    const temp = Number(p.temp || 92);
    const tempColor = temp > 85 ? '#ef4444' : temp > 70 ? '#f59e0b' : '#22c55e';

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 64 * scale);
    ctx.fillStyle = tempColor;
    ctx.shadowColor = tempColor;
    ctx.shadowBlur = 15 * scale;
    ctx.fillText(Math.round(temp * tP) + '°C', cx, h * 0.82);
    ctx.shadowBlur = 0;
    setFont(ctx, 800, 20 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.method || 'LIQUID COOLING', cx, h * 0.88);
    ctx.restore();
  }
};

/* ==========================================================
   10. INFERENCE COST COLLAPSE
   ========================================================== */
export const InferenceCostCollapse = {
  id: 'inference-cost-collapse',
  name: 'Inference Cost Collapse',
  icon: '💸',
  category: 'Hardware & Silicon',
  duration: 6,
  defaults: { startCost: 12, endCost: 0.4, period: '2023-2026', accent: '#22c55e' },
  fields: [
    { key: 'startCost', label: 'Start Cost ($/M tokens)', type: 'number' },
    { key: 'endCost', label: 'End Cost ($/M tokens)', type: 'number' },
    { key: 'period', label: 'Time Period', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'INFERENCE COST COLLAPSE — EXPONENTIAL CHEAP', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.52;
    const gW = w * 0.6, gH = h * 0.4;
    const startX = cx - gW / 2, startY = cy - gH / 2;

    // Grid
    const grP = seg(t, D, 0.08, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = grP;
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1 * scale;
    for (let i = 0; i <= 4; i++) {
      ctx.beginPath();
      ctx.moveTo(startX, startY + (gH / 4) * i);
      ctx.lineTo(startX + gW, startY + (gH / 4) * i);
      ctx.stroke();
    }
    ctx.restore();

    // Cost curve (exponential decay)
    const cP = seg(t, D, 0.15, 0.5, easeInOutCubic);
    const points = [];
    const steps = 50;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = startX + u * gW;
      const y = startY + gH * (1 - Math.pow(1 - u, 2.5)) * 0.85;
      points.push({ x, y });
    }

    const drawLimit = Math.floor(points.length * cP);
    const head = drawLimit > 0 ? points[Math.min(drawLimit, points.length) - 1] : points[0];
    ctx.save();
    if (drawLimit > 1) {
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < drawLimit; i++) ctx.lineTo(points[i].x, points[i].y);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5 * scale;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Area fill
      ctx.lineTo(points[drawLimit - 1].x, startY + gH);
      ctx.lineTo(points[0].x, startY + gH);
      ctx.closePath();
      ctx.fillStyle = withAlpha(accent, 0.1);
      ctx.fill();

      const hp = pulse(t, 1.6, 0.85, 1.18);
      ctx.beginPath();
      ctx.arc(head.x, head.y, 8 * scale * hp, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 16 * scale;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(head.x, head.y, 18 * scale * hp, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.16);
      ctx.fill();
    }
    ctx.restore();

    // Cost labels
    const lP = seg(t, D, 0.4, 0.2, easeOutBack);
    if (lP > 0) {
      ctx.save();
      ctx.globalAlpha = lP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      setFont(ctx, 900, 36 * scale);
      ctx.fillStyle = '#ef4444';
      ctx.fillText('$' + Number(p.startCost || 12), startX + gW * 0.15, startY + gH * 0.15);

      setFont(ctx, 900, 36 * scale);
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale * pulse(t, 1.2, 0.4, 1);
      ctx.fillText('$' + Number(p.endCost || 0.4), startX + gW * 0.85, startY + gH * 0.85);
      ctx.shadowBlur = 0;

      // Arrow
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(startX + gW * 0.3, startY + gH * 0.3);
      ctx.lineTo(startX + gW * 0.7, startY + gH * 0.75);
      ctx.stroke();
      ctx.restore();
    }

    // Period label
    const pP = seg(t, D, 0.55, 0.2, easeOutCubic);
    if (pP > 0) {
      ctx.save();
      ctx.globalAlpha = pP;
      ctx.textAlign = 'center';
      setFont(ctx, 800, 20 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(p.period || '2023-2026', cx, startY + gH + 30 * scale);
      ctx.restore();
    }

    const vP = seg(t, D, 0.75, 0.18, easeOutBack);
    if (vP > 0) {
      const drop = ((1 - Number(p.endCost || 0.4) / Number(p.startCost || 12)) * 100).toFixed(0);
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.75, 1);
      drawPill(ctx, `📉 -${drop}% COST PER MILLION TOKENS — DEFLATIONARY AI`, cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
    drawImpactRing(ctx, head.x, head.y, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};
