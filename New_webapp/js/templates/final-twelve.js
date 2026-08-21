/* ============================================
   final-twelve.js — completes the master list
   1.  Buyback Announcement
   2.  Guidance vs Consensus
   3.  Rate Path Tracker
   4.  Global CPI Comparison
   5.  GDP Growth Leaderboard
   6.  Recession Probability Gauge
   7.  Geopolitical Risk Meter
   8.  Policy → Sectors Impact
   9.  Milestone Celebration
   10. Week Ahead Watchlist
   11. Endscreen Dual
   12. Sources & Credits Strip
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines, wrapText,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack, easeOutQuart,
  pulse, drift, hash01, popIn, slamScale, drawImpactRing, drawSheen, drawGrowLine
} from '../engine/renderer.js';

/* ---------- local helpers ---------- */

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

/* ==========================================================
   1. BUYBACK ANNOUNCEMENT
   ========================================================== */
export const BuybackCard = {
  id: 'buyback-card',
  name: 'Buyback Announcement',
  icon: '🔁',
  category: 'Company Deep-Dive',
  duration: 4,
  defaults: {
    ticker: 'AAPL', company: 'Apple Inc.',
    amount: 100, pctOfMkt: 3.1,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'ticker',   label: 'Ticker', type: 'text' },
    { key: 'company',  label: 'Company', type: 'text' },
    { key: 'amount',   label: 'Buyback Size ($B)', type: 'number' },
    { key: 'pctOfMkt', label: '% of Market Cap', type: 'number' },
    { key: 'accent',   label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cardW = Math.min(w * 0.74, 1200 * scale);
    const cardH = h * 0.46;
    const cardX = (w - cardW) / 2;
    const cardY = (h - cardH) / 2;

    const cardP = seg(t, D, 0.08, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cardP;
    ctx.translate(0, (1 - cardP) * 40 * scale);

    drawPanel(ctx, cardX, cardY, cardW, cardH, 28, scale);
    ctx.fillStyle = accent;
    roundRect(ctx, cardX, cardY, cardW, 8 * scale, 4 * scale);
    ctx.fill();

    // Rotating circular-arrow icon
    const icX = cardX + 110 * scale, icY = cardY + cardH / 2;
    const rot = t * 1.5;
    ctx.save();
    ctx.translate(icX, icY);
    ctx.rotate(rot);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6 * scale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 52 * scale, 0, Math.PI * 1.5);
    ctx.stroke();
    // arrowhead
    const ax = Math.cos(Math.PI * 1.5) * 52 * scale;
    const ay = Math.sin(Math.PI * 1.5) * 52 * scale;
    ctx.beginPath();
    ctx.moveTo(ax - 12 * scale, ay - 8 * scale);
    ctx.lineTo(ax + 4 * scale, ay);
    ctx.lineTo(ax - 12 * scale, ay + 10 * scale);
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(icX, icY, 70 * scale, 0, Math.PI * 2);
    ctx.strokeStyle = withAlpha(accent, 0.25);
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    // Ticker + company
    const tX = cardX + 220 * scale;
    const tP = seg(t, D, 0.2, 0.25, easeOutCubic);
    ctx.globalAlpha = cardP * tP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 40 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(String(p.ticker || '').toUpperCase(), tX, cardY + 70 * scale);
    fitText(ctx, 600, 26 * scale, p.company || '', cardW - 280 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.company || '', tX, cardY + 104 * scale);

    // Big amount count-up
    const countP = seg(t, D, 0.3, 0.4, easeOutExpo);
    const amtText = '$' + Math.round(Number(p.amount || 0) * countP) + 'B';
    fitText(ctx, 900, 96 * scale, amtText, cardW - 280 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 22 * scale;
    ctx.fillText(amtText, tX, cardY + cardH * 0.62);
    ctx.shadowBlur = 0;

    setFont(ctx, 800, 30 * scale);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('SHARE BUYBACK AUTHORIZED', tX, cardY + cardH * 0.62 + 44 * scale);

    // Pills
    const pP = seg(t, D, 0.55, 0.22, easeOutBack);
    if (pP > 0) {
      ctx.globalAlpha = cardP * pP;
      drawPill(ctx, `= ${Number(p.pctOfMkt || 0).toFixed(1)}% OF MARKET CAP`, tX + 190 * scale, cardY + cardH - 56 * scale, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 8 * scale
      });
      drawPill(ctx, '🔁 NEW PROGRAM', tX + 480 * scale, cardY + cardH - 56 * scale, {
        fontSize: 22 * scale, bg: 'rgba(255,255,255,0.06)', color: '#e2e8f0',
        weight: 700, padX: 18 * scale, padY: 8 * scale
      });
    }
    ctx.restore();
  }
};

/* ==========================================================
   2. GUIDANCE VS CONSENSUS
   ========================================================== */
