/* ============================================
   documentary-batch4.js — Batch D4 (10 templates)
   Executive Order, Antitrust Pie, Hawk-Dove Scale,
   Lobbying Funnel, Patent Moat, Liquidity Trap,
   Cantillon Pyramid, Flywheel, Moral Hazard,
   Shrinkflation Scanner
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawSheen, hash01
} from '../engine/renderer.js';

/* ==========================================================
   1. EXECUTIVE ORDER SEAL
   ========================================================== */
export const ExecutiveOrderSeal = {
  id: 'executive-order-seal',
  name: 'Executive Order Seal',
  icon: '📜',
  category: 'Regulatory & Law',
  duration: 6,
  defaults: {
    title: 'EXECUTIVE ORDER 14024',
    decree: 'Blocking Property With Respect To Certain Malicious Foreign Activities.',
    signer: 'THE WHITE HOUSE',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'title', label: 'Order Title', type: 'text' },
    { key: 'decree', label: 'Decree Text', type: 'textarea' },
    { key: 'signer', label: 'Signer / Issuer', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'EXECUTIVE ACTION — SOVEREIGN DECREE', accent, scale, t, D, 'center');
    
    const docW = w * 0.5;
    const docH = h * 0.6;
    const hover = drift(t, 4 * scale, 0.55);
    const docX = (w - docW) / 2;
    const docY = h * 0.22 + hover;
    
    const uP = seg(t, D, 0.1, 0.3, easeOutCubic);
    const currentH = docH * uP;
    
    ctx.save();
    popIn(ctx, Math.max(uP, 0.001), 16 * scale);
    ctx.beginPath();
    ctx.rect(docX, docY, docW, currentH);
    ctx.clip();
    
    roundRect(ctx, docX, docY, docW, docH, 8 * scale);
    ctx.fillStyle = '#fef3c7';
    ctx.fill();
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3 * scale;
    ctx.stroke();
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    setFont(ctx, 900, 24 * scale);
    ctx.fillStyle = '#78350f';
    ctx.fillText(p.title || 'EXECUTIVE ORDER', docX + docW / 2, docY + 30 * scale);
    
    setFont(ctx, 600, 16 * scale);
    ctx.fillStyle = '#451a03';
    const lines = (p.decree || '').split('\n');
    lines.forEach((line, i) => {
      ctx.fillText(truncate(line, 40), docX + docW / 2, docY + 80 * scale + i * 28 * scale);
    });
    
    setFont(ctx, 800, 20 * scale);
    ctx.fillText(p.signer || 'THE WHITE HOUSE', docX + docW / 2, docY + docH - 80 * scale);
    drawSheen(ctx, docX, docY, docW, docH, t, 0.28);
    ctx.restore();

    for (let i = 0; i < 8; i++) {
      const u = (t * 0.22 + hash01(i * 11.7)) % 1;
      const px = docX + 18 * scale + hash01(i + 3) * (docW - 36 * scale);
      const py = docY + u * currentH;
      if (py > docY && py < docY + currentH) {
        ctx.save();
        ctx.globalAlpha = (0.18 + 0.28 * pulse(t, 1.2, 0.4, 1)) * (1 - u);
        ctx.beginPath();
        ctx.arc(px, py, (1.2 + hash01(i + 8) * 2) * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#78350f';
        ctx.fill();
        ctx.restore();
      }
    }
    
    const sP = seg(t, D, 0.5, 0.2, easeOutBack);
    const sealX = docX + docW * 0.75;
    const sealY = docY + docH - 50 * scale;
    if (sP > 0) {
      const r = 40 * scale * sP * pulse(t, 0.85, 0.96, 1.05);
      
      ctx.save();
      ctx.beginPath();
      ctx.arc(sealX, sealY, r + 30 * scale * (1 - sP), 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha('#ef4444', (1 - sP) * 0.5);
      ctx.lineWidth = 4 * scale;
      ctx.stroke();
      ctx.restore();
      
      ctx.save();
      ctx.translate(sealX, sealY);
      ctx.scale(slamScale(sP), slamScale(sP));
      ctx.rotate(drift(t, 0.04, 0.7));
      ctx.translate(-sealX, -sealY);
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(sealX - 15 * scale, sealY);
      ctx.lineTo(sealX - 25 * scale + drift(t, 3 * scale, 1.15), sealY + 60 * scale);
      ctx.lineTo(sealX, sealY + 45 * scale);
      ctx.lineTo(sealX + 25 * scale + drift(t, 3 * scale, 1.05, 1.4), sealY + 60 * scale);
      ctx.lineTo(sealX + 15 * scale, sealY);
      ctx.fill();
      
      ctx.beginPath();
      ctx.arc(sealX, sealY, r, 0, Math.PI * 2);
      ctx.fillStyle = '#b91c1c';
      ctx.fill();
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 16 * scale);
      ctx.fillStyle = '#fef2f2';
      ctx.fillText('SEAL', sealX, sealY);
      ctx.restore();

      drawImpactRing(ctx, sealX, sealY, seg(t, D, 0.58, 0.16, easeOutCubic), '#ef4444', scale);
    }
  }
};

/* ==========================================================
   2. ANTITRUST MARKET SHARE PIE
   ========================================================== */
