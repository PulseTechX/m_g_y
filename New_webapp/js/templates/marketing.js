/* ============================================
   marketing.js
   - Stats Grid
   - Timeline
   - Data Table
   - Breaking News (new)
   - CTA Outro
   - Subscribe Bell
   - Social Follow
   ============================================ */

import {
  seg, lerp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, parseLines, truncate, wrapText, fitFont,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, hash01, popIn, slamScale, drawSheen, drawImpactRing
} from '../engine/renderer.js';

function parseStats(input) {
  return parseLines(input).map(line => {
    const parts = line.split('|').map(s => s.trim());
    return {
      label:  parts[0] || '',
      value:  parseFloat(String(parts[1] || '').replace(/[^0-9.-]/g, '')) || 0,
      prefix: parts[2] || '',
      suffix: parts[3] || ''
    };
  }).slice(0, 3);
}

function parseRows(input) {
  return parseLines(input).map(line => line.split('|').map(s => s.trim())).slice(0, 6);
}

export const StatsGrid = {
  id: 'stats-grid',
  name: 'Stats Grid',
  icon: '🧮',
  category: 'Business',
  duration: 5,
  defaults: {
    title: 'Q2 Highlights',
    stats: 'Revenue | 125 | $ | M\nNet Margin | 32 |  | %\nNew Users | 84000 |  | ',
    decimals: 0,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',    label: 'Title',                                    type: 'text' },
    { key: 'stats',    label: 'Stats (Label | Value | Prefix | Suffix)',  type: 'textarea' },
    { key: 'decimals', label: 'Decimals',                                 type: 'number' },
    { key: 'accent',   label: 'Accent Color',                             type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const stats = parseStats(p.stats);
    if (!stats.length) return;

    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'center');

    const horizontal = w >= h;
    let maxI = 0;
    stats.forEach((s, i) => {
      if (Math.abs(s.value) > Math.abs(stats[maxI].value)) maxI = i;
    });

    stats.forEach((stat, i) => {
      let x, y, cardW, cardH;
      if (horizontal) {
        const gap = w * 0.02;
        cardW = (w * 0.86 - gap * 2) / 3;
        cardH = h * 0.34;
        x = w * 0.07 + i * (cardW + gap);
        y = h * 0.35 + drift(t, 2.2 * scale, 0.55, i);
      } else {
        cardW = w * 0.8;
        cardH = h * 0.15;
        x = w * 0.1;
        y = h * 0.26 + i * (cardH + h * 0.035) + drift(t, 1.6 * scale, 0.5, i);
      }

      const cardP = seg(t, D, 0.12 + i * 0.1, 0.3, easeOutCubic);
      const countP = seg(t, D, 0.2 + i * 0.1, 0.5, easeOutExpo);
      const isMax = i === maxI;
      const tick = countP < 1
        ? (hash01(i * 17.3 + Math.floor(t * 18)) - 0.5) * stat.value * 0.05 * (1 - countP)
        : 0;
      const animatedValue = lerp(0, stat.value, countP) + tick;

      ctx.save();
      popIn(ctx, cardP, 36 * scale);
      const cx = x + cardW / 2;
      const cy = y + cardH / 2;
      ctx.translate(cx, cy);
      const hold = isMax && cardP > 0.9 ? pulse(t, 1.15, 0.982, 1.028) : 1;
      ctx.scale(slamScale(cardP) * hold, slamScale(cardP) * hold);
      ctx.translate(-cx, -cy);

      drawPanel(ctx, x, y, cardW, cardH, 26, scale);

      if (isMax) {
        roundRect(ctx, x, y, cardW, cardH, 26 * scale);
        ctx.strokeStyle = withAlpha(accent, 0.5 * pulse(t, 1.35, 0.5, 1));
        ctx.lineWidth = 3 * scale;
        ctx.stroke();
      }

      ctx.save();
      roundRect(ctx, x, y, cardW, cardH, 26 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, cardW, cardH, t + i * 0.35, isMax ? 0.46 : 0.28);
      ctx.restore();

      ctx.fillStyle = withAlpha(accent, isMax ? 0.7 + 0.3 * pulse(t, 1.2, 0.4, 1) : 0.9);
      roundRect(ctx, x + 34 * scale, y + 30 * scale, 56 * scale, 8 * scale, 4 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 34 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(truncate(stat.label, 24), x + 34 * scale, y + 86 * scale);

      setFont(ctx, 800, horizontal ? 76 * scale : 62 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(
        formatNumber(animatedValue, stat.prefix, stat.suffix, p.decimals),
        x + 34 * scale,
        y + cardH - 42 * scale
      );

      ctx.restore();

      if (isMax) {
        drawImpactRing(
          ctx,
          x + cardW * 0.28,
          y + cardH * 0.68,
          seg(t, D, 0.58, 0.18, easeOutCubic),
          accent,
          scale
        );
      }
    });
  }
};

export const Timeline = {
  id: 'timeline',
  name: 'Timeline',
  icon: '🕒',
  category: 'Business',
  duration: 6,
  defaults: {
    title: 'Company Journey',
    events: '2019 | Company founded\n2021 | First $1M ARR\n2023 | Series A raised\n2025 | Global expansion',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',  label: 'Title',                       type: 'text' },
    { key: 'events', label: 'Events (Year | Event)',       type: 'textarea' },
    { key: 'accent', label: 'Accent Color',                type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;

    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'left');

    const events = parseLines(p.events).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { year: parts[0] || '', text: parts[1] || '' };
    }).slice(0, 5);
    if (!events.length) return;

    const horizontal = w >= h;
    const lineX = horizontal ? w * 0.22 : w * 0.24;
    const top = h * 0.26;
    const bottom = h * 0.82;
    const progress = seg(t, D, 0.12, 0.62, easeInOutCubic);
    const lineY = top + (bottom - top) * progress;

    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.10)';
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(lineX, top);
    ctx.lineTo(lineX, bottom);
    ctx.stroke();

    ctx.strokeStyle = accent;
    ctx.lineWidth = 6 * scale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(lineX, top);
    ctx.lineTo(lineX, lineY);
    ctx.stroke();
    ctx.restore();

    if (progress > 0) {
      const mr = 11 * scale * pulse(t, 1.7, 0.82, 1.18);
      ctx.save();
      ctx.shadowColor = accent;
      ctx.shadowBlur = 18 * scale;
      ctx.beginPath();
      ctx.arc(lineX, lineY, mr, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    let currentIdx = 0;
    events.forEach((_, i) => {
      const ey = events.length > 1 ? top + ((bottom - top) * i / (events.length - 1)) : top;
      if (lineY >= ey) currentIdx = i;
    });

    events.forEach((event, i) => {
      const y = events.length > 1 ? top + ((bottom - top) * i / (events.length - 1)) : top;
      const itemP = seg(t, D, 0.16 + i * 0.1, 0.22, easeOutCubic);
      if (itemP <= 0) return;
      const isCurrent = i === currentIdx;
      const rPulse = isCurrent ? pulse(t, 1.45, 0.9, 1.16) : 1;

      ctx.save();
      ctx.globalAlpha = itemP;
      ctx.translate(drift(t, isCurrent ? 1.8 * scale : 0, 0.65, i), 0);

      ctx.beginPath();
      ctx.arc(lineX, y, 15 * scale * (0.55 + 0.45 * itemP) * rPulse, 0, Math.PI * 2);
      ctx.fillStyle = '#07101d';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = (isCurrent ? 6.5 : 5) * scale;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(lineX, y, 6 * scale * rPulse, 0, Math.PI * 2);
      ctx.fillStyle = isCurrent ? '#ffffff' : accent;
      ctx.fill();

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 42 * scale);
      ctx.fillStyle = isCurrent ? '#ffffff' : '#e2e8f0';
      ctx.fillText(truncate(event.year, 12), lineX - 46 * scale, y);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 500, 28 * scale);
      ctx.fillStyle = isCurrent ? '#f8fafc' : '#cbd5e1';
      const availW = w - (lineX + 46 * scale) - w * 0.04;
      const lines = wrapText(ctx, event.text, availW);
      if (lines.length === 1) {
        ctx.fillText(lines[0], lineX + 46 * scale, y);
      } else {
        lines.slice(0, 2).forEach((line, li) => {
          ctx.fillText(line, lineX + 46 * scale, y - 14 * scale + li * 28 * scale);
        });
      }

      ctx.restore();
    });

    drawImpactRing(ctx, lineX, lineY, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
  }
};