export const GuidanceConsensus = {
  id: 'guidance-consensus',
  name: 'Guidance vs Consensus',
  icon: '🎯',
  category: 'Company Deep-Dive',
  duration: 5,
  defaults: {
    ticker: 'MSFT', metric: 'Q3 REVENUE GUIDANCE',
    guideLow: 68.5, guideHigh: 70.5, consensus: 69.0,
    accent: '#22c55e'
  },
  fields: [
    { key: 'ticker',    label: 'Ticker', type: 'text' },
    { key: 'metric',    label: 'Metric Label', type: 'text' },
    { key: 'guideLow',  label: 'Guide Low ($B)', type: 'number' },
    { key: 'guideHigh', label: 'Guide High ($B)', type: 'number' },
    { key: 'consensus', label: 'Street Consensus ($B)', type: 'number' },
    { key: 'accent',    label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, `${String(p.ticker || '').toUpperCase()} — ${String(p.metric || 'GUIDANCE')}`, accent, scale, t, D, 'left');

    const low = Number(p.guideLow || 0), high = Number(p.guideHigh || 0), cons = Number(p.consensus || 0);
    const mid = (low + high) / 2;
    const diff = cons > 0 ? ((mid - cons) / cons) * 100 : 0;
    const raises = diff >= 0;
    const vColor = raises ? '#22c55e' : '#ef4444';

    const left = w * 0.10, right = w * 0.90;
    const minV = Math.min(low, cons) * 0.97, maxV = Math.max(high, cons) * 1.03;
    const xOf = v => left + (right - left) * ((v - minV) / ((maxV - minV) || 1));
    const cy = h * 0.48 + drift(t, 2 * scale, 0.45, 0.2);
    const mx = xOf(mid);
    const cxp = xOf(cons);

    const axP = seg(t, D, 0.1, 0.25, easeOutCubic);
    drawGrowLine(ctx, (left + right) / 2, cy - 1.5 * scale, right - left, axP, 'rgba(255,255,255,0.18)', scale, 3);

    const bandP = seg(t, D, 0.2, 0.35, easeOutCubic);
    if (bandP > 0) {
      const x1 = xOf(low), x2 = xOf(high);
      const bw = (x2 - x1) * bandP;
      ctx.save();
      ctx.globalAlpha = bandP;
      roundRect(ctx, x1, cy - 30 * scale, bw, 60 * scale, 14 * scale);
      ctx.fillStyle = withAlpha(accent, pulse(t, 0.55, 0.20, 0.32));
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, x1, cy - 30 * scale, Math.max(bw, 1), 60 * scale, 14 * scale);
      ctx.clip();
      drawSheen(ctx, x1, cy - 30 * scale, Math.max(bw, 1), 60 * scale, t, 0.32);
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 24 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('$' + low.toFixed(1) + 'B', x1, cy + 62 * scale);
      ctx.fillText('$' + high.toFixed(1) + 'B', x2, cy + 62 * scale);

      const mP = seg(t, D, 0.4, 0.2, easeOutBack);
      ctx.globalAlpha = bandP * mP;
      const pr = pulse(t, 0.9, 0.92, 1.14);
      ctx.shadowColor = accent;
      ctx.shadowBlur = 18 * scale * pulse(t, 1.15, 0.65, 1);
      ctx.beginPath();
      ctx.arc(mx, cy, 14 * scale * pr, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.shadowBlur = 0;

      const tickMid = lerp(low, mid, mP) + (mP >= 1 ? drift(t, 0.02, 1.1, 0.4) : 0);
      setFont(ctx, 800, 24 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('GUIDE MID $' + tickMid.toFixed(1) + 'B', mx, cy - 46 * scale);
      ctx.restore();

      drawImpactRing(ctx, mx, cy, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    }

    const cP = seg(t, D, 0.45, 0.25, easeOutCubic);
    if (cP > 0) {
      ctx.save();
      ctx.globalAlpha = cP;
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.setLineDash([6 * scale, 6 * scale]);
      ctx.lineDashOffset = -t * 32 * scale;
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(cxp, cy - 90 * scale);
      ctx.lineTo(cxp, cy + 90 * scale);
      ctx.stroke();
      ctx.setLineDash([]);
      drawPill(ctx, 'STREET $' + cons.toFixed(1) + 'B', cxp, cy - 110 * scale, {
        fontSize: 22 * scale, bg: 'rgba(255,255,255,0.9)', color: '#050a12',
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();

      if (bandP > 0.75) {
        const gx1 = Math.min(mx, cxp);
        const gww = Math.max(Math.abs(mx - cxp), 4 * scale);
        ctx.save();
        ctx.globalAlpha = pulse(t, 1.35, 0.14, 0.42);
        roundRect(ctx, gx1, cy - 7 * scale, gww, 14 * scale, 7 * scale);
        ctx.fillStyle = vColor;
        ctx.fill();
        ctx.restore();
      }
    }

    const vP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      popIn(ctx, vP, 14 * scale);
      drawPill(ctx,
        raises ? `👏 RAISES — MIDPOINT ${diff.toFixed(1)}% ABOVE STREET` : `⚠ GUIDE-DOWN — ${Math.abs(diff).toFixed(1)}% BELOW STREET`,
        w / 2, h * 0.78, {
          fontSize: 26 * scale, bg: withAlpha(vColor, 0.16 + 0.10 * pulse(t, 1.05, 0, 1)), color: vColor,
          weight: 900, padX: 24 * scale, padY: 10 * scale
        });
      ctx.restore();
    }
  }
};

/* ==========================================================
   3. RATE PATH TRACKER
   ========================================================= */
export const RatePathTracker = {
  id: 'rate-path',
  name: 'Rate Path Tracker',
  icon: '🛤️',
  category: 'Macro Policy',
  duration: 5,
  defaults: {
    path: 'NOW | 5.50\nSEP 26 | 5.25\nDEC 26 | 5.00\nMAR 27 | 4.75\nJUN 27 | 4.50',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'path',   label: 'Rows (Meeting | Implied Rate %)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'MARKET-IMPLIED RATE PATH', accent, scale, t, D, 'left');

    const pts = parseLines(p.path).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { label: parts[0] || '', rate: parseFloat(parts[1]) || 0 };
    }).slice(0, 6);
    if (pts.length < 2) return;

    const cuts = Math.round((pts[0].rate - pts[pts.length - 1].rate) * 100);

    const left = w * 0.10, right = w * 0.90;
    const top = h * 0.30, bottom = h * 0.72;
    const rates = pts.map(x => x.rate);
    const minV = Math.min(...rates) - 0.2, maxV = Math.max(...rates) + 0.2;
    const P = pts.map((pt, i) => ({
      x: left + ((right - left) * i) / (pts.length - 1),
      y: bottom - (bottom - top) * ((pt.rate - minV) / ((maxV - minV) || 1)) + drift(t, 1.5 * scale, 0.5, i * 0.4),
      ...pt
    }));

    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1 * scale;
    for (let i = 0; i <= 4; i++) {
      const y = top + ((bottom - top) * i) / 4;
      ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
    }
    ctx.restore();

    const drawP = seg(t, D, 0.15, 0.55, easeInOutCubic);
    const totalLen = P.length - 1;
    const visSegs = drawP * totalLen;

    ctx.save();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5 * scale;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale * pulse(t, 0.7, 0.75, 1.15);
    ctx.beginPath();
    ctx.moveTo(P[0].x, P[0].y);
    for (let i = 1; i < P.length; i++) {
      const frac = clamp(visSegs - (i - 1), 0, 1);
      if (frac <= 0) break;
      const hx = P[i - 1].x + (P[i].x - P[i - 1].x) * frac;
      ctx.lineTo(hx, P[i - 1].y);
      if (frac >= 1) ctx.lineTo(P[i].x, P[i].y);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();

    const poly = [{ x: P[0].x, y: P[0].y }];
    for (let i = 1; i < P.length; i++) {
      poly.push({ x: P[i].x, y: P[i - 1].y });
      poly.push({ x: P[i].x, y: P[i].y });
    }
    let pathLen = 0;
    for (let i = 1; i < poly.length; i++) {
      pathLen += Math.hypot(poly[i].x - poly[i - 1].x, poly[i].y - poly[i - 1].y);
    }
    if (drawP > 0.15 && pathLen > 0) {
      let remain = ((t * 0.22) % 1) * pathLen * drawP;
      let px = poly[0].x, py = poly[0].y;
      for (let i = 1; i < poly.length; i++) {
        const d = Math.hypot(poly[i].x - poly[i - 1].x, poly[i].y - poly[i - 1].y);
        if (remain <= d) {
          const f = d ? remain / d : 0;
          px = lerp(poly[i - 1].x, poly[i].x, f);
          py = lerp(poly[i - 1].y, poly[i].y, f);
          break;
        }
        remain -= d;
        px = poly[i].x;
        py = poly[i].y;
      }
      ctx.save();
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 16 * scale;
      ctx.beginPath();
      ctx.arc(px, py, 7 * scale * pulse(t, 1.4, 0.85, 1.2), 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();
    }

    P.forEach((pt, i) => {
      const dP = seg(t, D, 0.2 + i * 0.1, 0.2, easeOutBack);
      if (dP <= 0) return;
      ctx.save();
      ctx.globalAlpha = dP;
      const rad = 10 * scale * (i === 0 ? pulse(t, 0.95, 0.92, 1.16) : pulse(t + i * 0.3, 0.7, 0.94, 1.08));
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
      ctx.fillStyle = i === 0 ? '#ffffff' : accent;
      ctx.fill();

      const shown = lerp(pts[0].rate, pt.rate, easeOutQuart(dP));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 26 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(shown.toFixed(2) + '%', pt.x, pt.y - 24 * scale);
      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(pt.label, pt.x, bottom + 36 * scale);
      ctx.restore();
    });

    const last = P[P.length - 1];
    drawImpactRing(ctx, last.x, last.y, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const cP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (cP > 0) {
      ctx.save();
      popIn(ctx, cP, 12 * scale);
      drawPill(ctx, `≈ ${cuts} bps OF CUTS PRICED OVER ${pts.length - 1} MEETINGS`, w / 2, h * 0.88, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.14 + 0.08 * pulse(t, 0.9, 0, 1)), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   4. GLOBAL CPI COMPARISON
   ========================================================== */
export const GlobalCPI = {
  id: 'global-cpi',
  name: 'Global CPI Comparison',
  icon: '🌍',
  category: 'Macro Policy',
  duration: 5,
  defaults: {
    rows: 'US | 3.1\nUK | 2.9\nGERMANY | 2.4\nJAPAN | 2.8\nINDIA | 4.9\nBRAZIL | 4.5',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'rows',   label: 'Rows (Country | CPI %)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'INFLATION AROUND THE WORLD', accent, scale, t, D, 'left');

    const rows = parseLines(p.rows).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { name: parts[0] || '', cpi: parseFloat(parts[1]) || 0 };
    }).sort((a, b) => b.cpi - a.cpi).slice(0, 6);
    if (!rows.length) return;
    const maxV = Math.max(...rows.map(r => r.cpi), 5) * 1.15;

    const listX = w * 0.06, listW = w * 0.88;
    const startY = h * 0.27;
    const rowH = Math.min(86 * scale, (h * 0.52) / rows.length);

    const barX = listX + listW * 0.24, barW = listW * 0.60;
    const targetX = barX + (2 / maxV) * barW;
    const tP = seg(t, D, 0.2, 0.25, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = tP;
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.setLineDash([6 * scale, 6 * scale]);
    ctx.lineDashOffset = -t * 22 * scale;
    ctx.lineWidth = 2.5 * scale;
    ctx.beginPath();
    ctx.moveTo(targetX, startY - 20 * scale);
    ctx.lineTo(targetX, startY + rows.length * rowH + 10 * scale);
    ctx.stroke();
    ctx.setLineDash([]);
    drawPill(ctx, '2% TARGET', targetX, startY - 38 * scale, {
      fontSize: 18 * scale, bg: 'rgba(255,255,255,0.9)', color: '#050a12',
      weight: 900, padX: 12 * scale, padY: 6 * scale
    });
    ctx.restore();

    rows.forEach((r, i) => {
      const y = startY + i * rowH + drift(t, 1.2 * scale, 0.55, i * 0.7);
      const color = r.cpi > 3 ? '#ef4444' : r.cpi > 2 ? '#f59e0b' : '#22c55e';
      const rP = seg(t, D, 0.12 + i * 0.08, 0.26, easeOutCubic);
      if (rP <= 0) return;
      const hot = i === 0;
      const barPulse = hot ? pulse(t, 0.9, 0.94, 1.06) : 1;

      ctx.save();
      popIn(ctx, rP, 0);
      ctx.translate((1 - rP) * -40 * scale, 0);

      const code = String(r.name).slice(0, 2).toUpperCase();
      const bW = 46 * scale, bH = 30 * scale;
      roundRect(ctx, listX, y + rowH / 2 - bH / 2, bW, bH, 7 * scale);
      ctx.fillStyle = withAlpha(accent, hot ? pulse(t, 1.1, 0.14, 0.28) : 0.15);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 16 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(code, listX + bW / 2, y + rowH / 2);

      ctx.textAlign = 'left';
      fitText(ctx, 700, 24 * scale, r.name, listW * 0.16);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(r.name, listX + bW + 14 * scale, y + rowH / 2);

      roundRect(ctx, barX, y + rowH / 2 - 10 * scale, barW, 20 * scale, 10 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      const grow = easeOutCubic(rP);
      const bw = (r.cpi / maxV) * barW * grow * barPulse;
      if (bw > 0) {
        roundRect(ctx, barX, y + rowH / 2 - 10 * scale, bw, 20 * scale, 10 * scale);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.save();
        roundRect(ctx, barX, y + rowH / 2 - 10 * scale, bw, 20 * scale, 10 * scale);
        ctx.clip();
        drawSheen(ctx, barX, y + rowH / 2 - 10 * scale, Math.max(bw, 1), 20 * scale, t + i * 0.2, 0.4);
        ctx.restore();
      }

      const tick = lerp(0, r.cpi, grow) + (rP >= 1 ? drift(t, 0.06, 1.15, i) : 0);
      rightPill(ctx, formatNumber(tick, '', '%', 1), listX + listW, y + rowH / 2, {
        fontSize: 22 * scale, bg: withAlpha(color, hot ? pulse(t, 1.0, 0.14, 0.28) : 0.16), color,
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();

      if (hot) {
        drawImpactRing(ctx, barX + bw, y + rowH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), color, scale);
      }
    });

    const top = rows[0];
    const vP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (vP > 0 && top) {
      ctx.save();
      popIn(ctx, vP, 12 * scale);
      drawPill(ctx, `HOTTEST PRINT — ${top.name} ${top.cpi.toFixed(1)}%`, w / 2, h * 0.90, {
        fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.16 + 0.08 * pulse(t, 1.0, 0, 1)), color: '#ef4444',
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   5. GDP GROWTH LEADERBOARD
   ========================================================== */
export const GDPLeaderboard = {
  id: 'gdp-leaderboard',
  name: 'GDP Growth Leaderboard',
  icon: '🥇',
  category: 'Macro Policy',
  duration: 5,
  defaults: {
    rows: 'INDIA | 6.8\nCHINA | 4.9\nUS | 2.7\nGERMANY | -0.3\nUK | 1.1\nJAPAN | 0.9',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'rows',   label: 'Rows (Country | GDP Growth %)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'REAL GDP GROWTH — MAJOR ECONOMIES', accent, scale, t, D, 'left');

    const rows = parseLines(p.rows).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { name: parts[0] || '', g: parseFloat(parts[1]) || 0 };
    }).sort((a, b) => b.g - a.g).slice(0, 6);
    if (!rows.length) return;
    const maxAbs = Math.max(...rows.map(r => Math.abs(r.g)), 1);
    const rankFill = ['#f5d442', '#c0c7d1', '#c67b3e'];
    const rankRing = ['#f59e0b', '#94a3b8', '#b45309'];

    const topN = rows.slice(0, Math.min(3, rows.length));
    const rest = rows.slice(topN.length);
    const podiumBase = rest.length ? h * 0.58 : h * 0.72;
    const podiumMaxH = rest.length ? h * 0.28 : h * 0.38;
    const slotW = Math.min(w * 0.20, 260 * scale);
    const gap = 14 * scale;
    const cx = w / 2;
    const hFrac = [1, 0.76, 0.62];
    const xOf = [
      cx - slotW / 2,
      cx - slotW / 2 - slotW - gap,
      cx + slotW / 2 + gap
    ];

    [1, 2, 0].forEach(rankI => {
      if (rankI >= topN.length) return;
      const r = topN[rankI];
      const rP = seg(t, D, 0.10 + rankI * 0.08, 0.28, easeOutBack);
      if (rP <= 0) return;
      const ph = podiumMaxH * hFrac[rankI] * easeOutQuart(rP);
      const px = xOf[rankI];
      const py = podiumBase - ph;
      const isFirst = rankI === 0;
      const col = rankFill[rankI];

      ctx.save();
      ctx.globalAlpha = rP;
      ctx.translate(px + slotW / 2, py + ph / 2);
      const ss = isFirst ? slamScale(rP) * pulse(t, 0.85, 0.97, 1.04) : slamScale(rP);
      ctx.scale(ss, ss);
      ctx.translate(-(px + slotW / 2), -(py + ph / 2));

      ctx.beginPath();
      ctx.moveTo(px + 8 * scale, py);
      ctx.lineTo(px + slotW - 8 * scale, py);
      ctx.lineTo(px + slotW, py + 14 * scale);
      ctx.lineTo(px + slotW, podiumBase);
      ctx.lineTo(px, podiumBase);
      ctx.lineTo(px, py + 14 * scale);
      ctx.closePath();
      const grad = ctx.createLinearGradient(px, py, px, podiumBase);
      grad.addColorStop(0, withAlpha(col, isFirst ? pulse(t, 0.9, 0.78, 1) : 0.85));
      grad.addColorStop(1, withAlpha(col, 0.28));
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = withAlpha(rankRing[rankI], 0.7);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(px + 8 * scale, py);
      ctx.lineTo(px + slotW - 8 * scale, py);
      ctx.lineTo(px + slotW, py + 14 * scale);
      ctx.lineTo(px + slotW, podiumBase);
      ctx.lineTo(px, podiumBase);
      ctx.lineTo(px, py + 14 * scale);
      ctx.closePath();
      ctx.clip();
      drawSheen(ctx, px, py, slotW, Math.max(ph, 1), t + rankI * 0.2, 0.36);
      ctx.restore();

      const badgeR = (isFirst ? 22 : 18) * scale;
      const bx = px + slotW / 2, by = py + 28 * scale;
      ctx.beginPath();
      ctx.arc(bx, by, badgeR, 0, Math.PI * 2);
      ctx.fillStyle = rankRing[rankI];
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, (isFirst ? 22 : 18) * scale);
      ctx.fillStyle = '#050a12';
      ctx.fillText(String(rankI + 1), bx, by);

      fitText(ctx, 800, 22 * scale, r.name, slotW - 16 * scale);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(r.name, bx, podiumBase - ph * 0.42);

      const shown = lerp(0, r.g, easeOutCubic(rP));
      setFont(ctx, 900, (isFirst ? 36 : 28) * scale);
      ctx.fillStyle = r.g >= 0 ? '#22c55e' : '#ef4444';
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = isFirst ? 14 * scale * pulse(t, 1.1, 0.6, 1) : 0;
      ctx.fillText(formatNumber(shown, shown >= 0 ? '+' : '', '%', 1), bx, podiumBase - ph * 0.22);
      ctx.shadowBlur = 0;
      ctx.restore();

      if (isFirst) {
        drawImpactRing(ctx, px + slotW / 2, py + 28 * scale, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
        for (let k = 0; k < 8; k++) {
          const ang = t * 0.9 + k * 0.8;
          const rr = 36 * scale + hash01(k + 2) * 18 * scale;
          ctx.save();
          ctx.globalAlpha = pulse(t + k, 1.2, 0.15, 0.45) * rP;
          ctx.beginPath();
          ctx.arc(px + slotW / 2 + Math.cos(ang) * rr, py + 28 * scale + Math.sin(ang) * rr * 0.45, 2.4 * scale, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.fill();
          ctx.restore();
        }
      }
    });

    if (rest.length) {
      const listX = w * 0.12, listW = w * 0.76;
      const startY = podiumBase + 22 * scale;
      const rowH = Math.min(48 * scale, (h * 0.22) / rest.length);
      const barX = listX + listW * 0.30;
      const barMax = listW * 0.42;
      rest.forEach((r, i) => {
        const y = startY + i * rowH + rowH / 2 + drift(t, 1 * scale, 0.5, i + 3);
        const rP = seg(t, D, 0.34 + i * 0.08, 0.22, easeOutCubic);
        if (rP <= 0) return;
        const pos = r.g >= 0;
        const color = pos ? '#22c55e' : '#ef4444';
        ctx.save();
        popIn(ctx, rP, 10 * scale);
        ctx.beginPath();
        ctx.arc(listX + 16 * scale, y, 13 * scale, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 800, 13 * scale);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(String(i + 4), listX + 16 * scale, y);
        fitText(ctx, 700, 18 * scale, r.name, listW * 0.22);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText(r.name, listX + 36 * scale, y);
        roundRect(ctx, barX, y - 6 * scale, barMax, 12 * scale, 6 * scale);
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fill();
        const bw = Math.max(10 * scale, (Math.abs(r.g) / maxAbs) * barMax) * easeOutCubic(rP);
        if (bw > 0) {
          roundRect(ctx, barX, y - 6 * scale, bw, 12 * scale, 6 * scale);
          ctx.fillStyle = color;
          ctx.fill();
        }
        const shown = lerp(0, r.g, easeOutCubic(rP));
        rightPill(ctx, formatNumber(shown, shown >= 0 ? '+' : '', '%', 1), listX + listW, y, {
          fontSize: 16 * scale, bg: withAlpha(color, 0.16), color, weight: 900, padX: 12 * scale, padY: 5 * scale
        });
        ctx.restore();
      });
    }

    const lead = rows[0];
    const vP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (vP > 0 && lead) {
      ctx.save();
      popIn(ctx, vP, 12 * scale);
      drawPill(ctx, `#1 ${lead.name.toUpperCase()}  ${lead.g >= 0 ? '+' : ''}${lead.g.toFixed(1)}%  —  FASTEST GROWTH`, w / 2, h * 0.91, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.16 + 0.1 * pulse(t, 1.05, 0, 1)), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   6. RECESSION PROBABILITY GAUGE
   ========================================================== */
export const RecessionGauge = {
  id: 'recession-gauge',
  name: 'Recession Probability',
  icon: '🌪️',
  category: 'Macro Policy',
  duration: 5,
  defaults: { probability: 42, model: 'NY FED SAHM-STYLE MODEL', accent: '#f59e0b' },
  fields: [
    { key: 'probability', label: 'Probability %', type: 'number' },
    { key: 'model',       label: 'Model Name', type: 'text' },
    { key: 'accent',      label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const prob = clamp(Number(p.probability || 0), 0, 100);
    const auto = prob < 30 ? '#22c55e' : prob < 55 ? '#f59e0b' : '#ef4444';
    const accent = p.accent || auto;
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'RECESSION PROBABILITY', accent, scale, t, D, 'center');

    const cx = w / 2, cy = h * 0.56;
    const radius = Math.min(w, h) * 0.26;
    const startA = Math.PI, endA = 2 * Math.PI;

    // Zone arcs
    const zones = [
      { from: 0, to: 0.30, color: '#22c55e', label: 'EXPANSION' },
      { from: 0.30, to: 0.55, color: '#f59e0b', label: 'SLOWING' },
      { from: 0.55, to: 1, color: '#ef4444', label: 'RECESSION RISK' }
    ];
    const arcP = seg(t, D, 0.1, 0.3, easeOutCubic);
    zones.forEach(z => {
      ctx.save();
      ctx.globalAlpha = arcP * 0.4;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startA + (endA - startA) * z.from, startA + (endA - startA) * z.to);
      ctx.strokeStyle = z.color;
      ctx.lineWidth = 30 * scale;
      ctx.lineCap = 'butt';
      ctx.stroke();
      ctx.restore();

      const midA = startA + (endA - startA) * ((z.from + z.to) / 2);
      ctx.save();
      ctx.globalAlpha = arcP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 18 * scale);
      ctx.fillStyle = z.color;
      ctx.fillText(z.label, cx + Math.cos(midA) * (radius + 56 * scale), cy + Math.sin(midA) * (radius + 56 * scale));
      ctx.restore();
    });

    // Active fill
    const fillP = seg(t, D, 0.25, 0.5, easeOutExpo);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, startA, startA + (endA - startA) * (prob / 100) * fillP);
    ctx.strokeStyle = auto;
    ctx.lineWidth = 30 * scale;
    ctx.lineCap = 'round';
    ctx.shadowColor = auto;
    ctx.shadowBlur = 18 * scale;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();

    // Needle
    const nP = seg(t, D, 0.3, 0.5, easeOutBack);
    const nA = startA + (endA - startA) * (prob / 100) * nP;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(nA);
    ctx.beginPath();
    ctx.moveTo(-12 * scale, 0);
    ctx.lineTo(0, -6 * scale);
    ctx.lineTo(radius - 40 * scale, 0);
    ctx.lineTo(0, 6 * scale);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.rotate(-nA);
    ctx.beginPath();
    ctx.arc(0, 0, 14 * scale, 0, Math.PI * 2);
    ctx.fillStyle = auto;
    ctx.fill();
    ctx.restore();

    // % readout
    const cP = seg(t, D, 0.35, 0.4, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 90 * scale);
    ctx.fillStyle = auto;
    ctx.shadowColor = auto;
    ctx.shadowBlur = 22 * scale;
    ctx.fillText(Math.round(prob * cP) + '%', cx, cy + 80 * scale);
    ctx.shadowBlur = 0;
    setFont(ctx, 600, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('12-MONTH ODDS', cx, cy + 132 * scale);
    ctx.restore();

    const mP = seg(t, D, 0.7, 0.2, easeOutCubic);
    if (mP > 0) {
      ctx.save();
      ctx.globalAlpha = mP;
      drawPill(ctx, '📐 ' + (p.model || ''), cx, h * 0.90, {
        fontSize: 20 * scale, bg: 'rgba(255,255,255,0.06)', color: '#94a3b8',
        weight: 700, padX: 18 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   7. GEOPOLITICAL RISK METER
   ========================================================== */
export const GeoRiskMeter = {
  id: 'geo-risk',
  name: 'Geopolitical Risk Meter',
  icon: '🌋',
  category: 'Macro Policy',
  duration: 5,
  defaults: {
    score: 74,
    hotspots: 'Red Sea shipping attacks\nTaiwan chip supply tension\nRussia-Ukraine stalemate',
    accent: '#ef4444'
  },
  fields: [
    { key: 'score',    label: 'Risk Score (0-100)', type: 'number' },
    { key: 'hotspots', label: 'Hotspots (one per line)', type: 'textarea' },
    { key: 'accent',   label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const score = clamp(Number(p.score || 0), 0, 100);
    const auto = score < 35 ? '#22c55e' : score < 70 ? '#f59e0b' : '#ef4444';
    const accent = p.accent || auto;
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'GEOPOLITICAL RISK METER', accent, scale, t, D, 'left');

    // Horizontal meter
    const barX = w * 0.08, barW = w * 0.84, barY = h * 0.34, barH = 34 * scale;
    const grad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    grad.addColorStop(0, '#22c55e');
    grad.addColorStop(0.5, '#f59e0b');
    grad.addColorStop(1, '#ef4444');

    const bP = seg(t, D, 0.1, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = bP * 0.35;
    roundRect(ctx, barX, barY, barW, barH, barH / 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();

    // Marker
    const mP = seg(t, D, 0.25, 0.4, easeOutBack);
    const mx = barX + barW * (score / 100) * mP;
    ctx.save();
    ctx.globalAlpha = mP;
    ctx.beginPath();
    ctx.moveTo(mx - 14 * scale, barY - 16 * scale);
    ctx.lineTo(mx + 14 * scale, barY - 16 * scale);
    ctx.lineTo(mx, barY + 6 * scale);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    const pulse = score > 70 ? (0.6 + Math.sin(t * 5) * 0.4) : 1;
    setFont(ctx, 900, 64 * scale);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = auto;
    ctx.shadowColor = auto;
    ctx.shadowBlur = 20 * scale * pulse;
    ctx.fillText(String(Math.round(score * mP)), mx, barY - 70 * scale);
    ctx.shadowBlur = 0;
    ctx.restore();

    // Scale labels
    ctx.save();
    ctx.globalAlpha = bP * 0.7;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 600, 18 * scale);
    ctx.fillStyle = '#22c55e';
    ctx.fillText('CALM', barX, barY + barH + 30 * scale);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('ELEVATED', barX + barW / 2, barY + barH + 30 * scale);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ef4444';
    ctx.fillText('SEVERE', barX + barW, barY + barH + 30 * scale);
    ctx.restore();

    // Hotspots
    const spots = parseLines(p.hotspots).slice(0, 3);
    const startY = h * 0.56;
    spots.forEach((s, i) => {
      const sP = seg(t, D, 0.4 + i * 0.12, 0.25, easeOutCubic);
      if (sP <= 0) return;
      const y = startY + i * 70 * scale;
      ctx.save();
      ctx.globalAlpha = sP;
      ctx.translate((1 - sP) * -40 * scale, 0);

      const blink = 0.5 + Math.sin(t * 4 + i) * 0.5;
      ctx.beginPath();
      ctx.arc(w * 0.10, y, 8 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha('#ef4444', 0.4 + blink * 0.6);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      fitText(ctx, 700, 28 * scale, s, w * 0.76);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(s, w * 0.13, y);
      ctx.restore();
    });

    const vP = seg(t, D, 0.75, 0.18, easeOutCubic);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, score > 70 ? '🚨 RISK-OFF ENVIRONMENT — WATCH GOLD & OIL' : '⚠ ELEVATED — TAIL RISKS ALIVE', w / 2, h * 0.90, {
        fontSize: 24 * scale, bg: withAlpha(auto, 0.14), color: auto,
        weight: 800, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   8. POLICY → SECTORS IMPACT
   ========================================================== */
export const PolicySectors = {
  id: 'policy-impact',
  name: 'Policy → Sectors Impact',
  icon: '🏛️',
  category: 'Macro Policy',
  duration: 5,
  defaults: {
    policy: '10% UNIVERSAL TARIFF',
    rows: 'Energy | 6\nIndustrials | 3\nTech | -4\nRetail | -6',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'policy', label: 'Policy Headline', type: 'text' },
    { key: 'rows',   label: 'Rows (Sector | Impact %)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const bP = seg(t, D, 0.08, 0.25, easeOutBack);
    ctx.save();
    popIn(ctx, bP, 10 * scale);
    ctx.translate(drift(t, 2 * scale, 0.5, 0.3), 0);
    drawPill(ctx, '🏛️ ' + (p.policy || ''), w / 2, h * 0.16, {
      fontSize: 30 * scale, bg: withAlpha(accent, 0.86 + 0.1 * pulse(t, 0.8, 0, 1)), color: '#050a12',
      weight: 900, padX: 28 * scale, padY: 12 * scale
    });
    ctx.restore();

    const rows = parseLines(p.rows).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { name: parts[0] || '', imp: parseFloat(parts[1]) || 0 };
    }).slice(0, 5);
    if (!rows.length) return;
    const maxV = Math.max(...rows.map(r => Math.abs(r.imp)), 1);
    let hotI = 0;
    rows.forEach((r, i) => { if (Math.abs(r.imp) > Math.abs(rows[hotI].imp)) hotI = i; });

    const midX = w / 2;
    const halfW = w * 0.34;
    const startY = h * 0.30;
    const rowH = Math.min(96 * scale, (h * 0.52) / rows.length);

    ctx.save();
    ctx.strokeStyle = withAlpha(accent, pulse(t, 0.6, 0.22, 0.42));
    ctx.setLineDash([4 * scale, 6 * scale]);
    ctx.lineDashOffset = -t * 18 * scale;
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(midX, startY - 20 * scale);
    ctx.lineTo(midX, startY + rows.length * rowH);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    rows.forEach((r, i) => {
      const y = startY + i * rowH + rowH / 2 + drift(t, 1.4 * scale, 0.55, i);
      const pos = r.imp >= 0;
      const color = pos ? '#22c55e' : '#ef4444';
      const rP = seg(t, D, 0.2 + i * 0.1, 0.28, easeOutCubic);
      if (rP <= 0) return;
      const grow = easeOutCubic(rP);
      const hot = i === hotI;

      ctx.save();
      ctx.globalAlpha = rP;

      const chipLabel = truncate(r.name, 14);
      fitText(ctx, 700, 22 * scale, chipLabel, w * 0.16);
      const tw = ctx.measureText(chipLabel).width;
      const chipW = tw + 28 * scale;
      const chipH = 36 * scale;
      const chipX = Math.max(w * 0.02, midX - halfW - 18 * scale - chipW);
      const chipY = y - chipH / 2;
      roundRect(ctx, chipX, chipY, chipW, chipH, chipH / 2);
      ctx.fillStyle = withAlpha(color, hot ? pulse(t, 1.05, 0.14, 0.28) : 0.14);
      ctx.fill();
      ctx.strokeStyle = withAlpha(color, 0.45);
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, chipX, chipY, chipW, chipH, chipH / 2);
      ctx.clip();
      drawSheen(ctx, chipX, chipY, chipW, chipH, t + i * 0.25, 0.38);
      ctx.restore();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(chipLabel, chipX + chipW / 2, y);

      const bw = (Math.abs(r.imp) / maxV) * halfW * grow * (hot ? pulse(t, 0.85, 0.96, 1.05) : 1);
      const endX = pos ? midX + bw : midX - bw;
      if (bw > 0) {
        const grad = ctx.createLinearGradient(midX, 0, endX, 0);
        grad.addColorStop(0, withAlpha(color, 0.4));
        grad.addColorStop(1, color);
        roundRect(ctx, pos ? midX : midX - bw, y - 12 * scale, bw, 24 * scale, 12 * scale);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        const dir = pos ? 1 : -1;
        ctx.moveTo(endX + dir * 10 * scale, y);
        ctx.lineTo(endX - dir * 8 * scale, y - 10 * scale);
        ctx.lineTo(endX - dir * 8 * scale, y + 10 * scale);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();

        const u = (t * 0.7 + i * 0.18) % 1;
        const px = lerp(midX, endX, u);
        ctx.beginPath();
        ctx.arc(px, y, 4.5 * scale * pulse(t + i, 1.3, 0.8, 1.15), 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      }

      const shown = lerp(0, r.imp, grow);
      ctx.textAlign = pos ? 'left' : 'right';
      setFont(ctx, 900, 26 * scale);
      ctx.fillStyle = color;
      ctx.fillText(formatNumber(shown, shown >= 0 ? '+' : '', '%', 0), endX + (pos ? 18 : -18) * scale, y);
      ctx.restore();

      if (hot) {
        drawImpactRing(ctx, endX, y, seg(t, D, 0.58, 0.16, easeOutCubic), color, scale);
      }
    });

    const hot = rows[hotI];
    const vP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (vP > 0 && hot) {
      ctx.save();
      popIn(ctx, vP, 12 * scale);
      const tag = hot.imp >= 0
        ? `HELPED — ${hot.name.toUpperCase()} ${hot.imp >= 0 ? '+' : ''}${hot.imp.toFixed(0)}%`
        : `HURT — ${hot.name.toUpperCase()} ${hot.imp.toFixed(0)}%`;
      drawPill(ctx, tag, w / 2, h * 0.90, {
        fontSize: 24 * scale, bg: withAlpha(hot.imp >= 0 ? '#22c55e' : '#ef4444', 0.16 + 0.08 * pulse(t, 1.0, 0, 1)),
        color: hot.imp >= 0 ? '#22c55e' : '#ef4444',
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   9. MILESTONE CELEBRATION
   ========================================================== */
export const MilestoneCelebration = {
  id: 'milestone',
  name: 'Milestone Celebration',
  icon: '🎉',
  category: 'Engagement',
  duration: 5,
  defaults: {
    number: 100000,
    label: 'SUBSCRIBERS',
    channelName: 'Macro Docket',
    thanks: 'Thank you for building this with us. On to the next 100K!',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'number',      label: 'Milestone Number', type: 'number' },
    { key: 'label',       label: 'Label', type: 'text' },
    { key: 'channelName', label: 'Channel Name', type: 'text' },
    { key: 'thanks',      label: 'Thanks Line', type: 'text' },
    { key: 'accent',      label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const cx = w / 2;
    const cy = h * 0.42 + drift(t, 3 * scale, 0.5, 0.2);

    const palette = ['#f59e0b', '#22c55e', '#38bdf8', '#ef4444', '#a78bfa', '#f5d442'];
    const confP = seg(t, D, 0.05, 0.18, easeOutCubic);
    if (confP > 0) {
      for (let i = 0; i < 56; i++) {
        const px = hash01(i * 3.1) * w;
        const speed = (90 + hash01(i + 4) * 160) * scale;
        const py = ((t * speed + hash01(i + 7) * h) % (h + 50 * scale)) - 25 * scale;
        ctx.save();
        ctx.globalAlpha = confP * (0.45 + hash01(i + 9) * 0.5);
        ctx.translate(px, py);
        ctx.rotate(t * (0.8 + hash01(i) * 2) + i);
        ctx.fillStyle = palette[i % palette.length];
        ctx.fillRect(-5 * scale, -2.5 * scale, 10 * scale, 5 * scale);
        ctx.restore();
      }
    }

    const stampP = seg(t, D, 0.08, 0.28, easeOutBack);
    const R = Math.min(w, h) * 0.22;
    if (stampP > 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(slamScale(stampP), slamScale(stampP));
      ctx.rotate(drift(t, 0.03, 0.7, 0.4));
      ctx.globalAlpha = stampP;

      const rays = 16;
      ctx.save();
      ctx.rotate(t * 0.18);
      for (let i = 0; i < rays; i++) {
        const a = (i / rays) * Math.PI * 2;
        ctx.strokeStyle = withAlpha(accent, pulse(t + i * 0.05, 0.8, 0.12, 0.32));
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * R * 1.08, Math.sin(a) * R * 1.08);
        ctx.lineTo(Math.cos(a) * R * 1.38, Math.sin(a) * R * 1.38);
        ctx.stroke();
      }
      ctx.restore();

      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      const seal = ctx.createRadialGradient(0, -R * 0.25, R * 0.1, 0, 0, R);
      seal.addColorStop(0, '#f5d442');
      seal.addColorStop(0.55, accent);
      seal.addColorStop(1, '#7c4a12');
      ctx.fillStyle = seal;
      ctx.fill();
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 6 * scale;
      ctx.stroke();

      const notches = 28;
      for (let i = 0; i < notches; i++) {
        const a = (i / notches) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * R, Math.sin(a) * R, 5 * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#7c4a12';
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(0, 0, R * 0.78, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha('#fde68a', pulse(t, 0.9, 0.45, 0.9));
      ctx.lineWidth = 3 * scale;
      ctx.setLineDash([8 * scale, 6 * scale]);
      ctx.lineDashOffset = -t * 24 * scale;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.78, 0, Math.PI * 2);
      ctx.clip();
      drawSheen(ctx, -R, -R, R * 2, R * 2, t, 0.28);
      ctx.restore();
      ctx.restore();
    }

    drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    drawImpactRing(ctx, cx, cy, seg(t, D, 0.62, 0.16, easeOutCubic), '#f5d442', scale * 1.15);

    const cP = seg(t, D, 0.16, 0.42, easeOutExpo);
    const target = Number(p.number || 0);
    const num = Math.round(lerp(0, target, cP));
    const numStr = formatNumber(num, '', '', 0);
    ctx.save();
    ctx.globalAlpha = Math.max(stampP, cP);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const gGrad = ctx.createLinearGradient(cx - 220 * scale, 0, cx + 220 * scale, 0);
    gGrad.addColorStop(0, '#d4a017');
    gGrad.addColorStop(0.5, '#fff3b0');
    gGrad.addColorStop(1, '#d4a017');
    fitText(ctx, 900, 72 * scale, numStr, R * 1.4);
    ctx.fillStyle = gGrad;
    ctx.shadowColor = '#f5d442';
    ctx.shadowBlur = 22 * scale * pulse(t, 1.1, 0.6, 1);
    ctx.fillText(numStr, cx, cy - 6 * scale);
    ctx.shadowBlur = 0;
    ctx.restore();

    const labP = seg(t, D, 0.28, 0.22, easeOutCubic);
    if (labP > 0) {
      const labY = Math.min(cy + R + 40 * scale, h * 0.66);
      ctx.save();
      popIn(ctx, labP, 10 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 36 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(String(p.label || 'SUBSCRIBERS').toUpperCase(), cx, labY);
      setFont(ctx, 700, 24 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('— ' + (p.channelName || '') + ' —', cx, labY + 38 * scale);
      drawGrowLine(ctx, cx, labY + 56 * scale, w * 0.28, labP, accent, scale, 4);
      ctx.restore();
    }

    const thP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (thP > 0) {
      ctx.save();
      popIn(ctx, thP, 12 * scale);
      drawPill(ctx, truncate(p.thanks || '', 54), w / 2, h * 0.84, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.16 + 0.1 * pulse(t, 1.0, 0, 1)), color: '#fde68a',
        weight: 800, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   10. WEEK AHEAD WATCHLIST
   ========================================================== */
export const WeekAhead = {
  id: 'week-ahead',
  name: 'Week Ahead Watchlist',
  icon: '🗓️',
  category: 'Closers',
  duration: 5,
  defaults: {
    days: 'MON | Retail sales + NY Fed survey\nTUE | CPI — the big one\nWED | FOMC minutes\nTHU | Jobless claims + Philly Fed\nFRI | Flash PMIs',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'days',   label: 'Rows (DAY | Event)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, 'THE WEEK AHEAD', accent, scale, t, D, 'center');

    const days = parseLines(p.days).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { day: parts[0] || '', event: parts[1] || '' };
    }).slice(0, 5);
    if (!days.length) return;

    let key = Math.min(1, days.length - 1);
    days.forEach((d, i) => {
      const e = (d.event + ' ' + d.day).toLowerCase();
      if (/big|cpi|fomc|nfp|payroll|decision|jobs/.test(e)) key = i;
    });

    const cols = horizontal ? days.length : 2;
    const rowsN = Math.ceil(days.length / cols);
    const gap = 14 * scale;
    const gridX = w * 0.05, gridY = h * 0.24;
    const gridW = w * 0.90, gridH = h * (horizontal ? 0.54 : 0.58);
    const colW = (gridW - gap * (cols - 1)) / cols;
    const colH = (gridH - gap * (rowsN - 1)) / rowsN;

    const bindP = seg(t, D, 0.06, 0.18, easeOutCubic);
    if (bindP > 0) {
      ctx.save();
      ctx.globalAlpha = bindP;
      const stripY = gridY - 22 * scale;
      roundRect(ctx, gridX, stripY, gridW, 16 * scale, 8 * scale);
      ctx.fillStyle = withAlpha(accent, 0.18);
      ctx.fill();
      const rings = Math.min(days.length * 2, 10);
      for (let i = 0; i < rings; i++) {
        const rx = gridX + 18 * scale + (i / Math.max(rings - 1, 1)) * (gridW - 36 * scale);
        ctx.beginPath();
        ctx.ellipse(rx, stripY + 8 * scale, 6 * scale, 8 * scale, 0, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha('#e2e8f0', pulse(t + i * 0.1, 0.8, 0.35, 0.8));
        ctx.lineWidth = 2 * scale;
        ctx.stroke();
      }
      ctx.restore();
    }

    days.forEach((d, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const x = gridX + col * (colW + gap);
      const y = gridY + row * (colH + gap);
      const dP = seg(t, D, 0.10 + i * 0.08, 0.24, easeOutBack);
      if (dP <= 0) return;
      const hot = i === key;
      const cxCell = x + colW / 2, cyCell = y + colH / 2;

      ctx.save();
      ctx.translate(cxCell, cyCell);
      ctx.scale(slamScale(dP), slamScale(dP));
      ctx.translate(-cxCell, -cyCell);
      ctx.globalAlpha = dP;
      if (hot) ctx.translate(drift(t, 1.5 * scale, 0.7, 0.2), drift(t, 1.2 * scale, 0.55, 1.1));

      if (hot) {
        ctx.shadowColor = accent;
        ctx.shadowBlur = 22 * scale * pulse(t, 1.15, 0.55, 1);
      }
      drawPanel(ctx, x, y, colW, colH, 14, scale);
      ctx.shadowBlur = 0;

      const headH = 52 * scale;
      ctx.fillStyle = hot ? withAlpha(accent, pulse(t, 0.9, 0.28, 0.48)) : withAlpha(accent, 0.16);
      roundRect(ctx, x, y, colW, headH, 14 * scale);
      ctx.fill();
      ctx.fillRect(x, y + headH - 14 * scale, colW, 14 * scale);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = hot ? '#ffffff' : accent;
      ctx.fillText(String(d.day).toUpperCase(), x + colW / 2, y + headH * 0.48);

      const tabW = 22 * scale, tabH = 8 * scale;
      roundRect(ctx, x + colW / 2 - tabW / 2, y - 5 * scale, tabW, tabH, 3 * scale);
      ctx.fillStyle = hot ? accent : 'rgba(255,255,255,0.25)';
      ctx.fill();

      setFont(ctx, 600, Math.min(22 * scale, colW * 0.12));
      const lines = wrapText(ctx, d.event, colW - 28 * scale).slice(0, horizontal ? 5 : 4);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#e2e8f0';
      lines.forEach((ln, li) => {
        ctx.fillText(ln, x + 14 * scale, y + headH + 32 * scale + li * 28 * scale);
      });

      if (hot) {
        ctx.save();
        roundRect(ctx, x, y, colW, colH, 14 * scale);
        ctx.clip();
        drawSheen(ctx, x, y, colW, colH, t, 0.42);
        ctx.restore();
        ctx.strokeStyle = withAlpha(accent, pulse(t, 1.2, 0.45, 0.95));
        ctx.lineWidth = 3 * scale;
        roundRect(ctx, x, y, colW, colH, 14 * scale);
        ctx.stroke();
      }
      ctx.restore();

      if (hot) {
        drawImpactRing(ctx, cxCell, y + headH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
      }
    });

    const keyDay = days[key];
    const footP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (footP > 0) {
      ctx.save();
      popIn(ctx, footP, 12 * scale);
      const label = keyDay
        ? `WATCH ${String(keyDay.day).toUpperCase()} — ${truncate(keyDay.event, 28)}`
        : 'SAME TIME TOMORROW — DON\'T MISS IT';
      drawPill(ctx, label, w / 2, h * 0.90, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.16 + 0.1 * pulse(t, 1.05, 0, 1)), color: accent,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   11. ENDSCREEN DUAL
   ========================================================== */
export const EndscreenDual = {
  id: 'endscreen-dual',
  name: 'Endscreen (2 Videos)',
  icon: '📺',
  category: 'Closers',
  duration: 5,
  defaults: {
    video1: 'Why The Fed Is Trapped',
    video2: 'NVIDIA: Bubble or Baseline?',
    channelName: 'Macro Docket',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'video1',      label: 'Video 1 Title', type: 'text' },
    { key: 'video2',      label: 'Video 2 Title', type: 'text' },
    { key: 'channelName', label: 'Channel Name', type: 'text' },
    { key: 'accent',      label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    const headP = seg(t, D, 0.06, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = headP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 40 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('KEEP WATCHING', w / 2, h * 0.14);
    ctx.restore();

    const titles = [p.video1, p.video2];
    const cols = horizontal ? 2 : 1;
    const cardW = horizontal ? w * 0.38 : w * 0.72;
    const thumbH = cardW * 9 / 16;
    const gap = horizontal ? w * 0.06 : h * 0.04;
    const totalH = cols === 2 ? thumbH + 70 * scale : (thumbH + 70 * scale) * 2 + gap;
    const startX = horizontal ? (w - cardW * 2 - gap) / 2 : (w - cardW) / 2;
    const startY = h * 0.24;

    titles.forEach((title, i) => {
      const x = horizontal ? startX + i * (cardW + gap) : startX;
      const y = horizontal ? startY : startY + i * (thumbH + 70 * scale + gap);

      const cP = seg(t, D, 0.12 + i * 0.15, 0.3, easeOutBack);
      if (cP <= 0) return;

      ctx.save();
      ctx.globalAlpha = cP;
      ctx.translate(0, (1 - cP) * 40 * scale);

      // Thumbnail
      const thGrad = ctx.createLinearGradient(x, y, x + cardW, y + thumbH);
      thGrad.addColorStop(0, i === 0 ? withAlpha(accent, 0.5) : withAlpha('#a78bfa', 0.5));
      thGrad.addColorStop(1, 'rgba(8,15,30,0.95)');
      roundRect(ctx, x, y, cardW, thumbH, 20 * scale);
      ctx.fillStyle = thGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      // Play button
      const pbx = x + cardW / 2, pby = y + thumbH / 2;
      const pulse = 1 + Math.sin(t * 3 + i) * 0.06;
      ctx.beginPath();
      ctx.arc(pbx, pby, 44 * scale * pulse, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(pbx - 12 * scale, pby - 18 * scale);
      ctx.lineTo(pbx - 12 * scale, pby + 18 * scale);
      ctx.lineTo(pbx + 20 * scale, pby);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // WATCH NEXT chip
      drawPill(ctx, 'WATCH NEXT', x + 90 * scale, y + 34 * scale, {
        fontSize: 18 * scale, bg: 'rgba(0,0,0,0.6)', color: '#ffffff',
        weight: 800, padX: 14 * scale, padY: 6 * scale
      });

      // Title below
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 26 * scale);
      ctx.fillStyle = '#f8fafc';
      const lines = wrapText(ctx, title || '', cardW).slice(0, 2);
      lines.forEach((ln, li) => {
        ctx.fillText(ln, x + 6 * scale, y + thumbH + 38 * scale + li * 34 * scale);
      });

      ctx.restore();
    });

    // Subscribe row
    const sP = seg(t, D, 0.55, 0.25, easeOutBack);
    if (sP > 0) {
      const sy = horizontal ? startY + thumbH + 110 * scale : h * 0.88;
      ctx.save();
      ctx.globalAlpha = sP;
      drawPill(ctx, '▶ SUBSCRIBE TO ' + String(p.channelName || '').toUpperCase(), w / 2, sy, {
        fontSize: 26 * scale, bg: withAlpha('#ef4444', 0.9), color: '#ffffff',
        weight: 900, padX: 26 * scale, padY: 11 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   12. SOURCES & CREDITS STRIP
   ========================================================== */
export const SourcesStrip = {
  id: 'sources-strip',
  name: 'Sources & Credits',
  icon: '🔗',
  category: 'Closers',
  duration: 5,
  defaults: {
    sources: 'BLS CPI Report — Feb 2026\nFed H.4.1 Release\nBloomberg terminal data\nCompany 10-K filings',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'sources', label: 'Sources (one per line)', type: 'textarea' },
    { key: 'accent',  label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'SOURCES & FURTHER READING', accent, scale, t, D, 'left');

    const sources = parseLines(p.sources).slice(0, 5);
    const listX = w * 0.07, listW = w * 0.86;
    const startY = h * 0.24;
    const rowH = Math.min(78 * scale, (h * 0.48) / Math.max(sources.length, 1));

    sources.forEach((s, i) => {
      const y = startY + i * rowH + drift(t, 1.6 * scale, 0.55, i * 0.8);
      const sP = seg(t, D, 0.08 + i * 0.08, 0.24, easeOutCubic);
      if (sP <= 0) return;
      const chipH = Math.min(64 * scale, rowH - 8 * scale);
      const chipY = y + rowH / 2 - chipH / 2;

      ctx.save();
      popIn(ctx, sP, 16 * scale);
      ctx.translate((1 - sP) * -36 * scale, 0);

      roundRect(ctx, listX, chipY, listW, chipH, 14 * scale);
      ctx.fillStyle = 'rgba(8,15,30,0.82)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, i === 0 ? pulse(t, 1.0, 0.25, 0.55) : 0.18);
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, listX, chipY, listW, chipH, 14 * scale);
      ctx.clip();
      drawSheen(ctx, listX, chipY, listW, chipH, t + i * 0.22, 0.34);
      ctx.restore();

      const docX = listX + 28 * scale, docY = y + rowH / 2;
      const dw = 22 * scale, dh = 28 * scale;
      ctx.beginPath();
      ctx.moveTo(docX - dw / 2, docY - dh / 2);
      ctx.lineTo(docX + dw / 2 - 8 * scale, docY - dh / 2);
      ctx.lineTo(docX + dw / 2, docY - dh / 2 + 8 * scale);
      ctx.lineTo(docX + dw / 2, docY + dh / 2);
      ctx.lineTo(docX - dw / 2, docY + dh / 2);
      ctx.closePath();
      ctx.fillStyle = withAlpha(accent, pulse(t + i * 0.2, 0.8, 0.35, 0.7));
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(docX + dw / 2 - 8 * scale, docY - dh / 2);
      ctx.lineTo(docX + dw / 2 - 8 * scale, docY - dh / 2 + 8 * scale);
      ctx.lineTo(docX + dw / 2, docY - dh / 2 + 8 * scale);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      for (let k = 0; k < 3; k++) {
        ctx.fillStyle = withAlpha('#050a12', 0.35);
        ctx.fillRect(docX - dw / 2 + 4 * scale, docY - 4 * scale + k * 6 * scale, dw - 10 * scale, 2 * scale);
      }

      const bW = 36 * scale;
      roundRect(ctx, listX + 52 * scale, y + rowH / 2 - bW / 2, bW, bW, 8 * scale);
      ctx.fillStyle = withAlpha(accent, 0.16);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 18 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(String(i + 1), listX + 52 * scale + bW / 2, y + rowH / 2);

      const label = truncate(s, 52);
      ctx.textAlign = 'left';
      fitText(ctx, 600, 24 * scale, label, listW - 140 * scale);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(label, listX + 52 * scale + bW + 16 * scale, y + rowH / 2);
      ctx.restore();

      if (i === 0) {
        drawImpactRing(ctx, listX + 28 * scale, y + rowH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale * 0.7);
      }
    });

    const stripH = 56 * scale;
    const stripY = h * 0.78;
    const stP = seg(t, D, 0.42, 0.22, easeOutCubic);
    if (stP > 0) {
      ctx.save();
      ctx.globalAlpha = stP;
      roundRect(ctx, w * 0.06, stripY, w * 0.88, stripH, stripH / 2);
      ctx.fillStyle = 'rgba(8,15,30,0.92)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, pulse(t, 0.7, 0.22, 0.5));
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, w * 0.06, stripY, w * 0.88, stripH, stripH / 2);
      ctx.clip();
      drawSheen(ctx, w * 0.06, stripY, w * 0.88, stripH, t, 0.5);
      setFont(ctx, 700, 20 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      const text = 'DATA  •  ' + sources.join('   •   ') + '   •   ';
      const tw = ctx.measureText(text).width || 1;
      const offset = -((t * 110 * scale) % tw);
      for (let tx = offset; tx < w + tw; tx += tw) {
        ctx.fillText(text, tx, stripY + stripH / 2);
      }
      ctx.restore();
      ctx.restore();
    }

    const footP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (footP > 0) {
      ctx.save();
      popIn(ctx, footP, 10 * scale);
      drawPill(ctx, 'FULL LINKS IN THE VIDEO DESCRIPTION', w / 2, h * 0.91, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16 + 0.08 * pulse(t, 0.95, 0, 1)), color: accent,
        weight: 800, padX: 22 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};
