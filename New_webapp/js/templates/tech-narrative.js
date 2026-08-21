/* ============================================
   tech-narrative.js — Suite E5 (20 templates)
   Technology, AI Hardware & Semiconductors (15)
   + Narrative Hooks & Rhetorical Tension (5)
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawGrowLine, drawSheen,
  drawMotionBlurText, easeInCubic, easeOutQuart
} from '../engine/renderer.js';

function wrapText(ctx, text, maxW) {
  const words = String(text).split(' ');
  const lines = [];
  let cur = '';
  words.forEach(w => {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; }
    else cur = test;
  });
  if (cur) lines.push(cur);
  return lines.slice(0, 5);
}

/* ==========================================================
   1. TRANSISTOR NANOMETER SHRINK
   ========================================================== */
export const TransistorNanometerShrink = {
  id: 'transistor-nanometer-shrink',
  name: 'Transistor Nanometer Shrink',
  icon: '🔬',
  category: 'Tech & Semiconductors',
  duration: 6,
  defaults: { accent: '#38bdf8' },
  fields: [{ key: 'accent', label: 'Accent Color', type: 'color' }],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'PROCESS NODE SHRINK — 28nm → 2nm GAA', accent, scale, t, D, 'center');

    const nodes = [
      { label: '28nm', nm: 28, size: 168, fingers: 5, gaa: false },
      { label: '7nm', nm: 7, size: 112, fingers: 7, gaa: false },
      { label: '3nm', nm: 3, size: 78, fingers: 9, gaa: false },
      { label: '2nm GAA', nm: 2, size: 56, fingers: 3, gaa: true }
    ];

    const cy = h * 0.50 + drift(t, 3 * scale, 0.55);
    const startX = w * 0.14;
    const spacing = w * 0.24;

    ctx.save();
    ctx.translate(w / 2, cy);
    ctx.scale(1 + t * 0.016, 1 + t * 0.016);
    ctx.translate(-w / 2, -cy);

    const beamU = (t * 0.22) % 1.2;
    const beamX = startX + beamU * spacing * 3.15;
    ctx.save();
    const beam = ctx.createLinearGradient(beamX - 30 * scale, 0, beamX + 30 * scale, 0);
    beam.addColorStop(0, 'rgba(56,189,248,0)');
    beam.addColorStop(0.5, withAlpha(accent, 0.11));
    beam.addColorStop(1, 'rgba(56,189,248,0)');
    ctx.fillStyle = beam;
    ctx.fillRect(beamX - 30 * scale, cy - 140 * scale, 60 * scale, 280 * scale);
    ctx.restore();

    const placed = [];

    nodes.forEach((node, i) => {
      const delay = 0.08 + i * 0.12;
      const appearP = seg(t, D, delay, 0.14, easeOutBack);
      if (appearP <= 0) return;
      const morphP = seg(t, D, delay + 0.05, 0.22, easeInOutCubic);
      const fromSize = i === 0 ? node.size * 1.42 : nodes[i - 1].size;
      let sz = lerp(fromSize, node.size, morphP) * scale;
      if (i === 3) sz *= pulse(t, 1.15, 0.94, 1.08);
      const x = startX + i * spacing;
      placed[i] = { x, sz };

      ctx.save();
      ctx.translate(x, cy);
      const pop = slamScale(appearP);
      ctx.scale(pop, pop);
      ctx.globalAlpha = clamp(appearP, 0, 1);

      const glow = i === 3 ? pulse(t, 1.35, 0.22, 0.48) : 0.16 + i * 0.07;
      roundRect(ctx, -sz / 2, -sz / 2, sz, sz, 5 * scale);
      ctx.fillStyle = withAlpha(accent, glow);
      ctx.shadowColor = accent;
      ctx.shadowBlur = (i === 3 ? 24 : 8) * scale * pulse(t, 0.85, 0.65, 1);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      const inset = sz * 0.12;
      roundRect(ctx, -sz / 2 + inset, -sz / 2 + inset, sz - inset * 2, sz - inset * 2, 3 * scale);
      ctx.strokeStyle = withAlpha('#ffffff', 0.16);
      ctx.lineWidth = 1 * scale;
      ctx.stroke();

      if (node.gaa) {
        for (let s = 0; s < 3; s++) {
          const sy = -sz * 0.22 + s * sz * 0.22;
          const sw = sz * 0.52, sh = sz * 0.10;
          roundRect(ctx, -sw / 2, sy - sh / 2, sw, sh, sh / 2);
          ctx.fillStyle = withAlpha('#e2e8f0', 0.32 + 0.18 * pulse(t, 2, 0.55, 1));
          ctx.fill();
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.5 * scale;
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(-sw / 2, sy, sh * 0.55, sh * 0.7, 0, 0, Math.PI * 2);
          ctx.ellipse(sw / 2, sy, sh * 0.55, sh * 0.7, 0, 0, Math.PI * 2);
          ctx.strokeStyle = withAlpha('#ffffff', 0.55);
          ctx.stroke();
          const eu = (t * 0.72 + s * 0.28) % 1;
          ctx.beginPath();
          ctx.arc(-sw / 2 + eu * sw, sy, 2.4 * scale, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = accent;
          ctx.shadowBlur = 8 * scale;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      } else {
        const nF = node.fingers;
        ctx.strokeStyle = withAlpha('#ffffff', 0.55);
        ctx.lineWidth = Math.max(1.2 * scale, sz * 0.032);
        ctx.lineCap = 'round';
        for (let g = 0; g < nF; g++) {
          const gy = -sz * 0.32 + (g / Math.max(nF - 1, 1)) * sz * 0.64;
          ctx.beginPath();
          ctx.moveTo(-sz * 0.32, gy);
          ctx.lineTo(sz * 0.32, gy);
          ctx.stroke();
          const eu = (t * (0.48 + i * 0.07) + g * 0.19 + i * 0.31) % 1;
          ctx.beginPath();
          ctx.arc(-sz * 0.32 + eu * sz * 0.64, gy, Math.max(1.6 * scale, sz * 0.038), 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = accent;
          ctx.shadowBlur = 6 * scale;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
      ctx.restore();

      ctx.save();
      popIn(ctx, appearP, 10 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      setFont(ctx, 900, (i === 3 ? 18 : 16) * scale);
      ctx.fillStyle = i === 3 ? accent : '#ffffff';
      ctx.fillText(node.label, x, cy + sz / 2 + 12 * scale);
      ctx.restore();

      if (i === 3) drawImpactRing(ctx, x, cy, seg(t, D, 0.62, 0.18, easeOutCubic), accent, scale);
    });

    for (let i = 1; i < 4; i++) {
      if (!placed[i] || !placed[i - 1]) continue;
      const aP = seg(t, D, 0.20 + i * 0.11, 0.14, easeOutCubic);
      if (aP <= 0) continue;
      const x1 = placed[i - 1].x + placed[i - 1].sz / 2 + 8 * scale;
      const x2 = placed[i].x - placed[i].sz / 2 - 8 * scale;
      const mid = (placed[i - 1].x + placed[i].x) / 2;
      const n = Math.max(2, Math.round((nodes[i - 1].nm / nodes[i].nm) ** 2));
      ctx.save();
      ctx.globalAlpha = aP;
      ctx.strokeStyle = withAlpha('#ffffff', 0.42);
      ctx.lineWidth = 2 * scale;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, cy);
      ctx.lineTo(lerp(x1, x2, aP), cy);
      ctx.stroke();
      if (aP > 0.72) {
        ctx.beginPath();
        ctx.moveTo(x2 - 7 * scale, cy - 6 * scale);
        ctx.lineTo(x2, cy);
        ctx.lineTo(x2 - 7 * scale, cy + 6 * scale);
        ctx.stroke();
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      setFont(ctx, 900, 15 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(`${n}× DENSITY`, mid, cy - Math.max(placed[i].sz, placed[i - 1].sz) / 2 - 14 * scale);
      ctx.restore();
    }

    ctx.restore();

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.9, 0.86, 1);
      drawPill(ctx, 'GATE-ALL-AROUND NANOSHEETS — PHYSICS LIMIT APPROACHING', w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   2. HIGH-NA EUV LITHOGRAPHY PATH
   ========================================================== */
export const HighNaEuvLithography = {
  id: 'high-na-euv-lithography-path',
  name: 'High-NA EUV Lithography',
  icon: '💡',
  category: 'Tech & Semiconductors',
  duration: 6,
  defaults: { accent: '#a78bfa' },
  fields: [{ key: 'accent', label: 'Accent Color', type: 'color' }],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'HIGH-NA EUV — 13.5nm LIGHT PATH', accent, scale, t, D, 'center');

    const cy = h * 0.50 + drift(t, 3 * scale, 0.5);
    const pts = [
      { x: w * 0.11, y: cy, label: 'Sn PLASMA', kind: 'source' },
      { x: w * 0.30, y: cy - h * 0.13, label: 'COLLECTOR', kind: 'mirror' },
      { x: w * 0.48, y: cy + h * 0.12, label: 'RETICLE', kind: 'mask' },
      { x: w * 0.66, y: cy - h * 0.08, label: 'HIGH-NA', kind: 'lens' },
      { x: w * 0.86, y: cy + h * 0.05, label: 'WAFER', kind: 'wafer' }
    ];
    const segsN = pts.length - 1;
    const lensNodes = [
      { label: '0.33 NA', r: 28 },
      { label: '0.55 NA', r: 16 },
      { label: '8nm', r: 8 }
    ];

    ctx.save();
    ctx.translate(w / 2, cy);
    ctx.scale(1 + t * 0.012, 1 + t * 0.012);
    ctx.translate(-w / 2, -cy);

    const pathP = seg(t, D, 0.10, 0.46, easeInOutCubic);
    if (pathP > 0) {
      const drawn = segsN * pathP;
      for (let i = 0; i < segsN; i++) {
        const local = clamp(drawn - i, 0, 1);
        if (local <= 0) continue;
        const a = pts[i], b = pts[i + 1];
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 + (i % 2 === 0 ? -18 : 18) * scale;
        const x1 = lerp(a.x, b.x, local);
        const y1 = lerp(a.y, b.y, local);
        const bw = lerp(16, 3.2, i / segsN) * scale;
        ctx.save();
        ctx.strokeStyle = withAlpha(accent, 0.18 + 0.22 * pulse(t, 1.1, 0.55, 1));
        ctx.lineWidth = bw + 10 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, x1, y1);
        ctx.stroke();
        ctx.strokeStyle = withAlpha('#ffffff', 0.72);
        ctx.lineWidth = bw;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 14 * scale;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, x1, y1);
        ctx.stroke();
        ctx.restore();
      }
    }

    for (let k = 0; k < 5; k++) {
      const u = (t * 0.28 + k * 0.18) % 1;
      if (u > pathP) continue;
      const f = u * segsN;
      const i = Math.min(segsN - 1, Math.floor(f));
      const loc = f - i;
      const a = pts[i], b = pts[i + 1];
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2 + (i % 2 === 0 ? -18 : 18) * scale;
      const oml = 1 - loc;
      const px = oml * oml * a.x + 2 * oml * loc * mx + loc * loc * b.x;
      const py = oml * oml * a.y + 2 * oml * loc * my + loc * loc * b.y;
      ctx.save();
      ctx.beginPath();
      ctx.arc(px, py, (3.4 - u * 1.4) * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale;
      ctx.fill();
      ctx.restore();
    }

    pts.forEach((st, i) => {
      const aP = seg(t, D, 0.08 + i * 0.08, 0.16, easeOutBack);
      if (aP <= 0) return;
      ctx.save();
      ctx.translate(st.x, st.y);
      ctx.scale(slamScale(aP), slamScale(aP));
      ctx.globalAlpha = aP;

      if (st.kind === 'source') {
        const R = 26 * scale * pulse(t, 1.35, 0.92, 1.12);
        ctx.beginPath();
        ctx.arc(0, 0, R, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha(accent, 0.55);
        ctx.shadowColor = accent;
        ctx.shadowBlur = 28 * scale * pulse(t, 1.6, 0.55, 1);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(0, 0, R * 0.38, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.strokeStyle = withAlpha('#e2e8f0', 0.45);
        ctx.lineWidth = 1.5 * scale;
        ctx.beginPath();
        ctx.arc(0, 0, R + 10 * scale, -0.6, 0.6);
        ctx.stroke();
      } else if (st.kind === 'mirror') {
        ctx.beginPath();
        ctx.ellipse(0, 0, 22 * scale, 12 * scale, -0.55, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(226,232,240,0.12)';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.4 * scale;
        ctx.stroke();
        for (let m = 0; m < 3; m++) {
          ctx.beginPath();
          ctx.ellipse(0, 0, (16 - m * 4) * scale, (8 - m * 2) * scale, -0.55, 0, Math.PI * 2);
          ctx.strokeStyle = withAlpha(accent, 0.35);
          ctx.lineWidth = 1 * scale;
          ctx.stroke();
        }
      } else if (st.kind === 'mask') {
        roundRect(ctx, -22 * scale, -16 * scale, 44 * scale, 32 * scale, 3 * scale);
        ctx.fillStyle = 'rgba(15,23,42,0.92)';
        ctx.fill();
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.8 * scale;
        ctx.stroke();
        ctx.strokeStyle = withAlpha(accent, 0.7);
        ctx.lineWidth = 1 * scale;
        for (let r = 0; r < 4; r++) {
          ctx.beginPath();
          ctx.moveTo(-14 * scale, -8 * scale + r * 6 * scale);
          ctx.lineTo(14 * scale, -8 * scale + r * 6 * scale);
          ctx.stroke();
        }
      } else if (st.kind === 'lens') {
        lensNodes.forEach((ln, li) => {
          const lp = seg(t, D, 0.34 + li * 0.08, 0.14, easeOutCubic);
          if (lp <= 0) return;
          ctx.save();
          ctx.globalAlpha = lp;
          ctx.beginPath();
          ctx.ellipse(li * 6 * scale, 0, ln.r * scale * lp, ln.r * 0.62 * scale * lp, 0, 0, Math.PI * 2);
          ctx.strokeStyle = withAlpha(accent, 0.85);
          ctx.lineWidth = 2.2 * scale;
          ctx.stroke();
          ctx.fillStyle = withAlpha(accent, 0.08);
          ctx.fill();
          ctx.restore();
        });
      } else {
        const wr = 34 * scale;
        ctx.beginPath();
        ctx.arc(0, 0, wr, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(148,163,184,0.18)';
        ctx.fill();
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.2 * scale;
        ctx.stroke();
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, wr, 0, Math.PI * 2);
        ctx.clip();
        const n = 5;
        const cell = wr * 0.32;
        for (let gx = -n; gx <= n; gx++) {
          for (let gy = -n; gy <= n; gy++) {
            const lit = seg(t, D, 0.48 + (gx + n + gy) * 0.012, 0.08, easeOutCubic);
            if (lit <= 0) continue;
            roundRect(ctx, gx * cell - cell * 0.32, gy * cell - cell * 0.32, cell * 0.64 * lit, cell * 0.64 * lit, 1 * scale);
            ctx.fillStyle = withAlpha(accent, 0.22 + 0.45 * lit);
            ctx.fill();
          }
        }
        ctx.restore();
      }
      ctx.restore();

      ctx.save();
      popIn(ctx, aP, 10 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      const ly = st.kind === 'mirror' || st.kind === 'lens' ? st.y - 42 * scale : st.y + 40 * scale;
      ctx.fillText(st.label, st.x, ly);
      ctx.restore();
    });

    ctx.restore();

    const wafer = pts[4];
    drawImpactRing(ctx, wafer.x, wafer.y, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx, 'NA 0.33 → 0.55  ·  BEAM COLLAPSES TO 8nm FEATURES', w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   3. SILICON INTERPOSER MICRO-BRIDGE
   ========================================================== */
export const SiliconInterposerBridge = {
  id: 'silicon-interposer-micro-bridge',
  name: 'Silicon Interposer Bridge',
  icon: '🔗',
  category: 'Tech & Semiconductors',
  duration: 6,
  defaults: { accent: '#f59e0b' },
  fields: [{ key: 'accent', label: 'Accent Color', type: 'color' }],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'CoWoS PACKAGING — INTERPOSER CROSS-SECTION', accent, scale, t, D, 'center');

    const cx = w / 2;
    const cy = h * 0.54 + drift(t, 3 * scale, 0.45);
    const baseW = Math.min(w * 0.72, 860 * scale);
    const subH = 36 * scale;
    const intH = 48 * scale;
    const intY = cy;
    const subY = intY + intH + 22 * scale;
    const dieH = 58 * scale;
    const dies = [
      { label: 'GPU DIE', w: baseW * 0.28, color: '#22c55e' },
      { label: 'HBM', w: baseW * 0.14, color: '#38bdf8' },
      { label: 'HBM', w: baseW * 0.14, color: '#38bdf8' },
      { label: 'HBM', w: baseW * 0.14, color: '#38bdf8' }
    ];
    const gap = baseW * 0.035;
    const diesW = dies.reduce((s, d) => s + d.w, 0) + gap * (dies.length - 1);
    const dieX0 = cx - diesW / 2;
    const dieY = intY - 16 * scale - dieH;
    const placed = [];
    let accX = dieX0;
    dies.forEach(d => { placed.push({ ...d, x: accX }); accX += d.w + gap; });

    ctx.save();
    ctx.translate(w / 2, cy);
    ctx.scale(1 + t * 0.01, 1 + t * 0.01);
    ctx.translate(-w / 2, -cy);

    const sP = seg(t, D, 0.08, 0.18, easeOutCubic);
    if (sP > 0) {
      ctx.save();
      popIn(ctx, sP, 20 * scale);
      roundRect(ctx, cx - baseW / 2, subY, baseW, subH, 5 * scale);
      ctx.fillStyle = 'rgba(100,116,139,0.42)';
      ctx.fill();
      ctx.strokeStyle = withAlpha('#94a3b8', 0.45);
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('ORGANIC SUBSTRATE', cx, subY + subH + 10 * scale);
      ctx.restore();
    }

    const iP = seg(t, D, 0.18, 0.20, easeOutCubic);
    if (iP > 0) {
      ctx.save();
      popIn(ctx, iP, 16 * scale);
      const ix = cx - baseW * 0.42, iw = baseW * 0.84;
      roundRect(ctx, ix, intY, iw, intH, 4 * scale);
      ctx.fillStyle = withAlpha(accent, 0.16);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      const tsvN = 18;
      for (let v = 0; v < tsvN; v++) {
        const vx = ix + 12 * scale + v * ((iw - 24 * scale) / (tsvN - 1));
        const grow = seg(t, D, 0.26 + v * 0.008, 0.10, easeOutCubic);
        if (grow <= 0) continue;
        ctx.fillStyle = withAlpha('#fbbf24', 0.55);
        ctx.fillRect(vx - 1.4 * scale, intY + intH, 2.8 * scale, (subY - intY - intH) * grow);
        ctx.beginPath();
        ctx.arc(vx, intY + intH * 0.5, 2.2 * scale, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha('#fde68a', 0.7);
        ctx.fill();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('SILICON INTERPOSER  ·  TSV', cx, intY + intH * 0.72);
      ctx.restore();
    }

    placed.forEach((d, i) => {
      const dP = seg(t, D, 0.28 + i * 0.07, 0.16, easeOutBack);
      if (dP <= 0) return;
      ctx.save();
      ctx.translate(d.x + d.w / 2, dieY + dieH / 2);
      ctx.scale(slamScale(dP), slamScale(dP));
      ctx.globalAlpha = dP;
      roundRect(ctx, -d.w / 2, -dieH / 2, d.w, dieH, 6 * scale);
      ctx.fillStyle = withAlpha(d.color, 0.42);
      ctx.shadowColor = d.color;
      ctx.shadowBlur = (i === 0 ? 16 : 8) * scale * pulse(t, 1.1, 0.5, 1);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = d.color;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      if (i === 0) {
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 5; c++) {
            roundRect(ctx, -d.w * 0.36 + c * d.w * 0.15, -dieH * 0.28 + r * dieH * 0.18, d.w * 0.10, dieH * 0.10, 1 * scale);
            ctx.fillStyle = withAlpha('#ffffff', 0.12 + 0.12 * pulse(t + c, 1.4));
            ctx.fill();
          }
        }
      } else {
        for (let s = 0; s < 4; s++) {
          ctx.fillStyle = withAlpha('#7dd3fc', 0.18 + s * 0.08);
          ctx.fillRect(-d.w * 0.32, dieH * 0.12 - s * 8 * scale, d.w * 0.64, 6 * scale);
        }
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 13 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(d.label, 0, i === 0 ? dieH * 0.32 : 0);
      ctx.restore();

      const bP = seg(t, D, 0.34 + i * 0.06, 0.12, easeOutCubic);
      if (bP > 0) {
        const nB = i === 0 ? 8 : 4;
        for (let b = 0; b < nB; b++) {
          const bx = d.x + d.w * ((b + 0.5) / nB);
          ctx.save();
          ctx.globalAlpha = bP;
          ctx.beginPath();
          ctx.ellipse(bx, dieY + dieH + 6 * scale, 3.2 * scale, 4.2 * scale, 0, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.fill();
          ctx.restore();
        }
      }
    });

    const gpu = placed[0];
    const gpuMid = gpu.x + gpu.w / 2;
    placed.slice(1).forEach((hb, hi) => {
      const trP = seg(t, D, 0.44 + hi * 0.08, 0.18, easeOutCubic);
      if (trP <= 0) return;
      const x0 = gpu.x + gpu.w - 8 * scale;
      const x1 = hb.x + hb.w / 2;
      const y = intY + intH * 0.32 + hi * 5 * scale;
      ctx.save();
      ctx.globalAlpha = trP;
      ctx.strokeStyle = withAlpha('#38bdf8', 0.75);
      ctx.lineWidth = 2.2 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.lineTo(lerp(x0, x1, trP), y);
      ctx.stroke();
      const pkt = (t * 0.7 + hi * 0.22) % 1;
      if (pkt < trP) {
        const px = lerp(x0, x1, pkt);
        ctx.beginPath();
        ctx.arc(px, y, 3.4 * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 10 * scale;
        ctx.fill();
      }
      ctx.restore();
    });

    ctx.restore();

    drawImpactRing(ctx, gpuMid, intY + intH * 0.32, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.70, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx, 'MICRO-BRIDGES LIT — HBM FABRIC ON SILICON INTERPOSER', w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   4. AI TOKEN ENERGY COST
   ========================================================== */
export const AiTokenEnergyCost = {
  id: 'ai-token-generation-energy-cost',
  name: 'AI Token Energy Cost',
  icon: '⚡',
  category: 'Tech & Semiconductors',
  duration: 5,
  defaults: { gen1: 120, gen2: 45, gen3: 12, accent: '#22c55e' },
  fields: [
    { key: 'gen1', label: 'Gen 1 (kWh/M tokens)', type: 'number' },
    { key: 'gen2', label: 'Gen 2 (kWh/M tokens)', type: 'number' },
    { key: 'gen3', label: 'Gen 3 (kWh/M tokens)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'AI INFERENCE — ENERGY PER MILLION TOKENS', accent, scale, t, D, 'center');

    const gens = [
      { label: 'GPT-3 ERA', val: Number(p.gen1 || 120) },
      { label: 'GPT-4 ERA', val: Number(p.gen2 || 45) },
      { label: 'NEXT GEN', val: Number(p.gen3 || 12) }
    ];
    const maxVal = Math.max(...gens.map(g => g.val), 1);
    const cx = w / 2;

    const chipX = w * 0.13;
    const chipY = h * 0.42 + drift(t, 4 * scale, 0.7);
    const chipS = 88 * scale;
    const chipP = seg(t, D, 0.08, 0.18, easeOutBack);
    if (chipP > 0) {
      ctx.save();
      ctx.translate(chipX, chipY);
      ctx.scale(slamScale(chipP), slamScale(chipP));
      ctx.rotate(drift(t, 0.04, 0.55));
      ctx.globalAlpha = chipP;
      roundRect(ctx, -chipS / 2, -chipS / 2, chipS, chipS, 8 * scale);
      ctx.fillStyle = withAlpha(accent, 0.18 + 0.12 * pulse(t, 1.4));
      ctx.shadowColor = accent;
      ctx.shadowBlur = 16 * scale * pulse(t, 1.2, 0.5, 1);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.4 * scale;
      ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const py = -chipS * 0.34 + i * (chipS * 0.68 / 5);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(-chipS / 2 - 6 * scale, py - 3 * scale, 6 * scale, 6 * scale);
        ctx.fillRect(chipS / 2, py - 3 * scale, 6 * scale, 6 * scale);
      }
      roundRect(ctx, -chipS * 0.28, -chipS * 0.28, chipS * 0.56, chipS * 0.56, 4 * scale);
      ctx.fillStyle = withAlpha(accent, 0.38 + 0.22 * pulse(t, 1.6));
      ctx.fill();
      ctx.strokeStyle = withAlpha('#ffffff', 0.35);
      ctx.lineWidth = 1 * scale;
      ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = chipP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('TOKEN', chipX, chipY + chipS / 2 + 10 * scale);
      ctx.restore();
    }

    const boltP = seg(t, D, 0.18, 0.2, easeOutCubic);
    const barBase = h * 0.62;
    const barW = w * 0.11;
    const spacing = w * 0.195;
    const barXs = gens.map((_, i) => cx - spacing * 0.55 + i * spacing);

    if (boltP > 0) {
      ctx.save();
      ctx.globalAlpha = boltP * pulse(t, 2.4, 0.45, 1);
      ctx.lineCap = 'round';
      barXs.forEach((bx, i) => {
        ctx.beginPath();
        ctx.moveTo(chipX + chipS * 0.42, chipY);
        const segsN = 7;
        for (let s = 1; s < segsN; s++) {
          const u = s / segsN;
          const px = lerp(chipX + chipS * 0.42, bx, u);
          const py = lerp(chipY, barBase - 40 * scale, u);
          const nx = -(barBase - chipY), ny = bx - chipX;
          const len = Math.hypot(nx, ny) || 1;
          const jig = Math.sin(t * 28 + i * 4 + s * 1.8) * 11 * scale * Math.sin(u * Math.PI);
          ctx.lineTo(px + (nx / len) * jig, py + (ny / len) * jig);
        }
        ctx.lineTo(bx, barBase - 40 * scale);
        ctx.strokeStyle = withAlpha(accent, 0.55 - i * 0.1);
        ctx.lineWidth = (2.2 - i * 0.3) * scale;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 8 * scale;
        ctx.stroke();
        ctx.shadowBlur = 0;
      });
      ctx.restore();
    }

    gens.forEach((g, i) => {
      const delay = 0.20 + i * 0.12;
      const bP = seg(t, D, delay, 0.28, easeOutQuart);
      if (bP <= 0) return;
      const x = barXs[i];
      const barH = (g.val / maxVal) * h * 0.22 * bP;
      const shown = lerp(0, g.val, bP);

      ctx.save();
      ctx.globalAlpha = clamp(bP, 0, 1);
      roundRect(ctx, x - barW / 2, barBase - barH, barW, barH, 6 * scale);
      ctx.fillStyle = withAlpha(accent, 0.38 + i * 0.16);
      if (i === 2) {
        ctx.shadowColor = accent;
        ctx.shadowBlur = 14 * scale * pulse(t, 1.1, 0.5, 1);
      }
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(formatNumber(shown, '', '', shown < 20 ? 1 : 0), x, barBase - barH - 16 * scale);
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('kWh / M tok', x, barBase - barH - 36 * scale);
      ctx.fillText(g.label, x, barBase + 22 * scale);
      ctx.restore();
    });

    const cmpP = seg(t, D, 0.48, 0.22, easeOutCubic);
    if (cmpP > 0) {
      const bx = w * 0.12, by = h * 0.80;
      ctx.save();
      ctx.globalAlpha = cmpP;
      ctx.translate(bx, by);
      ctx.scale(pulse(t, 1.1, 0.96, 1.05), pulse(t, 1.1, 0.96, 1.05));
      ctx.beginPath();
      ctx.arc(0, -8 * scale, 16 * scale, Math.PI * 0.15, Math.PI * 0.85, true);
      ctx.closePath();
      ctx.fillStyle = withAlpha('#fde68a', 0.22 + 0.28 * pulse(t, 1.3));
      ctx.shadowColor = '#fde68a';
      ctx.shadowBlur = 18 * scale * pulse(t, 1.2, 0.4, 1);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-6 * scale, 8 * scale);
      ctx.lineTo(-8 * scale, 18 * scale);
      ctx.lineTo(8 * scale, 18 * scale);
      ctx.lineTo(6 * scale, 8 * scale);
      ctx.closePath();
      ctx.fillStyle = '#94a3b8';
      ctx.fill();
      for (let k = 0; k < 3; k++) {
        ctx.fillRect(-7 * scale, 20 * scale + k * 3.2 * scale, 14 * scale, 2.2 * scale);
      }
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = cmpP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('HOUSEHOLD  —  TOKENS / kWh', w * 0.18, h * 0.755);
      const tokPer = gens.map(g => g.val > 0 ? 1000000 / g.val : 0);
      const maxTok = Math.max(...tokPer, 1);
      const barLeft = w * 0.18, barMaxW = w * 0.58;
      gens.forEach((g, i) => {
        const y = h * 0.782 + i * 22 * scale;
        const tw = (tokPer[i] / maxTok) * barMaxW * cmpP;
        roundRect(ctx, barLeft, y, tw, 12 * scale, 3 * scale);
        ctx.fillStyle = withAlpha(i === 2 ? accent : '#64748b', 0.55 + i * 0.12);
        ctx.fill();
        setFont(ctx, 700, 12 * scale);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText(`${g.label.split(' ')[0]}  ${formatNumber(lerp(0, tokPer[i], cmpP), '', '', 0)}`, barLeft + tw + 8 * scale, y + 6 * scale);
      });
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      const g1 = Number(p.gen1 || 120) || 1;
      const reduction = Math.round((1 - Number(p.gen3 || 12) / g1) * 100);
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.85, 0.88, 1);
      drawImpactRing(ctx, cx, h * 0.92, seg(t, D, 0.70, 0.16, easeOutCubic), accent, scale * 0.55);
      drawPill(ctx, `${reduction}% ENERGY REDUCTION ACROSS GENERATIONS`, cx, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   5. DATA CENTER PUE EFFICIENCY
   ========================================================== */
export const DataCenterPueEfficiency = {
  id: 'data-center-pue-efficiency',
  name: 'Data Center PUE',
  icon: '🏭',
  category: 'Tech & Semiconductors',
  duration: 5,
  defaults: { pue: 1.12, accent: '#38bdf8' },
  fields: [
    { key: 'pue', label: 'PUE Ratio', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'PUE — POWER USAGE EFFECTIVENESS', accent, scale, t, D, 'center');

    const pue = Math.max(1.01, Number(p.pue || 1.12));
    const itPct = 1 / pue;
    const ohPct = 1 - itPct;
    const inX = w * 0.14, splitX = w * 0.46, itX = w * 0.82, ohX = w * 0.82;
    const inY = h * 0.50 + drift(t, 3 * scale, 0.5);
    const itY = h * 0.38, ohY = h * 0.66;

    const gridP = seg(t, D, 0.08, 0.18, easeOutBack);
    if (gridP > 0) {
      ctx.save();
      ctx.translate(inX, inY);
      ctx.scale(slamScale(gridP), slamScale(gridP));
      ctx.globalAlpha = gridP;
      roundRect(ctx, -36 * scale, -48 * scale, 72 * scale, 96 * scale, 8 * scale);
      ctx.fillStyle = withAlpha('#fbbf24', 0.16);
      ctx.fill();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.2 * scale;
      ctx.stroke();
      ctx.strokeStyle = withAlpha('#fde68a', 0.85);
      ctx.lineWidth = 3 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-8 * scale, -22 * scale);
      ctx.lineTo(4 * scale, -4 * scale);
      ctx.lineTo(-4 * scale, -4 * scale);
      ctx.lineTo(8 * scale, 22 * scale);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#fbbf24';
      ctx.fillText('POWER IN', 0, 52 * scale);
      ctx.restore();
    }

    const hallP = seg(t, D, 0.16, 0.2, easeOutCubic);
    if (hallP > 0) {
      ctx.save();
      popIn(ctx, hallP, 18 * scale);
      roundRect(ctx, splitX - 70 * scale, inY - 70 * scale, 140 * scale, 140 * scale, 10 * scale);
      ctx.fillStyle = 'rgba(15,23,42,0.88)';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const on = pulse(t + r * 0.4 + c * 0.2, 1.3, 0.15, 0.7);
          roundRect(ctx, splitX - 48 * scale + c * 34 * scale, inY - 48 * scale + r * 34 * scale, 24 * scale, 24 * scale, 3 * scale);
          ctx.fillStyle = withAlpha(accent, on);
          ctx.fill();
        }
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('HALL', splitX, inY + 78 * scale);
      ctx.restore();
    }

    const drawBranch = (x0, y0, x1, y1, delay, color, width, packets) => {
      const gP = seg(t, D, delay, 0.28, easeOutCubic);
      if (gP <= 0) return;
      ctx.save();
      ctx.globalAlpha = gP;
      ctx.strokeStyle = withAlpha(color, 0.7);
      ctx.lineWidth = width * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(lerp(x0, x1, gP), lerp(y0, y1, gP));
      ctx.stroke();
      for (let i = 0; i < packets; i++) {
        const u = (t * 0.42 + i / packets) % 1;
        if (u > gP) continue;
        ctx.beginPath();
        ctx.arc(lerp(x0, x1, u), lerp(y0, y1, u), 4.2 * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = color;
        ctx.shadowBlur = 8 * scale;
        ctx.fill();
      }
      ctx.restore();
    };

    drawBranch(inX + 40 * scale, inY, splitX - 72 * scale, inY, 0.14, '#fbbf24', 8, 4);
    drawBranch(splitX + 72 * scale, inY - 18 * scale, itX - 70 * scale, itY, 0.28, accent, 7, 5);
    drawBranch(splitX + 72 * scale, inY + 18 * scale, ohX - 70 * scale, ohY, 0.34, '#ef4444', 3.4, 2);

    const nodeP = (delay, x, y, title, sub, color, pctVal) => {
      const nP = seg(t, D, delay, 0.18, easeOutBack);
      if (nP <= 0) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(slamScale(nP), slamScale(nP));
      ctx.globalAlpha = nP;
      roundRect(ctx, -64 * scale, -36 * scale, 128 * scale, 72 * scale, 8 * scale);
      ctx.fillStyle = withAlpha(color, 0.14);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = color;
      ctx.fillText(`${Math.round(lerp(0, pctVal * 100, nP))}%`, 0, -8 * scale);
      setFont(ctx, 800, 11 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(title, 0, 14 * scale);
      setFont(ctx, 700, 10 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(sub, 0, 28 * scale);
      ctx.restore();
    };
    nodeP(0.32, itX, itY, 'IT LOAD', 'USEFUL WORK', accent, itPct);
    nodeP(0.38, ohX, ohY, 'OVERHEAD', 'COOLING / LOSS', '#ef4444', ohPct);

    const nP = seg(t, D, 0.22, 0.40, easeOutExpo);
    const pueShown = lerp(1, pue, nP);
    const pueCol = pue < 1.2 ? '#22c55e' : pue < 1.4 ? '#f59e0b' : '#ef4444';
    const numY = h * 0.24 + drift(t, 2 * scale, 0.6);
    ctx.save();
    ctx.translate(w / 2, numY);
    ctx.scale(slamScale(nP), slamScale(nP));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 64 * scale);
    ctx.fillStyle = pueCol;
    const pueTxt = pueShown.toFixed(2);
    drawMotionBlurText(ctx, pueTxt, 0, 0, nP, pueCol, 16 * scale);
    ctx.shadowColor = pueCol;
    ctx.shadowBlur = 14 * scale * pulse(t, 0.8, 0.35, 1);
    ctx.fillText(pueTxt, 0, 0);
    ctx.shadowBlur = 0;
    setFont(ctx, 800, 14 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('PUE = TOTAL / IT', 0, 40 * scale);
    ctx.restore();

    drawImpactRing(ctx, w / 2, numY, seg(t, D, 0.58, 0.16, easeOutCubic), pueCol, scale);

    const vP = seg(t, D, 0.70, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx, `${Math.round(itPct * 100)}% IT LOAD  —  ${Math.round(ohPct * 100)}% COOLING / OVERHEAD`, w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   6-10: SMR, GPU BOTTLENECK, WAFER YIELD, COOLING, GRID FREQ
   ========================================================== */
export const NuclearSmrDatacenterPower = {
  id: 'nuclear-smr-datacenter-power',
  name: 'Nuclear SMR Datacenter',
  icon: '☢️',
  category: 'Tech & Semiconductors',
  duration: 6,
  defaults: { output: 500, accent: '#22c55e' },
  fields: [
    { key: 'output', label: 'SMR Output (MW)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SMR BASELOAD — OFF-GRID AI CAMPUS', accent, scale, t, D, 'center');

    const mw = Number(p.output || 500);
    const smrX = w * 0.22, dcX = w * 0.78;
    const cy = h * 0.52 + drift(t, 3 * scale, 0.45);
    const lineY = cy - 8 * scale;

    const sP = seg(t, D, 0.08, 0.20, easeOutBack);
    if (sP > 0) {
      ctx.save();
      ctx.translate(smrX, cy);
      ctx.scale(slamScale(sP), slamScale(sP));
      ctx.globalAlpha = sP;
      ctx.beginPath();
      ctx.ellipse(0, 28 * scale, 52 * scale, 16 * scale, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(51,65,85,0.85)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 4 * scale, 46 * scale, Math.PI, 0);
      ctx.lineTo(46 * scale, 28 * scale);
      ctx.lineTo(-46 * scale, 28 * scale);
      ctx.closePath();
      ctx.fillStyle = 'rgba(30,41,59,0.95)';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.4 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 6 * scale, 18 * scale, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha(accent, 0.85);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 6 * scale - 18 * scale);
      ctx.lineTo(0, 6 * scale + 18 * scale);
      ctx.moveTo(-18 * scale, 6 * scale);
      ctx.lineTo(18 * scale, 6 * scale);
      ctx.moveTo(-12.7 * scale, 6 * scale - 12.7 * scale);
      ctx.lineTo(12.7 * scale, 6 * scale + 12.7 * scale);
      ctx.stroke();
      for (let tw = 0; tw < 2; tw++) {
        const tx = 58 * scale + tw * 22 * scale;
        ctx.fillStyle = 'rgba(148,163,184,0.35)';
        ctx.fillRect(tx - 7 * scale, -70 * scale, 14 * scale, 98 * scale);
        ctx.beginPath();
        ctx.moveTo(tx - 16 * scale, -70 * scale);
        ctx.lineTo(tx, -92 * scale);
        ctx.lineTo(tx + 16 * scale, -70 * scale);
        ctx.closePath();
        ctx.fillStyle = withAlpha('#94a3b8', 0.4);
        ctx.fill();
        const u = (t * 0.22 + tw * 0.35) % 1;
        ctx.save();
        ctx.globalAlpha = (1 - u) * 0.35;
        ctx.beginPath();
        ctx.arc(tx + drift(t, 4 * scale, 1.1, tw), -92 * scale - u * 36 * scale, (5 + u * 10) * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#cbd5e1';
        ctx.fill();
        ctx.restore();
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('SMR', 0, 50 * scale);
      ctx.restore();
    }

    const dP = seg(t, D, 0.22, 0.20, easeOutBack);
    if (dP > 0) {
      ctx.save();
      ctx.translate(dcX, cy);
      ctx.scale(slamScale(dP), slamScale(dP));
      ctx.globalAlpha = dP;
      roundRect(ctx, -70 * scale, -52 * scale, 140 * scale, 100 * scale, 8 * scale);
      ctx.fillStyle = 'rgba(15,23,42,0.94)';
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.2 * scale;
      ctx.stroke();
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          const on = Math.sin(t * 3.1 + r * 1.7 + c * 2.2) > -0.15;
          roundRect(ctx, -54 * scale + c * 28 * scale, -36 * scale + r * 26 * scale, 20 * scale, 16 * scale, 2 * scale);
          ctx.fillStyle = on ? withAlpha('#38bdf8', 0.22 + 0.35 * pulse(t + c, 1.6)) : 'rgba(15,23,42,0.9)';
          ctx.fill();
        }
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('AI CAMPUS', 0, 56 * scale);
      ctx.restore();
    }

    const lineP = seg(t, D, 0.28, 0.30, easeOutCubic);
    const x0 = smrX + 52 * scale, x1 = dcX - 74 * scale;
    const pylons = 3;
    if (lineP > 0) {
      ctx.save();
      ctx.globalAlpha = lineP;
      for (let i = 0; i < pylons; i++) {
        const px = lerp(x0, x1, (i + 1) / (pylons + 1));
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.moveTo(px, lineY);
        ctx.lineTo(px, cy + 48 * scale);
        ctx.stroke();
        ctx.fillStyle = '#475569';
        ctx.fillRect(px - 8 * scale, cy + 44 * scale, 16 * scale, 8 * scale);
      }
      ctx.strokeStyle = withAlpha(accent, 0.85);
      ctx.lineWidth = 3.4 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x0, lineY);
      ctx.lineTo(lerp(x0, x1, lineP), lineY);
      ctx.stroke();
      ctx.strokeStyle = withAlpha('#fde68a', 0.45);
      ctx.lineWidth = 1.4 * scale;
      ctx.beginPath();
      ctx.moveTo(x0, lineY + 7 * scale);
      ctx.lineTo(lerp(x0, x1, lineP), lineY + 7 * scale);
      ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const u = (t * 0.38 + i / 6) % 1;
        if (u > lineP) continue;
        const px = lerp(x0, x1, u);
        ctx.beginPath();
        ctx.arc(px, lineY + Math.sin(u * Math.PI * 4) * 2 * scale, 4.5 * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = accent;
        ctx.shadowBlur = 10 * scale;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      ctx.restore();
    }

    const nP = seg(t, D, 0.20, 0.38, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 48 * scale);
    ctx.fillStyle = accent;
    const mwTxt = `${formatNumber(lerp(0, mw, nP), '', '', 0)} MW`;
    drawMotionBlurText(ctx, mwTxt, w / 2, h * 0.30, nP, accent, 14 * scale);
    ctx.fillText(mwTxt, w / 2, h * 0.30);
    setFont(ctx, 700, 14 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('CONTINUOUS BASELOAD', w / 2, h * 0.30 + 26 * scale);
    ctx.restore();

    drawImpactRing(ctx, dcX, cy, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.70, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx, `${formatNumber(mw, '', '', 0)} MW SMR TIED DIRECT TO CAMPUS BUS`, w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const GpuMemoryBandwidthBottleneck = {
  id: 'gpu-memory-bandwidth-bottleneck',
  name: 'GPU Memory Wall',
  icon: '🧱',
  category: 'Tech & Semiconductors',
  duration: 6,
  defaults: { compute: 100, memory: 35, accent: '#ef4444' },
  fields: [
    { key: 'compute', label: 'Compute Speed (relative)', type: 'number' },
    { key: 'memory', label: 'Memory Speed (relative)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'THE MEMORY WALL — COMPUTE vs BANDWIDTH', accent, scale, t, D, 'center');

    const compute = Math.max(1, Number(p.compute || 100));
    const memory = Math.max(1, Number(p.memory || 35));
    const ratio = clamp(memory / compute, 0.08, 1);
    const cy = h * 0.50 + drift(t, 2.5 * scale, 0.5);
    const busL = w * 0.16, neckX = w * 0.56, memX = w * 0.82;
    const busW0 = h * 0.28, busW1 = busW0 * ratio;

    const busP = seg(t, D, 0.10, 0.22, easeOutCubic);
    if (busP > 0) {
      ctx.save();
      ctx.globalAlpha = busP;
      ctx.beginPath();
      ctx.moveTo(busL, cy - busW0 / 2);
      ctx.lineTo(neckX, cy - busW0 / 2);
      ctx.lineTo(neckX + 70 * scale, cy - busW1 / 2);
      ctx.lineTo(memX - 48 * scale, cy - busW1 / 2);
      ctx.lineTo(memX - 48 * scale, cy + busW1 / 2);
      ctx.lineTo(neckX + 70 * scale, cy + busW1 / 2);
      ctx.lineTo(neckX, cy + busW0 / 2);
      ctx.lineTo(busL, cy + busW0 / 2);
      ctx.closePath();
      ctx.fillStyle = withAlpha('#22c55e', 0.08);
      ctx.fill();
      ctx.strokeStyle = withAlpha('#22c55e', 0.55);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(neckX, cy - busW0 / 2);
      ctx.lineTo(neckX + 70 * scale, cy - busW1 / 2);
      ctx.lineTo(neckX + 70 * scale, cy + busW1 / 2);
      ctx.lineTo(neckX, cy + busW0 / 2);
      ctx.closePath();
      ctx.fillStyle = withAlpha(accent, 0.16 + 0.12 * pulse(t, 1.4));
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.4 * scale;
      ctx.stroke();
      ctx.restore();
    }

    const gpuP = seg(t, D, 0.08, 0.18, easeOutBack);
    if (gpuP > 0) {
      ctx.save();
      ctx.translate(busL - 8 * scale, cy);
      ctx.scale(slamScale(gpuP), slamScale(gpuP));
      ctx.globalAlpha = gpuP;
      roundRect(ctx, -58 * scale, -58 * scale, 116 * scale, 116 * scale, 8 * scale);
      ctx.fillStyle = withAlpha('#22c55e', 0.18);
      ctx.fill();
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2.2 * scale;
      ctx.stroke();
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          roundRect(ctx, -40 * scale + c * 22 * scale, -40 * scale + r * 22 * scale, 16 * scale, 16 * scale, 2 * scale);
          ctx.fillStyle = withAlpha('#22c55e', 0.2 + 0.35 * pulse(t + r + c, 1.8));
          ctx.fill();
        }
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#22c55e';
      ctx.fillText('GPU COMPUTE', 0, 64 * scale);
      ctx.restore();
    }

    const mP = seg(t, D, 0.20, 0.18, easeOutBack);
    if (mP > 0) {
      ctx.save();
      ctx.translate(memX, cy);
      ctx.scale(slamScale(mP), slamScale(mP));
      ctx.globalAlpha = mP;
      roundRect(ctx, -36 * scale, -48 * scale, 72 * scale, 96 * scale, 6 * scale);
      ctx.fillStyle = withAlpha('#38bdf8', 0.16);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      for (let s = 0; s < 5; s++) {
        ctx.fillStyle = withAlpha('#7dd3fc', 0.15 + s * 0.08);
        ctx.fillRect(-24 * scale, 28 * scale - s * 14 * scale, 48 * scale, 10 * scale);
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      setFont(ctx, 800, 12 * scale);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('HBM', 0, 54 * scale);
      ctx.restore();
    }

    const pktP = seg(t, D, 0.22, 0.20, easeOutCubic);
    if (pktP > 0) {
      for (let i = 0; i < 22; i++) {
        const phase = (t * 0.55 + i * 0.047) % 1.25;
        const lane = ((i * 3) % 7) - 3;
        let x, y, stalled = false;
        if (phase < 0.42) {
          const u = phase / 0.42;
          x = lerp(busL + 52 * scale, neckX, u);
          y = cy + lane * (busW0 * 0.11);
        } else if (phase < 0.72) {
          stalled = true;
          const q = (i % 6);
          x = neckX + 8 * scale + (q % 3) * 10 * scale + drift(t, 2 * scale, 2.2, i);
          y = cy + ((q / 3) | 0) * 14 * scale - 10 * scale + lane * 4 * scale;
        } else {
          const u = (phase - 0.72) / 0.53;
          const slow = u * ratio / Math.max(ratio, 0.2);
          x = lerp(neckX + 70 * scale, memX - 50 * scale, clamp(slow, 0, 1));
          y = cy + (lane * 0.35) * (busW1 * 0.18);
        }
        if (phase > 1) continue;
        ctx.save();
        ctx.globalAlpha = pktP * (stalled ? pulse(t + i, 2.4, 0.4, 1) : 0.9);
        roundRect(ctx, x - 5 * scale, y - 4 * scale, 10 * scale, 8 * scale, 2 * scale);
        ctx.fillStyle = stalled ? accent : '#ffffff';
        ctx.fill();
        ctx.restore();
      }
    }

    const nP = seg(t, D, 0.18, 0.32, easeOutQuart);
    ctx.save();
    ctx.globalAlpha = nP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 18 * scale);
    ctx.fillStyle = '#22c55e';
    ctx.fillText(`COMPUTE  ${Math.round(lerp(0, compute, nP))}`, w * 0.12, h * 0.24);
    ctx.fillStyle = accent;
    ctx.fillText(`MEMORY BW  ${Math.round(lerp(0, memory, nP))}`, w * 0.12, h * 0.24 + 26 * scale);
    ctx.restore();

    const wallP = seg(t, D, 0.52, 0.16, easeOutBack);
    if (wallP > 0) {
      const wx = neckX + 36 * scale, wy = cy - busW0 * 0.42;
      ctx.save();
      ctx.translate(wx, wy);
      ctx.rotate(-0.18);
      ctx.scale(slamScale(wallP), slamScale(wallP));
      ctx.globalAlpha = wallP * 0.95;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      ctx.strokeRect(-70 * scale, -22 * scale, 140 * scale, 44 * scale);
      ctx.strokeRect(-64 * scale, -16 * scale, 128 * scale, 32 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 16 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('THE WALL', 0, 1 * scale);
      ctx.restore();
    }

    drawImpactRing(ctx, neckX + 36 * scale, cy, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.70, 0.16, easeOutBack);
    if (vP > 0) {
      const gap = Math.round((1 - ratio) * 100);
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx, `PACKETS STALL — BANDWIDTH ${gap}% BEHIND COMPUTE`, w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const WaferYieldLossHeatMap = {
  id: 'wafer-yield-loss-heat-map',
  name: 'Wafer Yield Heat Map',
  icon: '🟢',
  category: 'Tech & Semiconductors',
  duration: 6,
  defaults: { yieldPct: 78, accent: '#22c55e' },
  fields: [
    { key: 'yieldPct', label: 'Yield %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'WAFER YIELD — EDGE DIE LOSS', accent, scale, t, D, 'center');

    const yieldPct = clamp(Number(p.yieldPct || 78), 1, 100);
    const cx = w * 0.42, cy = h * 0.52 + drift(t, 2.5 * scale, 0.4);
    const R = Math.min(w, h) * 0.24;
    const grid = 9;
    const cells = [];
    for (let gy = 0; gy < grid; gy++) {
      for (let gx = 0; gx < grid; gx++) {
        const nx = (gx + 0.5) / grid - 0.5;
        const ny = (gy + 0.5) / grid - 0.5;
        const dist = Math.hypot(nx, ny);
        if (dist > 0.46) continue;
        cells.push({ gx, gy, dist, x: cx + nx * R * 2, y: cy + ny * R * 2 });
      }
    }
    cells.sort((a, b) => b.dist - a.dist);
    const nBad = Math.round(cells.length * (1 - yieldPct / 100));
    cells.forEach((c, i) => { c.bad = i < nBad; c.scan = (c.gy * grid + c.gx) / (grid * grid); });

    const wP = seg(t, D, 0.08, 0.20, easeOutCubic);
    if (wP > 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(slamScale(wP), slamScale(wP));
      ctx.translate(-cx, -cy);
      ctx.globalAlpha = wP;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15,23,42,0.92)';
      ctx.fill();
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 4 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + R * 0.12, cy + R);
      ctx.lineTo(cx - R * 0.12, cy + R);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R - 3 * scale, 0, Math.PI * 2);
      ctx.clip();
      const cell = (R * 2) / grid;
      cells.forEach(c => {
        const lit = seg(t, D, 0.16 + c.scan * 0.38, 0.10, easeOutCubic);
        if (lit <= 0) return;
        const sz = cell * 0.72 * lit;
        roundRect(ctx, c.x - sz / 2, c.y - sz / 2, sz, sz, 2 * scale);
        if (c.bad) {
          const flash = pulse(t + c.gx * 0.3, 2.2, 0.4, 1);
          ctx.fillStyle = withAlpha('#ef4444', 0.35 + 0.45 * flash);
          ctx.fill();
          ctx.strokeStyle = withAlpha('#fecaca', 0.7 * flash);
          ctx.lineWidth = 1.2 * scale;
          ctx.stroke();
        } else {
          const heat = 1 - c.dist * 1.4;
          ctx.fillStyle = withAlpha(accent, 0.28 + 0.45 * clamp(heat, 0, 1) * lit);
          ctx.fill();
        }
      });
      ctx.restore();
      ctx.restore();
    }

    const nP = seg(t, D, 0.28, 0.40, easeOutExpo);
    const shown = lerp(0, yieldPct, nP);
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 64 * scale);
    ctx.fillStyle = yieldPct >= 80 ? accent : yieldPct >= 60 ? '#f59e0b' : '#ef4444';
    const yTxt = `${Math.round(shown)}%`;
    drawMotionBlurText(ctx, yTxt, w * 0.70, cy - 8 * scale, nP, ctx.fillStyle, 16 * scale);
    ctx.fillText(yTxt, w * 0.70, cy - 8 * scale);
    setFont(ctx, 700, 16 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('WAFER YIELD', w * 0.70, cy + 38 * scale);
    setFont(ctx, 800, 13 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText(`${nBad} EDGE DIES LOST`, w * 0.70, cy + 60 * scale);
    ctx.restore();

    drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.70, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx, `YIELD ${Math.round(yieldPct)}% — EDGE DIE LOSS HEAT MAP`, w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const LiquidImmersionVsColdPlate = {
  id: 'liquid-immersion-vs-cold-plate',
  name: 'Immersion vs Cold Plate',
  icon: '🧊',
  category: 'Tech & Semiconductors',
  duration: 6,
  defaults: { accent: '#38bdf8' },
  fields: [{ key: 'accent', label: 'Accent Color', type: 'color' }],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'COOLING WAR — COLD PLATE vs IMMERSION', accent, scale, t, D, 'center');

    const panY = h * 0.26, panH = h * 0.54, panW = w * 0.38;
    const leftX = w * 0.08, rightX = w * 0.54;
    const plateC = '#f59e0b';

    const lP = seg(t, D, 0.10, 0.22, easeOutCubic);
    if (lP > 0) {
      ctx.save();
      popIn(ctx, lP, 24 * scale);
      roundRect(ctx, leftX, panY, panW, panH, 12 * scale);
      ctx.fillStyle = 'rgba(8,15,30,0.82)';
      ctx.fill();
      ctx.strokeStyle = plateC;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, leftX, panY, panW, panH, 12 * scale);
      ctx.clip();
      drawSheen(ctx, leftX, panY, panW, panH, t, 0.28);
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 18 * scale);
      ctx.fillStyle = plateC;
      ctx.fillText('COLD PLATE', leftX + panW / 2, panY + 32 * scale);

      const gx = leftX + panW / 2, gy = panY + panH * 0.48;
      roundRect(ctx, gx - 48 * scale, gy - 22 * scale, 96 * scale, 44 * scale, 4 * scale);
      ctx.fillStyle = withAlpha('#22c55e', 0.35);
      ctx.fill();
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 1.6 * scale;
      ctx.stroke();
      roundRect(ctx, gx - 56 * scale, gy - 34 * scale, 112 * scale, 14 * scale, 2 * scale);
      ctx.fillStyle = withAlpha(plateC, 0.7);
      ctx.fill();
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 1.2 * scale;
      ctx.stroke();

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(gx - 70 * scale, gy + 40 * scale);
      ctx.lineTo(gx - 40 * scale, gy + 40 * scale);
      ctx.lineTo(gx - 40 * scale, gy - 28 * scale);
      ctx.lineTo(gx + 40 * scale, gy - 28 * scale);
      ctx.lineTo(gx + 40 * scale, gy + 40 * scale);
      ctx.lineTo(gx + 70 * scale, gy + 40 * scale);
      ctx.stroke();

      for (let i = 0; i < 6; i++) {
        const u = (t * 0.45 + i / 6) % 1;
        const path = u < 0.5
          ? { x: lerp(gx - 70 * scale, gx - 40 * scale, u * 2), y: gy + 40 * scale }
          : { x: gx - 40 * scale, y: lerp(gy + 40 * scale, gy - 28 * scale, (u - 0.5) * 2) };
        if (u >= 0.5) {
          const u2 = (u - 0.5) * 2;
          if (u2 > 0.5) {
            path.x = lerp(gx - 40 * scale, gx + 40 * scale, (u2 - 0.5) * 2);
            path.y = gy - 28 * scale;
          }
        }
        ctx.beginPath();
        ctx.arc(path.x, path.y, 3.2 * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#7dd3fc';
        ctx.fill();
      }

      for (let hti = 0; hti < 3; hti++) {
        const u = (t * 0.5 + hti * 0.25) % 1;
        ctx.save();
        ctx.globalAlpha = (1 - u) * 0.55 * lP;
        ctx.strokeStyle = plateC;
        ctx.lineWidth = 2 * scale;
        ctx.beginPath();
        ctx.moveTo(gx - 16 * scale + hti * 16 * scale, gy - 40 * scale);
        ctx.lineTo(gx - 16 * scale + hti * 16 * scale, gy - 40 * scale - u * 36 * scale);
        ctx.stroke();
        ctx.restore();
      }
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('DIRECT-TO-CHIP COPPER LOOP', gx, panY + panH - 22 * scale);
      ctx.restore();
    }

    const vsP = seg(t, D, 0.22, 0.16, easeOutBack);
    if (vsP > 0) {
      ctx.save();
      ctx.translate(w / 2, panY + panH * 0.5);
      ctx.scale(slamScale(vsP), slamScale(vsP));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText('VS', 0, 0);
      ctx.restore();
    }

    const rP = seg(t, D, 0.18, 0.22, easeOutCubic);
    if (rP > 0) {
      ctx.save();
      popIn(ctx, rP, 24 * scale);
      roundRect(ctx, rightX, panY, panW, panH, 12 * scale);
      ctx.fillStyle = 'rgba(8,15,30,0.82)';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, rightX, panY, panW, panH, 12 * scale);
      ctx.clip();
      const fillP = seg(t, D, 0.26, 0.28, easeInOutCubic);
      const fluidTop = panY + panH * (0.28 + (1 - fillP) * 0.4);
      const fluid = ctx.createLinearGradient(0, fluidTop, 0, panY + panH);
      fluid.addColorStop(0, withAlpha(accent, 0.18));
      fluid.addColorStop(1, withAlpha(accent, 0.42));
      ctx.fillStyle = fluid;
      ctx.fillRect(rightX, fluidTop, panW, panY + panH - fluidTop);
      ctx.beginPath();
      for (let x = 0; x <= panW; x += 6 * scale) {
        const y = fluidTop + Math.sin(x * 0.08 + t * 2.2) * 3 * scale;
        if (x === 0) ctx.moveTo(rightX + x, y); else ctx.lineTo(rightX + x, y);
      }
      ctx.strokeStyle = withAlpha('#e0f2fe', 0.45);
      ctx.lineWidth = 1.6 * scale;
      ctx.stroke();

      const gx = rightX + panW / 2, gy = panY + panH * 0.58;
      roundRect(ctx, gx - 42 * scale, gy - 18 * scale, 84 * scale, 36 * scale, 4 * scale);
      ctx.fillStyle = withAlpha('#22c55e', 0.4);
      ctx.fill();
      ctx.strokeStyle = '#22c55e';
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const u = (t * 0.35 + i * 0.12) % 1;
        ctx.save();
        ctx.globalAlpha = (1 - u) * 0.7 * rP;
        ctx.beginPath();
        ctx.arc(gx - 30 * scale + (i % 5) * 16 * scale, gy - u * 90 * scale, (3 + u * 4) * scale, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha('#ffffff', 0.7);
        ctx.lineWidth = 1.4 * scale;
        ctx.stroke();
        ctx.restore();
      }
      ctx.strokeStyle = withAlpha('#94a3b8', 0.7);
      ctx.lineWidth = 2 * scale;
      for (let c = 0; c < 4; c++) {
        ctx.beginPath();
        ctx.arc(gx - 30 * scale + c * 20 * scale, panY + 58 * scale, 8 * scale, Math.PI, 0);
        ctx.stroke();
      }
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 18 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('FULL IMMERSION', rightX + panW / 2, panY + 32 * scale);
      setFont(ctx, 700, 13 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('TWO-PHASE DIELECTRIC TANK', rightX + panW / 2, panY + panH - 22 * scale);
      ctx.restore();
    }

    drawImpactRing(ctx, rightX + panW / 2, panY + panH * 0.58, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.70, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx, 'PLATE LOOP vs DIELECTRIC BATH — HEAT PATH SPLIT', w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const GridFrequencyStabilityMeter = {
  id: 'grid-frequency-stability-meter',
  name: 'Grid Frequency Meter',
  icon: '📡',
  category: 'Tech & Semiconductors',
  duration: 5,
  defaults: { freq: 59.82, accent: '#f59e0b' },
  fields: [
    { key: 'freq', label: 'Grid Frequency (Hz)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'GRID FREQUENCY — 60Hz STABILITY', accent, scale, t, D, 'center');

    const freq = Number(p.freq || 59.82);
    const deviation = Math.abs(60 - freq);
    const warn = deviation > 0.1;
    const col = warn ? '#ef4444' : '#22c55e';
    const cx = w / 2;
    const cy = h * 0.52 + drift(t, 2 * scale, 0.4);
    const R = Math.min(w, h) * 0.28;
    const minF = 59.5, maxF = 60.5;
    const toAng = (f) => Math.PI + ((f - minF) / (maxF - minF)) * Math.PI;
    const settle = seg(t, D, 0.12, 0.40, easeOutCubic);
    const wobble = Math.sin(t * 7.5) * 0.045 * (1 - 0.55 * settle) + Math.sin(t * 2.4) * 0.012;
    const needleF = lerp(60, freq, settle) + wobble;
    const nAng = toAng(needleF);

    const gP = seg(t, D, 0.08, 0.22, easeOutCubic);
    if (gP > 0) {
      ctx.save();
      ctx.globalAlpha = gP;
      ctx.translate(cx, cy);
      ctx.beginPath();
      ctx.arc(0, 0, R, Math.PI, 0);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 22 * scale;
      ctx.lineCap = 'butt';
      ctx.stroke();

      const zones = [
        { a0: toAng(59.5), a1: toAng(59.9), c: '#ef4444' },
        { a0: toAng(59.9), a1: toAng(60.1), c: '#22c55e' },
        { a0: toAng(60.1), a1: toAng(60.5), c: '#ef4444' }
      ];
      zones.forEach(z => {
        ctx.beginPath();
        ctx.arc(0, 0, R, z.a0, z.a1);
        ctx.strokeStyle = withAlpha(z.c, 0.55);
        ctx.lineWidth = 18 * scale;
        ctx.stroke();
      });

      ctx.strokeStyle = withAlpha('#e2e8f0', 0.45);
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, R + 16 * scale, Math.PI, 0);
      ctx.stroke();

      for (let f = minF; f <= maxF + 0.001; f += 0.1) {
        const a = toAng(f);
        const major = Math.abs(f - Math.round(f * 10) / 10) < 0.001 && Math.round(f * 10) % 5 === 0;
        const r0 = R + 16 * scale, r1 = r0 + (major ? 12 : 6) * scale;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
        ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
        ctx.strokeStyle = major ? '#e2e8f0' : 'rgba(226,232,240,0.35)';
        ctx.lineWidth = major ? 2 * scale : 1 * scale;
        ctx.stroke();
        if (major) {
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          setFont(ctx, 700, 12 * scale);
          ctx.fillStyle = f === 60 ? '#22c55e' : '#94a3b8';
          ctx.fillText(f.toFixed(1), Math.cos(a) * (r1 + 16 * scale), Math.sin(a) * (r1 + 16 * scale));
        }
      }

      const nP = seg(t, D, 0.16, 0.22, easeOutBack);
      ctx.save();
      ctx.rotate(nAng);
      ctx.globalAlpha = nP;
      ctx.fillStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = 12 * scale * pulse(t, 1.2, 0.4, 1);
      ctx.beginPath();
      ctx.moveTo(0, -5 * scale);
      ctx.lineTo(R - 18 * scale, 0);
      ctx.lineTo(0, 5 * scale);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();

      ctx.beginPath();
      ctx.arc(0, 0, 10 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.restore();
    }

    const numP = seg(t, D, 0.20, 0.36, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 52 * scale);
    ctx.fillStyle = col;
    const fTxt = `${(lerp(60, freq, numP)).toFixed(2)} Hz`;
    drawMotionBlurText(ctx, fTxt, cx, cy + 28 * scale, numP, col, 12 * scale);
    ctx.fillText(fTxt, cx, cy + 28 * scale);
    ctx.restore();

    const waveP = seg(t, D, 0.28, 0.2, easeOutCubic);
    if (waveP > 0) {
      const wy = h * 0.80;
      ctx.save();
      ctx.globalAlpha = waveP;
      ctx.beginPath();
      const amp = (8 + deviation * 40) * scale;
      for (let x = w * 0.12; x <= w * 0.88; x += 4 * scale) {
        const y = wy + Math.sin((x * 0.04) * (freq / 60) + t * freq * 0.35) * amp;
        if (x === w * 0.12) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = withAlpha(col, 0.7);
      ctx.lineWidth = 2.4 * scale;
      ctx.stroke();
      ctx.restore();
    }

    drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.16, easeOutCubic), col, scale);

    const vP = seg(t, D, 0.70, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx, warn ? 'FREQUENCY DEVIATION — AI LOAD SURGE' : 'NOMINAL 60Hz — GRID HOLDING', w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(col, 0.16), color: col,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   11-15: BATTERY, CAPEX CLIFF, RARE EARTH, QUANTUM, SUBSEA
   ========================================================== */
export const BatteryGigafactoryCapacity = {
  id: 'battery-gigafactory-capacity',
  name: 'Gigafactory Capacity',
  icon: '🔋',
  category: 'Tech & Semiconductors',
  duration: 5,
  defaults: { capacity: 150, accent: '#22c55e' },
  fields: [
    { key: 'capacity', label: 'Capacity (GWh)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'GIGAFACTORY — CELL OUTPUT SCALING', accent, scale, t, D, 'center');

    const cap = Number(p.capacity || 150);
    const fP = seg(t, D, 0.08, 0.2, easeOutQuart);
    const fx = w * 0.07, fy = h * 0.34, fw = w * 0.22, fh = h * 0.34, roof = 36 * scale;

    if (fP > 0) {
      ctx.save();
      popIn(ctx, fP, 40 * scale);
      ctx.beginPath();
      ctx.moveTo(fx, fy + roof);
      const teeth = 4, tw = fw / teeth;
      for (let i = 0; i < teeth; i++) {
        ctx.lineTo(fx + (i + 0.5) * tw, fy);
        ctx.lineTo(fx + (i + 1) * tw, fy + roof);
      }
      ctx.lineTo(fx + fw, fy + fh);
      ctx.lineTo(fx, fy + fh);
      ctx.closePath();
      ctx.fillStyle = 'rgba(30,41,59,0.92)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.55);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      roundRect(ctx, fx + 10 * scale, fy - 28 * scale, 16 * scale, 40 * scale, 2 * scale);
      ctx.fillStyle = 'rgba(51,65,85,0.95)';
      ctx.fill();
      for (let i = 0; i < 5; i++) {
        const u = (t * 0.28 + i * 0.18) % 1;
        ctx.save();
        ctx.globalAlpha = (1 - u) * 0.28 * fP;
        ctx.beginPath();
        ctx.arc(fx + 18 * scale + drift(t, 8 * scale, 1.1, i), fy - 28 * scale - u * 52 * scale, (4 + u * 8) * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#94a3b8';
        ctx.fill();
        ctx.restore();
      }

      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 4; col++) {
          const on = Math.sin(t * 2.1 + row * 2.7 + col * 1.4) > -0.2;
          roundRect(ctx, fx + 22 * scale + col * 38 * scale, fy + roof + 18 * scale + row * 32 * scale, 22 * scale, 16 * scale, 2 * scale);
          ctx.fillStyle = on ? withAlpha(accent, 0.28 + 0.22 * pulse(t + col, 1.3)) : 'rgba(15,23,42,0.85)';
          ctx.fill();
        }
      }

      roundRect(ctx, fx + fw - 28 * scale, fy + fh - 46 * scale, 22 * scale, 46 * scale, 3 * scale);
      ctx.fillStyle = 'rgba(15,23,42,0.95)';
      ctx.fill();
      ctx.restore();
    }

    const beltX0 = w * 0.28, beltX1 = w * 0.64, beltY = h * 0.70;
    const beltP = seg(t, D, 0.16, 0.18, easeOutCubic);
    const cellW = 20 * scale, cellH = 34 * scale;

    if (beltP > 0) {
      ctx.save();
      ctx.globalAlpha = beltP;
      roundRect(ctx, beltX0 - 12 * scale, beltY, beltX1 - beltX0 + 24 * scale, 14 * scale, 4 * scale);
      ctx.fillStyle = 'rgba(51,65,85,0.85)';
      ctx.fill();
      ctx.strokeStyle = withAlpha('#94a3b8', 0.35);
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      for (let r = 0; r < 8; r++) {
        const rx = beltX0 + r * ((beltX1 - beltX0) / 7);
        ctx.beginPath();
        ctx.arc(rx, beltY + 14 * scale, 5 * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#334155';
        ctx.fill();
        ctx.strokeStyle = '#64748b';
        ctx.stroke();
      }
      ctx.restore();

      const weldX = lerp(beltX0, beltX1, 0.62);
      ctx.save();
      ctx.globalAlpha = beltP;
      ctx.strokeStyle = withAlpha('#94a3b8', 0.7);
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(weldX - 18 * scale, beltY - 52 * scale);
      ctx.lineTo(weldX - 18 * scale, beltY - 8 * scale);
      ctx.lineTo(weldX + 18 * scale, beltY - 8 * scale);
      ctx.lineTo(weldX + 18 * scale, beltY - 52 * scale);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(weldX, beltY - 8 * scale, 5 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha('#fbbf24', 0.35 + 0.45 * pulse(t, 3.2));
      ctx.shadowColor = '#fbbf24';
      ctx.shadowBlur = 16 * scale;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();

      for (let i = 0; i < 8; i++) {
        const u = (t * 0.34 + i / 8) % 1;
        const x = lerp(beltX0, beltX1, u);
        const y = beltY - cellH + 2 * scale + Math.sin(t * 10 + i) * 1.1 * scale;
        const fade = Math.min(u / 0.08, (1 - u) / 0.08, 1) * beltP;
        ctx.save();
        ctx.globalAlpha = fade;
        roundRect(ctx, x - cellW / 2, y, cellW, cellH, 4 * scale);
        ctx.fillStyle = withAlpha(accent, 0.55);
        ctx.fill();
        ctx.strokeStyle = withAlpha('#ffffff', 0.35);
        ctx.lineWidth = 1 * scale;
        ctx.stroke();
        roundRect(ctx, x - 4 * scale, y - 5 * scale, 8 * scale, 6 * scale, 1.5 * scale);
        ctx.fillStyle = '#cbd5e1';
        ctx.fill();
        ctx.restore();

        if (Math.abs(x - weldX) < 16 * scale) {
          ctx.save();
          ctx.globalAlpha = fade;
          ctx.strokeStyle = '#fde68a';
          ctx.lineWidth = 1.4 * scale;
          ctx.lineCap = 'round';
          for (let s = 0; s < 7; s++) {
            const ang = -Math.PI / 2 + Math.sin(t * 37 + s * 2.1) * 0.9;
            const len = (6 + (Math.sin(t * 41 + s * 3) * 0.5 + 0.5) * 14) * scale;
            ctx.beginPath();
            ctx.moveTo(weldX, beltY - 8 * scale);
            ctx.lineTo(weldX + Math.cos(ang) * len, beltY - 8 * scale + Math.sin(ang) * len);
            ctx.stroke();
          }
          ctx.restore();
        }
      }
    }

    const stackP = seg(t, D, 0.22, 0.55, easeOutCubic);
    const towerX = w * 0.78;
    const towerBase = beltY + 8 * scale;
    const stackN = lerp(0, 12, stackP);
    const full = Math.floor(stackN);
    const frac = stackN - full;
    for (let i = 0; i <= full; i++) {
      if (i === full && frac <= 0) break;
      const grow = i < full ? 1 : frac;
      const y = towerBase - (i + 1) * (cellH + 3 * scale) * grow - (1 - grow) * 20 * scale;
      ctx.save();
      ctx.globalAlpha = clamp(grow, 0, 1);
      roundRect(ctx, towerX - cellW * 0.85, y, cellW * 1.7, cellH, 4 * scale);
      ctx.fillStyle = withAlpha(accent, 0.45 + 0.04 * i);
      ctx.fill();
      ctx.strokeStyle = withAlpha('#ffffff', 0.25);
      ctx.lineWidth = 1 * scale;
      ctx.stroke();
      ctx.restore();
    }
    drawImpactRing(ctx, towerX, towerBase - full * (cellH + 3 * scale), seg(t, D, 0.55, 0.18, easeOutCubic), accent, scale);

    const nP = seg(t, D, 0.18, 0.45, easeOutExpo);
    const shown = lerp(0, cap, nP);
    const numY = h * 0.38 + drift(t, 3 * scale, 0.6);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 72 * scale);
    ctx.fillStyle = accent;
    drawMotionBlurText(ctx, formatNumber(shown, '', '', 0), w * 0.50, numY, nP, accent, 16 * scale);
    ctx.fillText(formatNumber(shown, '', '', 0), w * 0.50, numY);
    setFont(ctx, 800, 20 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('GWh ANNUAL OUTPUT', w * 0.50, numY + 36 * scale);
    ctx.restore();

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.9, 0.88, 1);
      drawPill(ctx, `CELL LINE AT ${formatNumber(cap, '', '', 0)} GWh — STACKING AT SCALE`, w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const CloudCapexDepreciationCliff = {
  id: 'cloud-capex-depreciation-cliff',
  name: 'CapEx Depreciation Cliff',
  icon: '⏰',
  category: 'Tech & Semiconductors',
  duration: 6,
  defaults: { serverLife: 5, chipObsolescence: 2, accent: '#ef4444' },
  fields: [
    { key: 'serverLife', label: 'Server Depreciation (years)', type: 'number' },
    { key: 'chipObsolescence', label: 'Chip Obsolescence (years)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'DEPRECIATION MISMATCH — THE CLIFF', accent, scale, t, D, 'center');

    const server = Math.max(Number(p.serverLife || 5), 0.5);
    const chip = Math.max(Number(p.chipObsolescence || 2), 0.1);
    const x0 = w * 0.10, x1 = w * 0.88;
    const plateauY = h * 0.40;
    const groundY = h * 0.74;
    const maxYr = Math.max(server, chip) * 1.08;
    const xAt = yr => x0 + (yr / maxYr) * (x1 - x0);
    const cliffX = xAt(Math.min(chip, server * 0.92));
    const acctX = xAt(server);

    const landP = seg(t, D, 0.10, 0.28, easeOutQuart);
    ctx.save();
    ctx.globalAlpha = landP;
    ctx.beginPath();
    ctx.moveTo(x0, plateauY);
    ctx.lineTo(cliffX, plateauY);
    ctx.lineTo(cliffX + 42 * scale, groundY);
    ctx.lineTo(x1, groundY + drift(t, 2 * scale, 0.8));
    ctx.lineTo(x1, h);
    ctx.lineTo(x0, h);
    ctx.closePath();
    ctx.fillStyle = withAlpha(accent, 0.07);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x0, plateauY);
    ctx.lineTo(cliffX, plateauY);
    ctx.lineTo(cliffX + 42 * scale, groundY);
    ctx.lineTo(x1, groundY);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4 * scale;
    ctx.lineJoin = 'round';
    ctx.stroke();

    const shimmer = ctx.createLinearGradient(cliffX, plateauY, cliffX + 50 * scale, groundY);
    shimmer.addColorStop(0, withAlpha('#fca5a5', 0.0));
    shimmer.addColorStop(0.5, withAlpha('#fca5a5', 0.18 * pulse(t, 1.4, 0.4, 1)));
    shimmer.addColorStop(1, withAlpha('#fca5a5', 0.0));
    ctx.strokeStyle = shimmer;
    ctx.lineWidth = 10 * scale;
    ctx.beginPath();
    ctx.moveTo(cliffX, plateauY);
    ctx.lineTo(cliffX + 42 * scale, groundY);
    ctx.stroke();

    ctx.setLineDash([7 * scale, 6 * scale]);
    ctx.lineDashOffset = -t * 18 * scale;
    ctx.beginPath();
    ctx.moveTo(x0, plateauY);
    ctx.lineTo(acctX, plateauY);
    ctx.lineTo(acctX, groundY);
    ctx.strokeStyle = withAlpha('#38bdf8', 0.7);
    ctx.lineWidth = 2.5 * scale;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = landP;
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5 * scale;
    ctx.beginPath();
    ctx.moveTo(x0, groundY + 8 * scale);
    ctx.lineTo(x1, groundY + 8 * scale);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    setFont(ctx, 700, 13 * scale);
    ctx.fillStyle = '#64748b';
    const ticks = Math.max(2, Math.round(server));
    for (let i = 0; i <= ticks; i++) {
      const yr = (server / ticks) * i;
      const x = xAt(yr);
      ctx.beginPath();
      ctx.moveTo(x, groundY + 4 * scale);
      ctx.lineTo(x, groundY + 14 * scale);
      ctx.stroke();
      ctx.fillText(`${yr % 1 ? yr.toFixed(1) : yr}y`, x, groundY + 16 * scale);
    }
    ctx.restore();

    const lP = seg(t, D, 0.28, 0.16, easeOutCubic);
    if (lP > 0) {
      ctx.save();
      ctx.globalAlpha = lP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      setFont(ctx, 900, 14 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(`CHIP LIFE  ${formatNumber(chip, '', '', chip % 1 ? 1 : 0)} YR`, cliffX, plateauY - 18 * scale);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`ACCOUNTING  ${formatNumber(server, '', '', server % 1 ? 1 : 0)} YR`, acctX, plateauY - 18 * scale);
      ctx.restore();
    }

    const travel = seg(t, D, 0.22, 0.48, easeInCubic);
    const gpuW = 42 * scale, gpuH = 26 * scale;
    let gx, gy, rot;
    if (travel < 0.48) {
      const u = travel / 0.48;
      gx = lerp(x0 + 24 * scale, cliffX - 8 * scale, u);
      gy = plateauY - gpuH * 0.55;
      rot = 0;
    } else {
      const u = (travel - 0.48) / 0.52;
      const fall = easeInCubic(u);
      gx = lerp(cliffX, cliffX + 70 * scale, u);
      gy = lerp(plateauY - gpuH * 0.55, groundY - gpuH * 0.55, fall);
      rot = u * 2.6;
      if (u > 0.92) {
        gy = groundY - gpuH * 0.55 + Math.abs(Math.sin(t * 6)) * 1.6 * scale;
        rot = 0.45 + drift(t, 0.06, 0.5);
      }
    }
    const gP = seg(t, D, 0.18, 0.12, easeOutBack);
    if (gP > 0 && travel > 0) {
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(rot);
      ctx.globalAlpha = gP;
      roundRect(ctx, -gpuW / 2, -gpuH / 2, gpuW, gpuH, 4 * scale);
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      roundRect(ctx, -10 * scale, -10 * scale, 20 * scale, 20 * scale, 3 * scale);
      ctx.fillStyle = withAlpha(accent, 0.45 + 0.2 * pulse(t, 2));
      ctx.fill();
      ctx.restore();
    }
    if (travel > 0.48) {
      drawImpactRing(ctx, cliffX + 70 * scale, groundY - 8 * scale, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.8, 0.88, 1);
      drawPill(ctx, `CHIPS OBSOLETE IN ${chip} YRS BUT DEPRECIATED OVER ${server} YRS`, w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const RareEarthRefiningMonopoly = {
  id: 'rare-earth-refining-monopoly',
  name: 'Rare Earth Refining Monopoly',
  icon: '⛏️',
  category: 'Tech & Semiconductors',
  duration: 6,
  defaults: { refinedPct: 92, accent: '#ef4444' },
  fields: [
    { key: 'refinedPct', label: 'Single-Nation Refining %', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'RARE EARTH — REFINING CHOKEPOINT', accent, scale, t, D, 'center');

    const pct = clamp(Number(p.refinedPct || 92), 1, 99.5);
    const cx = w * 0.42, cy = h * 0.52 + drift(t, 3 * scale, 0.5);
    const R = Math.min(w, h) * 0.22;
    const globeP = seg(t, D, 0.08, 0.22, easeOutCubic);

    if (globeP > 0) {
      ctx.save();
      ctx.globalAlpha = globeP;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      const sea = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.2, R * 0.1, cx, cy, R);
      sea.addColorStop(0, 'rgba(30,64,90,0.55)');
      sea.addColorStop(1, 'rgba(8,20,36,0.9)');
      ctx.fillStyle = sea;
      ctx.fill();
      ctx.strokeStyle = withAlpha('#94a3b8', 0.45);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();
      ctx.strokeStyle = withAlpha('#ffffff', 0.14);
      ctx.lineWidth = 1 * scale;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy + i * R * 0.28, R * Math.max(0.15, Math.cos(i * 0.38)), R * 0.20, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI + t * 0.12;
        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.abs(Math.sin(a)) * R, R, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      ctx.restore();
    }

    const sweep = (pct / 100) * Math.PI * 2;
    const startA = -Math.PI / 2;
    const midA = startA + sweep / 2;
    const pieP = seg(t, D, 0.18, 0.28, easeOutCubic);
    const explode = seg(t, D, 0.38, 0.22, easeOutBack);
    const ox = Math.cos(midA) * 26 * scale * explode;
    const oy = Math.sin(midA) * 26 * scale * explode;
    const sliceR = R * pulse(t, 0.85, 1, 1.035);

    if (pieP > 0) {
      ctx.save();
      ctx.globalAlpha = pieP;
      const remain = Math.PI * 2 - sweep;
      let a0 = startA + sweep;
      for (let i = 0; i < 3; i++) {
        const a1 = a0 + remain / 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, R * 0.97, a0 + 0.03, a1 - 0.03);
        ctx.closePath();
        ctx.fillStyle = 'rgba(148,163,184,0.22)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(226,232,240,0.18)';
        ctx.lineWidth = 1 * scale;
        ctx.stroke();
        a0 = a1;
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 11 * scale);
      ctx.fillStyle = '#94a3b8';
      const rowA = startA + sweep + remain / 2;
      ctx.fillText('ROW', cx + Math.cos(rowA) * R * 0.72, cy + Math.sin(rowA) * R * 0.72);
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = pieP;
      ctx.beginPath();
      ctx.moveTo(cx + ox, cy + oy);
      ctx.arc(cx + ox, cy + oy, sliceR, startA, startA + sweep * pieP);
      ctx.closePath();
      ctx.fillStyle = withAlpha(accent, 0.72);
      ctx.shadowColor = accent;
      ctx.shadowBlur = 22 * scale * pulse(t, 1.15, 0.55, 1);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = withAlpha('#fecaca', 0.7);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.restore();

      if (explode > 0.4) {
        drawImpactRing(ctx, cx + ox, cy + oy, seg(t, D, 0.40, 0.18, easeOutCubic), accent, scale);
        const lx = cx + ox + Math.cos(midA) * sliceR * 0.55;
        const ly = cy + oy + Math.sin(midA) * sliceR * 0.55;
        const s = 26 * scale * pulse(t, 1.1, 0.94, 1.08);
        ctx.save();
        ctx.globalAlpha = explode;
        ctx.strokeStyle = '#ffffff';
        ctx.fillStyle = '#ffffff';
        ctx.lineWidth = Math.max(2, s * 0.12);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(lx, ly - s * 0.18, s * 0.26, Math.PI, 0, false);
        ctx.stroke();
        roundRect(ctx, lx - s * 0.30, ly - s * 0.10, s * 0.60, s * 0.52, s * 0.08);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(lx, ly + s * 0.08, s * 0.07, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(lx - s * 0.035, ly + s * 0.10, s * 0.07, s * 0.16);
        ctx.restore();
      }
    }

    const nP = seg(t, D, 0.32, 0.32, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 64 * scale);
    ctx.fillStyle = accent;
    const pctTxt = `${Math.round(lerp(0, pct, nP))}%`;
    ctx.fillText(pctTxt, w * 0.68, cy - 8 * scale);
    setFont(ctx, 700, 16 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('REFINED IN ONE NATION', w * 0.68, cy + 38 * scale);
    ctx.restore();

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.85, 0.88, 1);
      drawPill(ctx, 'REFINING CHOKEPOINT — SINGLE-NATION LOCK', w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const QuantumQubitCoherenceTime = {
  id: 'quantum-qubit-coherence-time',
  name: 'Quantum Coherence Time',
  icon: '🧊',
  category: 'Tech & Semiconductors',
  duration: 5,
  defaults: { temp: 0.015, coherence: 100, accent: '#a78bfa' },
  fields: [
    { key: 'temp', label: 'Temperature (Kelvin)', type: 'number' },
    { key: 'coherence', label: 'Coherence (μs)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'QUANTUM COMPUTING — COHERENCE LIMIT', accent, scale, t, D, 'center');

    const temp = Number(p.temp || 0.015);
    const coh = Number(p.coherence || 100);
    const cx = w / 2, cy = h * 0.50 + drift(t, 3 * scale, 0.45);
    const R = Math.min(w, h) * 0.175;
    const sphP = seg(t, D, 0.08, 0.2, easeOutQuart);
    const decay = 1 - easeInCubic(seg(t, D, 0.22, 0.62));

    if (sphP > 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(slamScale(sphP), slamScale(sphP));
      ctx.globalAlpha = sphP;

      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(0, 0, R + (16 + i * 14) * scale + drift(t, 3 * scale, 1.05, i), 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha('#7dd3fc', 0.12 + 0.10 * pulse(t, 0.7, 0.4, 1));
        ctx.lineWidth = 1.5 * scale;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha(accent, 0.85);
      ctx.lineWidth = 2.4 * scale;
      ctx.stroke();
      ctx.fillStyle = withAlpha(accent, 0.06);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(0, 0, R, R * 0.28, 0, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha('#e2e8f0', 0.28);
      ctx.lineWidth = 1.2 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, R * 0.28, R, 0, 0, Math.PI * 2);
      ctx.stroke();

      const phi = t * 2.55;
      const wob = (1 - decay) * 0.38 * Math.sin(t * 22);
      const theta = 0.72 + wob;
      const len = R * 0.84 * (0.18 + 0.82 * decay);
      const vx = Math.sin(theta) * Math.cos(phi) * len;
      const vy = -Math.cos(theta) * len * 0.82 + Math.sin(theta) * Math.sin(phi) * len * 0.32;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(vx, vy);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3 * scale;
      ctx.lineCap = 'round';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(vx, vy, 6 * scale * (0.5 + 0.5 * decay), 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, 4 * scale, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    const nSnow = Math.floor(lerp(6, 48, 1 - decay));
    ctx.save();
    for (let i = 0; i < nSnow; i++) {
      const ang = i * 2.399 + t * 0.2;
      const rr = ((i * 53.1 + t * 55) % (R * 1.7));
      const px = cx + Math.cos(ang) * rr;
      const py = cy + Math.sin(ang) * rr * 0.82;
      ctx.globalAlpha = 0.12 + 0.4 * (1 - decay);
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(px, py, 2.2 * scale, 2.2 * scale);
    }
    ctx.restore();

    const nP = seg(t, D, 0.14, 0.32, easeOutExpo);
    const fade = 1 - 0.55 * seg(t, D, 0.72, 0.2, easeInCubic);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.globalAlpha = sphP;
    setFont(ctx, 900, 28 * scale);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillText(`${(temp * nP).toFixed(3)} K`, cx - R - 90 * scale, cy);
    setFont(ctx, 700, 12 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('CRYO TEMP', cx - R - 90 * scale, cy + 22 * scale);

    ctx.globalAlpha = fade;
    setFont(ctx, 900, 36 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`${Math.round(lerp(0, coh, nP))} μs`, cx + R + 100 * scale, cy);
    setFont(ctx, 700, 12 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('COHERENCE', cx + R + 100 * scale, cy + 22 * scale);
    ctx.restore();

    const vP = seg(t, D, 0.70, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.8, 0.88, 1);
      drawImpactRing(ctx, cx, cy, seg(t, D, 0.70, 0.18, easeOutCubic), accent, scale);
      drawPill(ctx, 'DECOHERENCE IS THE CLOCK — THE VECTOR DIES', w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

export const TelecomSubseaCapacity = {
  id: 'telecom-subsea-capacity-terabits',
  name: 'Subsea Cable Capacity',
  icon: '🌊',
  category: 'Tech & Semiconductors',
  duration: 5,
  defaults: { startTbps: 2, endTbps: 400, accent: '#38bdf8' },
  fields: [
    { key: 'startTbps', label: '2005 Capacity (Tbps)', type: 'number' },
    { key: 'endTbps', label: '2025 Capacity (Tbps)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, 'SUBSEA CABLES — TERABITS TO PETABITS', accent, scale, t, D, 'center');

    const startTbps = Number(p.startTbps || 2);
    const endTbps = Number(p.endTbps || 400);
    const seaTop = h * 0.28;

    const sea = ctx.createLinearGradient(0, seaTop, 0, h);
    sea.addColorStop(0, 'rgba(14, 80, 120, 0.18)');
    sea.addColorStop(0.45, 'rgba(8, 40, 72, 0.42)');
    sea.addColorStop(1, 'rgba(2, 10, 24, 0.78)');
    ctx.fillStyle = sea;
    ctx.fillRect(0, seaTop, w, h - seaTop);

    ctx.save();
    ctx.beginPath();
    for (let x = 0; x <= w; x += 6 * scale) {
      const y = seaTop + Math.sin(x * 0.018 + t * 1.5) * 3.5 * scale;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = withAlpha('#7dd3fc', 0.35);
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = withAlpha('#64748b', 0.35);
    ctx.fillStyle = '#64748b';
    ctx.lineWidth = 1 * scale;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 600, 11 * scale);
    [[h * 0.48, '1,000 m'], [h * 0.68, '4,000 m']].forEach(([y, lab]) => {
      ctx.setLineDash([4 * scale, 5 * scale]);
      ctx.beginPath();
      ctx.moveTo(w * 0.90, y);
      ctx.lineTo(w * 0.97, y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillText(lab, w * 0.90, y - 10 * scale);
    });
    ctx.restore();

    const p0 = { x: w * 0.12, y: h * 0.40 };
    const p1 = { x: w * 0.50, y: h * 0.78 };
    const p2 = { x: w * 0.88, y: h * 0.38 };
    const qBez = (u) => {
      const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u;
      return { x: a * p0.x + b * p1.x + c * p2.x, y: a * p0.y + b * p1.y + c * p2.y };
    };
    const thickP = seg(t, D, 0.12, 0.48, easeInOutCubic);
    const startW = 2.4 * scale;
    const endW = lerp(startW, 15 * scale, thickP);

    const samples = 48;
    const left = [], right = [];
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const pt = qBez(u);
      const nxt = qBez(Math.min(1, u + 1 / samples));
      const dx = nxt.x - pt.x, dy = nxt.y - pt.y;
      const len = Math.hypot(dx, dy) || 1;
      const hw = lerp(startW, endW, u) / 2;
      left.push({ x: pt.x - dy / len * hw, y: pt.y + dx / len * hw });
      right.push({ x: pt.x + dy / len * hw, y: pt.y - dx / len * hw });
    }
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(left[0].x, left[0].y);
    left.forEach(pt => ctx.lineTo(pt.x, pt.y));
    for (let i = right.length - 1; i >= 0; i--) ctx.lineTo(right[i].x, right[i].y);
    ctx.closePath();
    ctx.fillStyle = withAlpha(accent, 0.85);
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();

    for (let i = 0; i < 6; i++) {
      const u = (t * 0.20 + i / 6) % 1;
      const pt = qBez(u);
      ctx.save();
      ctx.globalAlpha = 0.45 + 0.55 * Math.sin(u * Math.PI);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, (4 + pulse(t + i, 2, 0, 1.4)) * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 14 * scale;
      ctx.fill();
      ctx.restore();
    }

    const stP = seg(t, D, 0.10, 0.16, easeOutCubic);
    if (stP > 0) {
      ctx.save();
      ctx.globalAlpha = stP;
      [[p0, '2005', startTbps], [p2, '2025', endTbps]].forEach(([pt, year], i) => {
        roundRect(ctx, pt.x - 16 * scale, pt.y - 36 * scale, 32 * scale, 22 * scale, 3 * scale);
        ctx.fillStyle = 'rgba(15,23,42,0.9)';
        ctx.fill();
        ctx.strokeStyle = i === 1 ? accent : '#94a3b8';
        ctx.lineWidth = 1.5 * scale;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 900, 12 * scale);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText(year, pt.x, pt.y - 25 * scale);
      });
      ctx.restore();
    }

    const nP = seg(t, D, 0.20, 0.45, easeOutExpo);
    const shown = lerp(startTbps, endTbps, nP);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 42 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`${formatNumber(shown, '', '', shown >= 100 ? 0 : 1)} Tbps`, w * 0.50, h * 0.26);
    ctx.restore();
    drawImpactRing(ctx, p2.x, p2.y, seg(t, D, 0.62, 0.18, easeOutCubic), accent, scale);

    const vP = seg(t, D, 0.70, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.85, 0.88, 1);
      drawPill(ctx, `${startTbps} Tbps → ${endTbps} Tbps IN 20 YEARS`, w / 2, h * 0.92, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   16-20: NARRATIVE HOOKS & RHETORICAL TENSION
   ========================================================== */
export const InvestigativeQuestionPrompt = {
  id: 'investigative-question-prompt',
  name: 'Investigative Question Prompt',
  icon: '🔎',
  category: 'Narrative Hooks',
  duration: 5,
  defaults: { question: 'What happens when the Federal Reserve runs out of cash buffers?', accent: '#f59e0b' },
  fields: [
    { key: 'question', label: 'Question', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const panW = w * 0.78, panH = h * 0.58;
    const panX = (w - panW) / 2, panY = h * 0.20;
    const chromeP = seg(t, D, 0.06, 0.16, easeOutQuart);
    const barH = 38 * scale;

    ctx.save();
    popIn(ctx, chromeP, 36 * scale);
    ctx.translate(0, drift(t, 3 * scale, 0.5));
    roundRect(ctx, panX, panY, panW, panH, 12 * scale);
    ctx.fillStyle = 'rgba(8, 14, 26, 0.92)';
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.28);
    ctx.lineWidth = 1.8 * scale;
    ctx.stroke();

    roundRect(ctx, panX, panY, panW, barH, 12 * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fill();
    ctx.fillRect(panX, panY + barH - 12 * scale, panW, 12 * scale);

    const lights = ['#ef4444', '#f59e0b', '#22c55e'];
    lights.forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(panX + 22 * scale + i * 20 * scale, panY + barH / 2, 6 * scale, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.globalAlpha = chromeP * pulse(t, 0.6 + i * 0.15, 0.7, 1);
      ctx.fill();
      ctx.globalAlpha = chromeP;
    });

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 700, 14 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('root@investigation  —  bash', panX + 90 * scale, panY + barH / 2);

    ctx.save();
    roundRect(ctx, panX, panY + barH, panW, panH - barH, 0);
    ctx.clip();
    for (let y = panY + barH; y < panY + panH; y += 4 * scale) {
      ctx.fillStyle = 'rgba(255,255,255,0.028)';
      ctx.fillRect(panX, y, panW, 1.4 * scale);
    }
    const scanY = panY + barH + ((t * 42 * scale) % (panH - barH));
    const scan = ctx.createLinearGradient(0, scanY - 10 * scale, 0, scanY + 10 * scale);
    scan.addColorStop(0, 'rgba(34,197,94,0)');
    scan.addColorStop(0.5, 'rgba(34,197,94,0.06)');
    scan.addColorStop(1, 'rgba(34,197,94,0)');
    ctx.fillStyle = scan;
    ctx.fillRect(panX, scanY - 10 * scale, panW, 20 * scale);
    ctx.restore();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 700, 16 * scale);
    ctx.fillStyle = '#22c55e';
    ctx.fillText('> INVESTIGATION_MODE: ACTIVE', panX + 28 * scale, panY + barH + 32 * scale);

    const typeP = seg(t, D, 0.20, 0.50, easeInOutCubic);
    const qText = String(p.question || '');
    const charsVisible = Math.floor(qText.length * typeP);
    const visible = qText.substring(0, charsVisible);
    setFont(ctx, 800, 28 * scale);
    ctx.fillStyle = '#ffffff';
    const lines = wrapText(ctx, visible, panW - 80 * scale);
    const textX = panX + 28 * scale;
    const textY = panY + barH + 78 * scale;
    lines.forEach((ln, i) => ctx.fillText(ln, textX, textY + i * 40 * scale));

    const blinkOn = Math.floor(t * 2.4) % 2 === 0;
    if (blinkOn && chromeP > 0.5) {
      const last = lines[lines.length - 1] || '';
      const lw = ctx.measureText(last).width;
      const cxr = textX + lw + 6 * scale;
      const cyr = textY + Math.max(0, lines.length - 1) * 40 * scale - 22 * scale;
      ctx.fillStyle = accent;
      ctx.fillRect(cxr, cyr, 14 * scale, 28 * scale);
    }
    ctx.restore();

    const qSlam = seg(t, D, 0.72, 0.12, easeOutBack);
    if (qSlam > 0) {
      const qx = panX + panW - 70 * scale, qy = panY + panH - 64 * scale;
      ctx.save();
      ctx.translate(qx, qy);
      const s = slamScale(qSlam);
      ctx.scale(s, s);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 92 * scale);
      ctx.fillStyle = accent;
      drawMotionBlurText(ctx, '?', 0, 0, qSlam, accent, 22 * scale);
      ctx.fillText('?', 0, 0);
      ctx.restore();
      drawImpactRing(ctx, qx, qy, qSlam, accent, scale);
    }

    const cP = seg(t, D, 0.70, 0.18, easeOutCubic);
    if (cP > 0) drawGrowLine(ctx, w / 2, h * 0.88, w * 0.4, cP, accent, scale, 5);
  }
};

export const CounterIntuitiveTruth = {
  id: 'the-counter-intuitive-truth',
  name: 'Counter-Intuitive Truth',
  icon: '🔮',
  category: 'Narrative Hooks',
  duration: 6,
  defaults: { myth: 'Rate cuts will lower yields', truth: 'Rate cuts can SPIKE yields if inflation expectations unanchor', accent: '#38bdf8' },
  fields: [
    { key: 'myth', label: 'What Market Thinks', type: 'text' },
    { key: 'truth', label: 'What Data Shows', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2;

    const mP = seg(t, D, 0.1, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = mP;
    ctx.textAlign = 'center';
    setFont(ctx, 700, 20 * scale);
    ctx.fillStyle = '#64748b';
    ctx.fillText('WHAT THE MARKET THINKS:', cx, h * 0.28);
    setFont(ctx, 800, 28 * scale);
    ctx.fillText(p.myth || '', cx, h * 0.35);
    ctx.restore();

    // Shatter effect
    const sP = seg(t, D, 0.4, 0.2, easeOutCubic);
    if (sP > 0 && sP < 1) {
      ctx.save();
      ctx.globalAlpha = 1 - sP;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2 * scale;
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.48);
        ctx.lineTo(cx + Math.cos(ang) * 100 * scale * sP, h * 0.48 + Math.sin(ang) * 60 * scale * sP);
        ctx.stroke();
      }
      ctx.restore();
    }

    const tP = seg(t, D, 0.5, 0.25, easeOutBack);
    if (tP > 0) {
      ctx.save();
      ctx.globalAlpha = tP;
      ctx.textAlign = 'center';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('WHAT THE DATA ACTUALLY SHOWS:', cx, h * 0.55);
      setFont(ctx, 800, 26 * scale);
      ctx.fillStyle = '#ffffff';
      const lines = wrapText(ctx, p.truth || '', w * 0.65);
      lines.forEach((ln, i) => ctx.fillText(ln, cx, h * 0.63 + i * 36 * scale));
      ctx.restore();
    }
  }
};

export const BottomLineSummary = {
  id: 'the-bottom-line-summary',
  name: 'Bottom Line Summary',
  icon: '📝',
  category: 'Narrative Hooks',
  duration: 5,
  defaults: { summary: 'The Treasury market is no longer self-sustaining. The Fed is the buyer of last resort.', accent: '#f59e0b' },
  fields: [
    { key: 'summary', label: 'Summary (2 sentences)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2;
    const cardW = w * 0.68, cardH = h * 0.40;
    const cardX = cx - cardW / 2;
    const cardY = h * 0.30 + drift(t, 6 * scale, 0.65);
    const slideP = seg(t, D, 0.08, 0.22, easeOutQuart);

    ctx.save();
    popIn(ctx, slideP, 72 * scale);
    drawPanel(ctx, cardX, cardY, cardW, cardH, 14, scale);
    ctx.save();
    roundRect(ctx, cardX, cardY, cardW, cardH, 14 * scale);
    ctx.clip();
    drawSheen(ctx, cardX, cardY, cardW, cardH, t, 0.32);
    ctx.restore();

    const stampP = seg(t, D, 0.22, 0.16, easeOutBack);
    const titleY = cardY + 48 * scale;
    if (stampP > 0) {
      ctx.save();
      ctx.translate(cx, titleY);
      const s = slamScale(stampP);
      ctx.scale(s, s);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 22 * scale);
      ctx.fillStyle = accent;
      drawMotionBlurText(ctx, 'THE BOTTOM LINE', 0, 0, stampP, accent, 14 * scale);
      ctx.fillText('THE BOTTOM LINE', 0, 0);
      ctx.restore();
    }

    setFont(ctx, 700, 24 * scale);
    const lines = wrapText(ctx, p.summary || '', cardW - 72 * scale);
    lines.forEach((ln, i) => {
      const lp = seg(t, D, 0.34 + i * 0.09, 0.12, easeOutCubic);
      if (lp <= 0) return;
      ctx.save();
      popIn(ctx, lp, 18 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 24 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(ln, cx, cardY + 96 * scale + i * 36 * scale);
      ctx.restore();
    });

    const uP = seg(t, D, 0.62, 0.18, easeOutCubic);
    drawGrowLine(ctx, cx, cardY + cardH - 36 * scale, cardW * 0.46, uP, accent, scale, 4);
    ctx.restore();

    if (uP > 0) drawImpactRing(ctx, cx, cardY + 48 * scale, seg(t, D, 0.22, 0.2, easeOutCubic), accent, scale * 0.7);
  }
};

export const MythBustingRedStamp = {
  id: 'myth-busting-red-stamp',
  name: 'Myth Busting Stamp',
  icon: '🚫',
  category: 'Narrative Hooks',
  duration: 5,
  defaults: { myth: 'The Fed can always print its way out of debt', accent: '#ef4444' },
  fields: [
    { key: 'myth', label: 'Myth Statement', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2;
    const cy = h * 0.48 + drift(t, 3 * scale, 0.45);
    const cardW = w * 0.72, cardH = h * 0.36;
    const cardX = cx - cardW / 2;
    const cardY = cy - cardH / 2;

    const slideP = seg(t, D, 0.08, 0.22, easeOutQuart);
    ctx.save();
    popIn(ctx, slideP, 48 * scale);
    drawPanel(ctx, cardX, cardY, cardW, cardH, 14, scale);
    ctx.save();
    roundRect(ctx, cardX, cardY, cardW, cardH, 14 * scale);
    ctx.clip();
    drawSheen(ctx, cardX, cardY, cardW, cardH, t, 0.3);
    ctx.restore();

    const tagP = seg(t, D, 0.14, 0.14, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = slideP * tagP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 14 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('THE MYTH', cx, cardY + 36 * scale);
    ctx.restore();
    drawGrowLine(ctx, cx, cardY + 46 * scale, 90 * scale, tagP, accent, scale, 3);

    setFont(ctx, 700, 28 * scale);
    const lines = wrapText(ctx, p.myth || '', cardW - 80 * scale);
    const lineH = 38 * scale;
    const textTop = cy - ((lines.length - 1) * lineH) / 2 + 8 * scale;
    lines.forEach((ln, i) => {
      const lp = seg(t, D, 0.20 + i * 0.07, 0.14, easeOutCubic);
      if (lp <= 0) return;
      ctx.save();
      popIn(ctx, lp, 16 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 28 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(ln, cx, textTop + i * lineH);
      ctx.restore();
    });

    const strikeP = seg(t, D, 0.50, 0.16, easeInCubic);
    if (strikeP > 0) {
      ctx.save();
      setFont(ctx, 700, 28 * scale);
      ctx.strokeStyle = withAlpha(accent, 0.85);
      ctx.lineWidth = 3 * scale;
      ctx.lineCap = 'round';
      lines.forEach((ln, i) => {
        const tw = ctx.measureText(ln).width || cardW * 0.5;
        ctx.beginPath();
        ctx.moveTo(cx - tw / 2, textTop + i * lineH);
        ctx.lineTo(cx - tw / 2 + tw * strikeP, textTop + i * lineH);
        ctx.stroke();
      });
      ctx.restore();
    }
    ctx.restore();

    const sP = seg(t, D, 0.48, 0.16, easeOutBack);
    if (sP > 0) {
      const sx = cx + 18 * scale, sy = cy + 12 * scale;
      const hold = 0.92 + 0.08 * pulse(t, 0.7, 0, 1);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(-0.22);
      ctx.scale(slamScale(sP) * hold, slamScale(sP) * hold);
      ctx.globalAlpha = Math.min(1, sP * 1.1) * 0.96;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 7 * scale;
      ctx.strokeRect(-132 * scale, -44 * scale, 264 * scale, 88 * scale);
      ctx.lineWidth = 3.2 * scale;
      ctx.strokeRect(-122 * scale, -34 * scale, 244 * scale, 68 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 42 * scale);
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 10 * scale * pulse(t, 0.9, 0.3, 1);
      drawMotionBlurText(ctx, 'REJECTED', 0, 2 * scale, sP, accent, 18 * scale);
      ctx.fillText('REJECTED', 0, 2 * scale);
      ctx.shadowBlur = 0;
      ctx.restore();
      drawImpactRing(ctx, sx, sy, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
    }
  }
};

export const SilentRiskWarning = {
  id: 'the-silent-risk-warning',
  name: 'Silent Risk Warning',
  icon: '🔇',
  category: 'Narrative Hooks',
  duration: 5,
  defaults: { risk: '$1.4 Trillion in unhedged EM dollar debt matures in 2025 with no refinancing market.', accent: '#f59e0b' },
  fields: [
    { key: 'risk', label: 'Hidden Risk', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2, cy = h * 0.38;

    ctx.save();
    const vig = ctx.createRadialGradient(cx, cy, h * 0.12, cx, cy, h * 0.78);
    const vA = pulse(t, 0.22, 0.32, 0.58);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, `rgba(0,0,0,${vA})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    const bright = seg(t, D, 0.08, 0.55, easeOutCubic);
    const ts = 58 * scale * pulse(t, 0.38, 0.97, 1.05);
    ctx.save();
    ctx.globalAlpha = 0.25 + 0.75 * bright;
    ctx.translate(cx, cy + drift(t, 2.5 * scale, 0.4));
    ctx.beginPath();
    ctx.moveTo(0, -ts);
    ctx.lineTo(ts * 0.92, ts * 0.72);
    ctx.lineTo(-ts * 0.92, ts * 0.72);
    ctx.closePath();
    ctx.fillStyle = withAlpha(accent, 0.05 + 0.08 * pulse(t, 0.5));
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.35 + 0.55 * bright);
    ctx.lineWidth = 3 * scale;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.fillStyle = withAlpha('#ffffff', 0.35 + 0.6 * bright);
    roundRect(ctx, -3 * scale, -ts * 0.28, 6 * scale, ts * 0.42, 2 * scale);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, ts * 0.38, 3.6 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const txtP = seg(t, D, 0.46, 0.28, easeOutCubic);
    if (txtP > 0) {
      ctx.save();
      popIn(ctx, txtP, 16 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 13 * scale);
      ctx.fillStyle = withAlpha(accent, 0.8);
      ctx.fillText('UNPRICED', cx, h * 0.58);
      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = '#e2e8f0';
      const lines = wrapText(ctx, p.risk || '', w * 0.62);
      lines.forEach((ln, i) => ctx.fillText(ln, cx, h * 0.64 + i * 30 * scale));
      ctx.restore();
    }

    const vP = seg(t, D, 0.70, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP * pulse(t, 0.55, 0.86, 1);
      drawPill(ctx, 'THE RISK NOBODY IS PRICING IN', cx, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.14), color: accent,
        weight: 900, padX: 20 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};
