/* ============================================
   kinetic-typography.js — Suite E1 (20 templates)
   Kinetic Typography & Editorial Text Graphics
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawGrowLine, drawSheen,
  drawMotionBlurText, easeInCubic, easeOutQuart
} from '../engine/renderer.js';

/* ==========================================================
   1. KINETIC STATEMENT SLAM
   ========================================================== */
export const KineticStatementSlam = {
  id: 'kinetic-statement-slam',
  name: 'Kinetic Statement Slam',
  icon: '💥',
  category: 'Kinetic Typography',
  duration: 5,
  defaults: {
    words: 'LIQUIDITY\nDOES NOT FLOW.\nIT EVAPORATES.',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'words', label: 'Statement Lines (one per line)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const lines = parseLines(p.words).slice(0, 4);
    const cx = w / 2;
    const startY = h * 0.35;
    const lineH = h * 0.14;

    lines.forEach((line, i) => {
      const delay = 0.08 + i * 0.18;
      const sP = seg(t, D, delay, 0.15, easeOutBack);
      if (sP <= 0) return;

      const y = startY + i * lineH;
      const fontSize = clamp(52 * scale * (1.2 - i * 0.1), 28 * scale, 64 * scale);

      ctx.save();
      ctx.globalAlpha = sP;

      // Motion blur effect (ghost copies)
      if (sP < 0.8) {
        const blurOffset = (1 - sP) * 30 * scale;
        ctx.globalAlpha = 0.2;
        setFont(ctx, 900, fontSize);
        ctx.fillStyle = accent;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(line, cx, y - blurOffset);
        ctx.globalAlpha = sP;
      }

      setFont(ctx, 900, fontSize);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = accent;
      ctx.shadowBlur = sP > 0.9 ? 20 * scale : 0;
      ctx.fillText(line, cx, y);
      ctx.shadowBlur = 0;

      // Underline glow on final word
      if (i === lines.length - 1 && sP > 0.85) {
        const uP = seg(t, D, delay + 0.12, 0.15, easeOutCubic);
        const tw = ctx.measureText(line).width;
        ctx.fillStyle = accent;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 12 * scale * pulse(t, 1.1, 0.55, 1);
        roundRect(ctx, cx - (tw / 2) * uP, y + fontSize * 0.6, tw * uP, 5 * scale, 3 * scale);
        ctx.fill();
        ctx.shadowBlur = 0;
        drawImpactRing(ctx, cx, y, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
      }
      ctx.restore();
    });
  }
};

/* ==========================================================
   2. THESIS BREAKDOWN CARD
   ========================================================== */
export const ThesisBreakdownCard = {
  id: 'thesis-breakdown-card',
  name: 'Thesis Breakdown Card',
  icon: '🏛️',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    headline: 'THE DOLLAR SYSTEM IS FRAGILE',
    pillars: 'Reserve status declining\nDebt spiral accelerating\nGeopolitical fragmentation',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'headline', label: 'Main Thesis', type: 'text' },
    { key: 'pillars', label: 'Supporting Pillars (3 lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const portrait = h > w * 1.15;
    const cx = w / 2;
    const headline = truncate(p.headline || 'THESIS', 40);
    const pillars = parseLines(p.pillars).slice(0, 3);

    const hP = seg(t, D, 0.06, 0.18, easeOutBack);
    const headY = h * (portrait ? 0.15 : 0.18) + drift(t, 2 * scale, 0.5);
    let headFs = portrait ? 28 * scale : 38 * scale;
    setFont(ctx, 900, headFs);
    while (ctx.measureText(headline).width > w * 0.84 && headFs > 16 * scale) {
      headFs -= 2 * scale;
      setFont(ctx, 900, headFs);
    }
    if (hP > 0) {
      ctx.save();
      ctx.translate(cx, headY);
      ctx.scale(slamScale(hP), slamScale(hP));
      ctx.globalAlpha = hP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, headFs);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 14 * scale * pulse(t, 0.7, 0.4, 1);
      drawMotionBlurText(ctx, headline, 0, 0, hP, accent, (1 - hP) * 28 * scale);
      ctx.fillText(headline, 0, 0);
      ctx.restore();
      setFont(ctx, 900, headFs);
      drawGrowLine(ctx, cx, headY + headFs * 0.72, ctx.measureText(headline).width, hP, accent, scale, 4);
    }

    const cardW = w * (portrait ? 0.86 : 0.62);
    const cardH = h * (portrait ? 0.135 : 0.125);
    const stackTop = h * (portrait ? 0.28 : 0.32);
    const gap = h * (portrait ? 0.155 : 0.148);
    const lastY = stackTop + Math.max(0, pillars.length - 1) * gap + cardH;

    const stemP = seg(t, D, 0.20, 0.22, easeOutCubic);
    if (stemP > 0 && pillars.length) {
      ctx.save();
      ctx.strokeStyle = withAlpha(accent, 0.28);
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(cx, headY + headFs);
      ctx.lineTo(cx, lerp(headY + headFs, lastY, stemP));
      ctx.stroke();
      ctx.restore();
    }

    pillars.forEach((pillar, i) => {
      const delay = 0.22 + i * 0.12;
      const pP = seg(t, D, delay, 0.20, easeOutBack);
      if (pP <= 0) return;
      const y = stackTop + i * gap + drift(t, 1.5 * scale, 0.7, i);
      const x = cx - cardW / 2;
      const isLast = i === pillars.length - 1;

      ctx.save();
      popIn(ctx, pP, 26 * scale);
      roundRect(ctx, x, y, cardW, cardH, 10 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, isLast ? 0.55 * pulse(t, 1.1, 0.7, 1) : 0.32);
      ctx.lineWidth = 2 * scale;
      if (isLast) {
        ctx.shadowColor = accent;
        ctx.shadowBlur = 10 * scale * pulse(t, 0.9, 0.5, 1);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
      if (isLast) {
        ctx.save();
        roundRect(ctx, x, y, cardW, cardH, 10 * scale);
        ctx.clip();
        drawSheen(ctx, x, y, cardW, cardH, t, 0.4);
        ctx.restore();
      }

      const bx = x + 34 * scale, by = y + cardH / 2;
      ctx.beginPath();
      ctx.arc(bx, by, 16 * scale * (isLast ? pulse(t, 1.15, 0.94, 1.08) : 1), 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 15 * scale);
      ctx.fillStyle = '#0f172a';
      ctx.fillText(String(i + 1), bx, by);

      ctx.textAlign = 'left';
      setFont(ctx, 800, portrait ? 16 * scale : 20 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(truncate(pillar, portrait ? 30 : 44), x + 60 * scale, by);
      ctx.restore();
    });

    const baseP = seg(t, D, 0.18, 0.16, easeOutCubic);
    if (baseP > 0) {
      ctx.save();
      ctx.globalAlpha = baseP;
      roundRect(ctx, cx - cardW / 2, h * 0.90, cardW, 8 * scale, 4 * scale);
      ctx.fillStyle = withAlpha(accent, 0.28 * pulse(t, 0.6, 0.7, 1));
      ctx.fill();
      ctx.restore();
    }

    drawImpactRing(ctx, cx, headY, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   3. EDITORIAL DEFINITION CARD
   ========================================================== */
export const EditorialDefinitionCard = {
  id: 'editorial-definition-card',
  name: 'Editorial Definition Card',
  icon: '📖',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    term: 'Negative Convexity',
    pronunciation: '/ˈneɡ.ə.tɪv kɒnˈvek.sɪ.ti/',
    definition: 'A bond pricing property where duration decreases as yields fall, causing price appreciation to decelerate.',
    example: 'Mortgage-backed securities exhibit negative convexity when refinancing accelerates.',
    accent: '#a78bfa'
  },
  fields: [
    { key: 'term', label: 'Term', type: 'text' },
    { key: 'pronunciation', label: 'Pronunciation', type: 'text' },
    { key: 'definition', label: 'Formal Definition', type: 'textarea' },
    { key: 'example', label: 'Practical Example', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cardW = w * 0.72, cardH = h * 0.62;
    const cx = w / 2, cy = h * 0.52;
    const x = cx - cardW / 2, y = cy - cardH / 2 + drift(t, 2 * scale, 0.5);
    const cP = seg(t, D, 0.06, 0.20, easeOutCubic);

    ctx.save();
    popIn(ctx, cP, 22 * scale);
    roundRect(ctx, x, y, cardW, cardH, 14 * scale);
    ctx.fillStyle = 'rgba(15,23,42,0.94)';
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.35);
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, x, y, cardW, cardH, 14 * scale);
    ctx.clip();
    drawSheen(ctx, x, y, cardW, cardH, t, 0.28);
    ctx.fillStyle = withAlpha(accent, 0.12);
    ctx.fillRect(x, y, 10 * scale, cardH);
    ctx.restore();

    const tP = seg(t, D, 0.14, 0.18, easeOutBack);
    if (tP > 0) {
      ctx.save();
      ctx.globalAlpha = tP;
      ctx.translate(x + 36 * scale, y + 58 * scale);
      ctx.scale(slamScale(tP), slamScale(tP));
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 36 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(p.term || 'TERM', 0, 0);
      ctx.restore();
      setFont(ctx, 400, 16 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.textAlign = 'left';
      ctx.fillText(p.pronunciation || '', x + 36 * scale, y + 88 * scale);
      drawGrowLine(ctx, x + 90 * scale, y + 98 * scale, 120 * scale, tP, accent, scale, 3);
    }

    const dP = seg(t, D, 0.32, 0.28, easeOutCubic);
    if (dP > 0) {
      ctx.save();
      ctx.globalAlpha = dP;
      ctx.textAlign = 'left';
      setFont(ctx, 600, 19 * scale);
      ctx.fillStyle = '#e2e8f0';
      wrapTextHelper(ctx, p.definition || '', cardW - 80 * scale).forEach((ln, i) => {
        ctx.fillText(ln, x + 36 * scale, y + 140 * scale + i * 28 * scale);
      });
      ctx.restore();
    }

    const eP = seg(t, D, 0.55, 0.18, easeOutCubic);
    if (eP > 0) {
      ctx.save();
      ctx.globalAlpha = eP;
      const exY = y + cardH - 78 * scale;
      roundRect(ctx, x + 24 * scale, exY, cardW - 48 * scale, 54 * scale, 8 * scale);
      ctx.fillStyle = withAlpha(accent, 0.12);
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 16 * scale);
      ctx.fillStyle = accent;
      const exLines = wrapTextHelper(ctx, 'EXAMPLE: ' + (p.example || ''), cardW - 80 * scale);
      exLines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, x + 40 * scale, exY + 20 * scale + i * 20 * scale));
      ctx.restore();
    }
    ctx.restore();
  }
};