export const AntitrustMarketSharePie = {
  id: 'antitrust-market-share-pie',
  name: 'Antitrust Market Share Pie',
  icon: '🥧',
  category: 'Regulatory & Law',
  duration: 6,
  defaults: { company: 'MEGA CORP', share: 78, threshold: 70, accent: '#ef4444' },
  fields: [
    { key: 'company', label: 'Dominant Firm', type: 'text' },
    { key: 'share', label: 'Market Share %', type: 'number' },
    { key: 'threshold', label: 'Antitrust Trigger %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'MONOPOLY POWER — ANTITRUST TRIGGER', accent, scale, t, D, 'center');
    
    const share = clamp(Number(p.share || 78), 0, 100);
    const threshold = clamp(Number(p.threshold || 70), 0, 100);
    const cx = w / 2, cy = h * 0.52;
    const R = Math.min(w, h) * 0.24;
    
    const pP = seg(t, D, 0.1, 0.4, easeOutCubic);
    const angle = (share / 100) * Math.PI * 2 * pP;
    const threshAngle = (threshold / 100) * Math.PI * 2;
    
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, angle - Math.PI / 2, Math.PI * 1.5);
    ctx.closePath();
    ctx.fillStyle = 'rgba(148,163,184,0.2)';
    ctx.fill();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, -Math.PI / 2, angle - Math.PI / 2);
    ctx.closePath();
    ctx.fillStyle = withAlpha(accent, 0.8);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3 * scale;
    ctx.stroke();
    
    const tP = seg(t, D, 0.4, 0.2, easeOutCubic);
    if (tP > 0) {
      ctx.globalAlpha = tP;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(threshAngle - Math.PI / 2) * (R + 40 * scale), cy + Math.sin(threshAngle - Math.PI / 2) * (R + 40 * scale));
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4 * scale;
      ctx.setLineDash([10 * scale, 8 * scale]);
      ctx.stroke();
      ctx.setLineDash([]);
      
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 20 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`TRIGGER ${threshold}%`, cx + Math.cos(threshAngle - Math.PI / 2) * (R + 50 * scale), cy + Math.sin(threshAngle - Math.PI / 2) * (R + 50 * scale));
    }
    
    const sP = seg(t, D, 0.65, 0.25, easeOutBack);
    if (sP > 0 && share > threshold) {
      const excessAngle = ((share - threshold) / 100) * Math.PI * 2;
      const midAngle = threshAngle + excessAngle / 2 - Math.PI / 2;
      const offset = sP * 60 * scale;
      const ox = cx + Math.cos(midAngle) * offset;
      const oy = cy + Math.sin(midAngle) * offset;
      
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.arc(ox, oy, R, threshAngle - Math.PI / 2, angle - Math.PI / 2);
      ctx.closePath();
      ctx.fillStyle = withAlpha('#f59e0b', 0.9);
      ctx.fill();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('FORCED SPIN-OFF', ox + Math.cos(midAngle) * (R + 40 * scale), oy + Math.sin(midAngle) * (R + 40 * scale));
    }
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 36 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.company || 'MONOPOLY', cx, cy);
    setFont(ctx, 800, 24 * scale);
    ctx.fillText(`${share}% SHARE`, cx, cy + 34 * scale);
    ctx.restore();
  }
};

/* ==========================================================
   3. HAWK-DOVE SCALE
   ========================================================== */