export const DataTable = {
  id: 'table',
  name: 'Data Table',
  icon: '🧾',
  category: 'Business',
  duration: 6,
  defaults: {
    title: 'Quarterly Summary',
    col1: 'Quarter', col2: 'Revenue', col3: 'Growth',
    rows: 'Q1 | $112M | +14%\nQ2 | $128M | +18%\nQ3 | $143M | +12%\nQ4 | $162M | +13%',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title', label: 'Title',                            type: 'text' },
    { key: 'col1',  label: 'Column 1',                         type: 'text' },
    { key: 'col2',  label: 'Column 2',                         type: 'text' },
    { key: 'col3',  label: 'Column 3',                         type: 'text' },
    { key: 'rows',  label: 'Rows (Cell | Cell | Cell)',        type: 'textarea' },
    { key: 'accent',label: 'Accent Color',                     type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'left');

    const rows = parseRows(p.rows);
    if (!rows.length) return;
    const visible = rows.slice(0, 5);
    const hot = visible.length - 1;

    const horizontal = w >= h;
    const panelW = horizontal ? Math.min(w * 0.78, 1350 * scale) : w * 0.86;
    const panelH = h * 0.56;
    const x = (w - panelW) / 2;
    const y = h * 0.24;
    const headerH = 88 * scale;
    const rowH = Math.min(86 * scale, (panelH - headerH) / Math.max(visible.length, 1));
    const colX = [x + panelW * 0.05, x + panelW * 0.38, x + panelW * 0.68];

    const tableP = seg(t, D, 0.08, 0.24, easeOutCubic);
    ctx.save();
    popIn(ctx, tableP, 24 * scale);
    drawPanel(ctx, x, y, panelW, panelH, 26, scale);

    roundRect(ctx, x, y, panelW, headerH, 26 * scale);
    ctx.fillStyle = withAlpha(accent, 0.16);
    ctx.fill();

    const cols = [p.col1 || 'Column 1', p.col2 || 'Column 2', p.col3 || 'Column 3'];
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 32 * scale);
    ctx.fillStyle = '#ffffff';
    cols.forEach((c, i) => ctx.fillText(truncate(c, i === 2 ? 12 : 18), colX[i], y + headerH / 2));

    ctx.textAlign = 'right';
    setFont(ctx, 900, 16 * scale);
    ctx.fillStyle = withAlpha(accent, pulse(t, 1.5, 0.45, 1));
    ctx.fillText('LIVE', x + panelW - 44 * scale, y + headerH / 2);
    ctx.beginPath();
    ctx.arc(
      x + panelW - 24 * scale,
      y + headerH / 2,
      6 * scale * pulse(t, 1.6, 0.8, 1.12),
      0, Math.PI * 2
    );
    ctx.fillStyle = withAlpha(accent, 0.4 + 0.55 * pulse(t, 1.6, 0.35, 1));
    ctx.fill();

    visible.forEach((row, rowIndex) => {
      const rowP = seg(t, D, 0.18 + rowIndex * 0.08, 0.2, easeOutCubic);
      const tickP = seg(t, D, 0.22 + rowIndex * 0.08, 0.28, easeOutCubic);
      const rowTop = y + headerH + rowH * rowIndex;
      const rowY = rowTop + rowH / 2;
      const isHot = rowIndex === hot && rowP > 0.8;

      ctx.save();
      ctx.globalAlpha = rowP;

      if (isHot) {
        ctx.fillStyle = withAlpha(accent, 0.11 * pulse(t, 1.35, 0.5, 1));
        ctx.fillRect(x + 2 * scale, rowTop, panelW - 4 * scale, rowH);
      } else if (rowIndex % 2 === 0) {
        ctx.fillStyle = 'rgba(255,255,255,0.025)';
        ctx.fillRect(x + 2 * scale, rowTop, panelW - 4 * scale, rowH);
      }

      ctx.save();
      ctx.beginPath();
      ctx.rect(x, rowTop, panelW * Math.max(rowP, 0.04), rowH);
      ctx.clip();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 34 * scale);
      let caretX = colX[2];
      (row || []).slice(0, 3).forEach((cell, i) => {
        const raw = String(cell || '');
        let shown = raw;
        if (tickP < 1 && /[0-9]/.test(raw)) {
          shown = '';
          for (let c = 0; c < raw.length; c++) {
            const ch = raw[c];
            const locked = hash01(rowIndex * 19.1 + i * 8.3 + c + Math.floor(t * 18)) < tickP * tickP;
            if (!/[0-9]/.test(ch) || locked) shown += ch;
            else shown += String(Math.floor(hash01(rowIndex * 31.7 + i * 11 + c + Math.floor(t * 22)) * 10));
          }
        } else if (tickP < 1) {
          shown = raw.slice(0, Math.floor(raw.length * tickP));
        }
        const neg = i === 2 && /-/.test(raw);
        const pos = i === 2 && /\+/.test(raw);
        ctx.fillStyle = neg ? '#f87171' : pos ? '#4ade80' : '#e2e8f0';
        const label = truncate(shown, 22);
        ctx.fillText(label, colX[i], rowY);
        if (i === 2) caretX = colX[i] + ctx.measureText(label).width + 8 * scale;
      });

      if (isHot && Math.floor(t * 3) % 2 === 0) {
        ctx.fillStyle = accent;
        ctx.fillRect(Math.min(caretX, x + panelW - 18 * scale), rowY - 16 * scale, 9 * scale, 32 * scale);
      }
      ctx.restore();
      ctx.restore();
    });

    ctx.save();
    roundRect(ctx, x, y, panelW, panelH, 26 * scale);
    ctx.clip();
    for (let sy = y; sy < y + panelH; sy += 4 * scale) {
      ctx.fillStyle = 'rgba(255,255,255,0.016)';
      ctx.fillRect(x, sy, panelW, 1.15 * scale);
    }
    const scanY = y + ((t * 0.42) % 1) * panelH;
    const scanGrad = ctx.createLinearGradient(0, scanY - 16 * scale, 0, scanY + 16 * scale);
    scanGrad.addColorStop(0, 'rgba(255,255,255,0)');
    scanGrad.addColorStop(0.5, withAlpha(accent, 0.11));
    scanGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = scanGrad;
    ctx.fillRect(x, scanY - 16 * scale, panelW, 32 * scale);
    drawSheen(ctx, x, y, panelW, panelH, t, 0.3);
    ctx.restore();

    ctx.restore();

    drawImpactRing(
      ctx,
      colX[0] + 24 * scale,
      y + headerH + rowH * hot + rowH / 2,
      seg(t, D, 0.58, 0.18, easeOutCubic),
      accent,
      scale * 0.7
    );
  }
};

