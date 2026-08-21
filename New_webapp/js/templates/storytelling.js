/* ============================================
   storytelling.js
   Storytelling, Audience Retention & Hooks:
   - Macro Docket Headline Ticker
   - Chapter Countdown Header
   - Source Credibility Citation Card
   - Myth vs Reality Debunker
   - Community Poll Prompt
   - Executive Subscribe Endscreen
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, fitFont,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawGrowLine, drawSheen,
  drawMotionBlurText
} from '../engine/renderer.js';

/* ==========================================================
   43. Macro Docket Headline Ticker
   ========================================================== */
export const HeadlineTicker = {
  id: 'headline-ticker',
  name: 'Breaking Headline Ribbon',
  icon: '📰',
  category: 'Storytelling',
  duration: 4,
  defaults: {
    topicTag: 'MACRO DOCKET',
    headline: 'Fed Signals 50bps Cut in September Meeting',
    statText: 'CME FedWatch: 87% Probability',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'topicTag', label: 'Topic Tag Badge', type: 'text' },
    { key: 'headline', label: 'Main Headline',   type: 'text' },
    { key: 'statText', label: 'Stat / Sub-Text', type: 'text' },
    { key: 'accent',   label: 'Accent Color',    type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const ribbonH = 170 * scale;
    const ribbonY = h * 0.76;
    const slideP = seg(t, D, 0.05, 0.3, easeOutCubic);
    const ribbonX = -w + w * slideP;

    ctx.save();
    ctx.globalAlpha = slideP;

    // Glass ribbon
    const ribbonGrad = ctx.createLinearGradient(0, ribbonY, 0, ribbonY + ribbonH);
    ribbonGrad.addColorStop(0, 'rgba(8,15,30,0.94)');
    ribbonGrad.addColorStop(1, 'rgba(4,8,16,0.96)');
    ctx.fillStyle = ribbonGrad;
    ctx.fillRect(ribbonX, ribbonY, w * 1.2, ribbonH);
    ctx.fillStyle = accent;
    ctx.fillRect(ribbonX, ribbonY, w * 1.2, 4 * scale);

    // Light flare sweep
    const flareP = seg(t, D, 0.2, 0.4, easeInOutCubic);
    if (flareP > 0 && flareP < 1) {
      const fx = ribbonX + flareP * w * 1.2;
      const fGrad = ctx.createLinearGradient(fx - 200 * scale, 0, fx + 200 * scale, 0);
      fGrad.addColorStop(0, 'rgba(255,255,255,0)');
      fGrad.addColorStop(0.5, 'rgba(255,255,255,0.07)');
      fGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = fGrad;
      ctx.fillRect(ribbonX, ribbonY, w * 1.2, ribbonH);
    }

    /* ---- ROW 1: badge • LIVE • stat pill (right) ---- */
    const row1Y = ribbonY + 48 * scale;

    // Topic badge (measured width)
    const tag = String(p.topicTag || 'MACRO DOCKET').toUpperCase();
    setFont(ctx, 900, 24 * scale);
    const tagW = ctx.measureText(tag).width + 48 * scale;
    const badgeH = 46 * scale;
    const badgeX = 44 * scale;
    roundRect(ctx, badgeX, row1Y - badgeH / 2, tagW, badgeH, 8 * scale);
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#050a12';
    ctx.fillText(tag, badgeX + tagW / 2, row1Y);

    // LIVE
    const pulse = 0.5 + Math.sin(t * 5) * 0.5;
    const liveX = badgeX + tagW + 26 * scale;
    ctx.beginPath();
    ctx.arc(liveX, row1Y, 6 * scale, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha('#ef4444', 0.5 + pulse * 0.5);
    ctx.fill();
    ctx.textAlign = 'left';
    setFont(ctx, 700, 22 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText('LIVE', liveX + 14 * scale, row1Y);

    // Stat pill — RIGHT-anchored (never touches the headline)
    const statText = String(p.statText || '');
    if (statText) {
      setFont(ctx, 700, 24 * scale);
      const stW = ctx.measureText(statText).width;
      const stPadX = 20 * scale;
      const stH = 24 * scale * 1.25 + 16 * scale;
      const stX = w - 40 * scale - (stW + stPadX * 2);
      roundRect(ctx, stX, row1Y - stH / 2, stW + stPadX * 2, stH, stH / 2);
      ctx.fillStyle = withAlpha(accent, 0.14);
      ctx.fill();
      ctx.fillStyle = accent;
      ctx.textAlign = 'left';
      ctx.fillText(statText, stX + stPadX, row1Y);
    }

    /* ---- ROW 2: headline (auto-fit, never spills) ---- */
    const headP = seg(t, D, 0.15, 0.25, easeOutCubic);
    ctx.globalAlpha = slideP * headP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    fitFont(ctx, 800, 46 * scale, p.headline || '', w - 90 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.headline || '', 44 * scale, ribbonY + 118 * scale);

    ctx.restore();

    // Fade out at end
    const fadeOut = 1 - seg(t, D, 0.92, 0.08, x => x);
    if (fadeOut < 1) {
      ctx.save();
      ctx.globalAlpha = 1 - fadeOut;
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
  }
};

/* ==========================================================
   44. Chapter Countdown Header
   ========================================================== */
export const ChapterCountdown = {
  id: 'chapter-countdown',
  name: 'Chapter Progress Bar',
  icon: '🔢',
  category: 'Storytelling',
  duration: 4,
  defaults: {
    currentChapter: 3,
    totalChapters: 10,
    topicTitle: 'NVIDIA EARNINGS BREAKDOWN',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'currentChapter', label: 'Current Chapter #', type: 'number' },
    { key: 'totalChapters',  label: 'Total Chapters',    type: 'number' },
    { key: 'topicTitle',     label: 'Topic Title',       type: 'text' },
    { key: 'accent',         label: 'Accent Color',      type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const current = Math.round(Number(p.currentChapter || 1));
    const total = Math.round(Number(p.totalChapters || 10));
    const topic = String(p.topicTitle || '').toUpperCase();

    /* ===== Top progress bar ===== */
    const barH = 8 * scale;
    const barY = 0;
    const barP = seg(t, D, 0.05, 0.3, easeOutCubic);
    const fillW = w * (current / Math.max(total, 1)) * barP;

    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(0, barY, w, barH);

    if (fillW > 0) {
      const grad = ctx.createLinearGradient(0, 0, fillW, 0);
      grad.addColorStop(0, accent);
      grad.addColorStop(1, withAlpha(accent, 0.6));
      ctx.fillStyle = grad;
      ctx.fillRect(0, barY, fillW, barH);

      ctx.beginPath();
      ctx.arc(fillW, barY + barH / 2, 6 * scale * pulse(t, 1.8, 0.85, 1.2), 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale;
      ctx.fill();
      ctx.shadowBlur = 0;
      drawSheen(ctx, 0, barY, fillW, barH + 12 * scale, t, 0.7);
    }
    ctx.restore();

    /* ===== Chapter number display ===== */
    const numP = seg(t, D, 0.1, 0.25, easeOutBack);
    const cx = w / 2, cy = h * 0.42 + drift(t, 5 * scale, 0.5);
    const tickP = Math.min(numP * 1.5, 1);
    const displayNum = Math.max(0, Math.round(lerp(0, current, tickP)));
    const numStr = String(displayNum).padStart(2, '0');

    ctx.save();
    popIn(ctx, numP, 18 * scale);
    ctx.translate(cx, cy);
    const tickFlash = (t * 3) % 1 > 0.82 ? 1.04 : 1;
    const ss = slamScale(numP) * pulse(t, 0.9, 0.98, 1.03) * tickFlash;
    ctx.scale(ss, ss);
    ctx.translate(-cx, -cy);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    setFont(ctx, 800, 160 * scale);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 30 * scale * pulse(t, 1.1, 0.55, 1);
    drawMotionBlurText(ctx, numStr, cx - 60 * scale, cy, numP, accent, 18 * scale);
    ctx.fillText(numStr, cx - 60 * scale, cy);
    ctx.shadowBlur = 0;

    setFont(ctx, 600, 80 * scale);
    ctx.fillStyle = '#64748b';
    ctx.fillText('/', cx + 40 * scale, cy);

    setFont(ctx, 800, 80 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(String(total).padStart(2, '0'), cx + 120 * scale, cy);
    ctx.restore();

    drawImpactRing(ctx, cx - 60 * scale, cy, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);

    /* ===== Topic title ===== */
    const topicP = seg(t, D, 0.25, 0.25, easeOutCubic);
    if (topicP > 0) {
      ctx.save();
      popIn(ctx, topicP, 12 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      drawGrowLine(ctx, cx, cy + 80 * scale, 300 * scale, topicP, accent, scale, 4);
      setFont(ctx, 700, 42 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(truncate(topic, 40), cx, cy + 120 * scale);
      ctx.restore();
    }

    /* ===== Chapter dots ===== */
    const dotsP = seg(t, D, 0.35, 0.25, easeOutCubic);
    if (dotsP > 0) {
      ctx.save();
      ctx.globalAlpha = dotsP;
      const dotGap = 36 * scale;
      const dotsW = (total - 1) * dotGap;
      const dotsX = cx - dotsW / 2;
      const dotsY = cy + 180 * scale;

      for (let i = 0; i < total; i++) {
        const dx = dotsX + i * dotGap;
        const isActive = i < current;
        const isCurrent = i === current - 1;
        const r = isCurrent ? 10 * scale * pulse(t, 1.5, 0.88, 1.18) : 6 * scale;

        ctx.beginPath();
        ctx.arc(dx, dotsY, r, 0, Math.PI * 2);

        if (isCurrent) {
          ctx.fillStyle = accent;
          ctx.shadowColor = accent;
          ctx.shadowBlur = 12 * scale;
        } else if (isActive) {
          ctx.fillStyle = withAlpha(accent, 0.5);
          ctx.shadowBlur = 0;
        } else {
          ctx.fillStyle = 'rgba(255,255,255,0.15)';
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      ctx.restore();
    }

    /* ===== Progress percentage ===== */
    const pctP = seg(t, D, 0.5, 0.2, easeOutCubic);
    if (pctP > 0) {
      ctx.save();
      popIn(ctx, pctP, 10 * scale);
      const pct = Math.round((current / Math.max(total, 1)) * 100);
      drawPill(ctx, `${pct}% COMPLETE`, cx, h * 0.82, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.12),
        color: accent, weight: 700, padX: 20 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   45. Source Credibility Citation Card
   ========================================================== */
export const CitationCard = {
  id: 'citation-card',
  name: 'Source Citation Card',
  icon: '📜',
  category: 'Storytelling',
  duration: 4,
  defaults: {
    source: 'Federal Reserve Minutes',
    date: 'JULY 31, 2026',
    quote: 'The Committee judges that the risks to achieving its employment and inflation goals are moving into better balance.',
    page: 'Page 12',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'source', label: 'Source Name',      type: 'text' },
    { key: 'date',   label: 'Date',             type: 'text' },
    { key: 'quote',  label: 'Key Quote / Data', type: 'textarea' },
    { key: 'page',   label: 'Page / Ref',       type: 'text' },
    { key: 'accent', label: 'Accent Color',     type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cardW = Math.min(w * 0.72, 1200 * scale);
    const cardH = h * 0.40;
    const cardX = (w - cardW) / 2;
    const cardY = h * 0.34 + drift(t, 4 * scale, 0.45);

    const slideP = seg(t, D, 0.08, 0.3, easeOutCubic);
    const slideX = cardX - (1 - slideP) * 100 * scale;
    const slideY = cardY + (1 - slideP) * 80 * scale;

    ctx.save();
    popIn(ctx, slideP, 0);

    drawPanel(ctx, slideX, slideY, cardW, cardH, 28, scale);
    drawSheen(ctx, slideX, slideY, cardW, cardH, t, 0.28);

    const innerGrad = ctx.createLinearGradient(slideX, slideY, slideX, slideY + cardH);
    innerGrad.addColorStop(0, 'rgba(255,255,255,0.04)');
    innerGrad.addColorStop(1, 'rgba(255,255,255,0)');
    roundRect(ctx, slideX, slideY, cardW, cardH, 28 * scale);
    ctx.fillStyle = innerGrad;
    ctx.fill();

    ctx.fillStyle = accent;
    roundRect(ctx, slideX, slideY, cardW, 6 * scale, 3 * scale);
    ctx.fill();

    const iconX = slideX + 50 * scale, iconY = slideY + 52 * scale;
    const iconR = 24 * scale * pulse(t, 0.9, 0.94, 1.06);
    ctx.beginPath();
    ctx.arc(iconX, iconY, iconR, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.15);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 700, 22 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('📄', iconX, iconY);

    const srcName = truncate(p.source || '', 40);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 34 * scale);
    ctx.fillStyle = '#ffffff';
    drawMotionBlurText(ctx, srcName, slideX + 90 * scale, slideY + 48 * scale, slideP, '#ffffff', 10 * scale);
    ctx.fillText(srcName, slideX + 90 * scale, slideY + 48 * scale);

    setFont(ctx, 600, 22 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`${p.date || ''}  •  ${p.page || ''}`, slideX + 90 * scale, slideY + 80 * scale);

    const underlineP = seg(t, D, 0.25, 0.25, easeOutCubic);
    drawGrowLine(ctx, slideX + cardW / 2, slideY + 98 * scale, cardW - 80 * scale, underlineP, accent, scale, 3);

    const quoteP = seg(t, D, 0.3, 0.3, easeOutCubic);
    if (quoteP > 0) {
      ctx.globalAlpha = slideP * quoteP;

      const hlP = seg(t, D, 0.38, 0.28, easeOutCubic);
      if (hlP > 0) {
        ctx.fillStyle = withAlpha(accent, 0.16 * hlP);
        roundRect(ctx, slideX + 50 * scale, slideY + 122 * scale, (cardW - 100 * scale) * hlP, 96 * scale, 6 * scale);
        ctx.fill();
        drawSheen(ctx, slideX + 50 * scale, slideY + 122 * scale, (cardW - 100 * scale) * hlP, 96 * scale, t, 0.55);
      }

      setFont(ctx, 800, 80 * scale);
      ctx.fillStyle = withAlpha(accent, 0.3);
      ctx.fillText('"', slideX + 36 * scale, slideY + 160 * scale);

      const quoteText = String(p.quote || '');
      const words = quoteText.split(' ');
      const maxWidth = cardW - 100 * scale;
      let line = '';
      let lineY = slideY + 150 * scale;
      const lineHeight = 38 * scale;

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 500, 28 * scale);
      ctx.fillStyle = '#e2e8f0';

      words.forEach(word => {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && line) {
          ctx.fillText(line, slideX + 60 * scale, lineY);
          line = word;
          lineY += lineHeight;
        } else {
          line = test;
        }
      });
      if (line) ctx.fillText(line, slideX + 60 * scale, lineY);
    }

    const badgeP = seg(t, D, 0.55, 0.2, easeOutBack);
    if (badgeP > 0) {
      ctx.globalAlpha = slideP;
      ctx.save();
      const bx = slideX + cardW - 140 * scale, by = slideY + cardH - 34 * scale;
      ctx.translate(bx, by);
      ctx.scale(slamScale(badgeP) * pulse(t, 1.2, 0.96, 1.05), slamScale(badgeP));
      ctx.translate(-bx, -by);
      drawPill(ctx, '✓ VERIFIED SOURCE', bx, by, {
        fontSize: 18 * scale, bg: withAlpha('#22c55e', 0.14),
        color: '#22c55e', weight: 800, padX: 14 * scale, padY: 6 * scale
      });
      ctx.restore();
    }

    ctx.restore();

    drawImpactRing(ctx, slideX + 50 * scale, slideY + 52 * scale, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   46. Myth vs Reality Debunker
   ========================================================== */
export const MythReality = {
  id: 'myth-reality',
  name: 'Myth vs Reality',
  icon: '🔍',
  category: 'Storytelling',
  duration: 5,
  defaults: {
    myth: 'The Fed prints money to fund government spending.',
    reality: 'The Fed buys bonds to manage interest rates. Treasury issuance funds spending.',
    metric: 'Fed Balance Sheet: $7.4T (bonds, not cash)',
    accent: '#22c55e'
  },
  fields: [
    { key: 'myth',    label: 'Myth Statement',       type: 'textarea' },
    { key: 'reality', label: 'Reality Statement',    type: 'textarea' },
    { key: 'metric',  label: 'Supporting Metric',    type: 'text' },
    { key: 'accent',  label: 'Accent Color',         type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'WHAT EVERYONE THINKS vs THE TRUTH', accent, scale, t, D, 'center');

    const horizontal = w >= h;
    const cardW = horizontal ? w * 0.36 : w * 0.76;
    const cardH = horizontal ? h * 0.42 : h * 0.22;
    const gap = 50 * scale;

    const mythP = seg(t, D, 0.12, 0.3, easeOutCubic);
    const mythX = horizontal ? w * 0.09 : w * 0.12;
    const mythY = (horizontal ? h * 0.30 : h * 0.26) + drift(t, 3 * scale, 0.45);

    ctx.save();
    popIn(ctx, mythP, 0);
    ctx.translate((1 - mythP) * -60 * scale, 0);

    drawPanel(ctx, mythX, mythY, cardW, cardH, 24, scale);
    drawSheen(ctx, mythX, mythY, cardW, cardH, t, 0.26);

    ctx.fillStyle = 'rgba(239,68,68,0.12)';
    roundRect(ctx, mythX, mythY, cardW, 60 * scale, 24 * scale);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 30 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fillText('✗ CONVENTIONAL WISDOM', mythX + 30 * scale, mythY + 30 * scale);

    const mythText = String(p.myth || '');
    const mythWords = mythText.split(' ');
    const maxW = cardW - 60 * scale;
    let mLine = '', mY = mythY + 90 * scale;

    setFont(ctx, 600, 28 * scale);
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    mythWords.forEach(word => {
      const test = mLine ? `${mLine} ${word}` : word;
      if (ctx.measureText(test).width > maxW && mLine) {
        ctx.fillText(mLine, mythX + 30 * scale, mY);
        mLine = word;
        mY += 38 * scale;
      } else mLine = test;
    });
    if (mLine) ctx.fillText(mLine, mythX + 30 * scale, mY);

    ctx.restore();

    const realityP = seg(t, D, 0.35, 0.3, easeOutBack);
    const realX = horizontal ? w * 0.55 : w * 0.12;
    const realY = (horizontal ? h * 0.30 : h * 0.56) + drift(t, 3 * scale, 0.5, 1.3);

    ctx.save();
    popIn(ctx, realityP, 0);
    ctx.translate((1 - realityP) * 60 * scale * (horizontal ? 1 : 0), (1 - realityP) * 40 * scale * (horizontal ? 0 : 1));

    drawPanel(ctx, realX, realY, cardW, cardH, 24, scale);
    drawSheen(ctx, realX, realY, cardW, cardH, t, 0.4);

    ctx.strokeStyle = withAlpha('#22c55e', 0.35 + 0.4 * pulse(t, 1.3, 0.4, 1));
    ctx.lineWidth = 2 * scale;
    roundRect(ctx, realX, realY, cardW, cardH, 24 * scale);
    ctx.stroke();

    ctx.fillStyle = 'rgba(34,197,94,0.12)';
    roundRect(ctx, realX, realY, cardW, 60 * scale, 24 * scale);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 30 * scale);
    ctx.fillStyle = '#22c55e';
    ctx.fillText('✓ UNDERLYING REALITY', realX + 30 * scale, realY + 30 * scale);

    const realText = String(p.reality || '');
    const realWords = realText.split(' ');
    let rLine = '', rY = realY + 90 * scale;

    setFont(ctx, 600, 28 * scale);
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    realWords.forEach(word => {
      const test = rLine ? `${rLine} ${word}` : word;
      if (ctx.measureText(test).width > maxW && rLine) {
        ctx.fillText(rLine, realX + 30 * scale, rY);
        rLine = word;
        rY += 38 * scale;
      } else rLine = test;
    });
    if (rLine) ctx.fillText(rLine, realX + 30 * scale, rY);

    ctx.restore();

    drawGrowLine(
      ctx,
      w / 2,
      horizontal ? mythY + cardH + 28 * scale : (mythY + cardH + realY) / 2,
      horizontal ? w * 0.18 : w * 0.4,
      seg(t, D, 0.50, 0.16, easeOutCubic),
      accent,
      scale,
      3
    );

    const metricP = seg(t, D, 0.6, 0.25, easeOutCubic);
    if (metricP > 0) {
      ctx.save();
      popIn(ctx, metricP, 10 * scale);
      drawPill(ctx, `📊 ${p.metric || ''}`, w / 2, h * 0.84, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.14),
        color: accent, weight: 700, padX: 24 * scale, padY: 9 * scale
      });
      ctx.restore();
    }

    const stampP = seg(t, D, 0.7, 0.2, easeOutBack);
    const stampX = w * 0.78, stampY = h * 0.26;
    if (stampP > 0) {
      ctx.save();
      ctx.translate(stampX, stampY);
      ctx.rotate(-0.15);
      ctx.scale(slamScale(stampP) * pulse(t, 1.15, 0.96, 1.06), slamScale(stampP));
      ctx.globalAlpha = stampP;
      setFont(ctx, 900, 56 * scale);
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 4 * scale;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      drawMotionBlurText(ctx, 'DEBUNKED', 0, 0, stampP, '#22c55e', 12 * scale);
      ctx.strokeText('DEBUNKED', 0, 0);
      ctx.fillStyle = withAlpha('#22c55e', 0.15);
      ctx.fillText('DEBUNKED', 0, 0);
      ctx.restore();
    }

    drawImpactRing(ctx, realX + cardW / 2, realY + 30 * scale, seg(t, D, 0.58, 0.18, easeOutCubic), '#22c55e', scale);
  }
};

/* ==========================================================
   47. Community Poll Discussion Prompt
   ========================================================== */
export const PollPrompt = {
  id: 'poll-prompt',
  name: 'Community Poll Card',
  icon: '💬',
  category: 'Storytelling',
  duration: 4,
  defaults: {
    question: 'Oil Spike vs Fed Cuts: What breaks first?',
    optionA: 'Oil prices collapse',
    optionB: 'Fed pauses cuts',
    cta: 'Drop your take in the comments 👇',
    accent: '#a78bfa'
  },
  fields: [
    { key: 'question', label: 'Poll Question', type: 'text' },
    { key: 'optionA',  label: 'Option A',      type: 'text' },
    { key: 'optionB',  label: 'Option B',      type: 'text' },
    { key: 'cta',      label: 'CTA Sub-text',  type: 'text' },
    { key: 'accent',   label: 'Accent Color',  type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cardW = Math.min(w * 0.70, 1100 * scale);
    const cardH = 330 * scale;
    const cardX = (w - cardW) / 2;
    const cardY = h / 2 - cardH / 2;

    const slideP = seg(t, D, 0.08, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = slideP;
    ctx.translate(0, (1 - slideP) * 120 * scale);

    drawPanel(ctx, cardX, cardY, cardW, cardH, 28, scale);
    ctx.fillStyle = accent;
    roundRect(ctx, cardX, cardY, cardW, 6 * scale, 3 * scale);
    ctx.fill();

    // Icon
    const iconPulse = 1 + Math.sin(t * 3) * 0.08;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 400, 44 * scale * iconPulse);
    ctx.fillStyle = accent;
    ctx.fillText('💬', cardX + cardW / 2, cardY + 52 * scale);

    // Question (auto-fit)
    const qP = seg(t, D, 0.2, 0.25, easeOutCubic);
    ctx.globalAlpha = slideP * qP;
    fitFont(ctx, 800, 42 * scale, p.question || '', cardW - 80 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.question || '', cardX + cardW / 2, cardY + 118 * scale);

    // Options
    const optP = seg(t, D, 0.35, 0.25, easeOutCubic);
    if (optP > 0) {
      ctx.globalAlpha = slideP * optP;
      const optW = (cardW - 80 * scale) / 2;
      const optH = 84 * scale;
      const optY = cardY + 162 * scale;

      [
        { t: 'OPTION A', v: p.optionA, x: cardX + 30 * scale },
        { t: 'OPTION B', v: p.optionB, x: cardX + 30 * scale + optW + 20 * scale }
      ].forEach(o => {
        roundRect(ctx, o.x, optY, optW, optH, 16 * scale);
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.15)';
        ctx.lineWidth = 2 * scale;
        ctx.stroke();

        ctx.textAlign = 'center';
        setFont(ctx, 700, 19 * scale);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(o.t, o.x + optW / 2, optY + 26 * scale);
        fitFont(ctx, 700, 26 * scale, o.v || '', optW - 30 * scale);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(o.v || '', o.x + optW / 2, optY + 58 * scale);
      });
    }

    // CTA — icon + text measured as ONE centered group
    const ctaP = seg(t, D, 0.55, 0.25, easeOutCubic);
    if (ctaP > 0) {
      const cPulse = 0.7 + Math.sin(t * 4) * 0.3;
      const ctaText = p.cta || 'Comment below! 👇';
      const ctaY = cardY + cardH - 46 * scale;

      setFont(ctx, 700, 28 * scale);
      const textW = ctx.measureText(ctaText).width;
      const iconW = 36 * scale;
      const totalW = iconW + 12 * scale + textW;
      const startX = cardX + cardW / 2 - totalW / 2;

      ctx.globalAlpha = slideP * ctaP * cPulse;
      setFont(ctx, 400, 32 * scale);
      ctx.textAlign = 'center';
      ctx.fillText('💬', startX + iconW / 2, ctaY);

      ctx.globalAlpha = slideP * ctaP;
      setFont(ctx, 700, 28 * scale);
      ctx.fillStyle = accent;
      ctx.textAlign = 'left';
      ctx.fillText(ctaText, startX + iconW + 12 * scale, ctaY);
    }

    ctx.restore();
  }
};

/* ==========================================================
   48. Executive Subscribe Endscreen
   ========================================================== */
export const SubscribeEndscreen = {
  id: 'subscribe-endscreen',
  name: 'Subscribe Endscreen',
  icon: '🔔',
  category: 'Storytelling',
  duration: 5,
  defaults: {
    channelHandle: '@MacroDocket',
    milestone: '100K SUBSCRIBERS',
    ctaText: 'SUBSCRIBE FOR DAILY MARKET INTELLIGENCE',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'channelHandle', label: 'Channel Handle',       type: 'text' },
    { key: 'milestone',     label: 'Milestone Tag',        type: 'text' },
    { key: 'ctaText',       label: 'Call to Action Text',  type: 'text' },
    { key: 'accent',        label: 'Accent Color',         type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const cx = w / 2;

    /* ===== Gold particle dust ===== */
    const particleP = seg(t, D, 0.1, 0.3, easeOutCubic);
    if (particleP > 0) {
      ctx.save();
      ctx.globalAlpha = particleP;
      for (let i = 0; i < 30; i++) {
        const seed = i * 73.7;
        const px = (seed * 13.3) % w;
        const baseY = h - ((t * 30 * scale + seed * 5) % (h * 1.2));
        const py = baseY;
        const pr = (1 + (i % 3)) * scale;
        const alpha = 0.1 + (i % 5) * 0.06;

        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha(accent, alpha);
        ctx.fill();
      }
      ctx.restore();
    }

    /* ===== Frosted glass card ===== */
    const cardW = Math.min(w * 0.60, 900 * scale);
    const cardH = h * 0.42;
    const cardX = (w - cardW) / 2;
    const cardY = h * 0.30;

    const cardP = seg(t, D, 0.15, 0.3, easeOutBack);
    ctx.save();
    ctx.globalAlpha = cardP;
    ctx.translate(0, (1 - cardP) * 30 * scale);

    drawPanel(ctx, cardX, cardY, cardW, cardH, 30, scale);

    // Luxury gold border
    ctx.strokeStyle = withAlpha(accent, 0.3);
    ctx.lineWidth = 2 * scale;
    roundRect(ctx, cardX + 8 * scale, cardY + 8 * scale, cardW - 16 * scale, cardH - 16 * scale, 24 * scale);
    ctx.stroke();

    /* ===== Bell icon with ring animation ===== */
    const bellP = seg(t, D, 0.25, 0.25, easeOutBack);
    const ringSwing = Math.sin(t * 6) * 0.15 * seg(t, D, 0.35, 0.4, x => x);

    ctx.save();
    ctx.globalAlpha = cardP * bellP;
    ctx.translate(cx, cardY + 80 * scale);
    ctx.rotate(ringSwing);

    // Bell circle
    ctx.beginPath();
    ctx.arc(0, 0, 44 * scale, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.15);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3 * scale;
    ctx.stroke();

    // Bell emoji
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 400, 44 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('🔔', 0, 2 * scale);

    ctx.restore();

    /* ===== Channel handle ===== */
    const handleP = seg(t, D, 0.35, 0.25, easeOutCubic);
    ctx.globalAlpha = cardP * handleP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 56 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.channelHandle || '@MacroDocket', cx, cardY + 160 * scale);

    /* ===== Milestone badge ===== */
    const mileP = seg(t, D, 0.45, 0.2, easeOutBack);
    if (mileP > 0) {
      ctx.globalAlpha = cardP * mileP;
      drawPill(ctx, `🏆 ${p.milestone || ''}`, cx, cardY + 210 * scale, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.18),
        color: accent, weight: 800, padX: 22 * scale, padY: 9 * scale
      });
    }

    /* ===== Subscribe button (gold, glowing) ===== */
    const btnP = seg(t, D, 0.55, 0.25, easeOutBack);
    if (btnP > 0) {
      const btnW = 380 * scale * btnP;
      const btnH = 76 * scale * btnP;
      const btnX = cx - btnW / 2;
      const btnY = cardY + 260 * scale;

      ctx.globalAlpha = cardP * btnP;

      // Gold gradient button
      const btnGrad = ctx.createLinearGradient(btnX, btnY, btnX + btnW, btnY + btnH);
      btnGrad.addColorStop(0, '#d4a017');
      btnGrad.addColorStop(0.5, '#f5d442');
      btnGrad.addColorStop(1, '#d4a017');

      roundRect(ctx, btnX, btnY, btnW, btnH, btnH / 2);
      ctx.fillStyle = btnGrad;
      ctx.shadowColor = '#f5d442';
      ctx.shadowBlur = 24 * scale;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Button text
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 32 * scale);
      ctx.fillStyle = '#050a12';
      ctx.fillText('SUBSCRIBE', cx, btnY + btnH / 2);
    }

    /* ===== CTA text ===== */
    const ctaP = seg(t, D, 0.7, 0.2, easeOutCubic);
    if (ctaP > 0) {
      ctx.globalAlpha = cardP * ctaP;
      setFont(ctx, 600, 26 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(p.ctaText || '', cx, cardY + cardH - 30 * scale);
    }

    ctx.restore();
  }
};
