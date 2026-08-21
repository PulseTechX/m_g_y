/**
 * Kinetic Typography, Lower Third & Quote Templates
 */

import {
  clamp, lerp, seg, easeOutCubic, linear,
  withAlpha, setFont, roundRect, wrapText, parseLines, truncate, drawBase
} from '../engine/renderer.js';

/**
 * 1. Big Title Card Template
 */
export const titleCardTemplate = {
  id: 'title-card',
  name: 'Big Title & Chapter Intro',
  icon: '🎬',
  category: 'Typography',
  duration: 4,
  defaults: {
    title: 'The Future of Global Capital Allocation',
    subtitle: 'Why institutional investors are pivoting to private credit',
    company: 'Vanguard Capital Insights',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title', label: 'Main Headline', type: 'text' },
    { key: 'subtitle', label: 'Subtitle Description', type: 'text' },
    { key: 'company', label: 'Organization / Channel', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;
    const cx = w / 2;

    setFont(ctx, 800, 92 * scale);
    const lines = wrapText(ctx, p.title || '', w * 0.78);
    const lineHeight = 110 * scale;
    const total = lines.length * lineHeight;
    const startY = h / 2 - total / 2 + lineHeight / 2 - 30 * scale;

    lines.forEach((line, i) => {
      const lineP = seg(t, D, 0.06 + i * 0.08, 0.28, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = lineP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.translate(0, (1 - lineP) * 45 * scale);
      ctx.fillStyle = '#ffffff';
      setFont(ctx, 800, 92 * scale);
      ctx.fillText(line, cx, startY + i * lineHeight);
      ctx.restore();
    });

    const underlineP = seg(t, D, 0.25, 0.32, easeOutCubic);
    ctx.save();
    ctx.fillStyle = accent;
    roundRect(ctx, cx - 160 * scale * underlineP, startY + total / 2 + 36 * scale, 320 * scale * underlineP, 8 * scale, 4 * scale);
    ctx.fill();
    ctx.restore();

    const subP = seg(t, D, 0.38, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = subP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 500, 42 * scale);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(p.subtitle || '', cx, startY + total / 2 + 105 * scale + (1 - subP) * 25 * scale);
    ctx.restore();

    const companyP = seg(t, D, 0.5, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = companyP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 700, 30 * scale);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.fillText(String(p.company || '').toUpperCase(), cx, h * 0.88);
    ctx.restore();
  }
};

/**
 * 2. Lower Third Card Template
 */
export const lowerThirdTemplate = {
  id: 'lower-third',
  name: 'Speaker Lower Third',
  icon: '🎙️',
  category: 'Typography',
  duration: 4.5,
  defaults: {
    name: 'Sarah Chen, CFA',
    role: 'Chief Investment Strategist',
    company: '@ApexMacro',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'name', label: 'Speaker Name & Credentials', type: 'text' },
    { key: 'role', label: 'Title / Designation', type: 'text' },
    { key: 'company', label: 'Company or Social Handle', type: 'text' },
    { key: 'accent', label: 'Accent Bar Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;

    const slide = seg(t, D, 0.08, 0.3, easeOutCubic);
    const fadeOut = 1 - seg(t, D, 0.9, 0.1, linear);
    const alpha = slide * fadeOut;

    const panelW = Math.min(w * 0.86, 1120 * scale);
    const panelH = 180 * scale;
    const x = w * 0.06;
    const y = h * 0.72;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate((1 - slide) * -100 * scale, 0);

    // Card Surface
    roundRect(ctx, x, y, panelW, panelH, 22 * scale);
    ctx.fillStyle = 'rgba(8, 15, 30, 0.85)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    // Accent Entrance Bar
    const barH = panelH * seg(t, D, 0.12, 0.32, easeOutCubic);
    ctx.fillStyle = accent;
    roundRect(ctx, x, y + panelH - barH, 14 * scale, barH, 7 * scale);
    ctx.fill();

    // Name
    const nameP = seg(t, D, 0.18, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = alpha * nameP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 64 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(truncate(p.name || '', 28), x + 54 * scale, y + 76 * scale);
    ctx.restore();

    // Role & Organization
    const roleP = seg(t, D, 0.26, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = alpha * roleP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 500, 36 * scale);
    ctx.fillStyle = '#94a3b8';
    const line = [p.role, p.company].filter(Boolean).join(' • ');
    ctx.fillText(truncate(line, 48), x + 56 * scale, y + 132 * scale);
    ctx.restore();

    ctx.restore();
  }
};

/**
 * 3. Bullet List Reveal Template
 */
export const bulletListTemplate = {
  id: 'bullet-list',
  name: 'Bullet Takeaways Reveal',
  icon: '✅',
  category: 'Typography',
  duration: 5,
  defaults: {
    title: 'Key Executive Takeaways',
    bullets: 'Net Profit Margin expanded from 18% to 27% YoY\nCustomer Acquisition Cost (CAC) decreased by 34%\nCash Reserves increased to $420M heading into Q4',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title', label: 'Header Title', type: 'text' },
    { key: 'bullets', label: 'Takeaways (one item per line)', type: 'textarea' },
    { key: 'accent', label: 'Accent Checkmark Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;
    const bullets = parseLines(p.bullets).slice(0, 5);

    // Title
    const titleP = seg(t, D, 0.05, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = titleP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 56 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.title || '', w * 0.12, h * 0.14);
    ctx.fillStyle = accent;
    roundRect(ctx, w * 0.12, h * 0.165, 120 * scale * titleP, 7 * scale, 3 * scale);
    ctx.fill();
    ctx.restore();

    const startY = h * 0.25;
    const itemH = Math.min(h * 0.13, 125 * scale);
    const cardW = Math.min(w * 0.76, 1260 * scale);

    bullets.forEach((bullet, i) => {
      const itemP = seg(t, D, 0.12 + i * 0.1, 0.28, easeOutCubic);
      const x = w * 0.12 + (1 - itemP) * -60 * scale;
      const y = startY + i * itemH;
      const rowH = itemH * 0.78;

      ctx.save();
      ctx.globalAlpha = itemP;

      roundRect(ctx, x, y, cardW, rowH, 20 * scale);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();

      // Checkmark Circle
      const circleX = x + 46 * scale;
      const circleY = y + rowH / 2;
      const r = 24 * scale;

      ctx.beginPath();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4.5 * scale;
      ctx.arc(circleX, circleY, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * itemP);
      ctx.stroke();

      if (itemP > 0.6) {
        ctx.beginPath();
        ctx.moveTo(circleX - 10 * scale, circleY);
        ctx.lineTo(circleX - 2 * scale, circleY + 8 * scale);
        ctx.lineTo(circleX + 12 * scale, circleY - 8 * scale);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 4.5 * scale;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 34 * scale);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(truncate(bullet, 68), x + 96 * scale, circleY);
      ctx.restore();
    });
  }
};

/**
 * 4. Executive Quote Card Template
 */
export const quoteCardTemplate = {
  id: 'quote-card',
  name: 'Executive Quote Card',
  icon: '💬',
  category: 'Typography',
  duration: 5,
  defaults: {
    quote: 'Price is what you pay. Value is what you get.',
    author: 'Warren Buffett',
    role: 'Chairman & CEO, Berkshire Hathaway',
    accent: '#a78bfa'
  },
  fields: [
    { key: 'quote', label: 'Quote Text', type: 'textarea' },
    { key: 'author', label: 'Author Name', type: 'text' },
    { key: 'role', label: 'Author Designation', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#a78bfa';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;

    const quoteP = seg(t, D, 0.1, 0.4, easeOutCubic);

    // Large decorative quotation mark
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 240 * scale);
    ctx.fillStyle = withAlpha(accent, 0.2);
    ctx.fillText('“', w * 0.13, h * 0.28);
    ctx.restore();

    setFont(ctx, 700, 60 * scale);
    const lines = wrapText(ctx, p.quote || '', w * 0.68);
    const lineHeight = 90 * scale;
    const total = lines.length * lineHeight;
    const startY = h / 2 - total / 2 + lineHeight / 2 - 20 * scale;

    lines.forEach((line, i) => {
      const lineP = seg(t, D, 0.12 + i * 0.05, 0.28, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = quoteP * lineP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.translate(0, (1 - lineP) * 32 * scale);
      setFont(ctx, 700, 60 * scale);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(line, w / 2, startY + i * lineHeight);
      ctx.restore();
    });

    const authorP = seg(t, D, 0.42, 0.28, easeOutCubic);
    const lineW = 160 * scale * authorP;
    ctx.save();
    ctx.globalAlpha = authorP;
    ctx.fillStyle = accent;
    roundRect(ctx, w / 2 - lineW / 2, startY + total / 2 + 50 * scale, lineW, 6 * scale, 3 * scale);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 38 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.author || '', w / 2, startY + total / 2 + 104 * scale);

    setFont(ctx, 500, 30 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.role || '', w / 2, startY + total / 2 + 152 * scale);
    ctx.restore();
  }
};