export const BreakingNews = {
  id: 'breaking-news',
  name: 'Breaking News',
  icon: '🚨',
  category: 'Marketing',
  duration: 5,
  defaults: {
    headline: 'FED HOLDS RATES STEADY AT 5.25–5.50%',
    sub: 'Markets react; S&P 500 up 1.4% in afternoon trading.',
    source: 'Market Desk',
    accent: '#ef4444'
  },
  fields: [
    { key: 'headline', label: 'Headline',    type: 'text' },
    { key: 'sub',      label: 'Subheadline', type: 'text' },
    { key: 'source',   label: 'Source',      type: 'text' },
    { key: 'accent',   label: 'Accent Color',type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    const stripH = horizontal ? h * 0.28 : h * 0.30;
    const stripY = h - stripH;
    const slideP = seg(t, D, 0.04, 0.22, easeOutCubic);
    const padX = w * 0.045;

    ctx.save();
    ctx.globalAlpha = slideP;
    ctx.translate(0, (1 - slideP) * stripH);

    ctx.fillStyle = 'rgba(4,8,16,0.94)';
    ctx.fillRect(0, stripY, w, stripH);
    ctx.fillStyle = accent;
    ctx.fillRect(0, stripY, w, 6 * scale);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, stripY, w, stripH);
    ctx.clip();
    drawSheen(ctx, 0, stripY, w, stripH, t, 0.34);
    ctx.restore();

    const row1Y = stripY + stripH * 0.22;
    const lampR = 8 * scale * pulse(t, 1.55, 0.78, 1.08);
    ctx.beginPath();
    ctx.arc(padX + 10 * scale, row1Y, lampR, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.3 + 0.6 * pulse(t, 1.55, 0.35, 1));
    ctx.fill();

    setFont(ctx, 900, 24 * scale);
    const breaking = 'BREAKING';
    const pillW = ctx.measureText(breaking).width + 44 * scale;
    const pillCx = padX + 28 * scale + pillW / 2;
    drawPill(ctx, breaking, pillCx, row1Y, {
      fontSize: 24 * scale,
      weight: 900,
      bg: withAlpha(accent, 0.18 * pulse(t, 1.25, 0.65, 1)),
      color: accent,
      padX: 20 * scale,
      padY: 7 * scale
    });

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    setFont(ctx, 600, 24 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.source || 'Market Desk', w - padX, row1Y);

    const head = String(p.headline || '').toUpperCase();
    const typeP = seg(t, D, 0.18, 0.42, x => x);
    const typed = head.slice(0, Math.floor(head.length * typeP));
    const headSize = horizontal ? 40 * scale : 32 * scale;
    const lineH = horizontal ? 44 * scale : 36 * scale;
    const maxHeadW = w - padX * 2;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, headSize);
    ctx.fillStyle = '#ffffff';
    const headY = stripY + stripH * 0.48;
    const headLines = wrapText(ctx, typed, maxHeadW).slice(0, 2);
    headLines.forEach((ln, i) => {
      ctx.fillText(ln, padX, headY + i * lineH);
    });
    if (typeP < 1 && Math.sin(t * 14) > 0 && headLines.length) {
      const last = headLines[headLines.length - 1];
      const lw = ctx.measureText(last).width;
      ctx.fillStyle = accent;
      ctx.fillRect(
        padX + lw + 6 * scale,
        headY + (headLines.length - 1) * lineH - 16 * scale,
        8 * scale,
        32 * scale
      );
    }

    const subP = seg(t, D, 0.52, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = subP * pulse(t, 0.7, 0.88, 1);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    fitFont(ctx, 500, 24 * scale, p.sub || '', maxHeadW);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(p.sub || '', padX, stripY + stripH * 0.84);
    ctx.restore();

    ctx.restore();

    drawImpactRing(ctx, pillCx, stripY + stripH * 0.22, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale * 0.65);
  }
};