export const HawkDoveScale = {
  id: 'hawk-dove-scale',
  name: 'Central Banker Hawk-Dove Scale',
  icon: '🦅',
  category: 'Regulatory & Law',
  duration: 6,
  defaults: {
    governors: 'Waller | 8\nBowman | 7\nPowell | 5\nCook | 3',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'governors', label: 'Governors (Name | Hawk Score 1-10)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'FOMC SPECTRUM — HAWKISH TO DOVISH', accent, scale, t, D, 'center');
    
    const govLines = parseLines(p.governors).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { name: a[0] || 'Gov', score: clamp(Number(a[1] || 5), 1, 10) };
    });
    
    const hover = drift(t, 3 * scale, 0.5);
    const trackY = h * 0.55 + hover;
    const trackL = w * 0.15;
    const trackR = w * 0.85;
    const trackW = trackR - trackL;
    
    const tP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    popIn(ctx, tP, 12 * scale);
    const grad = ctx.createLinearGradient(trackL, 0, trackR, 0);
    grad.addColorStop(0, '#22c55e');
    grad.addColorStop(0.5, '#f59e0b');
    grad.addColorStop(1, '#ef4444');
    roundRect(ctx, trackL, trackY - 8 * scale, trackW * tP, 16 * scale, 8 * scale);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.rect(trackL, trackY - 8 * scale, trackW * tP, 16 * scale);
    ctx.clip();
    drawSheen(ctx, trackL, trackY - 10 * scale, trackW, 20 * scale, t, 0.4);
    ctx.restore();
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 400, 48 * scale);
    ctx.fillText('🕊️', trackL - 40 * scale, trackY);
    ctx.fillText('🦅', trackR + 40 * scale, trackY);
    
    setFont(ctx, 800, 22 * scale);
    ctx.fillStyle = '#22c55e';
    ctx.fillText('DOVISH', trackL, trackY + 50 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText('HAWKISH', trackR, trackY + 50 * scale);
    ctx.restore();

    for (let k = 0; k < 7; k++) {
      const u = (t * 0.28 + hash01(k * 6.4)) % 1;
      const px = trackL + u * trackW * tP;
      ctx.save();
      ctx.globalAlpha = tP * (0.25 + 0.4 * pulse(t, 1.4, 0.4, 1));
      ctx.beginPath();
      ctx.arc(px, trackY + drift(t, 3 * scale, 1.3, k), (1.6 + hash01(k + 2) * 2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();
    }

    const avg = govLines.reduce((s, g) => s + g.score, 0) / Math.max(govLines.length, 1);
    const needleP = seg(t, D, 0.28, 0.22, easeOutBack);
    if (needleP > 0) {
      const nx = trackL + ((avg - 1) / 9) * trackW + drift(t, 14 * scale, 1.15);
      ctx.save();
      ctx.globalAlpha = needleP;
      ctx.translate(nx, trackY);
      ctx.scale(slamScale(needleP), slamScale(needleP));
      ctx.rotate(drift(t, 0.12, 1.6));
      ctx.beginPath();
      ctx.moveTo(0, -46 * scale);
      ctx.lineTo(8 * scale, -18 * scale);
      ctx.lineTo(-8 * scale, -18 * scale);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.fillRect(-2 * scale, -18 * scale, 4 * scale, 28 * scale);
      ctx.restore();
    }
    
    govLines.forEach((g, i) => {
      const gP = seg(t, D, 0.3 + i * 0.1, 0.25, easeOutBack);
      if (gP <= 0) return;
      const x = trackL + ((g.score - 1) / 9) * trackW;
      const y = trackY;
      const tick = g.score + drift(t, 0.08, 1.8, i);
      
      ctx.save();
      popIn(ctx, gP, 10 * scale);
      ctx.translate(x, y);
      ctx.scale(slamScale(gP) * pulse(t, 0.9, 0.97, 1.04), slamScale(gP) * pulse(t, 0.9, 0.97, 1.04));
      ctx.beginPath();
      ctx.arc(0, 0, 18 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.restore();
      
      ctx.save();
      ctx.globalAlpha = gP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 20 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(g.name, x, y - 30 * scale + drift(t, 2 * scale, 1.1, i));
      setFont(ctx, 700, 16 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`SCORE: ${tick.toFixed(1)}`, x, y - 54 * scale);
      ctx.restore();
    });

    drawImpactRing(ctx, trackL + ((avg - 1) / 9) * trackW, trackY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   4. LOBBYING CAPITAL FUNNEL
   ========================================================== */
export const LobbyingFunnel = {
  id: 'lobbying-funnel',
  name: 'Lobbying Capital Funnel',
  icon: '🏛️',
  category: 'Regulatory & Law',
  duration: 6,
  defaults: { source: 'CORP LOBBYING', amount: 450, bill: 'H.R. 402', accent: '#22c55e' },
  fields: [
    { key: 'source', label: 'Source', type: 'text' },
    { key: 'amount', label: 'Amount ($M)', type: 'number' },
    { key: 'bill', label: 'Target Bill', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'REGULATORY CAPTURE — THE LOBBYING FUNNEL', accent, scale, t, D, 'center');
    
    const cx = w / 2;
    const topY = h * 0.25;
    const botY = h * 0.65;
    const topW = w * 0.4;
    const botW = w * 0.08;
    
    const fP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = fP;
    ctx.beginPath();
    ctx.moveTo(cx - topW / 2, topY);
    ctx.lineTo(cx + topW / 2, topY);
    ctx.lineTo(cx + botW / 2, botY);
    ctx.lineTo(cx - botW / 2, botY);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 3 * scale;
    ctx.stroke();
    ctx.restore();
    
    for (let i = 0; i < 5; i++) {
      const u = (t * 0.4 + i * 0.2) % 1;
      const y = lerp(topY - 40 * scale, botY + 40 * scale, u);
      const progress = (y - topY) / (botY - topY);
      const currentW = lerp(topW, botW, clamp(progress, 0, 1));
      const x = cx + (Math.sin(i * 2.5) * currentW * 0.3);
      
      if (y > topY && y < botY + 20 * scale) {
        ctx.save();
        ctx.globalAlpha = 1 - u * 0.5;
        ctx.fillStyle = '#f59e0b';
        roundRect(ctx, x - 12 * scale, y - 8 * scale, 24 * scale, 16 * scale, 4 * scale);
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 900, 12 * scale);
        ctx.fillStyle = '#0f172a';
        ctx.fillText('$', x, y);
        ctx.restore();
      }
    }
    
    ctx.save();
    ctx.globalAlpha = fP;
    drawPill(ctx, `💰 ${p.source || 'LOBBYING'} $${Number(p.amount || 0)}M`, cx, topY - 40 * scale, {
      fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
      weight: 900, padX: 20 * scale, padY: 8 * scale
    });
    ctx.restore();
    
    const bP = seg(t, D, 0.5, 0.3, easeOutBack);
    if (bP > 0) {
      ctx.save();
      ctx.globalAlpha = bP;
      const docW = w * 0.3;
      const docH = h * 0.18;
      const docX = cx - docW / 2;
      const docY = botY + 30 * scale;
      
      roundRect(ctx, docX, docY, docW, docH, 6 * scale);
      ctx.fillStyle = 'rgba(248,250,252,0.95)';
      ctx.fill();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 22 * scale);
      ctx.fillStyle = '#0f172a';
      ctx.fillText(p.bill || 'LEGISLATION', cx, docY + docH / 2 - 12 * scale);
      
      const stampP = seg(t, D, 0.7, 0.2, easeOutBack);
      if (stampP > 0) {
        ctx.translate(cx + docW * 0.25, docY + docH * 0.6);
        ctx.rotate(-0.2);
        ctx.scale(stampP, stampP);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3 * scale;
        ctx.strokeRect(-40 * scale, -15 * scale, 80 * scale, 30 * scale);
        setFont(ctx, 900, 18 * scale);
        ctx.fillStyle = '#ef4444';
        ctx.fillText('APPROVED', 0, 0);
      }
      ctx.restore();
    }
  }
};

/* ==========================================================
   5. PATENT MOAT SHIELD
   ========================================================== */
export const PatentMoatShield = {
  id: 'patent-moat-shield',
  name: 'Patent Moat Shield',
  icon: '🛡️',
  category: 'Regulatory & Law',
  duration: 6,
  defaults: { drug: 'HUMIRA', expiry: '2026', competitors: 5, accent: '#38bdf8' },
  fields: [
    { key: 'drug', label: 'Product / Drug', type: 'text' },
    { key: 'expiry', label: 'Patent Expiry', type: 'text' },
    { key: 'competitors', label: 'Generic Competitors', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'PATENT CLIFF — THE MOAT BREACH', accent, scale, t, D, 'center');
    
    const cx = w / 2, cy = h * 0.50;
    const R = Math.min(w, h) * 0.22;
    
    const sP = seg(t, D, 0.1, 0.3, easeOutCubic);
    const shieldAlpha = seg(t, D, 0.5, 0.3, easeOutCubic);
    
    ctx.save();
    ctx.globalAlpha = sP * (1 - shieldAlpha * 0.8);
    
    ctx.beginPath();
    ctx.moveTo(cx, cy - R);
    ctx.quadraticCurveTo(cx + R, cy - R, cx + R, cy);
    ctx.quadraticCurveTo(cx + R, cy + R * 0.8, cx, cy + R * 1.2);
    ctx.quadraticCurveTo(cx - R, cy + R * 0.8, cx - R, cy);
    ctx.quadraticCurveTo(cx - R, cy - R, cx, cy - R);
    ctx.closePath();
    
    ctx.fillStyle = withAlpha(accent, 0.2);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6 * scale;
    ctx.stroke();
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 32 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.drug || 'PATENT', cx, cy - 20 * scale);
    setFont(ctx, 800, 24 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(`EXPIRES ${p.expiry || '2026'}`, cx, cy + 20 * scale);
    ctx.restore();
    
    const comps = clamp(Math.round(Number(p.competitors || 5)), 1, 10);
    const cP = seg(t, D, 0.2, 0.3, easeOutCubic);
    for (let i = 0; i < comps; i++) {
      const ang = (i / comps) * Math.PI * 2;
      const dist = R + 60 * scale + Math.sin(t * 2 + i) * 10 * scale;
      const x = cx + Math.cos(ang) * dist;
      const y = cy + Math.sin(ang) * dist;
      
      ctx.save();
      ctx.globalAlpha = cP;
      ctx.beginPath();
      ctx.arc(x, y, 14 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ef4444';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('G', x, y);
      ctx.restore();
    }
    
    if (shieldAlpha > 0) {
      for (let i = 0; i < comps; i++) {
        const ang = (i / comps) * Math.PI * 2;
        const startDist = R + 60 * scale;
        const endDist = R * 0.5;
        const dist = lerp(startDist, endDist, shieldAlpha);
        const x = cx + Math.cos(ang) * dist;
        const y = cy + Math.sin(ang) * dist;
        
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, 14 * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#ef4444';
        ctx.shadowColor = '#ef4444';
        ctx.shadowBlur = 15 * scale;
        ctx.fill();
        ctx.restore();
      }
      
      ctx.save();
      ctx.globalAlpha = shieldAlpha;
      drawPill(ctx, '⚠️ MOAT BREACHED — GENERIC ENTRY', cx, h * 0.88, {
        fontSize: 26 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
        weight: 900, padX: 24 * scale, padY: 10 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   6. LIQUIDITY TRAP DRAIN
   ========================================================== */
export const LiquidityTrapDrain = {
  id: 'liquidity-trap-drain',
  name: 'Liquidity Trap Drain',
  icon: '🕳️',
  category: 'Economic Concepts',
  duration: 6,
  defaults: { stimulus: 2000, leakage: 85, accent: '#38bdf8' },
  fields: [
    { key: 'stimulus', label: 'Stimulus ($B)', type: 'number' },
    { key: 'leakage', label: 'Hoarded / Leaked %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'LIQUIDITY TRAP — PUSHING ON A STRING', accent, scale, t, D, 'center');
    
    const cx = w / 2;
    const hover = drift(t, 3 * scale, 0.5);
    const bucketTopY = h * 0.35 + hover;
    const bucketBotY = h * 0.75 + hover;
    const bucketW = w * 0.36;
    const bucketH = bucketBotY - bucketTopY;
    
    const bP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    popIn(ctx, bP, 14 * scale);
    ctx.translate(cx, (bucketTopY + bucketBotY) / 2);
    ctx.scale(slamScale(bP), slamScale(bP));
    ctx.translate(-cx, -(bucketTopY + bucketBotY) / 2);
    ctx.beginPath();
    ctx.moveTo(cx - bucketW / 2, bucketTopY);
    ctx.lineTo(cx + bucketW / 2, bucketTopY);
    ctx.lineTo(cx + bucketW * 0.4, bucketBotY);
    ctx.lineTo(cx - bucketW * 0.4, bucketBotY);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 4 * scale;
    ctx.stroke();
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 18 * scale);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('REAL ECONOMY', cx - bucketW * 0.18, bucketBotY + 36 * scale);
    ctx.restore();
    
    const tapY = h * 0.22;
    ctx.save();
    ctx.fillStyle = accent;
    ctx.fillRect(cx - 10 * scale, tapY, 20 * scale, Math.max(8 * scale, bucketTopY - tapY));
    ctx.restore();

    for (let i = 0; i < 6; i++) {
      const u = (t * 0.55 + hash01(i * 4.2)) % 1;
      const px = cx + (hash01(i + 3) - 0.5) * 12 * scale;
      const py = tapY + u * (bucketTopY - tapY);
      ctx.save();
      ctx.globalAlpha = 0.45 + 0.4 * pulse(t, 1.6, 0.4, 1);
      ctx.beginPath();
      ctx.arc(px, py, (2 + hash01(i + 9) * 2.4) * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }
    
    const stimTick = Number(p.stimulus || 0) + drift(t, 4, 1.4);
    drawPill(ctx, `CENTRAL BANK $${formatNumber(stimTick, '', 'B', 0)}`, cx + bucketW * 0.42, tapY + 8 * scale, {
      fontSize: 18 * scale, bg: withAlpha(accent, 0.16 * pulse(t, 1.05, 0.7, 1)), color: accent,
      weight: 900, padX: 14 * scale, padY: 6 * scale
    });
    
    const leak = clamp(Number(p.leakage || 85), 0, 100) / 100;
    const wP = seg(t, D, 0.3, 0.4, easeOutCubic);
    const maxLevel = bucketH * 0.3;
    const waterLevel = maxLevel * wP * (1 - leak * 0.5) + drift(t, 6 * scale, 1.2);
    const waterY = bucketBotY - waterLevel;
    
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - bucketW / 2, bucketTopY);
    ctx.lineTo(cx + bucketW / 2, bucketTopY);
    ctx.lineTo(cx + bucketW * 0.4, bucketBotY);
    ctx.lineTo(cx - bucketW * 0.4, bucketBotY);
    ctx.closePath();
    ctx.clip();
    
    ctx.fillStyle = withAlpha(accent, 0.35 + 0.12 * pulse(t, 0.9));
    ctx.fillRect(cx - bucketW / 2, waterY, bucketW, bucketH);
    drawSheen(ctx, cx - bucketW / 2, waterY, bucketW, Math.max(8, waterLevel), t, 0.45);
    ctx.restore();
    
    const lP = seg(t, D, 0.4, 0.3, easeOutCubic);
    if (lP > 0) {
      ctx.save();
      ctx.globalAlpha = lP;
      const leaks = [
        { x: cx - bucketW * 0.52, y: bucketTopY + bucketH * 0.35, label: 'EXCESS RESERVES' },
        { x: cx + bucketW * 0.52, y: bucketTopY + bucketH * 0.55, label: 'ASSET HOARDING' },
        { x: cx + bucketW * 0.22, y: bucketBotY + 8 * scale, label: 'DEBT PAYDOWN' }
      ];
      
      leaks.forEach((lk, i) => {
        ctx.strokeStyle = withAlpha(accent, 0.6);
        ctx.lineWidth = 4 * scale;
        ctx.beginPath();
        ctx.moveTo(cx + (lk.x > cx ? bucketW * 0.3 : -bucketW * 0.3), lk.y);
        ctx.lineTo(lk.x, lk.y + 40 * scale);
        ctx.stroke();
        
        for (let k = 0; k < 4; k++) {
          const u = (t * 0.6 + hash01(i * 7 + k) * 0.4 + k * 0.22) % 1;
          ctx.beginPath();
          ctx.arc(lk.x + drift(t, 4 * scale, 1.4, k), lk.y + 40 * scale + u * 60 * scale, (3.5 + hash01(k + 2) * 2.5) * scale, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.fill();
        }
        
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        setFont(ctx, 800, 16 * scale);
        ctx.fillStyle = '#ef4444';
        ctx.fillText(lk.label, lk.x, lk.y + 72 * scale);
      });
      ctx.restore();
    }
    
    drawImpactRing(ctx, cx, waterY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      const leakTick = Number(p.leakage || 85) + drift(t, 0.35, 1.6);
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.1, 0.75, 1);
      drawPill(ctx, `⚠ ${leakTick.toFixed(1)}% LEAKAGE — VELOCITY COLLAPSES`, cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.16), color: '#ef4444',
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   7. CANTILLON EFFECT PYRAMID
   ========================================================== */
export const CantillonPyramid = {
  id: 'cantillon-pyramid',
  name: 'Cantillon Effect Pyramid',
  icon: '🔺',
  category: 'Economic Concepts',
  duration: 6,
  defaults: { top: 'WALL STREET', bottom: 'WAGE EARNERS', inflation: 8, accent: '#f59e0b' },
  fields: [
    { key: 'top', label: 'Top Tier', type: 'text' },
    { key: 'bottom', label: 'Bottom Tier', type: 'text' },
    { key: 'inflation', label: 'Inflation %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'CANTILLON EFFECT — WHO GETS THE MONEY FIRST', accent, scale, t, D, 'center');
    
    const cx = w / 2;
    const hover = drift(t, 4 * scale, 0.5);
    const baseY = h * 0.80 + hover;
    const topY = h * 0.30 + hover;
    const baseW = w * 0.6;
    
    const pP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    popIn(ctx, pP, 18 * scale);
    
    const tiers = [
      { y: topY, h: (baseY - topY) * 0.3, wTop: 0, wBot: baseW * 0.3, label: p.top || 'ELITES', color: '#22c55e' },
      { y: topY + (baseY - topY) * 0.3, h: (baseY - topY) * 0.3, wTop: baseW * 0.3, wBot: baseW * 0.6, label: 'MIDDLE CLASS', color: '#f59e0b' },
      { y: topY + (baseY - topY) * 0.6, h: (baseY - topY) * 0.4, wTop: baseW * 0.6, wBot: baseW, label: p.bottom || 'WORKERS', color: '#ef4444' }
    ];
    
    tiers.forEach((tier, i) => {
      ctx.save();
      ctx.translate(cx, tier.y + tier.h / 2);
      ctx.scale(slamScale(pP), slamScale(pP));
      ctx.translate(-cx, -(tier.y + tier.h / 2));
      ctx.beginPath();
      ctx.moveTo(cx - tier.wTop / 2, tier.y);
      ctx.lineTo(cx + tier.wTop / 2, tier.y);
      ctx.lineTo(cx + tier.wBot / 2, tier.y + tier.h);
      ctx.lineTo(cx - tier.wBot / 2, tier.y + tier.h);
      ctx.closePath();
      ctx.fillStyle = withAlpha(tier.color, 0.18 + 0.08 * pulse(t, 0.8 + i * 0.15));
      ctx.fill();
      ctx.strokeStyle = tier.color;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      drawSheen(ctx, cx - tier.wBot / 2, tier.y, tier.wBot, tier.h, t + i * 0.2, 0.32);
      
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 22 * scale);
      ctx.fillStyle = tier.color;
      ctx.fillText(tier.label, cx, tier.y + tier.h / 2);
      ctx.restore();
    });
    ctx.restore();

    for (let i = 0; i < 10; i++) {
      const u = (t * 0.28 + hash01(i * 8.1)) % 1;
      const spread = lerp(0.08, 0.55, u);
      const px = cx + (hash01(i + 4) - 0.5) * baseW * spread;
      const py = topY + u * (baseY - topY);
      ctx.save();
      ctx.globalAlpha = pP * (0.35 + 0.4 * pulse(t, 1.5, 0.4, 1)) * (1 - u * 0.4);
      ctx.beginPath();
      ctx.arc(px, py, (2 + hash01(i + 6) * 2.8) * scale, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 ? accent : '#fde68a';
      ctx.fill();
      ctx.restore();
    }
    
    const mP = seg(t, D, 0.3, 0.2, easeOutBack);
    if (mP > 0) {
      ctx.save();
      popIn(ctx, mP, 10 * scale);
      ctx.translate(cx, topY - 40 * scale);
      ctx.scale(slamScale(mP) * pulse(t, 1.1, 0.96, 1.05), slamScale(mP) * pulse(t, 1.1, 0.96, 1.05));
      ctx.translate(-cx, -(topY - 40 * scale));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 400, 48 * scale);
      ctx.fillText('🏦', cx, topY - 40 * scale);
      drawPill(ctx, 'MONEY PRINTER', cx, topY - 90 * scale, {
        fontSize: 18 * scale, bg: 'rgba(255,255,255,0.1)', color: '#fff',
        weight: 800, padX: 12 * scale, padY: 6 * scale
      });
      ctx.restore();
    }
    
    const wP = seg(t, D, 0.5, 0.4, easeInOutCubic);
    if (wP > 0) {
      const waveY = lerp(topY, baseY + 40 * scale, wP) + drift(t, 4 * scale, 1.1);
      const infTick = Number(p.inflation || 0) + drift(t, 0.12, 1.7);
      ctx.save();
      ctx.globalAlpha = 0.6;
      ctx.fillStyle = withAlpha('#ef4444', 0.25 + 0.12 * pulse(t, 1.3));
      ctx.fillRect(cx - baseW / 2 - 20 * scale, waveY, baseW + 40 * scale, 20 * scale);
      
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 24 * scale);
      ctx.fillStyle = '#ef4444';
      ctx.fillText(`🔥 PRICE INFLATION +${infTick.toFixed(1)}%`, cx, waveY + 10 * scale);
      ctx.restore();
    }

    drawImpactRing(ctx, cx, topY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    
    const vP = seg(t, D, 0.8, 0.15, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.05, 0.78, 1);
      drawPill(ctx, '⚖ EARLY RECEIVERS WIN — LATE RECEIVERS PAY', cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   8. FLYWHEEL ACCELERATOR
   ========================================================== */
export const FlywheelAccelerator = {
  id: 'flywheel-accelerator',
  name: 'Flywheel Accelerator',
  icon: '⚙️',
  category: 'Economic Concepts',
  duration: 6,
  defaults: {
    nodes: 'CUDA ECOSYSTEM\nDEVELOPER LOCK-IN\nHARDWARE ADOPTION\nAI REVENUE',
    accent: '#22c55e'
  },
  fields: [
    { key: 'nodes', label: 'Flywheel Nodes (4 lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'THE MOAT FLYWHEEL — SELF-REINFORCING LOOP', accent, scale, t, D, 'center');
    
    const nodes = parseLines(p.nodes).slice(0, 4);
    while (nodes.length < 4) nodes.push('NODE');
    
    const cx = w / 2, cy = h * 0.54;
    const R = Math.min(w, h) * 0.22;
    
    const fP = seg(t, D, 0.1, 0.3, easeOutCubic);
    const rot = t * (0.5 + t * 0.15);
    
    ctx.save();
    ctx.globalAlpha = fP;
    
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.15);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4 * scale;
    ctx.stroke();
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 24 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('MOAT', cx, cy);
    
    nodes.forEach((n, i) => {
      const ang = (i / 4) * Math.PI * 2 + rot;
      const nx = cx + Math.cos(ang) * R;
      const ny = cy + Math.sin(ang) * R;
      
      ctx.beginPath();
      ctx.arc(nx, ny, 46 * scale, 0, Math.PI * 2);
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
      words.forEach((wd, wi) => {
        ctx.fillText(wd, nx, ny - 8 * scale + wi * 16 * scale);
      });
      
      const nextAng = ((i + 1) / 4) * Math.PI * 2 + rot;
      const midAng = (ang + nextAng) / 2;
      const ax = cx + Math.cos(midAng) * (R + 20 * scale);
      const ay = cy + Math.sin(midAng) * (R + 20 * scale);
      
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(midAng + Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-8 * scale, -8 * scale);
      ctx.lineTo(8 * scale, 0);
      ctx.lineTo(-8 * scale, 8 * scale);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    });
    
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = withAlpha(accent, 0.3);
    ctx.lineWidth = 2 * scale;
    ctx.setLineDash([10 * scale, 10 * scale]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    
    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, '🚀 MOMENTUM COMPOUNDS — COMPETITORS LOCKED OUT', cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   9. MORAL HAZARD SAFETY NET
   ========================================================== */
export const MoralHazardNet = {
  id: 'moral-hazard-net',
  name: 'Moral Hazard Safety Net',
  icon: '🎪',
  category: 'Economic Concepts',
  duration: 6,
  defaults: { risk: '100x LEVERAGE', net: 'CENTRAL BANK PUT', accent: '#f59e0b' },
  fields: [
    { key: 'risk', label: 'Risk Taken', type: 'text' },
    { key: 'net', label: 'Safety Net', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'MORAL HAZARD — PRIVATIZED GAINS, SOCIALIZED LOSSES', accent, scale, t, D, 'center');
    
    const hover = drift(t, 3 * scale, 0.5);
    const wireY = h * 0.40 + hover;
    const netY = h * 0.66 + hover * 0.4;
    const cx = w / 2;
    
    const wP = seg(t, D, 0.1, 0.2, easeOutCubic);
    ctx.save();
    popIn(ctx, wP, 8 * scale);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(w * 0.1, wireY);
    ctx.lineTo(w * 0.9, wireY);
    ctx.stroke();
    ctx.restore();
    
    const acrobatX = lerp(w * 0.22, w * 0.78, 0.5 + 0.5 * Math.sin(t * 0.7));
    const acrobatY = wireY - 36 * scale + drift(t, 3 * scale, 1.8);
    
    ctx.save();
    ctx.translate(acrobatX, acrobatY);
    ctx.rotate(Math.sin(t * 2.2) * 0.18);
    ctx.scale(pulse(t, 1.2, 0.96, 1.06), pulse(t, 1.2, 0.96, 1.06));
    
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3 * scale;
    ctx.beginPath(); ctx.arc(0, -20 * scale, 10 * scale, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -10 * scale); ctx.lineTo(0, 15 * scale); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-15 * scale, 0); ctx.lineTo(15 * scale, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 15 * scale); ctx.lineTo(-10 * scale, 30 * scale); ctx.moveTo(0, 15 * scale); ctx.lineTo(10 * scale, 30 * scale); ctx.stroke();
    ctx.restore();
    
    drawPill(ctx, p.risk || 'EXTREME RISK', acrobatX, Math.max(h * 0.24, wireY - 78 * scale), {
      fontSize: 18 * scale, bg: withAlpha('#ef4444', 0.16 * pulse(t, 1.2, 0.7, 1)), color: '#ef4444',
      weight: 900, padX: 14 * scale, padY: 6 * scale
    });
    
    const nP = seg(t, D, 0.3, 0.3, easeOutCubic);
    ctx.save();
    popIn(ctx, nP, 12 * scale);
    const netW = w * 0.6;
    const netH = h * 0.1;
    const netX = cx - netW / 2;
    const sag = drift(t, 6 * scale, 1.15);
    
    ctx.strokeStyle = withAlpha(accent, 0.5 + 0.2 * pulse(t, 0.9));
    ctx.lineWidth = 2 * scale;
    for (let i = 0; i <= 10; i++) {
      const x = netX + (netW / 10) * i;
      ctx.beginPath();
      ctx.moveTo(x, netY);
      ctx.quadraticCurveTo(x, netY + netH * 0.5 + sag, cx, netY + netH + sag);
      ctx.stroke();
    }
    for (let i = 0; i <= 4; i++) {
      const y = netY + (netH / 4) * i + sag * (i / 4);
      ctx.beginPath();
      ctx.moveTo(netX, y);
      ctx.lineTo(netX + netW, y);
      ctx.stroke();
    }
    
    ctx.beginPath();
    ctx.moveTo(netX, netY);
    ctx.quadraticCurveTo(cx, netY + netH * 1.2 + sag, netX + netW, netY);
    ctx.fillStyle = withAlpha(accent, 0.08 + 0.06 * pulse(t, 1.1));
    ctx.fill();
    ctx.save();
    ctx.clip();
    drawSheen(ctx, netX, netY, netW, netH + 20 * scale, t, 0.35);
    ctx.restore();

    for (let i = 0; i < 8; i++) {
      const u = (t * 0.32 + hash01(i * 5.5)) % 1;
      const px = netX + hash01(i + 2) * netW;
      const py = netY + u * (netH + 24 * scale) + sag * 0.4;
      ctx.beginPath();
      ctx.arc(px, py, (1.5 + hash01(i + 7) * 2.2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha('#ffffff', 0.25 + 0.35 * pulse(t, 1.5, 0.4, 1));
      ctx.fill();
    }
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    setFont(ctx, 900, 28 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(`🛡️ ${p.net || 'THE FED PUT'}`, cx, netY + netH + 20 * scale);
    ctx.restore();

    drawImpactRing(ctx, acrobatX, acrobatY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    
    const vP = seg(t, D, 0.7, 0.2, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.05, 0.78, 1);
      ctx.translate(cx, h * 0.92);
      ctx.scale(slamScale(vP), slamScale(vP));
      ctx.translate(-cx, -h * 0.92);
      drawPill(ctx, '🎪 TOO BIG TO FAIL — RECKLESSNESS REWARDED', cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   10. SHRINKFLATION SCANNER
   ========================================================== */
export const ShrinkflationScanner = {
  id: 'shrinkflation-scanner',
  name: 'Shrinkflation Scanner',
  icon: '📦',
  category: 'Economic Concepts',
  duration: 6,
  defaults: { product: 'POTATO CHIPS', oldWeight: '500g', newWeight: '425g', price: '$4.99', accent: '#ef4444' },
  fields: [
    { key: 'product', label: 'Product', type: 'text' },
    { key: 'oldWeight', label: 'Original Size', type: 'text' },
    { key: 'newWeight', label: 'Shrunk Size', type: 'text' },
    { key: 'price', label: 'Retail Price', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SHRINKFLATION — THE HIDDEN TAX', accent, scale, t, D, 'center');
    
    const hover = drift(t, 4 * scale, 0.5);
    const cx = w / 2, cy = h * 0.50 + hover;
    const boxW = w * 0.25;
    const boxH = h * 0.40;
    
    const sP = seg(t, D, 0.3, 0.4, easeInOutCubic);
    const currentW = lerp(boxW, boxW * 0.75, sP);
    const currentH = lerp(boxH, boxH * 0.90, sP);
    
    const boxX = cx - currentW / 2;
    const boxY = cy - currentH / 2;
    
    const bP = seg(t, D, 0.1, 0.2, easeOutCubic);
    ctx.save();
    popIn(ctx, bP, 16 * scale);
    ctx.translate(cx, cy);
    ctx.scale(slamScale(bP), slamScale(bP));
    ctx.translate(-cx, -cy);
    
    if (sP > 0) {
      ctx.strokeStyle = withAlpha('#94a3b8', 0.3);
      ctx.setLineDash([8 * scale, 8 * scale]);
      ctx.lineWidth = 2 * scale;
      ctx.strokeRect(cx - boxW / 2, cy - boxH / 2, boxW, boxH);
      ctx.setLineDash([]);
    }
    
    roundRect(ctx, boxX, boxY, currentW, currentH, 12 * scale);
    ctx.fillStyle = '#38bdf8';
    ctx.fill();
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 3 * scale;
    ctx.stroke();
    drawSheen(ctx, boxX, boxY, currentW, currentH, t, 0.34);
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 28 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.product || 'PRODUCT', cx, cy - 20 * scale);
    
    setFont(ctx, 800, 22 * scale);
    ctx.fillStyle = '#e0f2fe';
    ctx.fillText(sP > 0.5 ? p.newWeight : p.oldWeight, cx, cy + 20 * scale);
    ctx.restore();

    for (let i = 0; i < 7; i++) {
      const u = (t * 0.4 + hash01(i * 9.2)) % 1;
      const px = boxX + hash01(i + 2) * currentW;
      const py = boxY + u * currentH;
      ctx.save();
      ctx.globalAlpha = bP * (0.22 + 0.35 * pulse(t, 1.4, 0.4, 1));
      ctx.beginPath();
      ctx.arc(px, py, (1.5 + hash01(i + 5) * 2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();
    }
    
    const scanP = seg(t, D, 0.2, 0.6, easeInOutCubic);
    const scanHold = 0.5 + 0.5 * Math.sin(t * 1.8);
    const scanY = scanP > 0 && scanP < 1
      ? lerp(cy - boxH / 2 - 20 * scale, cy + boxH / 2 + 20 * scale, scanP)
      : cy - boxH / 2 + scanHold * boxH;
    ctx.save();
    ctx.globalAlpha = 0.55 + 0.3 * pulse(t, 2.2);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 4 * scale;
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = 15 * scale;
    ctx.beginPath();
    ctx.moveTo(cx - boxW, scanY);
    ctx.lineTo(cx + boxW, scanY);
    ctx.stroke();
    ctx.restore();
    
    const pP = seg(t, D, 0.5, 0.2, easeOutBack);
    if (pP > 0) {
      const tagX = cx + boxW / 2 + 40 * scale;
      const tagY = cy + drift(t, 3 * scale, 1.1);
      
      ctx.save();
      popIn(ctx, pP, 10 * scale);
      ctx.translate(tagX + 50 * scale, tagY);
      ctx.scale(slamScale(pP), slamScale(pP));
      ctx.rotate(drift(t, 0.05, 0.9));
      ctx.translate(-(tagX + 50 * scale), -tagY);
      ctx.beginPath();
      ctx.moveTo(tagX, tagY - 30 * scale);
      ctx.lineTo(tagX + 80 * scale, tagY - 30 * scale);
      ctx.lineTo(tagX + 100 * scale, tagY);
      ctx.lineTo(tagX + 80 * scale, tagY + 30 * scale);
      ctx.lineTo(tagX, tagY + 30 * scale);
      ctx.closePath();
      ctx.fillStyle = '#fef2f2';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 26 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(p.price || '$4.99', tagX + 50 * scale, tagY);
      
      drawPill(ctx, '⚠️ PRICE UNCHANGED', tagX + 50 * scale, tagY + 54 * scale, {
        fontSize: 16 * scale, bg: withAlpha(accent, 0.16 * pulse(t, 1.1, 0.7, 1)), color: accent,
        weight: 900, padX: 12 * scale, padY: 6 * scale
      });
      ctx.restore();
    }

    drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    
    const vP = seg(t, D, 0.8, 0.15, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 1.05, 0.78, 1);
      drawPill(ctx, '📉 SIZE SHRINKS — MARGINS EXPAND', cx, h * 0.92, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};