/* ==========================================================
   4. QUOTE ATTRIBUTION SPOTLIGHT
   ========================================================== */
export const QuoteAttributionSpotlight = {
  id: 'quote-attribution-spotlight',
  name: 'Quote Attribution Spotlight',
  icon: '🎙️',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    quote: 'The most dangerous phrase in finance is: This time it\'s different.',
    speaker: 'Sir John Templeton',
    role: 'Legendary Investor',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'quote', label: 'Quote Text', type: 'textarea' },
    { key: 'speaker', label: 'Speaker Name', type: 'text' },
    { key: 'role', label: 'Role / Institution', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2, cy = h * 0.42;
    const spotP = seg(t, D, 0.06, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = spotP * pulse(t, 0.55, 0.7, 1);
    const spot = ctx.createRadialGradient(cx, h * 0.18, 10 * scale, cx, cy, h * 0.42);
    spot.addColorStop(0, withAlpha(accent, 0.18));
    spot.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    const qP = seg(t, D, 0.08, 0.18, easeOutBack);
    const drawMark = (x, y, ch) => {
      ctx.save();
      ctx.globalAlpha = qP * pulse(t, 0.8, 0.7, 1);
      ctx.translate(x, y);
      ctx.scale(slamScale(qP), slamScale(qP));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 110 * scale);
      ctx.fillStyle = withAlpha(accent, 0.55);
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    };
    drawMark(cx - w * 0.28, cy - h * 0.14, '\u201C');
    drawMark(cx + w * 0.28, cy + h * 0.16, '\u201D');

    const typeP = seg(t, D, 0.16, 0.42, easeOutCubic);
    const quoteText = p.quote || '';
    const visibleQuote = quoteText.substring(0, Math.floor(quoteText.length * typeP));
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 700, 28 * scale);
    ctx.fillStyle = '#ffffff';
    const qLines = wrapTextHelper(ctx, visibleQuote, w * 0.62);
    qLines.forEach((ln, i) => ctx.fillText(ln, cx, cy - 10 * scale + i * 38 * scale));
    if (typeP < 1 && Math.sin(t * 10) > 0) {
      const last = qLines[qLines.length - 1] || '';
      ctx.fillStyle = accent;
      ctx.fillRect(cx + ctx.measureText(last).width / 2 + 6 * scale, cy - 28 * scale + (qLines.length - 1) * 38 * scale, 3 * scale, 28 * scale);
    }
    ctx.restore();

    const aP = seg(t, D, 0.55, 0.18, easeOutBack);
    if (aP > 0) {
      const attY = h * 0.72;
      ctx.save();
      ctx.globalAlpha = aP;
      ctx.translate(cx, attY);
      ctx.scale(slamScale(aP), slamScale(aP));
      drawGrowLine(ctx, 0, -28 * scale, 90 * scale, aP, accent, scale, 3);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 26 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(p.speaker || 'SPEAKER', 0, 0);
      setFont(ctx, 600, 16 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(p.role || '', 0, 28 * scale);
      ctx.restore();
      drawImpactRing(ctx, cx, attY, aP, accent, scale);
    }
  }
};

/* ==========================================================
   5. CROSS EXAMINATION CONTRAST
   ========================================================== */
