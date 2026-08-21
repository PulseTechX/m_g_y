/* ============================================
   engagement-deepdive.js
   Engagement & retention (6):
   1. Comment of the Day
   2. Poll Results Reveal
   3. Prediction Scorecard
   4. Term of the Day
   5. Midway Recap (Rewind)
   6. Next Video Teaser
   Company deep-dive extras (4):
   7. Analyst Ratings Board
   8. Price Target Ladder
   9. Insider Activity
   10. Institutional Holders
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines, wrapText,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawSheen, drawMotionBlurText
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

function initialsOf(name) {
  return String(name || '?').split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase();
}

function tickMul(t, i, amp = 0.0007) {
  return 1 + Math.sin(t * 11.2 + i * 2.17) * amp;
}

function countUpText(str, p) {
  const s = String(str ?? '');
  const m = s.match(/^([^\d\-+]*)([-+]?\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m || p >= 0.999) return s;
  const num = parseFloat(m[2].replace(/,/g, ''));
  if (!isFinite(num)) return s;
  const dec = (m[2].split('.')[1] || '').length;
  return m[1] + (num * p).toFixed(dec) + m[3];
}

/* ==========================================================
   1. COMMENT OF THE DAY
   ========================================================== */
export const CommentOfTheDay = {
  id: 'comment-of-the-day',
  name: 'Comment of the Day',
  icon: '💬',
  category: 'Engagement',
  duration: 5,
  defaults: {
    username: 'DividendDan',
    handle: '@dandivides',
    comment: 'Finally someone explained why the CPI print matters more than the headline number. Instant sub!',
    likes: '2,418',
    accent: '#a78bfa'
  },
  fields: [
    { key: 'username', label: 'Username', type: 'text' },
    { key: 'handle',   label: 'Handle',   type: 'text' },
    { key: 'comment',  label: 'Comment',  type: 'textarea' },
    { key: 'likes',    label: 'Likes',    type: 'text' },
    { key: 'accent',   label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    // Measure first for dynamic card height
    const cardW = Math.min(w * 0.72, 1100 * scale);
    setFont(ctx, 600, 30 * scale);
    const lines = wrapText(ctx, p.comment || '', cardW - 170 * scale).slice(0, 4);
    const cardH = 280 * scale + lines.length * 46 * scale;
    const cardX = (w - cardW) / 2;
    const cardY = (h - cardH) / 2;

    const cardP = seg(t, D, 0.08, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cardP;
    ctx.translate(0, (1 - cardP) * 60 * scale);

    drawPanel(ctx, cardX, cardY, cardW, cardH, 28, scale);

    // Ribbon overlapping top edge
    drawPill(ctx, '💬 COMMENT OF THE DAY', cardX + cardW / 2, cardY, {
      fontSize: 24 * scale, bg: withAlpha(accent, 0.9), color: '#050a12',
      weight: 900, padX: 24 * scale, padY: 10 * scale
    });

    // Avatar
    const avR = 46 * scale;
    const avX = cardX + 80 * scale, avY = cardY + 110 * scale;
    const avP = seg(t, D, 0.2, 0.25, easeOutBack);
    ctx.globalAlpha = cardP * avP;
    ctx.beginPath();
    ctx.arc(avX, avY, avR, 0, Math.PI * 2);
    const avGrad = ctx.createLinearGradient(avX - avR, avY - avR, avX + avR, avY + avR);
    avGrad.addColorStop(0, withAlpha(accent, 0.5));
    avGrad.addColorStop(1, withAlpha(accent, 0.15));
    ctx.fillStyle = avGrad;
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3 * scale;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, avR * 0.8);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(initialsOf(p.username), avX, avY);

    // Name + handle
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 30 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(truncate(p.username || '', 24), avX + avR + 26 * scale, avY - 4 * scale);
    setFont(ctx, 600, 24 * scale);
    ctx.fillStyle = '#64748b';
    ctx.fillText(truncate(p.handle || '', 26), avX + avR + 26 * scale, avY + 30 * scale);

    // Comment lines staggered
    lines.forEach((ln, i) => {
      const lP = seg(t, D, 0.3 + i * 0.08, 0.22, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = cardP * lP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 600, 30 * scale);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(ln, cardX + 80 * scale, cardY + 200 * scale + i * 46 * scale);
      ctx.restore();
    });

    // Likes pill (pulsing heart)
    const likeP = seg(t, D, 0.55, 0.2, easeOutBack);
    if (likeP > 0) {
      const pulse = 1 + Math.sin(t * 4) * 0.08;
      ctx.save();
      ctx.globalAlpha = cardP * likeP;
      ctx.translate(cardX + 80 * scale, cardY + cardH - 60 * scale);
      ctx.scale(pulse, pulse);
      drawPill(ctx, `❤️ ${p.likes || '0'}`, 60 * scale, 0, {
        fontSize: 24 * scale, bg: withAlpha('#ef4444', 0.14), color: '#ef4444',
        weight: 800, padX: 18 * scale, padY: 8 * scale
      });
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = cardP * likeP * 0.7;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText('FEATURED VIEWER', cardX + cardW - 40 * scale, cardY + cardH - 60 * scale);
      ctx.restore();
    }

    ctx.restore();
  }
};

/* ==========================================================
   2. POLL RESULTS REVEAL
   ========================================================== */
export const PollResults = {
  id: 'poll-results',
  name: 'Poll Results Reveal',
  icon: '📊',
  category: 'Engagement',
  duration: 5,
  defaults: {
    question: 'What breaks first: oil spike or Fed cuts?',
    options: 'Oil prices collapse | 38\nFed pauses cuts | 47\nBoth at once | 15',
    totalVotes: '12,408',
    accent: '#a78bfa'
  },
  fields: [
    { key: 'question',   label: 'Poll Question', type: 'text' },
    { key: 'options',    label: 'Rows (Option | %)', type: 'textarea' },
    { key: 'totalVotes', label: 'Total Votes', type: 'text' },
    { key: 'accent',     label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, "YESTERDAY'S POLL RESULTS", accent, scale, t, D, 'left');

    const qP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = qP;
    fitText(ctx, 700, 34 * scale, '“' + (p.question || '') + '”', w * 0.62);
    ctx.fillStyle = '#e2e8f0';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('“' + (p.question || '') + '”', w * 0.06, h * 0.22);
    rightPill(ctx, `🗳️ ${p.totalVotes || '0'} VOTES`, w * 0.94, h * 0.22, {
      fontSize: 20 * scale, bg: 'rgba(255,255,255,0.06)', color: '#94a3b8',
      weight: 700, padX: 16 * scale, padY: 7 * scale
    });
    ctx.restore();

    const opts = parseLines(p.options).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { label: parts[0] || '', pct: parseFloat(parts[1]) || 0 };
    }).slice(0, 4);
    if (!opts.length) return;
    const winner = opts.reduce((a, b) => (b.pct > a.pct ? b : a), opts[0]);

    const startY = h * 0.34;
    const rowH = Math.min(110 * scale, (h * 0.52) / opts.length);

    let winY = startY;
    opts.forEach((o, i) => {
      const y = startY + i * rowH + drift(t, 1.1 * scale, 1.05, i);
      const isWin = o === winner;
      const color = isWin ? accent : '#64748b';
      const rP = seg(t, D, 0.15 + i * 0.12, 0.3, easeOutCubic);
      if (rP <= 0) return;
      if (isWin) winY = y;

      ctx.save();
      popIn(ctx, rP, 40 * scale);

      if (isWin) {
        roundRect(ctx, w * 0.04, y + 8 * scale, w * 0.92, rowH - 16 * scale, 14 * scale);
        ctx.fillStyle = withAlpha(accent, 0.08 * pulse(t, 1.4, 0.55, 1));
        ctx.fill();
        ctx.save();
        roundRect(ctx, w * 0.04, y + 8 * scale, w * 0.92, rowH - 16 * scale, 14 * scale);
        ctx.clip();
        drawSheen(ctx, w * 0.04, y + 8 * scale, w * 0.92, rowH - 16 * scale, t, 0.5);
        ctx.restore();
      }

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      fitText(ctx, 700, 26 * scale, (isWin ? '👑 ' : '') + o.label, w * 0.30);
      ctx.fillStyle = isWin ? '#ffffff' : '#94a3b8';
      ctx.fillText((isWin ? '👑 ' : '') + o.label, w * 0.06, y + rowH / 2);

      const barX = w * 0.40, barW = w * 0.44;
      roundRect(ctx, barX, y + rowH / 2 - 16 * scale, barW, 32 * scale, 16 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      const tick = rP > 0.92 ? tickMul(t, i, 0.008) : 1;
      const bw = (o.pct / 100) * barW * easeOutCubic(rP) * tick * (isWin ? pulse(t, 1.2, 0.97, 1) : 1);
      if (bw > 0) {
        roundRect(ctx, barX, y + rowH / 2 - 16 * scale, bw, 32 * scale, 16 * scale);
        ctx.fillStyle = withAlpha(color, isWin ? 0.9 : 0.4);
        if (isWin) { ctx.shadowColor = accent; ctx.shadowBlur = 16 * scale * pulse(t, 1.3, 0.6, 1); }
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      const countP = seg(t, D, 0.25 + i * 0.12, 0.3, easeOutExpo);
      const shown = Math.round(o.pct * countP * (rP > 0.95 ? tick : 1));
      ctx.save();
      ctx.translate(w * 0.90, y + rowH / 2);
      if (isWin) ctx.scale(slamScale(Math.min(1, countP + 0.15)), slamScale(Math.min(1, countP + 0.15)));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 32 * scale);
      ctx.fillStyle = isWin ? accent : '#94a3b8';
      ctx.fillText(shown + '%', 0, 0);
      ctx.restore();

      ctx.restore();
    });

    drawImpactRing(ctx, w * 0.62, winY + rowH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const footP = seg(t, D, 0.7, 0.2, easeOutCubic);
    if (footP > 0) {
      ctx.save();
      ctx.globalAlpha = footP;
      drawPill(ctx, "TODAY'S POLL IS IN THE COMMENTS — VOTE NOW! 👇", w / 2, h * 0.90, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.14), color: accent,
        weight: 800, padX: 24 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   3. PREDICTION SCORECARD
   ========================================================== */
export const PredictionScorecard = {
  id: 'prediction-scorecard',
  name: 'Prediction Scorecard',
  icon: '🎯',
  category: 'Engagement',
  duration: 5,
  defaults: {
    calls: 'NVDA to $150 by Q3 | Aug 12 | hit\nOil back under $70 | Jul 02 | miss\nFed holds in September | Sep 18 | hit\nGold new ATH | May 20 | hit',
    accent: '#22c55e'
  },
  fields: [
    { key: 'calls',  label: 'Rows (Call | Date | hit/miss)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'CHANNEL PREDICTION SCORECARD', accent, scale, t, D, 'left');

    const calls = parseLines(p.calls).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { call: parts[0] || '', date: parts[1] || '', hit: /^h/i.test(parts[2] || '') };
    }).slice(0, 5);
    if (!calls.length) return;

    const wins = calls.filter(c => c.hit).length;
    const losses = calls.length - wins;
    const acc = Math.round((wins / calls.length) * 100);

    const recP = seg(t, D, 0.08, 0.2, easeOutBack);
    const accP = seg(t, D, 0.1, 0.45, easeOutExpo);
    if (recP > 0) {
      ctx.save();
      ctx.globalAlpha = recP * pulse(t, 1.2, 0.75, 1);
      rightPill(ctx, `${wins}W – ${losses}L  •  ${Math.round(acc * accP)}% HIT RATE`, w * 0.94, h * 0.115, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 18 * scale, padY: 8 * scale
      });
      ctx.restore();
    }

    const listX = w * 0.06, listW = w * 0.88;
    const startY = h * 0.27;
    const gap = 14 * scale;
    const rowH = Math.min(92 * scale, (h * 0.58 - gap * (calls.length - 1)) / calls.length);

    let ringX = listX + listW - 110 * scale, ringY = startY + rowH / 2;
    calls.forEach((c, i) => {
      const y = startY + i * (rowH + gap) + drift(t, 1.1 * scale, 1.05, i);
      const color = c.hit ? '#22c55e' : '#ef4444';
      const rP = seg(t, D, 0.12 + i * 0.1, 0.26, easeOutCubic);
      if (rP <= 0) return;

      ctx.save();
      popIn(ctx, rP, 50 * scale);

      drawPanel(ctx, listX, y, listW, rowH, 16, scale);
      if (c.hit) {
        ctx.save();
        roundRect(ctx, listX, y, listW, rowH, 16 * scale);
        ctx.clip();
        drawSheen(ctx, listX, y, listW, rowH, t + i * 0.15, 0.42);
        ctx.restore();
      }
      ctx.fillStyle = color;
      roundRect(ctx, listX, y, 7 * scale, rowH, 3.5 * scale);
      ctx.fill();

      setFont(ctx, 700, 20 * scale);
      const dW = ctx.measureText(c.date).width + 28 * scale;
      roundRect(ctx, listX + 26 * scale, y + rowH / 2 - 20 * scale, dW, 40 * scale, 10 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(c.date, listX + 26 * scale + dW / 2, y + rowH / 2);

      ctx.textAlign = 'left';
      fitText(ctx, 700, 26 * scale, c.call, listW - 320 * scale);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(c.call, listX + 26 * scale + dW + 24 * scale, y + rowH / 2);

      const stP = seg(t, D, 0.25 + i * 0.1, 0.2, easeOutBack);
      const stX = listX + listW - 110 * scale, stY = y + rowH / 2;
      if (c.hit && i === calls.findIndex(x => x.hit)) { ringX = stX; ringY = stY; }
      if (stP > 0) {
        ctx.save();
        ctx.globalAlpha = rP * stP * (c.hit ? pulse(t, 1.3, 0.75, 1) : 1);
        ctx.translate(stX, stY);
        ctx.rotate(-0.08);
        ctx.scale(slamScale(stP), slamScale(stP));
        setFont(ctx, 900, 24 * scale);
        const stText = c.hit ? '✓ HIT' : '✗ MISS';
        const stW = ctx.measureText(stText).width + 32 * scale;
        roundRect(ctx, -stW / 2, -22 * scale, stW, 44 * scale, 8 * scale);
        ctx.strokeStyle = color;
        ctx.lineWidth = 3 * scale;
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        drawMotionBlurText(ctx, stText, 0, 0, stP, color, 10 * scale);
        ctx.fillText(stText, 0, 0);
        ctx.restore();
      }

      ctx.restore();
    });

    drawImpactRing(ctx, ringX, ringY, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const footP = seg(t, D, 0.75, 0.18, easeOutCubic);
    if (footP > 0) {
      ctx.save();
      ctx.globalAlpha = footP * 0.7;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 18 * scale);
      ctx.fillStyle = '#64748b';
      ctx.fillText('WE TRACK EVERY CALL — ACCOUNTABILITY BUILDS TRUST', w / 2, h * 0.92);
      ctx.restore();
    }
  }
};

/* ==========================================================
   4. TERM OF THE DAY
   ========================================================== */
export const TermOfTheDay = {
  id: 'term-of-the-day',
  name: 'Term of the Day',
  icon: '📖',
  category: 'Engagement',
  duration: 5,
  defaults: {
    term: 'Yield Curve Inversion',
    tag: 'noun • finance',
    definition: 'When short-term interest rates rise above long-term rates, historically a reliable predictor of economic recession within 12-18 months.',
    example: '“The 2s10s inversion deepened to -45bps this week.”',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'term',       label: 'Term', type: 'text' },
    { key: 'tag',        label: 'Tag (noun • finance)', type: 'text' },
    { key: 'definition', label: 'Definition', type: 'textarea' },
    { key: 'example',    label: 'Example Sentence', type: 'text' },
    { key: 'accent',     label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    const cardW = Math.min(w * 0.72, 1150 * scale);
    setFont(ctx, 500, 28 * scale);
    const defLines = wrapText(ctx, p.definition || '', cardW - 140 * scale).slice(0, 5);
    const cardH = 300 * scale + defLines.length * 42 * scale;
    const cardX = (w - cardW) / 2;
    const cardY = (h - cardH) / 2;

    const cardP = seg(t, D, 0.08, 0.3, easeOutCubic);
    ctx.save();
    popIn(ctx, cardP, 40 * scale);
    ctx.translate(0, drift(t, 1.8 * scale, 0.65, 0));

    drawPanel(ctx, cardX, cardY, cardW, cardH, 28, scale);
    ctx.save();
    roundRect(ctx, cardX, cardY, cardW, cardH, 28 * scale);
    ctx.clip();
    drawSheen(ctx, cardX, cardY, cardW, cardH, t, 0.3);
    ctx.restore();
    ctx.fillStyle = accent;
    roundRect(ctx, cardX, cardY, 10 * scale, cardH, 5 * scale);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 22 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('📖 TERM OF THE DAY', cardX + 50 * scale, cardY + 55 * scale);

    const termP = seg(t, D, 0.16, 0.28, easeOutBack);
    const termX = cardX + 50 * scale, termY = cardY + 130 * scale;
    ctx.save();
    ctx.globalAlpha = cardP * termP;
    ctx.translate(termX + 80 * scale, termY - 16 * scale);
    ctx.scale(slamScale(termP), slamScale(termP));
    ctx.translate(-(termX + 80 * scale), -(termY - 16 * scale));
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    fitText(ctx, 900, 56 * scale, p.term || '', cardW - 260 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 16 * scale * pulse(t, 1.15, 0.35, 1);
    drawMotionBlurText(ctx, p.term || '', termX, termY, termP, '#ffffff', 18 * scale);
    ctx.fillText(p.term || '', termX, termY);
    ctx.shadowBlur = 0;
    const ulP = seg(t, D, 0.28, 0.22, easeOutCubic);
    const ulW = Math.min(ctx.measureText(p.term || '').width, cardW - 260 * scale) * ulP;
    ctx.fillStyle = accent;
    roundRect(ctx, termX, termY + 10 * scale, ulW, 4 * scale, 2 * scale);
    ctx.fill();
    ctx.restore();

    const tagP = seg(t, D, 0.26, 0.2, easeOutBack);
    if (tagP > 0) {
      ctx.save();
      ctx.globalAlpha = cardP * tagP;
      ctx.translate(cardX + cardW - 90 * scale, cardY + 112 * scale);
      ctx.scale(slamScale(tagP), slamScale(tagP));
      ctx.translate(-(cardX + cardW - 90 * scale), -(cardY + 112 * scale));
      rightPill(ctx, p.tag || 'noun', cardX + cardW - 50 * scale, cardY + 112 * scale, {
        fontSize: 20 * scale, bg: withAlpha(accent, 0.14 * pulse(t, 1.2, 0.7, 1)), color: accent,
        weight: 700, padX: 16 * scale, padY: 7 * scale
      });
      ctx.restore();
    }

    defLines.forEach((ln, i) => {
      const lP = seg(t, D, 0.3 + i * 0.06, 0.2, easeOutCubic);
      ctx.save();
      popIn(ctx, cardP * lP, 14 * scale);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 500, 28 * scale);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(ln, cardX + 50 * scale, cardY + 190 * scale + i * 42 * scale);
      ctx.restore();
    });

    const exP = seg(t, D, 0.6, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cardP * exP;
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 2 * scale;
    const divY = cardY + 200 * scale + defLines.length * 42 * scale;
    ctx.beginPath();
    ctx.moveTo(cardX + 50 * scale, divY);
    ctx.lineTo(cardX + cardW - 50 * scale, divY);
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 900, 40 * scale);
    ctx.fillStyle = withAlpha(accent, 0.35 * pulse(t, 1.1, 0.5, 1));
    ctx.fillText('“', cardX + 50 * scale, divY + 50 * scale);
    setFont(ctx, 500, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('EXAMPLE:  ' + (p.example || ''), cardX + 80 * scale, divY + 42 * scale);
    ctx.restore();

    ctx.restore();
    drawImpactRing(ctx, termX + 40 * scale, termY - 16 * scale, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
  }
};

/* ==========================================================
   5. MIDWAY RECAP (REWIND)
   ========================================================== */
export const MidwayRecap = {
  id: 'midway-recap',
  name: 'Midway Recap',
  icon: '⏪',
  category: 'Engagement',
  duration: 4,
  defaults: {
    bullets: 'Futures pointed higher ahead of CPI\nNVDA gapped +6% on earnings beat\nOil reclaimed $78 after OPEC+ surprise',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'bullets', label: 'Recap Bullets (one per line)', type: 'textarea' },
    { key: 'accent',  label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, '⏪ REWIND — SO FAR TODAY', accent, scale, t, D, 'center');

    const barP = seg(t, D, 0.1, 0.3, easeOutCubic);
    const barX = w * 0.20, barW = w * 0.60, barY = h * 0.24;
    ctx.save();
    ctx.globalAlpha = barP;
    roundRect(ctx, barX, barY, barW, 10 * scale, 5 * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    roundRect(ctx, barX, barY, barW * 0.5 * barP, 10 * scale, 5 * scale);
    ctx.fillStyle = accent;
    ctx.fill();
    const phX = barX + barW * 0.5 * barP;
    ctx.beginPath();
    ctx.arc(phX, barY + 5 * scale, 12 * scale * pulse(t, 1.8, 0.88, 1.16), 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 10 * scale;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.save();
    ctx.translate(phX, barY - 30 * scale);
    ctx.scale(slamScale(barP), slamScale(barP));
    ctx.translate(-phX, -(barY - 30 * scale));
    drawPill(ctx, 'YOU ARE HERE', phX, barY - 30 * scale, {
      fontSize: 16 * scale, bg: withAlpha(accent, 0.9), color: '#050a12',
      weight: 900, padX: 12 * scale, padY: 5 * scale
    });
    ctx.restore();
    ctx.restore();

    const bullets = parseLines(p.bullets).slice(0, 4);
    const startY = h * 0.38;
    const rowH = Math.min(100 * scale, (h * 0.46) / Math.max(bullets.length, 1));
    let liveIdx = 0;
    bullets.forEach((_, i) => {
      if (seg(t, D, 0.2 + i * 0.12, 0.26, easeOutCubic) > 0.5) liveIdx = i;
    });

    bullets.forEach((b, i) => {
      const y = startY + i * rowH + drift(t, 1.1 * scale, 1.05, i);
      const bP = seg(t, D, 0.2 + i * 0.12, 0.26, easeOutCubic);
      if (bP <= 0) return;
      const isLive = i === liveIdx;

      ctx.save();
      popIn(ctx, bP, 40 * scale);

      if (isLive) {
        roundRect(ctx, w * 0.05, y + 8 * scale, w * 0.90, rowH - 16 * scale, 14 * scale);
        ctx.fillStyle = withAlpha(accent, 0.08 * pulse(t, 1.3, 0.55, 1));
        ctx.fill();
        ctx.save();
        roundRect(ctx, w * 0.05, y + 8 * scale, w * 0.90, rowH - 16 * scale, 14 * scale);
        ctx.clip();
        drawSheen(ctx, w * 0.05, y + 8 * scale, w * 0.90, rowH - 16 * scale, t, 0.48);
        ctx.restore();
      }

      const icX = w * 0.10, icY = y + rowH / 2;
      ctx.save();
      ctx.translate(icX, icY);
      ctx.scale(slamScale(bP) * (isLive ? pulse(t, 1.5, 0.94, 1.08) : 1), slamScale(bP) * (isLive ? pulse(t, 1.5, 0.94, 1.08) : 1));
      ctx.translate(-icX, -icY);
      ctx.beginPath();
      ctx.arc(icX, icY, 26 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.15);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 400, 24 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('⚡', icX, icY);
      ctx.restore();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      const shown = countUpText(b, seg(t, D, 0.22 + i * 0.12, 0.28, easeOutExpo));
      fitText(ctx, isLive ? 800 : 700, 30 * scale, shown, w * 0.76);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(shown, icX + 50 * scale, icY);

      ctx.restore();
    });

    drawImpactRing(ctx, phX, barY + 5 * scale, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const backP = seg(t, D, 0.7, 0.2, easeOutCubic);
    if (backP > 0) {
      ctx.save();
      ctx.globalAlpha = backP;
      drawPill(ctx, ' NOW BACK TO OUR NEXT STORY…', w / 2, h * 0.88, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.14), color: accent,
        weight: 800, padX: 24 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   6. NEXT VIDEO TEASER
   ========================================================== */
export const NextVideoTeaser = {
  id: 'next-video-teaser',
  name: 'Next Video Teaser',
  icon: '▶️',
  category: 'Engagement',
  duration: 4,
  defaults: {
    title: 'The $100B AI Datacenter Buildout',
    hook: 'Who pays for all this power? The answer surprises you.',
    when: 'TOMORROW • 7:00 AM ET',
    accent: '#ef4444'
  },
  fields: [
    { key: 'title',  label: 'Video Title', type: 'text' },
    { key: 'hook',   label: 'Hook Line', type: 'text' },
    { key: 'when',   label: 'Publish Time', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    const cardW = Math.min(w * 0.76, 1200 * scale);
    const cardH = horizontal ? h * 0.40 : h * 0.50;
    const cardX = (w - cardW) / 2;
    const cardY = (h - cardH) / 2;

    const cardP = seg(t, D, 0.08, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cardP;
    ctx.translate(0, (1 - cardP) * 40 * scale);

    drawPanel(ctx, cardX, cardY, cardW, cardH, 28, scale);

    // "UP NEXT" label
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 22 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('▶ UP NEXT', cardX + 50 * scale, cardY + 50 * scale);

    // Play button with pulse rings
    const pbX = horizontal ? cardX + 150 * scale : cardX + cardW / 2;
    const pbY = horizontal ? cardY + cardH / 2 + 20 * scale : cardY + 170 * scale;
    const pbR = (horizontal ? 70 : 60) * scale;

    for (let r = 0; r < 2; r++) {
      const phase = ((t * 0.6 + r * 0.5) % 1);
      ctx.beginPath();
      ctx.arc(pbX, pbY, pbR + phase * 40 * scale, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha(accent, (1 - phase) * 0.3);
      ctx.lineWidth = 2.5 * scale;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(pbX, pbY, pbR, 0, Math.PI * 2);
    const pbGrad = ctx.createLinearGradient(pbX - pbR, pbY - pbR, pbX + pbR, pbY + pbR);
    pbGrad.addColorStop(0, accent);
    pbGrad.addColorStop(1, withAlpha(accent, 0.6));
    ctx.fillStyle = pbGrad;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 24 * scale;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Triangle
    ctx.beginPath();
    ctx.moveTo(pbX - pbR * 0.3, pbY - pbR * 0.45);
    ctx.lineTo(pbX - pbR * 0.3, pbY + pbR * 0.45);
    ctx.lineTo(pbX + pbR * 0.55, pbY);
    ctx.closePath();
    ctx.fillStyle = '#050a12';
    ctx.fill();

    // Title + hook
    const tX = horizontal ? cardX + 270 * scale : cardX + 50 * scale;
    const tY = horizontal ? cardY + cardH * 0.42 : cardY + 280 * scale;
    const tP = seg(t, D, 0.2, 0.25, easeOutCubic);
    ctx.globalAlpha = cardP * tP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    fitText(ctx, 800, 42 * scale, p.title || '', cardW - (horizontal ? 330 : 100) * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.title || '', tX, tY);

    const hP = seg(t, D, 0.35, 0.25, easeOutCubic);
    ctx.globalAlpha = cardP * hP;
    fitText(ctx, 500, 26 * scale, p.hook || '', cardW - (horizontal ? 330 : 100) * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.hook || '', tX, tY + 48 * scale);

    // When chip (pulsing) + reminder
    const wP = seg(t, D, 0.5, 0.22, easeOutBack);
    if (wP > 0) {
      const pulse = 0.7 + Math.sin(t * 4) * 0.3;
      ctx.globalAlpha = cardP * wP;
      drawPill(ctx, '🕖 ' + (p.when || ''), tX + 130 * scale, tY + 105 * scale, {
        fontSize: 22 * scale, bg: withAlpha(accent, 0.12 + 0.08 * pulse), color: accent,
        weight: 900, padX: 18 * scale, padY: 8 * scale
      });
      drawPill(ctx, '🔔 SET REMINDER', tX + 400 * scale, tY + 105 * scale, {
        fontSize: 22 * scale, bg: 'rgba(255,255,255,0.06)', color: '#e2e8f0',
        weight: 700, padX: 18 * scale, padY: 8 * scale
      });
    }

    ctx.restore();
  }
};

/* ==========================================================
   7. ANALYST RATINGS BOARD
   ========================================================== */
export const AnalystRatings = {
  id: 'analyst-ratings',
  name: 'Analyst Ratings Board',
  icon: '🧑‍⚖️',
  category: 'Company Deep-Dive',
  duration: 5,
  defaults: {
    ticker: 'NVDA',
    buy: 42, hold: 6, sell: 2,
    avgTarget: 175, currentPrice: 160,
    accent: '#76b900'
  },
  fields: [
    { key: 'ticker',       label: 'Ticker', type: 'text' },
    { key: 'buy',          label: 'Buy Count', type: 'number' },
    { key: 'hold',         label: 'Hold Count', type: 'number' },
    { key: 'sell',         label: 'Sell Count', type: 'number' },
    { key: 'avgTarget',    label: 'Avg Price Target ($)', type: 'number' },
    { key: 'currentPrice', label: 'Current Price ($)', type: 'number' },
    { key: 'accent',       label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, `ANALYST RATINGS — ${String(p.ticker || '').toUpperCase()}`, accent, scale, t, D, 'left');

    const buy = Number(p.buy || 0), hold = Number(p.hold || 0), sell = Number(p.sell || 0);
    const total = buy + hold + sell || 1;
    const target = Number(p.avgTarget || 0), current = Number(p.currentPrice || 0);
    const upside = current > 0 ? ((target - current) / current) * 100 : 0;
    const upColor = upside >= 0 ? '#22c55e' : '#ef4444';

    // Donut
    const cx = horizontal ? w * 0.30 : w / 2;
    const cy = horizontal ? h * 0.52 : h * 0.42;
    const radius = Math.min(w, h) * 0.17;
    const lw = radius * 0.42;

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = lw;
    ctx.stroke();
    ctx.restore();

    const sweepP = seg(t, D, 0.15, 0.5, easeInOutCubic);
    const segs = [
      { v: buy, color: '#22c55e' },
      { v: hold, color: '#94a3b8' },
      { v: sell, color: '#ef4444' }
    ];
    const majority = segs.reduce((a, b) => (b.v > a.v ? b : a), segs[0]);
    let acc = 0;
    ctx.save();
    ctx.lineCap = 'butt';
    segs.forEach(s => {
      const startF = acc / total, endF = (acc + s.v) / total;
      const visEnd = Math.min(endF, sweepP);
      if (visEnd > startF && s.v > 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, radius, -Math.PI / 2 + startF * Math.PI * 2, -Math.PI / 2 + visEnd * Math.PI * 2);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = lw * (s === majority ? pulse(t, 1.15, 0.94, 1.06) : 1);
        ctx.shadowColor = s === majority ? s.color : 'transparent';
        ctx.shadowBlur = s === majority ? 12 * scale * pulse(t, 1.2, 0.4, 1) : 0;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
      acc += s.v;
    });
    ctx.restore();

    const cP = seg(t, D, 0.3, 0.3, easeOutExpo);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 60 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 10 * scale * pulse(t, 1.1, 0.3, 1);
    ctx.fillText(formatNumber(Math.round(total * cP), '', '', 0), cx, cy - 8 * scale);
    ctx.shadowBlur = 0;
    setFont(ctx, 600, 22 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('ANALYSTS', cx, cy + 36 * scale);
    ctx.restore();

    const legX = horizontal ? w * 0.55 : w * 0.14;
    const legY = horizontal ? h * 0.36 : h * 0.62;
    const legItems = [
      { l: 'BUY', v: buy, c: '#22c55e' },
      { l: 'HOLD', v: hold, c: '#94a3b8' },
      { l: 'SELL', v: sell, c: '#ef4444' }
    ];
    legItems.forEach((it, i) => {
      const iP = seg(t, D, 0.35 + i * 0.09, 0.2, easeOutCubic);
      if (iP <= 0) return;
      const y = legY + i * 70 * scale + drift(t, 1.2 * scale, 1.05, i);
      const isHot = it.v === majority.v && it.v > 0;
      ctx.save();
      popIn(ctx, iP, 18 * scale);
      if (isHot) {
        roundRect(ctx, legX - 22 * scale, y - 26 * scale, 220 * scale, 52 * scale, 12 * scale);
        ctx.fillStyle = withAlpha(it.c, 0.10 * pulse(t, 1.4, 0.55, 1));
        ctx.fill();
        ctx.save();
        roundRect(ctx, legX - 22 * scale, y - 26 * scale, 220 * scale, 52 * scale, 12 * scale);
        ctx.clip();
        drawSheen(ctx, legX - 22 * scale, y - 26 * scale, 220 * scale, 52 * scale, t, 0.5);
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(legX, y, 10 * scale * (isHot ? pulse(t, 1.5, 0.9, 1.12) : 1), 0, Math.PI * 2);
      ctx.fillStyle = it.c;
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 26 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(it.l, legX + 26 * scale, y);
      setFont(ctx, 900, 30 * scale);
      ctx.fillStyle = it.c;
      const shown = Math.round(it.v * Math.min(1, iP * 1.2) * (iP > 0.95 ? tickMul(t, i, 0.004) : 1));
      ctx.fillText(String(shown), legX + 120 * scale, y);
      ctx.restore();
    });

    drawImpactRing(ctx, cx, cy, seg(t, D, 0.58, 0.16, easeOutCubic), majority.color, scale);

    // Target vs current pills
    const tP = seg(t, D, 0.6, 0.25, easeOutBack);
    if (tP > 0) {
      const py = horizontal ? h * 0.74 : h * 0.86;
      ctx.save();
      ctx.globalAlpha = tP;
      drawPill(ctx, `AVG TARGET $${target}`, horizontal ? w * 0.62 : w * 0.30, py, {
        fontSize: 24 * scale, bg: 'rgba(255,255,255,0.06)', color: '#e2e8f0',
        weight: 800, padX: 20 * scale, padY: 9 * scale
      });
      drawPill(ctx, `${upside >= 0 ? '▲' : '▼'} ${Math.abs(upside).toFixed(1)}% UPSIDE`, horizontal ? w * 0.82 : w * 0.70, py, {
        fontSize: 24 * scale, bg: withAlpha(upColor, 0.16), color: upColor,
        weight: 900, padX: 20 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   8. PRICE TARGET LADDER
   ========================================================== */
export const PriceTargetLadder = {
  id: 'price-target-ladder',
  name: 'Price Target Ladder',
  icon: '🪜',
  category: 'Company Deep-Dive',
  duration: 5,
  defaults: {
    targets: 'Morgan Stanley | 190\nGoldman Sachs | 180\nJPMorgan | 170\nBarclays | 150\nBear Case | 120',
    currentPrice: 160,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'targets',      label: 'Rows (Firm | Target $)', type: 'textarea' },
    { key: 'currentPrice', label: 'Current Price ($)', type: 'number' },
    { key: 'accent',       label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, 'ANALYST PRICE TARGETS', accent, scale, t, D, 'left');

    const rows = parseLines(p.targets).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { firm: parts[0] || '', target: parseFloat(parts[1]) || 0 };
    }).sort((a, b) => b.target - a.target).slice(0, 6);
    if (!rows.length) return;

    const current = Number(p.currentPrice || 0);
    const maxV = Math.max(...rows.map(r => r.target), current) * 1.12;

    const left = w * 0.30, right = w * 0.90;
    const chartW = right - left;
    const startY = h * 0.28;
    const rowH = Math.min(86 * scale, (h * 0.56) / rows.length);

    const climbP = seg(t, D, 0.18, 0.48, easeOutCubic);
    const shownPx = lerp(0, current, climbP);
    const curX = left + (shownPx / maxV) * chartW;
    const lineP = seg(t, D, 0.16, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = lineP;
    ctx.strokeStyle = withAlpha('#ffffff', 0.45 + 0.25 * pulse(t, 1.4, 0.5, 1));
    ctx.setLineDash([6 * scale, 6 * scale]);
    ctx.lineWidth = 2.5 * scale;
    ctx.beginPath();
    ctx.moveTo(curX, startY - 30 * scale);
    ctx.lineTo(curX, startY + rows.length * rowH + 20 * scale);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.save();
    ctx.translate(curX, startY - 46 * scale);
    ctx.scale(slamScale(lineP) * pulse(t, 1.2, 0.97, 1.04), slamScale(lineP) * pulse(t, 1.2, 0.97, 1.04));
    ctx.translate(-curX, -(startY - 46 * scale));
    drawPill(ctx, `NOW $${formatNumber(shownPx, '', '', 0)}`, curX, startY - 46 * scale, {
      fontSize: 20 * scale, bg: 'rgba(255,255,255,0.9)', color: '#050a12',
      weight: 900, padX: 14 * scale, padY: 6 * scale
    });
    ctx.restore();
    ctx.restore();

    rows.forEach((r, i) => {
      const y = startY + i * rowH + drift(t, 1.0 * scale, 1.05, i);
      const above = r.target >= current;
      const color = above ? '#22c55e' : '#ef4444';
      const rP = seg(t, D, 0.15 + i * 0.09, 0.3, easeOutCubic);
      if (rP <= 0) return;
      const crossed = shownPx >= r.target * 0.98;
      const nearest = Math.abs(r.target - current) === Math.min(...rows.map(x => Math.abs(x.target - current)));

      ctx.save();
      popIn(ctx, rP, 16 * scale);

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      fitText(ctx, 700, 24 * scale, r.firm, left - 40 * scale - w * 0.06);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(r.firm, left - 30 * scale, y + rowH / 2);

      roundRect(ctx, left, y + rowH / 2 - 12 * scale, chartW, 24 * scale, 12 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fill();
      if (nearest) {
        ctx.save();
        roundRect(ctx, left, y + rowH / 2 - 12 * scale, chartW, 24 * scale, 12 * scale);
        ctx.clip();
        drawSheen(ctx, left, y + rowH / 2 - 12 * scale, chartW, 24 * scale, t, 0.5);
        ctx.restore();
      }

      const bw = (r.target / maxV) * chartW * easeOutCubic(rP);
      if (bw > 0) {
        const grad = ctx.createLinearGradient(left, 0, left + bw, 0);
        grad.addColorStop(0, withAlpha(color, 0.4));
        grad.addColorStop(1, color);
        roundRect(ctx, left, y + rowH / 2 - 12 * scale, bw, 24 * scale, 12 * scale);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      const rungX = left + bw;
      const rungR = 9 * scale * (crossed ? pulse(t, 1.5, 0.88, 1.16) : 1);
      ctx.beginPath();
      ctx.arc(rungX, y + rowH / 2, rungR, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(curX, y + rowH / 2, 5 * scale, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha('#ffffff', 0.7);
      ctx.fill();

      setFont(ctx, 900, 24 * scale);
      ctx.textAlign = 'left';
      ctx.fillStyle = color;
      ctx.fillText('$' + formatNumber(r.target * (rP > 0.92 ? tickMul(t, i, 0.002) : rP), '', '', 0), left + bw + 18 * scale, y + rowH / 2);

      ctx.restore();
    });

    drawImpactRing(ctx, curX, startY - 46 * scale, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const footP = seg(t, D, 0.7, 0.2, easeOutCubic);
    if (footP > 0) {
      const high = rows[0].target, low = rows[rows.length - 1].target;
      ctx.save();
      ctx.globalAlpha = footP;
      drawPill(ctx, `RANGE: $${low} – $${high}`, w / 2, h * 0.90, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.14), color: accent,
        weight: 800, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   9. INSIDER ACTIVITY
   ========================================================== */
export const InsiderActivity = {
  id: 'insider-activity',
  name: 'Insider Activity',
  icon: '🕵️',
  category: 'Company Deep-Dive',
  duration: 5,
  defaults: {
    ticker: 'AAPL',
    buys: 'CEO Tim Cook | 2.5\nCFO L. Maestri | 1.2',
    sells: 'Director A. Jung | 4.1\nVP K. Adams | 1.8',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'ticker', label: 'Ticker', type: 'text' },
    { key: 'buys',   label: 'Buys (Name | $M)', type: 'textarea' },
    { key: 'sells',  label: 'Sells (Name | $M)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, `INSIDER ACTIVITY — ${String(p.ticker || '').toUpperCase()} (90D)`, accent, scale, t, D, 'left');

    const buys = parseLines(p.buys).map(l => { const a = l.split('|').map(s => s.trim()); return { n: a[0] || '', v: parseFloat(a[1]) || 0 }; }).slice(0, 3);
    const sells = parseLines(p.sells).map(l => { const a = l.split('|').map(s => s.trim()); return { n: a[0] || '', v: parseFloat(a[1]) || 0 }; }).slice(0, 3);
    const totBuy = buys.reduce((s, x) => s + x.v, 0);
    const totSell = sells.reduce((s, x) => s + x.v, 0);
    const net = totBuy - totSell;

    const panelW = horizontal ? w * 0.40 : w * 0.84;
    const panelH = horizontal ? h * 0.46 : h * 0.28;
    const gap = horizontal ? w * 0.04 : h * 0.03;
    const x1 = horizontal ? (w - panelW * 2 - gap) / 2 : (w - panelW) / 2;
    const y1 = horizontal ? h * 0.26 : h * 0.24;
    const x2 = horizontal ? x1 + panelW + gap : x1;
    const y2 = horizontal ? y1 : y1 + panelH + gap;

    function drawSide(x, y, list, total, isBuy, delay) {
      const color = isBuy ? '#22c55e' : '#ef4444';
      const pP = seg(t, D, delay, 0.28, easeOutCubic);
      if (pP <= 0) return;
      const isHot = (isBuy ? totBuy : totSell) >= Math.max(totBuy, totSell);

      ctx.save();
      popIn(ctx, pP, 30 * scale);

      drawPanel(ctx, x, y, panelW, panelH, 22, scale);
      ctx.save();
      roundRect(ctx, x, y, panelW, panelH, 22 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, panelW, panelH, t + delay, 0.4);
      ctx.restore();
      ctx.fillStyle = color;
      roundRect(ctx, x, y, panelW, 8 * scale, 4 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 26 * scale);
      ctx.fillStyle = color;
      ctx.fillText(isBuy ? '▲ INSIDER BUYS' : '▼ INSIDER SELLS', x + 26 * scale, y + 42 * scale);

      let hotI = 0;
      list.forEach((m, i) => { if (m.v > list[hotI].v) hotI = i; });

      list.forEach((m, i) => {
        const rP = seg(t, D, delay + 0.12 + i * 0.08, 0.22, easeOutCubic);
        if (rP <= 0) return;
        const ry = y + 84 * scale + i * 56 * scale + drift(t, 1.1 * scale, 1.1, i);
        const isMover = i === hotI;
        ctx.save();
        ctx.globalAlpha = pP * rP;
        if (isMover) {
          roundRect(ctx, x + 12 * scale, ry - 20 * scale, panelW - 24 * scale, 40 * scale, 10 * scale);
          ctx.fillStyle = withAlpha(color, 0.10 * pulse(t, 1.4, 0.5, 1));
          ctx.fill();
        }
        ctx.textAlign = 'left';
        fitText(ctx, 600, 22 * scale, m.n, panelW * 0.55);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText(m.n, x + 26 * scale, ry);
        ctx.textAlign = 'right';
        setFont(ctx, 800, 24 * scale);
        ctx.fillStyle = color;
        const shown = m.v * Math.min(1, rP * 1.15) * (rP > 0.92 ? tickMul(t, i, 0.01) : 1);
        ctx.fillText('$' + shown.toFixed(1) + 'M', x + panelW - 26 * scale, ry);
        ctx.restore();
      });

      const totP = seg(t, D, delay + 0.3, 0.2, easeOutCubic);
      ctx.globalAlpha = pP * totP;
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(x + 26 * scale, y + panelH - 56 * scale);
      ctx.lineTo(x + panelW - 26 * scale, y + panelH - 56 * scale);
      ctx.stroke();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('TOTAL', x + 26 * scale, y + panelH - 28 * scale);
      ctx.textAlign = 'right';
      setFont(ctx, 900, 26 * scale);
      ctx.fillStyle = color;
      const totShown = total * totP * (isHot ? pulse(t, 1.1, 0.98, 1.02) : 1);
      ctx.fillText('$' + totShown.toFixed(1) + 'M', x + panelW - 26 * scale, y + panelH - 28 * scale);

      ctx.restore();
    }

    drawSide(x1, y1, buys, totBuy, true, 0.12);
    drawSide(x2, y2, sells, totSell, false, 0.28);

    // Net flow bar (bi-directional)
    const netP = seg(t, D, 0.55, 0.3, easeOutCubic);
    if (netP > 0) {
      const barY = horizontal ? h * 0.80 : y2 + panelH + 50 * scale;
      const barX = w * 0.25, barW = w * 0.50;
      const midX = barX + barW / 2;
      const maxNet = Math.max(totBuy, totSell, 0.1);
      const netColor = net >= 0 ? '#22c55e' : '#ef4444';

      ctx.save();
      ctx.globalAlpha = netP;
      roundRect(ctx, barX, barY - 10 * scale, barW, 20 * scale, 10 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fillRect(midX - 1.5 * scale, barY - 14 * scale, 3 * scale, 28 * scale);

      const bw = (Math.abs(net) / maxNet) * (barW / 2) * netP;
      if (bw > 0) {
        roundRect(ctx, net >= 0 ? midX : midX - bw, barY - 10 * scale, bw, 20 * scale, 10 * scale);
        ctx.fillStyle = netColor;
        ctx.fill();
      }

      drawPill(ctx, `NET INSIDER FLOW: ${net >= 0 ? '+' : '-'}$${(Math.abs(net) * netP).toFixed(1)}M`, w / 2, barY + 44 * scale, {
        fontSize: 24 * scale, bg: withAlpha(netColor, 0.16 * pulse(t, 1.3, 0.7, 1)), color: netColor,
        weight: 900, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
      drawImpactRing(ctx, w / 2, barY + 44 * scale, seg(t, D, 0.58, 0.16, easeOutCubic), netColor, scale);
    }
  }
};

/* ==========================================================
   10. INSTITUTIONAL HOLDERS
   ========================================================== */
export const InstitutionalHolders = {
  id: 'institutional-holders',
  name: 'Institutional Holders',
  icon: '🏛️',
  category: 'Company Deep-Dive',
  duration: 5,
  defaults: {
    ticker: 'MSFT',
    holders: 'Vanguard | 8.9 | 663M\nBlackRock | 7.8 | 580M\nState Street | 4.1 | 305M\nFidelity | 2.6 | 193M',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'ticker',  label: 'Ticker', type: 'text' },
    { key: 'holders', label: 'Rows (Holder | % Owned | Shares)', type: 'textarea' },
    { key: 'accent',  label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, `TOP HOLDERS — ${String(p.ticker || '').toUpperCase()}`, accent, scale, t, D, 'left');

    const rows = parseLines(p.holders).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { name: parts[0] || '', pct: parseFloat(parts[1]) || 0, shares: parts[2] || '' };
    }).slice(0, 5);
    if (!rows.length) return;
    const maxPct = Math.max(...rows.map(r => r.pct), 1);

    const listX = w * 0.06, listW = w * 0.88;
    const startY = h * 0.27;
    const rowH = Math.min(92 * scale, (h * 0.58) / rows.length);

    rows.forEach((r, i) => {
      const y = startY + i * rowH + drift(t, 1.1 * scale, 1.05, i);
      const rP = seg(t, D, 0.1 + i * 0.09, 0.26, easeOutCubic);
      if (rP <= 0) return;
      const isHot = i === 0;

      ctx.save();
      popIn(ctx, rP, 40 * scale);

      if (isHot) {
        roundRect(ctx, listX - 8 * scale, y + 6 * scale, listW + 16 * scale, rowH - 12 * scale, 12 * scale);
        ctx.fillStyle = withAlpha(accent, 0.08 * pulse(t, 1.4, 0.55, 1));
        ctx.fill();
        ctx.save();
        roundRect(ctx, listX - 8 * scale, y + 6 * scale, listW + 16 * scale, rowH - 12 * scale, 12 * scale);
        ctx.clip();
        drawSheen(ctx, listX - 8 * scale, y + 6 * scale, listW + 16 * scale, rowH - 12 * scale, t, 0.48);
        ctx.restore();
      }

      setFont(ctx, 900, 28 * scale);
      ctx.fillStyle = isHot ? accent : '#64748b';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('#' + (i + 1), listX, y + rowH / 2);

      fitText(ctx, 700, 26 * scale, r.name, listW * 0.28);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(r.name, listX + 60 * scale, y + rowH / 2);

      const barX = listX + listW * 0.40, barW = listW * 0.38;
      roundRect(ctx, barX, y + rowH / 2 - 10 * scale, barW, 20 * scale, 10 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      const tick = rP > 0.92 ? tickMul(t, i, 0.008) : 1;
      const bw = (r.pct / maxPct) * barW * easeOutCubic(rP) * tick * (isHot ? pulse(t, 1.15, 0.97, 1) : 1);
      if (bw > 0) {
        const grad = ctx.createLinearGradient(barX, 0, barX + bw, 0);
        grad.addColorStop(0, withAlpha(accent, 0.5));
        grad.addColorStop(1, accent);
        roundRect(ctx, barX, y + rowH / 2 - 10 * scale, bw, 20 * scale, 10 * scale);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      const countP = seg(t, D, 0.2 + i * 0.09, 0.3, easeOutExpo);
      ctx.textAlign = 'left';
      setFont(ctx, 900, 26 * scale);
      ctx.fillStyle = accent;
      ctx.fillText((r.pct * countP * tick).toFixed(1) + '%', barX + barW + 20 * scale, y + rowH / 2);
      setFont(ctx, 600, 20 * scale);
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'right';
      ctx.fillText(r.shares + ' sh', listX + listW, y + rowH / 2);

      ctx.restore();
    });

    drawImpactRing(ctx, listX + listW * 0.59, startY + rowH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);

    const footP = seg(t, D, 0.7, 0.2, easeOutCubic);
    if (footP > 0) {
      const tot = rows.reduce((s, r) => s + r.pct, 0);
      ctx.save();
      ctx.globalAlpha = footP;
      drawPill(ctx, `TOP ${rows.length} HOLDERS CONTROL ${tot.toFixed(1)}% OF SHARES`, w / 2, h * 0.90, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.14), color: accent,
        weight: 800, padX: 24 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};
