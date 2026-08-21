/* ============================================
   typography.js
   - Big Title Intro
   - Section Header (chapter)
   - Lower Third
   - Bullet List Reveal
   - Numbered List
   - Quote Card
   - Tweet / Social Post Card
   - Insight Banner
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawBase, drawHeading,
  wrapText, truncate, easeOutCubic, easeOutBack, easeOutExpo, easeOutQuart,
  pulse, drift, popIn, slamScale, drawImpactRing, drawGrowLine, drawSheen, drawMotionBlurText
} from '../engine/renderer.js';

export const TitleCard = {
  id: 'title-card',
  name: 'Big Title Intro',
  icon: '🎬',
  category: 'Text',
  duration: 4,
  defaults: {
    title: 'Q2 2026 Finance Update',
    subtitle: 'Revenue, margins, and growth',
    company: 'Acme Capital',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',    label: 'Title',             type: 'text' },
    { key: 'subtitle', label: 'Subtitle',          type: 'text' },
    { key: 'company',  label: 'Company / Channel', type: 'text' },
    { key: 'accent',   label: 'Accent Color',      type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const portrait = h > w * 1.15;
    const cx = w / 2;

    let titleFs = clamp(w * (portrait ? 0.078 : 0.072), 42 * scale, 96 * scale);
    setFont(ctx, 800, titleFs);
    const lines = wrapText(ctx, p.title || '', w * 0.78).slice(0, 3);
    const lineHeight = titleFs * 1.2;
    const total = Math.max(1, lines.length) * lineHeight;
    const startY = h * 0.46 - total / 2 + lineHeight / 2;

    const companyP = seg(t, D, 0.04, 0.18, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = companyP * pulse(t, 0.35, 0.8, 1);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 700, 22 * scale);
    ctx.fillStyle = accent;
    ctx.fillText(String(p.company || '').toUpperCase(), cx, startY - lineHeight * 0.85 + drift(t, 1.5 * scale, 0.6));
    ctx.restore();
    drawGrowLine(ctx, cx, startY - lineHeight * 0.62, 72 * scale, companyP, accent, scale, 2);

    lines.forEach((line, i) => {
      const lineP = seg(t, D, 0.10 + i * 0.08, 0.22, easeOutBack);
      if (lineP <= 0) return;
      const y = startY + i * lineHeight;
      ctx.save();
      ctx.translate(cx, y);
      ctx.scale(slamScale(lineP), slamScale(lineP));
      ctx.globalAlpha = lineP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, titleFs);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 16 * scale * pulse(t, 0.65, 0.35, 1);
      drawMotionBlurText(ctx, line, 0, 0, lineP, accent, (1 - lineP) * 42 * scale);
      ctx.fillText(line, 0, 0);
      ctx.restore();
    });

    const underlineP = seg(t, D, 0.28, 0.22, easeOutCubic);
    const underY = startY + total / 2 + 28 * scale;
    const underW = 320 * scale * pulse(t, 0.55, 0.92, 1.08);
    ctx.save();
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12 * scale * pulse(t, 1.1, 0.45, 1);
    drawGrowLine(ctx, cx, underY, underW, underlineP, accent, scale, 7);
    ctx.restore();

    const subP = seg(t, D, 0.40, 0.24, easeOutCubic);
    ctx.save();
    popIn(ctx, subP, 22 * scale);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 500, (portrait ? 28 : 36) * scale);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(truncate(p.subtitle || '', portrait ? 36 : 52), cx, underY + 52 * scale);
    ctx.restore();

    drawImpactRing(ctx, cx, startY + total / 2 - lineHeight / 2, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

export const SectionHeader = {
  id: 'section-header',
  name: 'Section Header',
  icon: '🗂️',
  category: 'Text',
  duration: 4,
  defaults: {
    chapter: '01',
    title: 'Market Overview',
    subtitle: 'Macro conditions and sector trends',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'chapter',  label: 'Chapter Number', type: 'text' },
    { key: 'title',    label: 'Section Title',  type: 'text' },
    { key: 'subtitle', label: 'Subtitle',       type: 'text' },
    { key: 'accent',   label: 'Accent Color',   type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const portrait = h > w * 1.15;
    const chapter = String(p.chapter || '01');
    const numY = h * (portrait ? 0.40 : 0.46);

    const numP = seg(t, D, 0.06, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = numP * 0.18 * pulse(t, 0.22, 0.8, 1);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, (portrait ? 150 : 210) * scale);
    ctx.fillStyle = accent;
    ctx.fillText(chapter, w * 0.10, numY + drift(t, 3 * scale, 0.45));
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = numP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, (portrait ? 150 : 210) * scale);
    ctx.strokeStyle = withAlpha(accent, 0.55);
    ctx.lineWidth = 3 * scale;
    ctx.strokeText(chapter, w * 0.10, numY);
    ctx.restore();

    const barP = seg(t, D, 0.16, 0.28, easeOutQuart);
    const barX = w * 0.10;
    const barY = h * (portrait ? 0.52 : 0.56);
    const barH = (portrait ? 70 : 84) * scale;
    const fullBarW = w * 0.80;
    if (barP > 0) {
      ctx.save();
      roundRect(ctx, barX, barY, fullBarW * barP, barH, 8 * scale);
      ctx.fillStyle = withAlpha(accent, 0.16);
      ctx.fill();
      ctx.save();
      roundRect(ctx, barX, barY, fullBarW * barP, barH, 8 * scale);
      ctx.clip();
      ctx.fillStyle = accent;
      ctx.fillRect(barX, barY, 8 * scale * pulse(t, 0.7, 0.75, 1), barH);
      drawSheen(ctx, barX, barY, fullBarW, barH, t, 0.42);
      ctx.restore();

      const titleP = seg(t, D, 0.22, 0.22, easeOutCubic);
      ctx.globalAlpha = titleP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      let fs = (portrait ? 34 : 48) * scale;
      setFont(ctx, 800, fs);
      const title = truncate(p.title || '', 26);
      while (ctx.measureText(title).width > fullBarW - 48 * scale && fs > 18 * scale) {
        fs -= 2 * scale;
        setFont(ctx, 800, fs);
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillText(title, barX + 24 * scale, barY + barH / 2);
      ctx.restore();
    }

    const subP = seg(t, D, 0.36, 0.22, easeOutCubic);
    ctx.save();
    popIn(ctx, subP, 16 * scale);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 500, (portrait ? 26 : 34) * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(truncate(p.subtitle || '', 48), w * 0.10, barY + barH + 46 * scale);
    ctx.restore();

    drawImpactRing(ctx, barX + 36 * scale, barY + barH / 2, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

export const LowerThird = {
  id: 'lower-third',
  name: 'Lower Third',
  icon: '🎙️',
  category: 'Text',
  duration: 4,
  defaults: {
    name: 'John Doe',
    role: 'Market Analyst',
    company: 'Finance Insights',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'name',    label: 'Name',         type: 'text' },
    { key: 'role',    label: 'Role',         type: 'text' },
    { key: 'company', label: 'Company',      type: 'text' },
    { key: 'accent',  label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const portrait = h > w * 1.15;

    const slide = seg(t, D, 0.06, 0.26, easeOutQuart);
    const panelW = Math.min(w * 0.88, 1150 * scale);
    const panelH = (portrait ? 160 : 176) * scale;
    const x = (w - panelW) / 2;
    const restY = h * (portrait ? 0.76 : 0.72);
    const y = lerp(h + 16 * scale, restY, slide) + drift(t, 2 * scale, 0.55);

    ctx.save();
    ctx.globalAlpha = Math.min(1, slide * 1.4);
    drawPanel(ctx, x, y, panelW, panelH, 20, scale);
    ctx.save();
    roundRect(ctx, x, y, panelW, panelH, 20 * scale);
    ctx.clip();
    ctx.fillStyle = accent;
    const barGrow = seg(t, D, 0.12, 0.22, easeOutCubic);
    roundRect(ctx, x, y, 12 * scale, panelH * barGrow, 6 * scale);
    ctx.fill();
    ctx.fillStyle = withAlpha(accent, 0.08 * pulse(t, 0.7, 0.6, 1));
    ctx.fillRect(x, y, panelW, panelH);
    drawSheen(ctx, x, y, panelW, panelH, t, 0.4);
    ctx.restore();

    const name = truncate(p.name || '', portrait ? 22 : 28);
    const typeP = seg(t, D, 0.20, 0.34, easeOutCubic);
    const visName = name.slice(0, Math.floor(name.length * typeP));
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, (portrait ? 44 : 58) * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(visName, x + 40 * scale, y + panelH * 0.46);
    if (typeP < 1 && Math.floor(t * 3.4) % 2 === 0) {
      const nw = ctx.measureText(visName).width;
      ctx.fillStyle = accent;
      ctx.fillRect(x + 44 * scale + nw, y + panelH * 0.22, 3 * scale, panelH * 0.32);
    }

    const roleP = seg(t, D, 0.36, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = roleP * pulse(t, 0.3, 0.85, 1);
    setFont(ctx, 500, (portrait ? 24 : 30) * scale);
    ctx.fillStyle = '#94a3b8';
    const line = [p.role, p.company].filter(Boolean).join(' — ');
    ctx.fillText(truncate(line, portrait ? 34 : 46), x + 40 * scale, y + panelH * 0.76);
    ctx.restore();
    ctx.restore();

    drawImpactRing(ctx, x + 52 * scale, y + panelH * 0.42, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

export const BulletList = {
  id: 'bullet-list',
  name: 'Bullet List Reveal',
  icon: '✅',
  category: 'Text',
  duration: 5,
  defaults: {
    title: 'Key Takeaways',
    bullets: 'Revenue grew 24% YoY\nGross margin expanded to 78%\nChurn fell to 1.8%',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',   label: 'Title',                 type: 'text' },
    { key: 'bullets', label: 'Bullets (one per line)',type: 'textarea' },
    { key: 'accent',  label: 'Accent Color',          type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const bullets = String(p.bullets || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, 6);

    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'left');

    const startY = h * 0.26;
    const itemH = Math.min(h * 0.12, 120 * scale);
    const cardW = Math.min(w * 0.76, 1300 * scale);

    const liveIdx = bullets.reduce((acc, _, i) => {
      const pItem = seg(t, D, 0.12 + i * 0.1, 0.28, easeOutCubic);
      return pItem > 0.15 ? i : acc;
    }, 0);

    if (bullets.length > 1) {
      const firstY = startY + itemH * 0.39;
      const lastY = startY + (bullets.length - 1) * itemH + itemH * 0.39;
      const lineP = seg(t, D, 0.1, 0.55, easeOutCubic);
      ctx.save();
      ctx.strokeStyle = withAlpha(accent, 0.18);
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.12 + 48 * scale, firstY);
      ctx.lineTo(w * 0.12 + 48 * scale, firstY + (lastY - firstY) * lineP);
      ctx.stroke();
      ctx.restore();
    }

    bullets.forEach((bullet, i) => {
      const itemP = seg(t, D, 0.12 + i * 0.1, 0.28, easeOutBack);
      if (itemP <= 0) return;
      const x = w * 0.12 + (1 - itemP) * -70 * scale;
      const y = startY + i * itemH + drift(t, 1.2 * scale, 1.1, i);
      const rowH = itemH * 0.78;
      const isLive = i === liveIdx;

      ctx.save();
      ctx.globalAlpha = itemP;
      drawPanel(ctx, x, y, cardW, rowH, 20, scale);
      if (isLive) drawSheen(ctx, x, y, cardW, rowH, t, 0.45);

      const circleX = x + 48 * scale;
      const circleY = y + rowH / 2;
      const r = 24 * scale * (isLive ? pulse(t, 1.6, 0.94, 1.08) : 1);

      ctx.beginPath();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5 * scale;
      ctx.arc(circleX, circleY, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, itemP * 1.15));
      ctx.stroke();

      if (itemP > 0.55) {
        const checkP = Math.min(1, (itemP - 0.55) / 0.45);
        ctx.beginPath();
        ctx.moveTo(circleX - 10 * scale, circleY);
        ctx.lineTo(circleX - 2 * scale, circleY + 8 * scale * checkP);
        if (checkP > 0.45) {
          ctx.lineTo(circleX + 12 * scale * ((checkP - 0.45) / 0.55), circleY + 8 * scale - 16 * scale * ((checkP - 0.45) / 0.55));
        }
        ctx.strokeStyle = accent;
        ctx.lineWidth = 5 * scale;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
        if (itemP > 0.92) drawImpactRing(ctx, circleX, circleY, (t * 0.7 + i * 0.2) % 1, accent, scale * 0.45);
      }

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 36 * scale);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(truncate(bullet, 72), x + 98 * scale, circleY);
      ctx.restore();
    });
  }
};

export const NumberedList = {
  id: 'numbered-list',
  name: 'Numbered List',
  icon: '🔢',
  category: 'Text',
  duration: 5,
  defaults: {
    title: '3 Steps to Improve Cash Flow',
    items: 'Shorten receivable cycles\nNegotiate payable terms\nForecast weekly liquidity',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'title',  label: 'Title',                type: 'text' },
    { key: 'items',  label: 'Items (one per line)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color',         type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const items = String(p.items || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, 5);

    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'left');

    const startY = h * 0.26;
    const itemH = Math.min(h * 0.12, 120 * scale);
    const cardW = Math.min(w * 0.76, 1300 * scale);

    items.forEach((item, i) => {
      const itemP = seg(t, D, 0.12 + i * 0.1, 0.28, easeOutBack);
      if (itemP <= 0) return;
      const x = w * 0.12 + (1 - itemP) * -70 * scale;
      const y = startY + i * itemH + drift(t, 1.1 * scale, 1.05, i * 0.7);
      const rowH = itemH * 0.78;

      ctx.save();
      ctx.globalAlpha = itemP;
      drawPanel(ctx, x, y, cardW, rowH, 20, scale);
      if (itemP > 0.85) drawSheen(ctx, x, y, cardW, rowH, t + i, 0.4);

      const circleX = x + 50 * scale;
      const circleY = y + rowH / 2;
      const r = 26 * scale * (itemP > 0.9 ? pulse(t, 1.4, 0.96, 1.06) : itemP);

      ctx.beginPath();
      ctx.arc(circleX, circleY, r, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.18);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 32 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(String(i + 1), circleX, circleY);

      ctx.textAlign = 'left';
      setFont(ctx, 600, 36 * scale);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(truncate(item, 72), x + 104 * scale, circleY);
      ctx.restore();
    });
  }
};

export const QuoteCard = {
  id: 'quote-card',
  name: 'Quote Card',
  icon: '💬',
  category: 'Text',
  duration: 5,
  defaults: {
    quote: 'The best way to predict the future is to invent it.',
    author: 'Alan Kay',
    role: 'Computer Scientist',
    accent: '#a78bfa'
  },
  fields: [
    { key: 'quote',  label: 'Quote',        type: 'textarea' },
    { key: 'author', label: 'Author',       type: 'text' },
    { key: 'role',   label: 'Role',         type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const portrait = h > w * 1.15;
    const cx = w / 2;
    const cy = h * 0.44;

    const qP = seg(t, D, 0.06, 0.20, easeOutBack);
    const markGlow = pulse(t, 0.85, 0.55, 1);
    const drawMark = (x, y, ch) => {
      ctx.save();
      ctx.globalAlpha = qP * markGlow;
      ctx.translate(x, y);
      ctx.scale(slamScale(qP), slamScale(qP));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 120 * scale);
      ctx.fillStyle = withAlpha(accent, 0.55);
      ctx.shadowColor = accent;
      ctx.shadowBlur = 16 * scale * markGlow;
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    };
    drawMark(cx - w * (portrait ? 0.34 : 0.32), cy - h * 0.14, '\u201C');
    drawMark(cx + w * (portrait ? 0.34 : 0.32), cy + h * 0.16, '\u201D');

    let fs = (portrait ? 36 : 48) * scale;
    setFont(ctx, 700, fs);
    let lines = wrapText(ctx, p.quote || '', w * 0.68).slice(0, 5);
    while (lines.length > 4 && fs > 22 * scale) {
      fs -= 2 * scale;
      setFont(ctx, 700, fs);
      lines = wrapText(ctx, p.quote || '', w * 0.68).slice(0, 5);
    }
    const lineHeight = fs * 1.42;
    const total = lines.length * lineHeight;
    const startY = cy - total / 2 + lineHeight / 2;

    lines.forEach((line, i) => {
      const lineP = seg(t, D, 0.14 + i * 0.06, 0.22, easeOutCubic);
      if (lineP <= 0) return;
      ctx.save();
      popIn(ctx, lineP, 22 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, fs);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(line, cx, startY + i * lineHeight);
      ctx.restore();
    });

    const aP = seg(t, D, 0.48, 0.22, easeOutBack);
    const attY = startY + total / 2 + 70 * scale + drift(t, 2 * scale, 0.6);
    if (aP > 0) {
      ctx.save();
      ctx.globalAlpha = aP;
      ctx.translate((1 - aP) * 48 * scale, 0);
      drawGrowLine(ctx, cx, attY - 28 * scale, 140 * scale, aP, accent, scale, 4);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 32 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(p.author || '', cx, attY);
      setFont(ctx, 500, 24 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(p.role || '', cx, attY + 36 * scale);
      ctx.restore();
    }

    drawImpactRing(ctx, cx, attY, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

export const TweetCard = {
  id: 'tweet-card',
  name: 'Social Post Card',
  icon: '🐦',
  category: 'Text',
  duration: 5,
  defaults: {
    author: 'Finance Insight',
    handle: '@financeinsight',
    text: 'Compounding works quietly until it becomes the most powerful force in your portfolio.',
    replies: '214', retweets: '1.2K', likes: '8.4K',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'author',   label: 'Author',     type: 'text' },
    { key: 'handle',   label: 'Handle',     type: 'text' },
    { key: 'text',     label: 'Post Text',  type: 'textarea' },
    { key: 'replies',  label: 'Replies',    type: 'text' },
    { key: 'retweets', label: 'Reposts',    type: 'text' },
    { key: 'likes',    label: 'Likes',      type: 'text' },
    { key: 'accent',   label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const portrait = h > w * 1.15;

    const cardW = Math.min(w * (portrait ? 0.88 : 0.78), 960 * scale);
    const x = (w - cardW) / 2;
    const cardP = seg(t, D, 0.06, 0.24, easeOutBack);

    setFont(ctx, 600, (portrait ? 28 : 36) * scale);
    const lines = wrapText(ctx, p.text || '', cardW - 120 * scale).slice(0, 6);
    const lineHeight = (portrait ? 42 : 52) * scale;
    const textTotalH = lines.length * lineHeight;
    const cardH = Math.max(360 * scale, 210 * scale + textTotalH + 86 * scale);
    const y = (h - cardH) / 2 + drift(t, 2 * scale, 0.5);

    ctx.save();
    ctx.translate(x + cardW / 2, y + cardH / 2);
    ctx.scale(slamScale(cardP), slamScale(cardP));
    ctx.globalAlpha = cardP;
    ctx.translate(-(x + cardW / 2), -(y + cardH / 2));
    drawPanel(ctx, x, y, cardW, cardH, 28, scale);
    ctx.save();
    roundRect(ctx, x, y, cardW, cardH, 28 * scale);
    ctx.clip();
    drawSheen(ctx, x, y, cardW, cardH, t, 0.38);
    ctx.restore();

    const avatarX = x + 64 * scale;
    const avatarY = y + 70 * scale;
    const avatarR = 34 * scale * pulse(t, 0.55, 0.96, 1.05);
    ctx.beginPath();
    ctx.arc(avatarX, avatarY, avatarR, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.22);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3 * scale;
    ctx.stroke();

    const initial = String(p.author || 'A').trim().charAt(0).toUpperCase();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 36 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(initial, avatarX, avatarY);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, (portrait ? 28 : 34) * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(truncate(p.author || '', 22), x + 112 * scale, y + 62 * scale);
    setFont(ctx, 500, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(truncate(p.handle || '', 26), x + 112 * scale, y + 96 * scale);

    ctx.textAlign = 'right';
    setFont(ctx, 800, 34 * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillText('𝕏', x + cardW - 44 * scale, y + 68 * scale);

    setFont(ctx, 600, (portrait ? 28 : 36) * scale);
    lines.forEach((line, i) => {
      const lineP = seg(t, D, 0.18 + i * 0.05, 0.20, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = cardP * lineP;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(line, x + 52 * scale, y + 154 * scale + i * lineHeight);
      ctx.restore();
    });

    const tickVal = (raw, prog) => {
      const s = String(raw ?? '0').trim();
      const m = s.match(/^([\d,.]+)(.*)$/);
      if (!m) return s;
      const n = parseFloat(m[1].replace(/,/g, ''));
      if (!Number.isFinite(n)) return s;
      const suf = m[2] || '';
      const dec = m[1].includes('.') ? (m[1].split('.')[1] || '').length : 0;
      const cur = n * prog;
      return (dec > 0 ? cur.toFixed(dec) : String(Math.round(cur))) + suf;
    };

    const metricsY = y + cardH - 44 * scale;
    const metrics = [
      { icon: '💬', value: p.replies || '0' },
      { icon: '🔁', value: p.retweets || '0' },
      { icon: '❤️', value: p.likes || '0' }
    ];
    metrics.forEach((m, i) => {
      const metricP = seg(t, D, 0.42 + i * 0.07, 0.22, easeOutExpo);
      const metricX = x + 64 * scale + i * ((cardW - 128 * scale) / 3);
      const likePulse = i === 2 ? pulse(t, 1.4, 0.92, 1.12) : 1;
      ctx.save();
      ctx.globalAlpha = cardP * Math.min(1, metricP * 1.2);
      ctx.translate(metricX, metricsY);
      ctx.scale(likePulse, likePulse);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 26 * scale);
      ctx.fillStyle = i === 2 ? '#fb7185' : '#cbd5e1';
      ctx.fillText(`${m.icon}  ${tickVal(m.value, metricP)}`, 0, 0);
      ctx.restore();
    });
    ctx.restore();

    const likeX = x + 64 * scale + 2 * ((cardW - 128 * scale) / 3);
    drawImpactRing(ctx, likeX + 18 * scale, y + cardH - 44 * scale, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

export const InsightBanner = {
  id: 'banner',
  name: 'Insight Banner',
  icon: '📢',
  category: 'Text',
  duration: 4,
  defaults: {
    label: 'KEY INSIGHT',
    text: 'Margins matter more than growth at scale.',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'label',  label: 'Label',        type: 'text' },
    { key: 'text',   label: 'Message',      type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const portrait = h > w * 1.15;

    const fs = (portrait ? 22 : 28) * scale;
    setFont(ctx, 900, fs);
    const label = p.label || 'INSIGHT';
    const lm = ctx.measureText(label);
    const pillW = lm.width + 40 * scale;
    const pillH = fs * 1.25 + 16 * scale;

    let textFs = (portrait ? 28 : 40) * scale;
    const maxTextW = portrait ? w - 48 * scale : w - pillW - 80 * scale;
    setFont(ctx, 800, textFs);
    let lines = wrapText(ctx, p.text || '', maxTextW).slice(0, 3);
    if (lines.length > 2) {
      textFs = (portrait ? 22 : 32) * scale;
      setFont(ctx, 800, textFs);
      lines = wrapText(ctx, p.text || '', maxTextW).slice(0, 2);
    }
    const lineH = textFs * 1.28;
    const textTotalH = Math.max(lineH, lines.length * lineH);
    const bannerH = Math.max(
      140 * scale,
      (portrait ? pillH + textTotalH + 48 * scale : Math.max(pillH, textTotalH) + 48 * scale)
    );

    const slide = seg(t, D, 0.06, 0.26, easeOutQuart);
    const restY = h / 2 - bannerH / 2;
    const bannerY = lerp(h + 10 * scale, restY, slide) + drift(t, 2 * scale, 0.55);

    ctx.save();
    ctx.globalAlpha = Math.min(1, slide * 1.4);
    ctx.beginPath();
    ctx.rect(0, bannerY, w, bannerH);
    ctx.clip();
    ctx.fillStyle = 'rgba(8,12,22,0.94)';
    ctx.fillRect(0, bannerY, w, bannerH);
    ctx.fillStyle = accent;
    ctx.fillRect(0, bannerY, 8 * scale * pulse(t, 0.7, 0.85, 1), bannerH);
    drawSheen(ctx, 0, bannerY, w, bannerH, t, 0.4);

    const labelP = seg(t, D, 0.18, 0.18, easeOutCubic);
    ctx.globalAlpha = Math.min(1, slide * 1.4) * labelP;
    const px = 28 * scale;
    const py = portrait
      ? bannerY + 18 * scale
      : bannerY + bannerH / 2 - pillH / 2;
    roundRect(ctx, px, py, pillW, pillH, pillH / 2);
    ctx.fillStyle = withAlpha(accent, 0.2);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, fs);
    ctx.fillText(label, px + pillW / 2, py + pillH / 2);

    const textP = seg(t, D, 0.28, 0.26, easeOutCubic);
    ctx.globalAlpha = Math.min(1, slide * 1.4) * textP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, textFs);
    ctx.fillStyle = '#ffffff';
    const textX = portrait ? 28 * scale : px + pillW + 28 * scale;
    const textStartY = portrait
      ? py + pillH + 18 * scale + lineH / 2
      : bannerY + bannerH / 2 - textTotalH / 2 + lineH / 2;
    lines.forEach((line, i) => ctx.fillText(line, textX, textStartY + i * lineH));
    ctx.restore();

    drawImpactRing(ctx, w * 0.18, bannerY + bannerH / 2, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};