export const CrossExaminationContrast = {
  id: 'cross-examination-contrast',
  name: 'Cross Examination Contrast',
  icon: '⚖️',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    publicStatement: 'Our balance sheet remains rock solid and fully capitalized.',
    internalDoc: 'Internal memo: Prepare contingency funding for potential deposit flight exceeding 40%.',
    accent: '#ef4444'
  },
  fields: [
    { key: 'publicStatement', label: 'Public Statement', type: 'textarea' },
    { key: 'internalDoc', label: 'Internal Document', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const portrait = h > w * 1.15;
    const cx = w / 2;
    const cardW = portrait ? w * 0.86 : w * 0.40;
    const cardH = portrait ? h * 0.28 : h * 0.50;
    const leftX = portrait ? w * 0.07 : w * 0.06;
    const leftY = portrait ? h * 0.12 : h * 0.20;
    const rightX = portrait ? w * 0.07 : w * 0.54;
    const rightY = portrait ? h * 0.50 : h * 0.20;
    const vsY = portrait ? h * 0.445 : h * 0.45;

    const drawSide = (prog, x, y, color, label, body, delay) => {
      if (prog <= 0) return;
      ctx.save();
      popIn(ctx, prog, 18 * scale);
      roundRect(ctx, x, y, cardW, cardH, 12 * scale);
      ctx.fillStyle = withAlpha(color, 0.07);
      ctx.fill();
      ctx.strokeStyle = withAlpha(color, 0.7);
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, x, y, cardW, cardH, 12 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, cardW, cardH, t + delay, 0.32);
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, portrait ? 14 * scale : 16 * scale);
      ctx.fillStyle = color;
      ctx.fillText(label, x + cardW / 2, y + 26 * scale);

      ctx.textAlign = 'left';
      setFont(ctx, 600, portrait ? 15 * scale : 17 * scale);
      ctx.fillStyle = '#e2e8f0';
      wrapTextHelper(ctx, body, cardW - 36 * scale).forEach((ln, i) => {
        ctx.fillText(ln, x + 18 * scale, y + 56 * scale + i * 24 * scale);
      });
      ctx.restore();
    };

    const lP = seg(t, D, 0.08, 0.22, easeOutCubic);
    drawSide(lP, leftX, leftY + drift(t, 1.4 * scale, 0.6), '#22c55e', 'PUBLIC STATEMENT', p.publicStatement || '', 0);
    const rP = seg(t, D, 0.28, 0.22, easeOutCubic);
    drawSide(rP, rightX, rightY + drift(t, 1.4 * scale, 0.6, 1.2), accent, 'INTERNAL DOCUMENT', p.internalDoc || '', 0.4);

    const vP = seg(t, D, 0.42, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.translate(cx, vsY);
      ctx.scale(slamScale(vP), slamScale(vP));
      ctx.globalAlpha = vP;
      ctx.beginPath();
      ctx.arc(0, 0, 26 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15,23,42,0.92)';
      ctx.fill();
      ctx.strokeStyle = withAlpha('#ffffff', pulse(t, 1.1, 0.45, 1));
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 16 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('VS', 0, 0);
      ctx.restore();
    }

    const cP = seg(t, D, 0.52, 0.18, easeInOutCubic);
    if (cP > 0) {
      const hlH = 22 * scale;
      ctx.save();
      ctx.globalAlpha = cP * 0.45 * pulse(t, 1.0, 0.7, 1);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(leftX + 14 * scale, leftY + cardH * 0.52, (cardW - 28 * scale) * cP, hlH);
      ctx.fillRect(rightX + 14 * scale, rightY + cardH * 0.52, (cardW - 28 * scale) * cP, hlH);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = cP;
      ctx.strokeStyle = withAlpha('#facc15', 0.7);
      ctx.setLineDash([6 * scale, 6 * scale]);
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(leftX + cardW * 0.5, leftY + cardH * 0.52 + hlH / 2);
      ctx.lineTo(rightX + cardW * 0.5, rightY + cardH * 0.52 + hlH / 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    const verdictP = seg(t, D, 0.68, 0.16, easeOutBack);
    if (verdictP > 0) {
      ctx.save();
      ctx.globalAlpha = verdictP;
      drawPill(ctx, 'STATEMENTS CONTRADICT EVIDENCE', cx, h * 0.90, {
        fontSize: portrait ? 14 * scale : 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
    drawImpactRing(ctx, cx, vsY, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   6. REGULATORY FINE PRINT REVEAL
   ========================================================== */
export const RegulatoryFinePrintReveal = {
  id: 'regulatory-fine-print-reveal',
  name: 'Regulatory Fine Print Reveal',
  icon: '🔍',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    hiddenClause: 'Section 13(c): The Board reserves unilateral authority to suspend redemption requests during periods of systemic stress.',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'hiddenClause', label: 'Hidden Clause Text', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const portrait = h > w * 1.15;
    const cx = w / 2;
    const docW = w * (portrait ? 0.86 : 0.56);
    const docH = h * (portrait ? 0.42 : 0.50);
    const docX = cx - docW / 2;
    const docY = h * (portrait ? 0.12 : 0.14) + drift(t, 2 * scale, 0.4);

    const dP = seg(t, D, 0.06, 0.22, easeOutCubic);
    ctx.save();
    popIn(ctx, dP, 20 * scale);
    roundRect(ctx, docX, docY, docW, docH, 8 * scale);
    ctx.fillStyle = 'rgba(248,250,252,0.96)';
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.25);
    ctx.lineWidth = 1.5 * scale;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, docX, docY, docW, docH, 8 * scale);
    ctx.clip();
    ctx.fillStyle = withAlpha(accent, 0.12);
    ctx.fillRect(docX, docY, docW, 32 * scale);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 12 * scale);
    ctx.fillStyle = '#334155';
    ctx.fillText('OFFICIAL FILING  ·  FINE PRINT', docX + 16 * scale, docY + 16 * scale);
    const lineCount = portrait ? 9 : 11;
    for (let i = 0; i < lineCount; i++) {
      const ly = docY + 48 * scale + i * 22 * scale;
      ctx.fillStyle = 'rgba(100,116,139,0.32)';
      const lw = docW * (0.42 + ((i * 29) % 45) / 100);
      roundRect(ctx, docX + 22 * scale, ly, lw, 5 * scale, 2 * scale);
      ctx.fill();
    }
    drawSheen(ctx, docX, docY, docW, docH, t, 0.28);
    ctx.restore();
    ctx.restore();

    const targetY = docY + docH * 0.62;
    const hlP = seg(t, D, 0.32, 0.22, easeInOutCubic);
    if (hlP > 0) {
      ctx.save();
      ctx.globalAlpha = 0.55 * pulse(t, 0.9, 0.7, 1);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(docX + 18 * scale, targetY - 4 * scale, (docW - 36 * scale) * hlP, 20 * scale);
      ctx.restore();
    }

    const magP = seg(t, D, 0.36, 0.24, easeOutBack);
    const magX = docX + docW * 0.68;
    const magY = lerp(docY + 50 * scale, targetY + 6 * scale, Math.min(1, magP * 1.1));
    const magR = 48 * scale * slamScale(magP);
    if (magP > 0) {
      ctx.save();
      ctx.globalAlpha = magP;
      ctx.beginPath();
      ctx.arc(magX, magY, magR, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(250,204,21,0.10)';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 6 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(magX + magR * 0.72, magY + magR * 0.72);
      ctx.lineTo(magX + magR * 1.55, magY + magR * 1.55);
      ctx.lineCap = 'round';
      ctx.lineWidth = 8 * scale;
      ctx.stroke();
      ctx.restore();
    }

    const zP = seg(t, D, 0.52, 0.22, easeOutBack);
    if (zP > 0) {
      const zoomW = Math.min(w * 0.88, docW * 1.08);
      const zoomH = h * (portrait ? 0.20 : 0.16);
      const zoomY = Math.min(h * 0.70, docY + docH - 8 * scale) + drift(t, 1.5 * scale, 0.7);
      ctx.save();
      ctx.translate(cx, zoomY + zoomH / 2);
      ctx.scale(slamScale(zP), slamScale(zP));
      ctx.globalAlpha = zP;
      ctx.translate(-cx, -(zoomY + zoomH / 2));
      roundRect(ctx, cx - zoomW / 2, zoomY, zoomW, zoomH, 10 * scale);
      ctx.fillStyle = 'rgba(15,23,42,0.96)';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5 * scale;
      ctx.stroke();
      ctx.save();
      roundRect(ctx, cx - zoomW / 2, zoomY, zoomW, zoomH, 10 * scale);
      ctx.clip();
      drawSheen(ctx, cx - zoomW / 2, zoomY, zoomW, zoomH, t, 0.36);
      ctx.restore();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      setFont(ctx, 700, portrait ? 14 * scale : 16 * scale);
      ctx.fillStyle = '#facc15';
      wrapTextHelper(ctx, p.hiddenClause || '', zoomW - 36 * scale).forEach((ln, i) => {
        ctx.fillText(ln, cx - zoomW / 2 + 18 * scale, zoomY + 16 * scale + i * 22 * scale);
      });
      ctx.restore();
    }

    const vP = seg(t, D, 0.72, 0.14, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'THE CLAUSE NOBODY READ', cx, h * 0.94, {
        fontSize: portrait ? 14 * scale : 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
    drawImpactRing(ctx, magX, magY, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   7. VERDICT STAMP CARD
   ========================================================== */
export const VerdictStampCard = {
  id: 'verdict-stamp-card',
  name: 'Verdict Stamp Card',
  icon: '🔨',
  category: 'Kinetic Typography',
  duration: 5,
  defaults: {
    summary: 'After 6 quarters of consecutive losses, negative free cash flow, and covenant breaches...',
    verdict: 'UNSUSTAINABLE',
    accent: '#ef4444'
  },
  fields: [
    { key: 'summary', label: 'Summary Text', type: 'textarea' },
    { key: 'verdict', label: 'Verdict Stamp', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2, cy = h * 0.45;
    const cardW = w * 0.6;
    const cardH = h * 0.4;

    // Card
    const cP = seg(t, D, 0.1, 0.25, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cP;
    roundRect(ctx, cx - cardW / 2, cy - cardH / 2, cardW, cardH, 12 * scale);
    ctx.fillStyle = 'rgba(15,23,42,0.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 600, 22 * scale);
    ctx.fillStyle = '#e2e8f0';
    const sumLines = wrapTextHelper(ctx, p.summary || '', cardW - 60 * scale);
    sumLines.forEach((ln, i) => {
      ctx.fillText(ln, cx, cy - cardH / 2 + 50 * scale + i * 32 * scale);
    });
    ctx.restore();

    const sP = seg(t, D, 0.48, 0.18, easeOutBack);
    if (sP > 0) {
      ctx.save();
      ctx.translate(cx, cy + cardH * 0.1);
      ctx.rotate(-0.12 + drift(t, 0.018, 0.85));
      ctx.scale(slamScale(sP), slamScale(sP));
      ctx.strokeStyle = withAlpha(accent, pulse(t, 1.2, 0.7, 1));
      ctx.lineWidth = 6 * scale;
      const stampW = 280 * scale, stampH = 80 * scale;
      ctx.strokeRect(-stampW / 2, -stampH / 2, stampW, stampH);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 48 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(p.verdict || 'FAILED', 0, 0);
      ctx.restore();
      drawImpactRing(ctx, cx, cy + cardH * 0.1, sP, accent, scale);
    }
  }
};

/* ==========================================================
   8. KEYWORD CLOUD PULSE
   ========================================================== */
export const KeywordCloudPulse = {
  id: 'keyword-cloud-pulse',
  name: 'Keyword Cloud Pulse',
  icon: '☁️',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    keywords: 'Stagflation|Yield Inversion|QT|SOFR|Debt Ceiling|Recession|Credit Spread|Liquidity',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'keywords', label: 'Keywords (| separated)', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'MARKET VOCABULARY — IN PLAY', accent, scale, t, D, 'center');

    const keywords = (p.keywords || '').split('|').map(s => s.trim()).filter(Boolean).slice(0, 8);
    const cx = w / 2, cy = h * 0.52;
    const centerKw = keywords[0] || '';
    const orbitKw = keywords.slice(1);

    const cP = seg(t, D, 0.08, 0.22, easeOutBack);
    if (cP > 0 && centerKw) {
      const s = slamScale(cP) * pulse(t, 0.42, 0.96, 1.07);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(s, s);
      ctx.globalAlpha = cP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 42 * scale);
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 16 * scale * pulse(t, 0.7, 0.4, 1);
      drawMotionBlurText(ctx, centerKw, 0, 0, cP, accent, (1 - cP) * 36 * scale);
      ctx.fillText(centerKw, 0, 0);
      ctx.shadowBlur = 0;
      ctx.restore();
      if (cP > 0.85) drawImpactRing(ctx, cx, cy, (t * 0.5) % 1, accent, scale * 0.8);
    }

    orbitKw.forEach((kw, i) => {
      const delay = 0.18 + i * 0.07;
      const kP = seg(t, D, delay, 0.2, easeOutCubic);
      if (kP <= 0) return;
      const baseAng = (i / Math.max(orbitKw.length, 1)) * Math.PI * 2;
      const speed = 0.22 + (i % 3) * 0.11;
      const ang = baseAng + t * speed;
      const radius = Math.min(w, h) * (0.20 + (i % 3) * 0.045) + drift(t, 10 * scale, 0.55, i);
      const x = cx + Math.cos(ang) * radius;
      const y = cy + Math.sin(ang) * radius * 0.62;
      const breathe = pulse(t + i * 0.35, 0.45 + i * 0.08, 0.88, 1.12);

      ctx.save();
      popIn(ctx, kP, 8 * scale);
      ctx.globalAlpha *= pulse(t, 0.35, 0.75, 1);
      ctx.translate(x, y);
      ctx.scale(breathe, breathe);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, (18 + (i % 3) * 5) * scale);
      ctx.fillStyle = i % 2 === 0 ? accent : '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = breathe > 1.04 ? 10 * scale : 0;
      ctx.fillText(truncate(kw, 18), 0, 0);
      ctx.shadowBlur = 0;
      ctx.restore();
    });
  }
};

/* ==========================================================
   9. RHETORICAL QUESTION HOOK
   ========================================================== */
export const RhetoricalQuestionHook = {
  id: 'rhetorical-question-hook',
  name: 'Rhetorical Question Hook',
  icon: '❓',
  category: 'Kinetic Typography',
  duration: 5,
  defaults: {
    question: 'Who is actually buying $2 Trillion in US Debt?',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'question', label: 'Question Text', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2, cy = h * 0.50;
    const wP = seg(t, D, 0.06, 0.18, easeOutBack);
    if (wP > 0) {
      ctx.save();
      ctx.globalAlpha = wP;
      ctx.translate(cx, h * 0.26);
      ctx.scale(slamScale(wP), slamScale(wP));
      ctx.beginPath();
      ctx.moveTo(0, -34 * scale);
      ctx.lineTo(38 * scale, 30 * scale);
      ctx.lineTo(-38 * scale, 30 * scale);
      ctx.closePath();
      ctx.fillStyle = withAlpha(accent, 0.16);
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, pulse(t, 1.4, 0.55, 1));
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.fillStyle = accent;
      roundRect(ctx, -3 * scale, -10 * scale, 6 * scale, 22 * scale, 2 * scale);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 20 * scale, 3.5 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const typeP = seg(t, D, 0.18, 0.42, easeOutCubic);
    const qText = p.question || '';
    const visible = qText.substring(0, Math.floor(qText.length * typeP));
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 36 * scale);
    ctx.fillStyle = '#ffffff';
    const qLines = wrapTextHelper(ctx, visible, w * 0.72);
    qLines.forEach((ln, i) => ctx.fillText(ln, cx, cy + i * 46 * scale));
    if (typeP < 1 && Math.sin(t * 10) > 0) {
      const last = qLines[qLines.length - 1] || '';
      ctx.fillStyle = accent;
      ctx.fillRect(cx + ctx.measureText(last).width / 2 + 6 * scale, cy - 18 * scale + (qLines.length - 1) * 46 * scale, 3 * scale, 32 * scale);
    }
    ctx.restore();

    const qmP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (qmP > 0) {
      ctx.save();
      ctx.globalAlpha = qmP * pulse(t, 0.9, 0.55, 1);
      ctx.translate(cx + w * 0.28, cy - h * 0.08);
      ctx.scale(slamScale(qmP), slamScale(qmP));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 140 * scale);
      ctx.fillStyle = withAlpha(accent, 0.22);
      ctx.fillText('?', 0, 0);
      ctx.restore();
      drawImpactRing(ctx, cx, cy, qmP, accent, scale);
    }
  }
};

/* ==========================================================
   10. TWO-SIDED ARGUMENT SLIDER
   ========================================================== */
export const TwoSidedArgumentSlider = {
  id: 'two-sided-argument-slider',
  name: 'Two-Sided Argument Slider',
  icon: '⚖️',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    bull: 'Rate cuts incoming\nEarnings resilient\nLiquidity expanding',
    bear: 'Valuations stretched\nCredit spreads tight\nConsumer cracking',
    weight: 60,
    accent: '#f59e0b'
  },
  fields: [
    { key: 'bull', label: 'Bull Points (lines)', type: 'textarea' },
    { key: 'bear', label: 'Bear Points (lines)', type: 'textarea' },
    { key: 'weight', label: 'Bear Weight % (0-100)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'THE DEBATE — BULL VS BEAR', accent, scale, t, D, 'center');

    const bullPoints = parseLines(p.bull).slice(0, 3);
    const bearPoints = parseLines(p.bear).slice(0, 3);
    const weight = clamp(Number(p.weight || 50), 0, 100) / 100;

    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(0, h * 0.22, w * 0.5, h * 0.42);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(w * 0.5, h * 0.22, w * 0.5, h * 0.42);
    ctx.restore();

    const lP = seg(t, D, 0.10, 0.18, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = lP;
    ctx.textAlign = 'center';
    setFont(ctx, 900, 24 * scale);
    ctx.fillStyle = '#22c55e';
    ctx.fillText('BULL THESIS', w * 0.25, h * 0.30);
    bullPoints.forEach((pt, i) => {
      const bP = seg(t, D, 0.16 + i * 0.07, 0.14, easeOutBack);
      ctx.save();
      ctx.globalAlpha = lP * bP;
      setFont(ctx, 700, 17 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(truncate(pt, 28), w * 0.25, h * 0.40 + i * 36 * scale);
      ctx.restore();
    });
    ctx.restore();

    const rP = seg(t, D, 0.22, 0.18, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = rP;
    ctx.textAlign = 'center';
    setFont(ctx, 900, 24 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText('BEAR THESIS', w * 0.75, h * 0.30);
    bearPoints.forEach((pt, i) => {
      const bP = seg(t, D, 0.28 + i * 0.07, 0.14, easeOutBack);
      ctx.save();
      ctx.globalAlpha = rP * bP;
      setFont(ctx, 700, 17 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(truncate(pt, 28), w * 0.75, h * 0.40 + i * 36 * scale);
      ctx.restore();
    });
    ctx.restore();

    const sP = seg(t, D, 0.42, 0.32, easeInOutCubic);
    if (sP > 0) {
      const barW = w * 0.56, barX = w / 2 - barW / 2, barY = h * 0.74;
      const fillW = barW * lerp(0.5, weight, sP);
      const knobX = barX + fillW + (sP >= 1 ? drift(t, 4 * scale, 1.6) : 0);
      ctx.save();
      ctx.globalAlpha = Math.min(1, sP * 1.2);
      roundRect(ctx, barX, barY, barW, 16 * scale, 8 * scale);
      ctx.fillStyle = withAlpha('#22c55e', 0.35);
      ctx.fill();
      roundRect(ctx, barX, barY, fillW, 16 * scale, 8 * scale);
      ctx.fillStyle = withAlpha('#ef4444', 0.75);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(knobX, barY + 8 * scale, 14 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 10 * scale * pulse(t, 1.1, 0.4, 1);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.textAlign = 'center';
      setFont(ctx, 800, 16 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`EVIDENCE WEIGHT  ${Math.round(lerp(50, weight * 100, sP))}% BEARISH`, w / 2, barY + 44 * scale);
      ctx.restore();
    }

    const vP = seg(t, D, 0.62, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, weight > 0.55 ? 'SCALE TIPS BEAR' : weight < 0.45 ? 'SCALE TIPS BULL' : 'BALANCED', w / 2, h * 0.90, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   11. THREE-ACT NARRATIVE CARD
   ========================================================== */
export const ThreeActNarrativeCard = {
  id: 'three-act-narrative-card',
  name: 'Three-Act Narrative Card',
  icon: '🎬',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    setup: 'The Fed hiked 525bps in 18 months',
    catalyst: 'SVB bond portfolio implodes',
    aftermath: 'Regional bank contagion spreads',
    activeAct: 2,
    accent: '#f59e0b'
  },
  fields: [
    { key: 'setup', label: 'Act 1: The Setup', type: 'text' },
    { key: 'catalyst', label: 'Act 2: The Catalyst', type: 'text' },
    { key: 'aftermath', label: 'Act 3: The Aftermath', type: 'text' },
    { key: 'activeAct', label: 'Active Act (1-3)', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const acts = [
      { label: 'ACT I', sub: 'THE SETUP', text: p.setup || '' },
      { label: 'ACT II', sub: 'THE CATALYST', text: p.catalyst || '' },
      { label: 'ACT III', sub: 'THE AFTERMATH', text: p.aftermath || '' }
    ];
    const active = clamp(Math.round(Number(p.activeAct || 2)), 1, 3);
    const cardW = w * 0.25, cardH = h * 0.46, gap = w * 0.035;
    const stripW = cardW * 3 + gap * 2;
    const startX = (w - stripW) / 2;
    const cardY = h * 0.28;

    acts.forEach((act, i) => {
      const x = startX + i * (cardW + gap);
      const delay = 0.1 + i * 0.16;
      const aP = seg(t, D, delay, 0.22, easeOutBack);
      if (aP <= 0) return;
      const isActive = i < active;
      const isCurrent = i === active - 1;
      const glow = isCurrent ? pulse(t, 1.05, 0.82, 1) : 1;

      ctx.save();
      ctx.translate(x + cardW / 2, cardY + cardH / 2);
      ctx.scale(slamScale(aP), slamScale(aP));
      ctx.globalAlpha = aP * glow;
      ctx.translate(-(x + cardW / 2), -(cardY + cardH / 2));

      roundRect(ctx, x, cardY, cardW, cardH, 8 * scale);
      ctx.fillStyle = isActive ? withAlpha(accent, 0.1) : 'rgba(255,255,255,0.03)';
      ctx.fill();
      ctx.strokeStyle = isCurrent ? accent : (isActive ? withAlpha(accent, 0.55) : 'rgba(255,255,255,0.12)');
      ctx.lineWidth = isCurrent ? 3 * scale : 1.5 * scale;
      if (isCurrent) {
        ctx.shadowColor = accent;
        ctx.shadowBlur = 14 * scale * pulse(t, 0.9, 0.5, 1);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      const holeW = 7 * scale, holeH = 10 * scale;
      for (let yy = cardY + 10 * scale; yy < cardY + cardH - 12 * scale; yy += 18 * scale) {
        roundRect(ctx, x + 5 * scale, yy, holeW, holeH, 1.5 * scale);
        ctx.fillStyle = '#0b1220';
        ctx.fill();
        roundRect(ctx, x + cardW - 12 * scale, yy, holeW, holeH, 1.5 * scale);
        ctx.fill();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 13 * scale);
      ctx.fillStyle = isActive ? accent : '#64748b';
      ctx.fillText(act.label, x + cardW / 2, cardY + 28 * scale);
      setFont(ctx, 800, 15 * scale);
      ctx.fillStyle = isActive ? '#ffffff' : '#64748b';
      ctx.fillText(act.sub, x + cardW / 2, cardY + 50 * scale);

      setFont(ctx, 600, 15 * scale);
      ctx.fillStyle = isActive ? '#e2e8f0' : '#64748b';
      const lines = wrapTextHelper(ctx, act.text, cardW - 40 * scale).slice(0, 4);
      lines.forEach((ln, li) => ctx.fillText(ln, x + cardW / 2, cardY + 84 * scale + li * 22 * scale));

      ctx.fillStyle = isCurrent ? accent : (isActive ? withAlpha(accent, 0.45) : 'rgba(255,255,255,0.1)');
      roundRect(ctx, x + cardW * 0.18, cardY + cardH - 16 * scale, cardW * 0.64 * (isCurrent ? pulse(t, 0.35, 0.55, 1) : (isActive ? 1 : 0.2)), 4 * scale, 2 * scale);
      ctx.fill();

      if (isCurrent) drawSheen(ctx, x, cardY, cardW, cardH, t, 0.42);
      ctx.restore();

      if (i < acts.length - 1) {
        const arrP = seg(t, D, delay + 0.16, 0.14, easeOutCubic);
        if (arrP > 0) {
          const ax0 = x + cardW + 4 * scale;
          const ax1 = x + cardW + gap - 4 * scale;
          const ay = cardY + cardH / 2;
          ctx.save();
          ctx.globalAlpha = arrP;
          ctx.strokeStyle = accent;
          ctx.fillStyle = accent;
          ctx.lineWidth = 2.2 * scale;
          ctx.beginPath();
          ctx.moveTo(ax0, ay);
          ctx.lineTo(lerp(ax0, ax1, arrP), ay);
          ctx.stroke();
          if (arrP > 0.7) {
            ctx.beginPath();
            ctx.moveTo(ax1, ay);
            ctx.lineTo(ax1 - 8 * scale, ay - 6 * scale);
            ctx.lineTo(ax1 - 8 * scale, ay + 6 * scale);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }
      }
    });
  }
};

/* ==========================================================
   12. NUMBER HEADLINE COMBO
   ========================================================== */
export const NumberHeadlineCombo = {
  id: 'number-headline-combo',
  name: 'Number Headline Combo',
  icon: '🔢',
  category: 'Kinetic Typography',
  duration: 5,
  defaults: {
    number: '84',
    unit: 'Million Tons',
    headline: 'of Russian oil bypassed\nWestern price caps in 2024',
    accent: '#22c55e'
  },
  fields: [
    { key: 'number', label: 'Big Number', type: 'text' },
    { key: 'unit', label: 'Unit Label', type: 'text' },
    { key: 'headline', label: 'Headline (2 lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const portrait = h > w * 1.15;
    const nP = seg(t, D, 0.08, 0.42, easeOutExpo);
    const numX = portrait ? w / 2 : w * 0.30;
    const numY = portrait ? h * 0.34 : h * 0.48;
    const rawNum = String(p.number || '0');
    const parsed = parseFloat(rawNum.replace(/[^0-9.-]/g, ''));
    const isNum = Number.isFinite(parsed);
    const dec = isNum && !Number.isInteger(parsed) ? 1 : 0;
    const shown = isNum ? (parsed * nP).toFixed(dec) : rawNum;

    ctx.save();
    ctx.translate(numX, numY);
    ctx.scale(slamScale(nP) * pulse(t, 0.22, 0.97, 1.04), slamScale(nP) * pulse(t, 0.22, 0.97, 1.04));
    ctx.globalAlpha = Math.min(1, nP * 1.3);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let numFs = portrait ? 88 * scale : 120 * scale;
    setFont(ctx, 900, numFs);
    while (ctx.measureText(shown).width > w * (portrait ? 0.86 : 0.46) && numFs > 36 * scale) {
      numFs -= 4 * scale;
      setFont(ctx, 900, numFs);
    }
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 20 * scale * pulse(t, 0.8, 0.4, 1);
    drawMotionBlurText(ctx, shown, 0, 0, nP, accent, (1 - nP) * 36 * scale);
    ctx.fillText(shown, 0, 0);
    ctx.shadowBlur = 0;
    ctx.restore();

    const uP = seg(t, D, 0.22, 0.18, easeOutCubic);
    ctx.save();
    popIn(ctx, uP, 12 * scale);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, portrait ? 18 * scale : 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.unit || '', numX, numY + numFs * 0.72);
    ctx.restore();
    drawGrowLine(ctx, numX, numY + numFs * 0.92, 90 * scale, uP, accent, scale, 3);

    const hP = seg(t, D, 0.38, 0.22, easeOutBack);
    if (hP > 0) {
      const lines = parseLines(p.headline).slice(0, 3);
      const hx = portrait ? w / 2 : w * 0.58;
      const hy = portrait ? h * 0.58 : h * 0.44;
      ctx.save();
      ctx.translate(hx, hy);
      ctx.scale(slamScale(hP), slamScale(hP));
      ctx.globalAlpha = hP;
      ctx.textAlign = portrait ? 'center' : 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, portrait ? 22 * scale : 28 * scale);
      ctx.fillStyle = '#ffffff';
      lines.forEach((ln, i) => {
        const text = truncate(ln, portrait ? 28 : 36);
        drawMotionBlurText(ctx, text, 0, i * 38 * scale, hP, accent, (1 - hP) * 24 * scale);
        ctx.fillText(text, 0, i * 38 * scale);
      });
      ctx.restore();
    }

    drawImpactRing(ctx, numX, numY, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   13. AUDIT CHECKLIST INSPECTION
   ========================================================== */
export const AuditChecklistInspection = {
  id: 'audit-checklist-inspection',
  name: 'Audit Checklist Inspection',
  icon: '✅',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    items: 'Capital adequacy > 10%|PASS\nLeverage ratio < 3x|FAIL\nLiquidity coverage > 100%|PASS\nConcentration limit < 25%|FAIL',
    accent: '#ef4444'
  },
  fields: [
    { key: 'items', label: 'Items (Requirement | PASS/FAIL)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'REGULATORY AUDIT — COMPLIANCE CHECK', accent, scale, t, D, 'center');

    const items = parseLines(p.items).map(l => {
      const a = l.split('|').map(s => s.trim());
      return { req: a[0] || '', status: (a[1] || '').toUpperCase() };
    }).slice(0, 5);

    const startY = h * 0.30;
    const rowH = h * 0.11;

    items.forEach((item, i) => {
      const delay = 0.12 + i * 0.10;
      const iP = seg(t, D, delay, 0.18, easeOutCubic);
      if (iP <= 0) return;
      const y = startY + i * rowH;
      const pass = item.status === 'PASS';
      const col = pass ? '#22c55e' : '#ef4444';

      ctx.save();
      popIn(ctx, iP, 16 * scale);
      roundRect(ctx, w * 0.14, y, w * 0.72, rowH * 0.78, 8 * scale);
      ctx.fillStyle = withAlpha(col, pass ? 0.06 : 0.10 * pulse(t, 1.5, 0.6, 1));
      ctx.fill();
      ctx.strokeStyle = withAlpha(col, pass ? 0.18 : 0.4 * pulse(t, 1.5, 0.5, 1));
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 18 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(truncate(item.req, 42), w * 0.17, y + rowH * 0.38);

      const markP = seg(t, D, delay + 0.08, 0.14, easeOutBack);
      if (markP > 0) {
        ctx.save();
        ctx.translate(w * 0.80, y + rowH * 0.38);
        ctx.scale(slamScale(markP), slamScale(markP));
        ctx.rotate(-0.08);
        roundRect(ctx, -40 * scale, -16 * scale, 80 * scale, 32 * scale, 4 * scale);
        ctx.strokeStyle = col;
        ctx.lineWidth = 3 * scale;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 900, 16 * scale);
        ctx.fillStyle = col;
        ctx.fillText(pass ? 'PASS' : 'FAIL', 0, 0);
        ctx.restore();
      }
      ctx.restore();
    });

    const fails = items.filter(it => it.status === 'FAIL').length;
    const sP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (sP > 0) {
      ctx.save();
      ctx.globalAlpha = sP;
      drawPill(ctx, fails > 0 ? `${fails} VIOLATION${fails > 1 ? 'S' : ''} DETECTED` : 'FULLY COMPLIANT', w / 2, h * 0.90, {
        fontSize: 20 * scale, bg: withAlpha(fails > 0 ? '#ef4444' : '#22c55e', 0.16),
        color: fails > 0 ? '#ef4444' : '#22c55e',
        weight: 900, padX: 18 * scale, padY: 8 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   14. HEADLINE CASCADE FADER
   ========================================================== */
export const HeadlineCascadeFader = {
  id: 'headline-cascade-fader',
  name: 'Headline Cascade Fader',
  icon: '📰',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    headlines: 'MARKETS RALLY ON SOFT INFLATION DATA\nBANKING SECTOR STRESS CONTAINS\nFED SIGNALS PATIENCE ON RATES\n⚠ TREASURY MARKET LIQUIDITY AT 2008 LOWS',
    accent: '#ef4444'
  },
  fields: [
    { key: 'headlines', label: 'Headlines (one per line, last = focus)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const headlines = parseLines(p.headlines).slice(0, 5);
    const cx = w / 2;

    headlines.forEach((hl, i) => {
      const isLast = i === headlines.length - 1;
      const delay = 0.08 + i * 0.12;
      const hP = seg(t, D, delay, 0.18, easeOutCubic);
      if (hP <= 0) return;
      const fadeOut = isLast ? 0 : seg(t, D, delay + 0.28, 0.22, easeOutCubic);
      const y = h * (0.26 + i * 0.11) + (isLast ? 0 : drift(t, 2 * scale, 0.6, i));

      ctx.save();
      ctx.globalAlpha = hP * (1 - fadeOut * 0.72);
      ctx.translate(0, (1 - hP) * -28 * scale);
      if (isLast) {
        roundRect(ctx, w * 0.08, y - 28 * scale, w * 0.84, 56 * scale, 8 * scale);
        ctx.fillStyle = withAlpha(accent, 0.12 * pulse(t, 1.1, 0.7, 1));
        ctx.fill();
        ctx.strokeStyle = withAlpha(accent, pulse(t, 1.1, 0.5, 1));
        ctx.lineWidth = 2 * scale;
        ctx.stroke();
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, isLast ? 900 : 700, (isLast ? 24 : 18) * scale);
      ctx.fillStyle = isLast ? accent : '#94a3b8';
      ctx.fillText(truncate(hl, 58), cx, y);
      ctx.restore();
    });

    const vP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'THE HEADLINE THEY BURIED', cx, h * 0.90, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   15. INSIDER WHISTLEBLOWER EXCERPT
   ========================================================== */
export const InsiderWhistleblowerExcerpt = {
  id: 'insider-whistleblower-excerpt',
  name: 'Insider Whistleblower Excerpt',
  icon: '🕵️',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    redacted: 'The trading desk knowingly ██████████ positions ahead of ████████ client orders, generating ██████ in undisclosed profits.',
    accent: '#ef4444'
  },
  fields: [
    { key: 'redacted', label: 'Redacted Text (use █ for bars)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const portrait = h > w * 1.15;
    const cx = w / 2;
    const docW = w * (portrait ? 0.88 : 0.68);
    const docH = h * (portrait ? 0.50 : 0.44);
    const docX = cx - docW / 2;
    const docY = h * (portrait ? 0.16 : 0.18) + drift(t, 2 * scale, 0.45);

    const dP = seg(t, D, 0.06, 0.20, easeOutCubic);
    ctx.save();
    popIn(ctx, dP, 22 * scale);
    roundRect(ctx, docX, docY, docW, docH, 12 * scale);
    ctx.fillStyle = 'rgba(15,23,42,0.96)';
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.35);
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, docX, docY, docW, docH, 12 * scale);
    ctx.clip();
    ctx.fillStyle = withAlpha(accent, 0.14);
    ctx.fillRect(docX, docY, docW, 34 * scale);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 12 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('CLASSIFIED  ·  INTERNAL TESTIMONY', docX + 16 * scale, docY + 17 * scale);
    ctx.textAlign = 'right';
    ctx.fillStyle = withAlpha('#ffffff', 0.4);
    ctx.fillText('EYES ONLY', docX + docW - 16 * scale, docY + 17 * scale);

    const bodyFs = portrait ? 15 * scale : 18 * scale;
    setFont(ctx, 600, bodyFs);
    const text = String(p.redacted || '');
    const fullLines = wrapTextHelper(ctx, text, docW - 48 * scale);
    const typeP = seg(t, D, 0.16, 0.40, easeOutCubic);
    const totalChars = fullLines.reduce((n, ln) => n + ln.length, 0) || 1;
    let charsLeft = Math.floor(totalChars * typeP);
    const hlP = seg(t, D, 0.46, 0.20, easeInOutCubic);
    const textY0 = docY + 58 * scale;
    const lineH = bodyFs * 1.7;

    fullLines.forEach((ln, i) => {
      const take = Math.max(0, Math.min(ln.length, charsLeft));
      charsLeft -= ln.length;
      if (take <= 0) return;
      const vis = ln.slice(0, take);
      const y = textY0 + i * lineH;
      if (i === 1 && hlP > 0) {
        ctx.fillStyle = withAlpha('#facc15', 0.30 * pulse(t, 0.9, 0.7, 1));
        ctx.fillRect(docX + 16 * scale, y - lineH * 0.42, (docW - 32 * scale) * hlP, lineH * 0.85);
      }
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, bodyFs);
      let px = docX + 22 * scale;
      vis.split(/(█+)/).forEach(part => {
        if (!part) return;
        if (/^█+$/.test(part)) {
          const bw = Math.max(ctx.measureText(part).width, 16 * scale);
          roundRect(ctx, px, y - bodyFs * 0.55, bw, bodyFs * 1.05, 3 * scale);
          ctx.fillStyle = '#020617';
          ctx.fill();
          ctx.strokeStyle = withAlpha('#facc15', i === 1 ? hlP * 0.85 : 0.12);
          ctx.lineWidth = 1 * scale;
          ctx.stroke();
          px += bw + 2 * scale;
        } else {
          ctx.fillStyle = '#e2e8f0';
          ctx.fillText(part, px, y);
          px += ctx.measureText(part).width;
        }
      });
    });

    const wfP = seg(t, D, 0.28, 0.22, easeOutCubic);
    if (wfP > 0) {
      const bars = 40;
      const wfW = docW - 36 * scale;
      const wfX = docX + 18 * scale;
      const wfY = docY + docH - 22 * scale;
      const gap = wfW / bars;
      for (let i = 0; i < bars; i++) {
        const seed = Math.sin(i * 19.13 + 2.4) * 43758.5453;
        const frac = seed - Math.floor(seed);
        const env = pulse(t * 1.15 + i * 0.09, 1.5, 0.28, 1) * wfP;
        const bh = 6 * scale + 16 * scale * frac * env;
        ctx.fillStyle = withAlpha(i % 6 === 0 ? '#facc15' : accent, 0.55 * wfP);
        ctx.fillRect(wfX + i * gap, wfY - bh, gap * 0.58, bh);
      }
    }
    drawSheen(ctx, docX, docY, docW, docH, t, 0.32);
    ctx.restore();
    ctx.restore();

    const vP = seg(t, D, 0.66, 0.16, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, 'CLASSIFIED — INTERNAL TESTIMONY', cx, h * 0.90, {
        fontSize: portrait ? 13 * scale : 16 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    }
    drawImpactRing(ctx, cx, docY + docH * 0.48, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   16. CORE TAKEAWAY BANNER
   ========================================================== */
export const CoreTakeawayBanner = {
  id: 'core-takeaway-banner',
  name: 'Core Takeaway Banner',
  icon: '🎯',
  category: 'Kinetic Typography',
  duration: 5,
  defaults: {
    takeaway: 'Liquidity is a fair-weather friend. It vanishes exactly when you need it most.',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'takeaway', label: 'Key Principle', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const bannerH = h * 0.18;
    const restY = h * 0.78;
    const slide = seg(t, D, 0.08, 0.22, easeOutQuart);
    const bannerY = lerp(h + 8 * scale, restY, slide) + drift(t, 2 * scale, 0.55);

    ctx.save();
    ctx.globalAlpha = Math.min(1, slide * 1.4);
    ctx.beginPath();
    ctx.rect(0, bannerY, w, bannerH);
    ctx.clip();

    ctx.fillStyle = 'rgba(8,12,22,0.94)';
    ctx.fillRect(0, bannerY, w, bannerH);
    ctx.fillStyle = accent;
    ctx.fillRect(0, bannerY, 8 * scale * pulse(t, 0.7, 0.85, 1), bannerH);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 11 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('TAKEAWAY', 28 * scale, bannerY + 22 * scale);

    const typeP = seg(t, D, 0.24, 0.46, easeInOutCubic);
    const text = String(p.takeaway || '');
    let fontSize = 24 * scale;
    setFont(ctx, 800, fontSize);
    let fullLines = wrapTextHelper(ctx, text, w - 56 * scale);
    while (fullLines.length > 2 && fontSize > 15 * scale) {
      fontSize -= 1.5 * scale;
      setFont(ctx, 800, fontSize);
      fullLines = wrapTextHelper(ctx, text, w - 56 * scale);
    }
    fullLines = fullLines.slice(0, 2);
    const totalChars = fullLines.reduce((n, ln) => n + ln.length, 0) || 1;
    let charsLeft = Math.floor(totalChars * typeP);
    const tLines = [];
    fullLines.forEach(ln => {
      if (charsLeft <= 0) return;
      tLines.push(ln.slice(0, charsLeft));
      charsLeft -= ln.length;
    });
    const lineH = fontSize * 1.25;
    const blockH = Math.max(1, fullLines.length) * lineH;
    const textY = bannerY + bannerH * 0.58 - blockH / 2 + fontSize * 0.85;

    ctx.fillStyle = '#ffffff';
    tLines.forEach((ln, i) => {
      ctx.fillText(ln, 28 * scale, textY + i * lineH);
    });

    if (typeP < 1 && Math.floor(t * 3.2) % 2 === 0) {
      const li = Math.max(0, tLines.length - 1);
      const last = tLines[li] || '';
      const lw = ctx.measureText(last).width;
      ctx.fillStyle = accent;
      ctx.fillRect(28 * scale + lw + 4 * scale, textY + li * lineH - fontSize * 0.85, 3 * scale, fontSize);
    }

    if (typeP >= 1) {
      const uP = seg(t, D, 0.7, 0.16, easeOutCubic);
      const last = tLines[tLines.length - 1] || tLines[0] || '';
      const uw = Math.min(ctx.measureText(last).width, w - 56 * scale);
      drawGrowLine(ctx, 28 * scale + uw / 2, textY + (tLines.length - 1) * lineH + 8 * scale, uw, uP, accent, scale, 3);
    }

    drawSheen(ctx, 0, bannerY, w, bannerH, t, 0.4);
    ctx.restore();
  }
};

/* ==========================================================
   17. FACT VS MYTH FLIPPER
   ========================================================== */
export const FactVsMythFlipper = {
  id: 'fact-vs-myth-flipper',
  name: 'Fact vs Myth Flipper',
  icon: '🔄',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    myth: 'Inflation is caused by greedy corporations raising prices.',
    fact: 'Inflation is a monetary phenomenon driven by excess money supply chasing limited goods.',
    accent: '#22c55e'
  },
  fields: [
    { key: 'myth', label: 'Myth (Side A)', type: 'textarea' },
    { key: 'fact', label: 'Fact (Side B)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2, cy = h * 0.50;
    const cardW = w * 0.6, cardH = h * 0.4;

    const flipP = seg(t, D, 0.35, 0.4, easeInOutCubic);
    const angle = flipP * Math.PI;
    const showBack = angle > Math.PI / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(Math.abs(Math.cos(angle)), 1);

    // Card face
    roundRect(ctx, -cardW / 2, -cardH / 2, cardW, cardH, 14 * scale);
    ctx.fillStyle = showBack ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.08)';
    ctx.fill();
    ctx.strokeStyle = showBack ? accent : '#ef4444';
    ctx.lineWidth = 3 * scale;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (!showBack) {
      setFont(ctx, 900, 24 * scale);
      ctx.fillStyle = '#ef4444';
      ctx.fillText('❌ THE MYTH', 0, -cardH / 2 + 40 * scale);
      setFont(ctx, 700, 20 * scale);
      ctx.fillStyle = '#e2e8f0';
      const mLines = wrapTextHelper(ctx, p.myth || '', cardW - 60 * scale);
      mLines.forEach((ln, i) => ctx.fillText(ln, 0, -20 * scale + i * 30 * scale));
    } else {
      setFont(ctx, 900, 24 * scale);
      ctx.fillStyle = accent;
      ctx.fillText('✅ THE REALITY', 0, -cardH / 2 + 40 * scale);
      setFont(ctx, 700, 20 * scale);
      ctx.fillStyle = '#e2e8f0';
      const fLines = wrapTextHelper(ctx, p.fact || '', cardW - 60 * scale);
      fLines.forEach((ln, i) => ctx.fillText(ln, 0, -20 * scale + i * 30 * scale));
    }
    ctx.restore();

    const lP = seg(t, D, 0.1, 0.2, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = lP * (showBack ? pulse(t, 1.1, 0.75, 1) : 1);
    ctx.textAlign = 'center';
    setFont(ctx, 800, 20 * scale);
    ctx.fillStyle = showBack ? accent : '#94a3b8';
    ctx.fillText(showBack ? 'THE RECORD' : 'NARRATIVE vs DATA', cx, h * 0.88);
    ctx.restore();
    if (showBack) drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   18. STAT COUNTER WITH NARRATIVE
   ========================================================== */
export const StatCounterWithNarrative = {
  id: 'stat-counter-with-narrative',
  name: 'Stat Counter with Narrative',
  icon: '🔢',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    stat: '34.7',
    unit: 'TRILLION',
    context: 'Total US national debt. This exceeds the entire annual economic output of the United States by 30%. Every American owes $104,000.',
    accent: '#ef4444'
  },
  fields: [
    { key: 'stat', label: 'Stat Value', type: 'text' },
    { key: 'unit', label: 'Unit', type: 'text' },
    { key: 'context', label: 'Context Paragraph', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const portrait = h > w * 1.15;
    const cx = portrait ? w / 2 : w * 0.30;
    const cy = portrait ? h * 0.36 : h * 0.46;
    const cP = seg(t, D, 0.08, 0.46, easeOutExpo);
    const targetVal = parseFloat(p.stat || '0');
    const currentVal = targetVal * cP;
    const num = currentVal.toFixed(1);

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 84 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 18 * scale * pulse(t, 0.9, 0.45, 1);
    drawMotionBlurText(ctx, num, cx, cy, cP, accent, 18 * scale);
    ctx.fillText(num, cx, cy);
    ctx.shadowBlur = 0;
    setFont(ctx, 800, 22 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.unit || '', cx, cy + 56 * scale);
    ctx.restore();

    const nP = seg(t, D, 0.36, 0.32, easeOutCubic);
    if (nP > 0) {
      const nx = portrait ? w * 0.12 : w * 0.54;
      const ny = portrait ? h * 0.56 : h * 0.32;
      const nw = portrait ? w * 0.76 : w * 0.38;
      ctx.save();
      ctx.globalAlpha = nP;
      ctx.translate((1 - nP) * 40 * scale, 0);
      ctx.textAlign = 'left';
      setFont(ctx, 600, 18 * scale);
      ctx.fillStyle = '#e2e8f0';
      wrapTextHelper(ctx, p.context || '', nw).forEach((ln, i) => {
        ctx.fillText(ln, nx, ny + i * 28 * scale);
      });
      ctx.restore();
    }

    const vP = seg(t, D, 0.58, 0.18, easeOutBack);
    if (vP > 0) {
      ctx.save();
      ctx.globalAlpha = vP;
      drawPill(ctx, `${p.stat} ${p.unit || ''}`.trim(), w / 2, h * 0.90, {
        fontSize: 18 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, cx, cy, vP, accent, scale);
    }
  }
};

/* ==========================================================
   19. EXECUTIVE BIO PROFILE
   ========================================================== */
export const ExecutiveBioProfile = {
  id: 'executive-bio-profile',
  name: 'Executive Bio Profile',
  icon: '👤',
  category: 'Kinetic Typography',
  duration: 6,
  defaults: {
    name: 'JEROME POWELL',
    title: 'Chair, Federal Reserve',
    aum: '$8.9T Balance Sheet',
    timeline: '2012: Fed Governor\n2018: Fed Chair\n2022: Reappointed\n2023: Aggressive hiking cycle',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'name', label: 'Name', type: 'text' },
    { key: 'title', label: 'Title', type: 'text' },
    { key: 'aum', label: 'Key Metric', type: 'text' },
    { key: 'timeline', label: 'Career Timeline (lines)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const portrait = h > w * 1.15;
    const silX = portrait ? w / 2 : w * 0.20;
    const silY = portrait ? h * 0.20 : h * 0.34;
    const silR = (portrait ? 56 : 70) * scale;
    const aP = seg(t, D, 0.06, 0.22, easeOutBack);

    if (aP > 0) {
      ctx.save();
      ctx.translate(silX, silY);
      ctx.scale(slamScale(aP), slamScale(aP));
      ctx.globalAlpha = aP;
      ctx.beginPath();
      ctx.arc(0, 0, silR, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.10);
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent, pulse(t, 0.85, 0.55, 1));
      ctx.lineWidth = 3 * scale;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale * pulse(t, 0.7, 0.4, 1);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = withAlpha(accent, 0.55);
      ctx.beginPath();
      ctx.arc(0, -silR * 0.22, silR * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-silR * 0.62, silR * 0.82);
      ctx.quadraticCurveTo(-silR * 0.58, silR * 0.08, -silR * 0.24, silR * 0.16);
      ctx.quadraticCurveTo(0, silR * 0.32, silR * 0.24, silR * 0.16);
      ctx.quadraticCurveTo(silR * 0.58, silR * 0.08, silR * 0.62, silR * 0.82);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    const nameX = portrait ? w / 2 : w * 0.34;
    const nameY = portrait ? h * 0.34 : h * 0.24;
    const nP = seg(t, D, 0.16, 0.18, easeOutBack);
    if (nP > 0) {
      ctx.save();
      ctx.translate(nameX, nameY);
      ctx.scale(slamScale(nP), slamScale(nP));
      ctx.globalAlpha = nP;
      ctx.textAlign = portrait ? 'center' : 'left';
      ctx.textBaseline = 'middle';
      let nameFs = portrait ? 26 * scale : 34 * scale;
      setFont(ctx, 900, nameFs);
      const name = p.name || 'NAME';
      while (ctx.measureText(name).width > w * (portrait ? 0.86 : 0.58) && nameFs > 16 * scale) {
        nameFs -= 2 * scale;
        setFont(ctx, 900, nameFs);
      }
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale * pulse(t, 0.6, 0.35, 1);
      drawMotionBlurText(ctx, name, 0, 0, nP, accent, (1 - nP) * 24 * scale);
      ctx.fillText(name, 0, 0);
      ctx.restore();
      drawGrowLine(ctx, portrait ? nameX : nameX + 80 * scale, nameY + 22 * scale, 140 * scale, nP, accent, scale, 3);
    }

    const tP = seg(t, D, 0.28, 0.16, easeOutCubic);
    ctx.save();
    popIn(ctx, tP, 12 * scale);
    ctx.textAlign = portrait ? 'center' : 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 700, portrait ? 16 * scale : 20 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(p.title || '', nameX, nameY + 46 * scale);
    setFont(ctx, 800, portrait ? 14 * scale : 18 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.aum || '', nameX, nameY + 72 * scale);
    ctx.restore();

    const timeline = parseLines(p.timeline).slice(0, 4);
    const nodeX = portrait ? w * 0.14 : w * 0.34;
    const startY = portrait ? h * 0.48 : h * 0.52;
    const rowH = h * (portrait ? 0.09 : 0.08);
    timeline.forEach((item, i) => {
      const delay = 0.36 + i * 0.09;
      const rowP = seg(t, D, delay, 0.16, easeOutBack);
      if (rowP <= 0) return;
      const y = startY + i * rowH + drift(t, 1.2 * scale, 0.8, i);
      ctx.save();
      popIn(ctx, rowP, 14 * scale);
      ctx.beginPath();
      ctx.arc(nodeX, y, 6 * scale * (i === timeline.length - 1 ? pulse(t, 1.2, 0.9, 1.15) : 1), 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      if (i < timeline.length - 1) {
        const stem = seg(t, D, delay + 0.08, 0.12, easeOutCubic);
        ctx.strokeStyle = withAlpha(accent, 0.35);
        ctx.lineWidth = 2 * scale;
        ctx.beginPath();
        ctx.moveTo(nodeX, y + 6 * scale);
        ctx.lineTo(nodeX, y + rowH * stem);
        ctx.stroke();
      }
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, portrait ? 14 * scale : 17 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(truncate(item, portrait ? 32 : 48), nodeX + 22 * scale, y);
      ctx.restore();
    });

    drawImpactRing(ctx, silX, silY, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   20. CHAPTER ACT TITLE CARD
   ========================================================== */
export const ChapterActTitleCard = {
  id: 'chapter-act-title-card',
  name: 'Chapter Act Title Card',
  icon: '🎬',
  category: 'Kinetic Typography',
  duration: 5,
  defaults: {
    numeral: 'III',
    title: 'THE LIQUIDITY TRAP',
    subtitle: 'How the Fed backed itself into a corner',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'numeral', label: 'Roman Numeral', type: 'text' },
    { key: 'title', label: 'Chapter Title', type: 'text' },
    { key: 'subtitle', label: 'Subtitle', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cx = w / 2, cy = h * 0.48;
    const numeral = p.numeral || 'I';
    const title = p.title || 'CHAPTER';

    const nP = seg(t, D, 0.05, 0.32, easeInCubic);
    const nBreath = pulse(t, 0.18, 0.96, 1.05);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(nBreath, nBreath);
    ctx.globalAlpha = nP * 0.12;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 340 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(numeral, 0, 0);
    ctx.restore();

    const rP = seg(t, D, 0.18, 0.24, easeOutCubic);
    drawGrowLine(ctx, cx, cy - 78 * scale, w * 0.42, rP, accent, scale, 3);
    drawGrowLine(ctx, cx, cy + 58 * scale, w * 0.42, rP, accent, scale, 3);

    const tP = seg(t, D, 0.2, 0.28, easeOutQuart);
    ctx.save();
    ctx.translate(cx, cy - 8 * scale);
    ctx.scale(slamScale(tP), slamScale(tP));
    ctx.globalAlpha = tP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let titleSize = 48 * scale;
    setFont(ctx, 900, titleSize);
    const maxTitleW = w * 0.78;
    while (ctx.measureText(title).width > maxTitleW && titleSize > 22 * scale) {
      titleSize -= 2 * scale;
      setFont(ctx, 900, titleSize);
    }
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 18 * scale * pulse(t, 0.6, 0.35, 1);
    drawMotionBlurText(ctx, title, 0, 0, tP, accent, (1 - tP) * 42 * scale);
    ctx.fillText(title, 0, 0);
    ctx.shadowBlur = 0;
    ctx.restore();
    if (tP > 0.85) drawImpactRing(ctx, cx, cy - 8 * scale, (t * 0.45) % 1, accent, scale * 1.1);

    const sP = seg(t, D, 0.46, 0.24, easeOutCubic);
    if (sP > 0) {
      ctx.save();
      ctx.globalAlpha = sP * pulse(t, 0.3, 0.85, 1);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#94a3b8';
      const subLines = wrapTextHelper(ctx, p.subtitle || '', w * 0.7).slice(0, 2);
      subLines.forEach((ln, i) => ctx.fillText(ln, cx, cy + 88 * scale + i * 26 * scale));
      ctx.restore();
    }

    ctx.save();
    ctx.globalAlpha = nP * 0.55;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 700, 18 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(`CHAPTER  ${numeral}`, cx, cy - 108 * scale);
    ctx.restore();
  }
};

// ============ HELPER ============
function wrapTextHelper(ctx, text, maxW) {
  const words = String(text).split(' ');
  const lines = [];
  let current = '';
  words.forEach(word => {
    const test = current ? current + ' ' + word : word;
    if (ctx.measureText(test).width > maxW && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  });
  if (current) lines.push(current);
  return lines.slice(0, 5);
}