export const CtaOutro = {
  id: 'cta-outro',
  name: 'CTA Outro',
  icon: '📣',
  category: 'Marketing',
  duration: 4,
  defaults: {
    headline: 'Enjoyed this breakdown?',
    sub: 'Subscribe for weekly business and finance insights.',
    button: 'Subscribe',
    website: 'yourchannel.com',
    accent: '#ef4444'
  },
  fields: [
    { key: 'headline', label: 'Headline',     type: 'text' },
    { key: 'sub',      label: 'Subtitle',     type: 'text' },
    { key: 'button',   label: 'Button Text',  type: 'text' },
    { key: 'website',  label: 'Website',      type: 'text' },
    { key: 'accent',   label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const cx = w / 2;

    const headP = seg(t, D, 0.08, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = headP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.translate(0, (1 - headP) * 42 * scale);
    setFont(ctx, 800, 92 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.headline || '', cx, h * 0.34);
    ctx.restore();

    const subP = seg(t, D, 0.22, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = subP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 500, 42 * scale);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(p.sub || '', cx, h * 0.46);
    ctx.restore();

    const buttonP = seg(t, D, 0.36, 0.28, easeOutCubic);
    const pulse = 1 + Math.sin(t * 5) * 0.03 * seg(t, D, 0.45, 0.2, x => x);
    const btnW = 430 * scale * buttonP * pulse;
    const btnH = 108 * scale * buttonP * pulse;
    const btnX = cx - btnW / 2;
    const btnY = h * 0.57;

    if (buttonP > 0.01) {
      ctx.save();
      ctx.shadowColor = withAlpha(accent, 0.35);
      ctx.shadowBlur = 50 * scale;
      roundRect(ctx, btnX, btnY, btnW, btnH, btnH / 2);
      const btnGrad = ctx.createLinearGradient(btnX, btnY, btnX + btnW, btnY + btnH);
      btnGrad.addColorStop(0, accent);
      btnGrad.addColorStop(1, withAlpha(accent, 0.75));
      ctx.fillStyle = btnGrad;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = buttonP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 44 * scale);
      ctx.fillStyle = '#081018';
      ctx.fillText(p.button || 'Subscribe', cx, btnY + btnH / 2);
      ctx.restore();
    }

    const siteP = seg(t, D, 0.52, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = siteP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 600, 34 * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.62)';
    ctx.fillText(p.website || '', cx, h * 0.82);
    ctx.restore();
  }
};

export const SubscribeBell = {
  id: 'subscribe-bell',
  name: 'Subscribe Bell',
  icon: '🔔',
  category: 'Marketing',
  duration: 4,
  defaults: {
    channel: 'Finance Explained',
    tagline: 'New videos every Tuesday and Friday.',
    button: 'SUBSCRIBE',
    accent: '#ef4444'
  },
  fields: [
    { key: 'channel', label: 'Channel Name', type: 'text' },
    { key: 'tagline', label: 'Tagline',      type: 'text' },
    { key: 'button',  label: 'Button Text',  type: 'text' },
    { key: 'accent',  label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const cx = w / 2;

    const bellP = seg(t, D, 0.1, 0.3, easeOutCubic);
    const swing = Math.sin(t * 8) * 0.12 * seg(t, D, 0.3, 0.3, x => x);

    ctx.save();
    ctx.globalAlpha = bellP;
    ctx.translate(cx, h * 0.30);
    ctx.rotate(swing);
    ctx.beginPath();
    ctx.arc(0, 0, 84 * scale, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.16);
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.5);
    ctx.lineWidth = 4 * scale;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 400, 84 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('🔔', 0, 6 * scale);
    ctx.restore();

    const channelP = seg(t, D, 0.18, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = channelP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 84 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.channel || '', cx, h * 0.48);
    ctx.restore();

    const taglineP = seg(t, D, 0.3, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = taglineP;
    ctx.textAlign = 'center';
    setFont(ctx, 500, 42 * scale);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(p.tagline || '', cx, h * 0.58);
    ctx.restore();

    const btnP = seg(t, D, 0.42, 0.28, easeOutCubic);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    const btnW = 480 * scale * btnP * pulse;
    const btnH = 112 * scale * btnP * pulse;
    const btnX = cx - btnW / 2;
    const btnY = h * 0.66;

    if (btnP > 0.01) {
      ctx.save();
      ctx.shadowColor = withAlpha(accent, 0.35);
      ctx.shadowBlur = 50 * scale;
      roundRect(ctx, btnX, btnY, btnW, btnH, btnH / 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = btnP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 48 * scale);
      ctx.fillStyle = '#081018';
      ctx.fillText(p.button || 'SUBSCRIBE', cx, btnY + btnH / 2);
      ctx.restore();
    }
  }
};

export const SocialFollow = {
  id: 'social-follow',
  name: 'Social Follow',
  icon: '🌐',
  category: 'Marketing',
  duration: 4,
  defaults: {
    title: 'Follow for more insights',
    platform1: 'X', handle1: '@financeinsight',
    platform2: 'YouTube', handle2: '@FinanceExplained',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',     label: 'Title',       type: 'text' },
    { key: 'platform1', label: 'Platform 1',  type: 'text' },
    { key: 'handle1',   label: 'Handle 1',    type: 'text' },
    { key: 'platform2', label: 'Platform 2',  type: 'text' },
    { key: 'handle2',   label: 'Handle 2',    type: 'text' },
    { key: 'accent',    label: 'Accent Color',type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'center');

    const items = [
      { platform: p.platform1 || 'X',       handle: p.handle1 || '@handle' },
      { platform: p.platform2 || 'YouTube', handle: p.handle2 || '@channel' }
    ];

    const horizontal = w >= h;

    items.forEach((item, i) => {
      let x, y, cardW, cardH;
      if (horizontal) {
        cardW = w * 0.32; cardH = h * 0.26;
        x = w * 0.16 + i * (cardW + w * 0.04);
        y = h * 0.38;
      } else {
        cardW = w * 0.72; cardH = h * 0.18;
        x = w * 0.14;
        y = h * 0.34 + i * (cardH + h * 0.04);
      }

      const cardP = seg(t, D, 0.16 + i * 0.14, 0.28, easeOutBack);
      ctx.save();
      ctx.globalAlpha = cardP;
      ctx.translate(0, (1 - cardP) * 48 * scale);
      drawPanel(ctx, x, y, cardW, cardH, 28, scale);
      if (cardP > 0.75) drawSheen(ctx, x, y, cardW, cardH, t + i * 0.4, 0.5);

      const badgeR = 42 * scale * (cardP > 0.9 ? pulse(t, 1.3, 0.96, 1.07) : 1);
      ctx.beginPath();
      ctx.arc(x + 70 * scale, y + cardH / 2, badgeR, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(accent, 0.2);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      if (cardP > 0.92) drawImpactRing(ctx, x + 70 * scale, y + cardH / 2, (t * 0.6 + i * 0.35) % 1, accent, scale * 0.55);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 38 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(String(item.platform).slice(0, 1).toUpperCase(), x + 70 * scale, y + cardH / 2);

      ctx.textAlign = 'left';
      setFont(ctx, 800, 42 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(truncate(item.platform, 16), x + 140 * scale, y + cardH * 0.38);

      setFont(ctx, 500, 34 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(truncate(item.handle, 28), x + 140 * scale, y + cardH * 0.64);

      ctx.restore();
    });
  }
};
