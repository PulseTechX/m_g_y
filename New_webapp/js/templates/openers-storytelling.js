/* ============================================
   openers-storytelling.js
   Openers & hooks (4):
   1. Daily Edition Card
   2. 3-Things Teaser
   3. Event Countdown (flip-clock)
   4. Opening Bell
   Storytelling (6):
   5. Then vs Now
   6. Headline Stack
   7. Know / Don't Know
   8. How It Works Steps
   9. History Timeline (horizontal)
   10. Analogy Card
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawPill,
  drawBase, drawHeading, formatNumber, truncate, parseLines, wrapText,
  easeOutCubic, easeInOutCubic, easeOutExpo, easeOutBack,
  pulse, drift, popIn, slamScale, drawImpactRing, drawGrowLine, drawSheen,
  drawMotionBlurText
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
   1. DAILY EDITION CARD
   ========================================================== */
export const DailyEdition = {
  id: 'daily-edition',
  name: 'Daily Edition Card',
  icon: '🗞️',
  category: 'Openers & Hooks',
  duration: 4,
  defaults: {
    showName: 'MACRO DOCKET',
    edition: 'EPISODE 214',
    date: 'THURSDAY • FEB 12, 2026',
    tagline: 'Your daily business & markets brief',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'showName', label: 'Show Name', type: 'text' },
    { key: 'edition',  label: 'Episode #', type: 'text' },
    { key: 'date',     label: 'Date Line', type: 'text' },
    { key: 'tagline',  label: 'Tagline', type: 'text' },
    { key: 'accent',   label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const cx = w / 2;
    const horizontal = w >= h;

    const paperW = horizontal ? Math.min(w * 0.82, 1480 * scale) : w * 0.90;
    const paperH = horizontal ? h * 0.74 : h * 0.70;
    const paperX = (w - paperW) / 2;
    const paperY = (h - paperH) / 2 + drift(t, 5 * scale, 0.48);
    const paperP = seg(t, D, 0.04, 0.20, easeOutCubic);
    if (paperP <= 0) return;

    ctx.save();
    popIn(ctx, paperP, 32 * scale);
    drawPanel(ctx, paperX, paperY, paperW, paperH, 14, scale);
    drawSheen(ctx, paperX, paperY, paperW, paperH, t, 0.22);

    const innerX = paperX + paperW * 0.07;
    const innerW = paperW * 0.86;
    const mastY = paperY + paperH * 0.09;

    const ruleP = seg(t, D, 0.08, 0.18, easeOutCubic);
    ctx.fillStyle = withAlpha('#ffffff', 0.55);
    roundRect(ctx, innerX, mastY, innerW * ruleP, 3 * scale, 1.5 * scale);
    ctx.fill();
    roundRect(ctx, innerX, mastY + 7 * scale, innerW * ruleP, 1.5 * scale, 0.75 * scale);
    ctx.fill();

    const kickP = seg(t, D, 0.10, 0.18, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = kickP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 18 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('D A I L Y   E D I T I O N', cx, mastY + 34 * scale);
    ctx.restore();

    const dateP = seg(t, D, 0.16, 0.20, easeOutBack);
    if (dateP > 0) {
      const dateY = mastY + 68 * scale;
      ctx.save();
      ctx.translate(cx, dateY);
      ctx.scale(slamScale(dateP), slamScale(dateP));
      ctx.globalAlpha = dateP * pulse(t, 1.05, 0.72, 1);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(String(p.date || '').toUpperCase(), 0, 0);
      ctx.restore();
    }

    drawGrowLine(ctx, cx, mastY + 94 * scale, innerW, seg(t, D, 0.22, 0.16, easeOutCubic), '#ffffff', scale, 3);

    const name = p.showName || '';
    const nameP = seg(t, D, 0.24, 0.28, easeOutCubic);
    const nameY = paperY + paperH * (horizontal ? 0.46 : 0.44);
    if (nameP > 0) {
      ctx.save();
      ctx.translate(cx, nameY);
      ctx.scale(slamScale(nameP), slamScale(nameP));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitText(ctx, 900, horizontal ? 88 * scale : 68 * scale, name, innerW);
      drawMotionBlurText(ctx, name, 0, 0, nameP, '#ffffff', 18 * scale);
      ctx.globalAlpha = nameP;
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 20 * scale * pulse(t, 0.8, 0.45, 1);
      ctx.fillText(name, 0, 0);
      ctx.shadowBlur = 0;
      ctx.restore();
    }

    drawImpactRing(ctx, cx, nameY, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
    drawGrowLine(ctx, cx, nameY + 56 * scale, innerW * 0.62, seg(t, D, 0.40, 0.16, easeInOutCubic), accent, scale, 3);

    const edP = seg(t, D, 0.46, 0.20, easeOutBack);
    if (edP > 0) {
      ctx.save();
      popIn(ctx, edP, 18 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 28 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(String(p.edition || '').toUpperCase(), cx, nameY + 98 * scale);
      ctx.restore();
    }

    const tagP = seg(t, D, 0.56, 0.22, easeOutCubic);
    if (tagP > 0) {
      ctx.save();
      popIn(ctx, tagP, 14 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitText(ctx, 500, 24 * scale, p.tagline || '', innerW * 0.92);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(p.tagline || '', cx, nameY + 140 * scale);
      ctx.restore();
    }

    const botP = seg(t, D, 0.64, 0.14, easeOutCubic);
    ctx.fillStyle = withAlpha('#ffffff', 0.35);
    roundRect(ctx, innerX, paperY + paperH - 26 * scale, innerW * botP, 2 * scale, 1 * scale);
    ctx.fill();
    ctx.restore();
  }
};

/* ==========================================================
   2. 3-THINGS TEASER
   ========================================================== */
export const ThreeThings = {
  id: 'three-things',
  name: '3 Things Today',
  icon: '3️⃣',
  category: 'Openers & Hooks',
  duration: 5,
  defaults: {
    things: 'CPI comes in hot at 3.1% — cuts pushed to December\nNVIDIA opens +6% and carries the whole index\nOil reclaims $80 after the OPEC+ surprise',
    accent: '#f59e0b'
  },
  fields: [
    { key: 'things', label: 'Three Things (one per line)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f59e0b';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;
    const cx = w / 2;

    const headP = seg(t, D, 0.04, 0.20, easeOutBack);
    if (headP > 0) {
      ctx.save();
      ctx.translate(horizontal ? w * 0.10 : cx, h * 0.13);
      ctx.scale(slamScale(headP), slamScale(headP));
      ctx.globalAlpha = headP;
      ctx.textAlign = horizontal ? 'left' : 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, horizontal ? 120 * scale : 90 * scale);
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 22 * scale * pulse(t, 0.9, 0.5, 1);
      drawMotionBlurText(ctx, '3', 0, 0, headP, accent, 16 * scale);
      ctx.fillText('3', 0, 0);
      ctx.shadowBlur = 0;
      ctx.restore();

      ctx.save();
      popIn(ctx, headP, 16 * scale);
      ctx.textAlign = horizontal ? 'left' : 'center';
      ctx.textBaseline = 'middle';
      const tx = horizontal ? w * 0.22 : cx;
      setFont(ctx, 900, horizontal ? 36 * scale : 26 * scale);
      ctx.fillStyle = '#ffffff';
      if (horizontal) {
        ctx.fillText('THINGS YOU NEED', tx, h * 0.105);
        ctx.fillText('TO KNOW TODAY', tx, h * 0.155);
      } else {
        ctx.fillText('THINGS YOU NEED TO KNOW TODAY', tx, h * 0.20);
      }
      ctx.restore();
    }

    drawGrowLine(ctx, horizontal ? w * 0.40 : cx, h * 0.215, w * 0.26, seg(t, D, 0.14, 0.16, easeOutCubic), accent, scale, 4);

    const items = parseLines(p.things).slice(0, 3);
    const n = Math.max(items.length, 1);

    if (horizontal) {
      const gap = 28 * scale;
      const cardW = (w * 0.88 - gap * (n - 1)) / n;
      const cardH = h * 0.56;
      const y = h * 0.30 + drift(t, 4 * scale, 0.5);
      const x0 = w * 0.06;

      items.forEach((item, i) => {
        const x = x0 + i * (cardW + gap);
        const iP = seg(t, D, 0.16 + i * 0.14, 0.26, easeOutCubic);
        if (iP <= 0) return;
        const isLast = i === items.length - 1;
        const cxc = x + cardW / 2;

        ctx.save();
        popIn(ctx, iP, 24 * scale);
        ctx.translate(cxc, y + cardH / 2);
        ctx.scale(slamScale(iP), slamScale(iP));
        ctx.translate(-cxc, -(y + cardH / 2));

        drawPanel(ctx, x, y, cardW, cardH, 22, scale);
        drawSheen(ctx, x, y, cardW, cardH, t + i * 0.3, isLast ? 0.42 : 0.28);

        const by = y + 72 * scale;
        const badgeR = 42 * scale * (isLast ? pulse(t, 1.3, 0.94, 1.08) : 1);
        ctx.beginPath();
        ctx.arc(cxc, by, badgeR, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha(accent, 0.16);
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 4 * scale;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 900, 44 * scale);
        ctx.fillStyle = accent;
        drawMotionBlurText(ctx, String(i + 1), cxc, by, iP, accent, 12 * scale);
        ctx.fillText(String(i + 1), cxc, by);

        setFont(ctx, 700, 26 * scale);
        const lines = wrapText(ctx, item, cardW - 40 * scale).slice(0, 5);
        ctx.fillStyle = '#f8fafc';
        const lh = 36 * scale;
        lines.forEach((ln, li) => ctx.fillText(ln, cxc, by + 70 * scale + li * lh));
        ctx.restore();

        if (isLast) drawImpactRing(ctx, cxc, by, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
      });
    } else {
      const cardW = w * 0.86;
      const startY = h * 0.26;
      const rowH = Math.min(200 * scale, (h * 0.66) / n);
      const x = (w - cardW) / 2;

      items.forEach((item, i) => {
        const y = startY + i * (rowH + 14 * scale) + drift(t, 3 * scale, 0.55, i);
        const iP = seg(t, D, 0.16 + i * 0.14, 0.26, easeOutCubic);
        if (iP <= 0) return;
        const isLast = i === items.length - 1;
        const cardH = rowH - 6 * scale;
        const cxc = x + cardW / 2, cyc = y + cardH / 2;

        ctx.save();
        popIn(ctx, iP, 20 * scale);
        ctx.translate(cxc, cyc);
        ctx.scale(slamScale(iP), slamScale(iP));
        ctx.translate(-cxc, -cyc);

        drawPanel(ctx, x, y, cardW, cardH, 20, scale);
        drawSheen(ctx, x, y, cardW, cardH, t + i * 0.25, 0.35);

        const bx = x + 58 * scale, by = y + cardH / 2;
        const badgeR = 36 * scale * (isLast ? pulse(t, 1.3, 0.94, 1.08) : 1);
        ctx.beginPath();
        ctx.arc(bx, by, badgeR, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha(accent, 0.16);
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3 * scale;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 900, 36 * scale);
        ctx.fillStyle = accent;
        ctx.fillText(String(i + 1), bx, by);

        setFont(ctx, 700, 24 * scale);
        const lines = wrapText(ctx, item, cardW - 140 * scale).slice(0, 3);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#f8fafc';
        const lh = 32 * scale;
        const totalH = lines.length * lh;
        lines.forEach((ln, li) => {
          ctx.fillText(ln, bx + 54 * scale, by - totalH / 2 + lh / 2 + li * lh);
        });
        ctx.restore();

        if (isLast) drawImpactRing(ctx, bx, by, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
      });
    }
  }
};

/* ==========================================================
   3. EVENT COUNTDOWN — flip-clock boxes
   ========================================================== */
export const EventCountdown = {
  id: 'event-countdown',
  name: 'Event Countdown',
  icon: '⏳',
  category: 'Openers & Hooks',
  duration: 4,
  defaults: {
    eventName: 'FOMC RATE DECISION',
    countdown: '02:14:33',
    note: 'Markets price 87% chance of a 25bp cut',
    accent: '#ef4444'
  },
  fields: [
    { key: 'eventName', label: 'Event Name', type: 'text' },
    { key: 'countdown', label: 'Countdown (HH:MM:SS)', type: 'text' },
    { key: 'note',      label: 'Context Note', type: 'text' },
    { key: 'accent',    label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const cy = h * 0.50;

    // Pulse rings
    for (let r = 0; r < 2; r++) {
      const phase = ((t * 0.5 + r * 0.5) % 1);
      ctx.beginPath();
      ctx.arc(w / 2, cy, phase * Math.min(w, h) * 0.45, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha(accent, (1 - phase) * 0.15);
      ctx.lineWidth = 2.5 * scale;
      ctx.stroke();
    }

    // Event name
    const nameP = seg(t, D, 0.08, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = nameP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitText(ctx, 900, 52 * scale, '⏳ ' + (p.eventName || ''), w * 0.84);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('⏳ ' + (p.eventName || ''), w / 2, h * 0.28);
    ctx.restore();

    // Flip-clock boxes
    const parts = String(p.countdown || '00:00:00').split(':');
    const clockP = seg(t, D, 0.15, 0.3, easeOutBack);
    if (clockP > 0) {
      setFont(ctx, 900, 96 * scale);
      const boxW = ctx.measureText('00').width + 46 * scale;
      const boxH = 140 * scale;
      const colonW = 34 * scale;
      const totalW = parts.length * boxW + (parts.length - 1) * colonW;
      let bx = w / 2 - totalW / 2;

      ctx.save();
      ctx.globalAlpha = clockP;
      parts.forEach((part, i) => {
        // Box
        roundRect(ctx, bx, cy - boxH / 2, boxW, boxH, 18 * scale);
        ctx.fillStyle = 'rgba(8,15,30,0.9)';
        ctx.fill();
        ctx.strokeStyle = withAlpha(accent, 0.5);
        ctx.lineWidth = 3 * scale;
        ctx.stroke();
        // Center split line
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 2 * scale;
        ctx.beginPath();
        ctx.moveTo(bx + 8 * scale, cy);
        ctx.lineTo(bx + boxW - 8 * scale, cy);
        ctx.stroke();

        // Digits
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 900, 96 * scale);
        ctx.fillStyle = accent;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 18 * scale;
        ctx.fillText(part, bx + boxW / 2, cy + 4 * scale);
        ctx.shadowBlur = 0;
        bx += boxW;

        // Blinking colon
        if (i < parts.length - 1) {
          const blink = 0.35 + Math.abs(Math.sin(t * 2.5)) * 0.65;
          ctx.globalAlpha = clockP * blink;
          setFont(ctx, 900, 90 * scale);
          ctx.fillStyle = '#ffffff';
          ctx.fillText(':', bx + colonW / 2, cy);
          ctx.globalAlpha = clockP;
          bx += colonW;
        }
      });
      ctx.restore();

      // H M S labels
      ctx.save();
      ctx.globalAlpha = clockP * 0.7;
      const labels = ['HRS', 'MIN', 'SEC'];
      let lx = w / 2 - totalW / 2;
      setFont(ctx, 700, 20 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#94a3b8';
      parts.forEach((part, i) => {
        ctx.fillText(labels[i] || '', lx + boxW / 2, cy + boxH / 2 + 34 * scale);
        lx += boxW + colonW;
      });
      ctx.restore();
    }

    // Note
    const noteP = seg(t, D, 0.5, 0.25, easeOutCubic);
    if (noteP > 0) {
      ctx.save();
      ctx.globalAlpha = noteP;
      drawPill(ctx, p.note || '', w / 2, h * 0.78, {
        fontSize: 24 * scale, bg: withAlpha(accent, 0.14), color: accent,
        weight: 700, padX: 22 * scale, padY: 9 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   4. OPENING BELL
   ========================================================== */
export const OpeningBell = {
  id: 'opening-bell',
  name: 'Opening Bell',
  icon: '🔔',
  category: 'Openers & Hooks',
  duration: 4,
  defaults: {
    exchange: 'NYSE',
    time: '9:30 AM ET',
    date: 'MONDAY',
    accent: '#22c55e'
  },
  fields: [
    { key: 'exchange', label: 'Exchange', type: 'text' },
    { key: 'time',     label: 'Time', type: 'text' },
    { key: 'date',     label: 'Day', type: 'text' },
    { key: 'accent',   label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const cx = w / 2, cy = h * 0.42;

    // Sound arcs
    const arcP = seg(t, D, 0.2, 0.3, easeOutCubic);
    [-1, 1].forEach(side => {
      for (let i = 0; i < 3; i++) {
        const a = 0.3 + Math.sin(t * 5 - i * 0.8) * 0.3;
        ctx.save();
        ctx.globalAlpha = arcP * Math.max(0, a) * (1 - i * 0.25);
        ctx.beginPath();
        ctx.arc(cx + side * 90 * scale, cy, (110 + i * 40) * scale,
          side === 1 ? -0.6 : Math.PI - 0.6,
          side === 1 ? 0.6 : Math.PI + 0.6);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 4 * scale;
        ctx.stroke();
        ctx.restore();
      }
    });

    // Swinging bell
    const bellP = seg(t, D, 0.1, 0.25, easeOutBack);
    const swing = Math.sin(t * 7) * 0.18 * seg(t, D, 0.15, 0.6, x => x);
    ctx.save();
    ctx.globalAlpha = bellP;
    ctx.translate(cx, cy);
    ctx.rotate(swing);
    ctx.beginPath();
    ctx.arc(0, 0, 80 * scale, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.14);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4 * scale;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 400, 76 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('🔔', 0, 4 * scale);
    ctx.restore();

    // MARKET OPEN stamp
    const stampP = seg(t, D, 0.3, 0.25, easeOutBack);
    if (stampP > 0) {
      ctx.save();
      ctx.globalAlpha = stampP;
      ctx.translate(cx, cy + 150 * scale);
      ctx.rotate(-0.06);
      ctx.scale(1.5 - 0.5 * stampP, 1.5 - 0.5 * stampP);
      setFont(ctx, 900, 54 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 24 * scale;
      ctx.fillText('MARKET OPEN', 0, 0);
      ctx.shadowBlur = 0;
      ctx.restore();
    }

    // Exchange / time chips
    const chipP = seg(t, D, 0.5, 0.22, easeOutCubic);
    if (chipP > 0) {
      ctx.save();
      ctx.globalAlpha = chipP;
      drawPill(ctx, `🏛️ ${p.exchange || 'NYSE'}`, cx - 140 * scale, h * 0.72, {
        fontSize: 26 * scale, bg: withAlpha(accent, 0.16), color: accent,
        weight: 900, padX: 22 * scale, padY: 10 * scale
      });
      drawPill(ctx, `🕤 ${p.time || ''}  •  ${p.date || ''}`, cx + 150 * scale, h * 0.72, {
        fontSize: 26 * scale, bg: 'rgba(255,255,255,0.06)', color: '#e2e8f0',
        weight: 700, padX: 22 * scale, padY: 10 * scale
      });
      ctx.restore();
    }
  }
};

/* ==========================================================
   5. THEN VS NOW
   ========================================================== */
export const ThenVsNow = {
  id: 'then-vs-now',
  name: 'Then vs Now',
  icon: '⏳',
  category: 'Storytelling',
  duration: 5,
  defaults: {
    metric: 'S&P 500 LEVEL',
    thenValue: '666', thenYear: '2009',
    nowValue: '6,120', nowYear: '2026',
    accent: '#22c55e'
  },
  fields: [
    { key: 'metric',    label: 'Metric Label', type: 'text' },
    { key: 'thenValue', label: 'Then Value', type: 'text' },
    { key: 'thenYear',  label: 'Then Year', type: 'text' },
    { key: 'nowValue',  label: 'Now Value', type: 'text' },
    { key: 'nowYear',   label: 'Now Year', type: 'text' },
    { key: 'accent',    label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#22c55e';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, String(p.metric || '').toUpperCase(), accent, scale, t, D, 'center');

    const thenN = parseFloat(String(p.thenValue).replace(/[^0-9.]/g, '')) || 0;
    const nowN = parseFloat(String(p.nowValue).replace(/[^0-9.]/g, '')) || 0;
    const chg = thenN > 0 ? ((nowN - thenN) / thenN) * 100 : 0;
    const morphP = seg(t, D, 0.30, 0.40, easeOutExpo);
    const shownN = lerp(thenN, nowN, morphP);
    const nowDisplay = morphP < 1
      ? formatNumber(shownN, '', '', 0)
      : (p.nowValue || formatNumber(nowN, '', '', 0));

    const cardW = horizontal ? w * 0.34 : w * 0.80;
    const cardH = horizontal ? h * 0.40 : h * 0.22;
    const gap = horizontal ? w * 0.14 : h * 0.08;
    const x1 = horizontal ? (w - cardW * 2 - gap) / 2 : (w - cardW) / 2;
    const y1 = horizontal ? h * 0.30 + drift(t, 4 * scale, 0.45) : h * 0.26;
    const x2 = horizontal ? x1 + cardW + gap : x1;
    const y2 = horizontal ? y1 : y1 + cardH + gap + drift(t, 3 * scale, 0.5, 1.4);

    function drawSplitCard(x, y, label, value, year, color, delay, glow) {
      const cP = seg(t, D, delay, 0.26, easeOutCubic);
      if (cP <= 0) return;
      const cxC = x + cardW / 2;
      ctx.save();
      popIn(ctx, cP, 24 * scale);
      ctx.translate(cxC, y + cardH / 2);
      ctx.scale(slamScale(cP), slamScale(cP));
      ctx.translate(-cxC, -(y + cardH / 2));

      drawPanel(ctx, x, y, cardW, cardH, 24, scale);
      drawSheen(ctx, x, y, cardW, cardH, t + delay, 0.32);
      ctx.fillStyle = color;
      roundRect(ctx, x, y, cardW, 8 * scale, 4 * scale);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 800, 22 * scale);
      ctx.fillStyle = color;
      ctx.fillText(label, cxC, y + 48 * scale);

      fitText(ctx, 900, 68 * scale, value, cardW - 48 * scale);
      ctx.fillStyle = '#ffffff';
      if (glow) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 22 * scale * pulse(t, 1.1, 0.55, 1);
      }
      ctx.fillText(value, cxC, y + cardH * 0.58);
      ctx.shadowBlur = 0;

      drawPill(ctx, year, cxC, y + cardH - 40 * scale, {
        fontSize: 22 * scale, bg: withAlpha(color, 0.16), color,
        weight: 900, padX: 18 * scale, padY: 8 * scale
      });
      ctx.restore();
    }

    drawSplitCard(x1, y1, 'THEN', p.thenValue || '', p.thenYear || '', '#94a3b8', 0.10, false);
    drawSplitCard(x2, y2, 'NOW', nowDisplay, p.nowYear || '', accent, 0.26, true);

    const mx = w / 2;
    const my = horizontal ? y1 + cardH / 2 : y1 + cardH + gap / 2;

    if (horizontal) {
      const divP = seg(t, D, 0.22, 0.20, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = divP;
      ctx.strokeStyle = withAlpha('#ffffff', 0.18);
      ctx.lineWidth = 2 * scale;
      ctx.setLineDash([8 * scale, 8 * scale]);
      ctx.beginPath();
      ctx.moveTo(mx, y1 + 16 * scale);
      ctx.lineTo(mx, y1 + cardH - 16 * scale);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    const chgP = seg(t, D, 0.50, 0.24, easeOutBack);
    const chgTxt = (chg >= 0 ? '+' : '') + chg.toFixed(0) + '%';
    if (chgP > 0) {
      const ss = slamScale(chgP) * pulse(t, 1.2, 0.96, 1.05);
      ctx.save();
      ctx.translate(mx, my);
      ctx.scale(ss, ss);
      ctx.globalAlpha = chgP;
      ctx.beginPath();
      ctx.arc(0, 0, 58 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(8,15,30,0.95)';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitText(ctx, 900, 26 * scale, chgTxt, 96 * scale);
      ctx.fillStyle = accent;
      drawMotionBlurText(ctx, chgTxt, 0, 0, chgP, accent, 10 * scale);
      ctx.fillText(chgTxt, 0, 0);
      ctx.restore();
    }

    drawImpactRing(ctx, mx, my, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
    drawGrowLine(ctx, w / 2, h * 0.88, w * 0.24, seg(t, D, 0.62, 0.16, easeOutCubic), accent, scale, 4);
  }
};

/* ==========================================================
   6. HEADLINE STACK
   ========================================================== */
export const HeadlineStack = {
  id: 'headline-stack',
  name: 'Headline Stack',
  icon: '📰',
  category: 'Storytelling',
  duration: 5,
  defaults: {
    topic: 'THE NARRATIVE THIS WEEK',
    headlines: 'WSJ | Fed split deepens as inflation stays sticky\nFT | Oil shock revives the energy trade\nBloomberg | Tech carries the index — again',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'topic',     label: 'Topic Label', type: 'text' },
    { key: 'headlines', label: 'Rows (Source | Headline)', type: 'textarea' },
    { key: 'accent',    label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, p.topic || 'IN THE NEWS', accent, scale, t, D, 'center');

    const rows = parseLines(p.headlines).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { src: parts[0] || '', text: parts[1] || '' };
    }).slice(0, 3);
    if (!rows.length) return;

    const srcColors = ['#38bdf8', '#f59e0b', '#a78bfa'];
    const rot = [-0.028, 0.018, -0.012];
    const cardW = Math.min(w * (horizontal ? 0.74 : 0.86), 1200 * scale);
    const baseH = horizontal ? 108 * scale : 100 * scale;
    const startY = h * 0.28 + drift(t, 5 * scale, 0.4);

    rows.forEach((r, i) => {
      const isLead = i === 0;
      const cardH = isLead ? baseH * 1.18 : baseH;
      const y = startY + i * (baseH + 22 * scale) - (isLead ? 8 * scale : 0);
      const dP = seg(t, D, 0.10 + i * 0.14, 0.26, easeOutBack);
      if (dP <= 0) return;

      ctx.save();
      popIn(ctx, dP, -50 * scale);
      ctx.translate(w / 2, y + cardH / 2);
      ctx.rotate(rot[i] * dP + drift(t, 0.006, 0.4, i));
      const ss = slamScale(dP) * (isLead ? pulse(t, 0.7, 0.99, 1.015) : 1);
      ctx.scale(ss, ss);
      ctx.translate(-cardW / 2, -cardH / 2);

      roundRect(ctx, 0, 0, cardW, cardH, 14 * scale);
      ctx.fillStyle = isLead ? 'rgba(255,255,255,0.98)' : 'rgba(248,250,252,0.90)';
      ctx.fill();
      ctx.strokeStyle = isLead ? accent : 'rgba(0,0,0,0.18)';
      ctx.lineWidth = (isLead ? 3 : 2) * scale;
      ctx.stroke();

      if (isLead) {
        ctx.fillStyle = accent;
        roundRect(ctx, 0, 0, 8 * scale, cardH, 4 * scale);
        ctx.fill();
        drawSheen(ctx, 0, 0, cardW, cardH, t, 0.42);
      } else {
        drawSheen(ctx, 0, 0, cardW, cardH, t + i, 0.22);
      }

      const c = srcColors[i % 3];
      setFont(ctx, 900, (isLead ? 24 : 20) * scale);
      const sW = ctx.measureText(r.src).width + 30 * scale;
      roundRect(ctx, 24 * scale, cardH / 2 - 22 * scale, sW, 44 * scale, 8 * scale);
      ctx.fillStyle = c;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#050a12';
      ctx.fillText(r.src, 24 * scale + sW / 2, cardH / 2);

      ctx.textAlign = 'left';
      fitText(ctx, isLead ? 800 : 700, (isLead ? 30 : 26) * scale, r.text, cardW - sW - 90 * scale);
      ctx.fillStyle = '#0f172a';
      if (isLead) drawMotionBlurText(ctx, r.text, 24 * scale + sW + 24 * scale, cardH / 2, dP, '#0f172a', 10 * scale);
      ctx.fillText(r.text, 24 * scale + sW + 24 * scale, cardH / 2);
      ctx.restore();

      if (isLead) {
        drawImpactRing(ctx, w / 2, y + cardH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
      }
    });

    drawGrowLine(ctx, w / 2, h * 0.86, w * 0.22, seg(t, D, 0.66, 0.16, easeOutCubic), accent, scale, 3);

    const footP = seg(t, D, 0.70, 0.18, easeOutCubic);
    if (footP > 0) {
      ctx.save();
      popIn(ctx, footP, 12 * scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 600, 18 * scale);
      ctx.fillStyle = withAlpha('#94a3b8', pulse(t, 0.8, 0.65, 1));
      ctx.fillText('SAME STORY, THREE DIFFERENT FRAMES — LET\'S DIG IN', w / 2, h * 0.90);
      ctx.restore();
    }
  }
};

/* ==========================================================
   7. KNOW / DON'T KNOW
   ========================================================== */
export const KnowDontKnow = {
  id: 'know-dont-know',
  name: 'Know / Don\'t Know',
  icon: '❓',
  category: 'Storytelling',
  duration: 5,
  defaults: {
    topic: 'THE SOFT-LANDING DEBATE',
    known: 'Inflation cooled from 9% to 3%\nPayrolls keep printing positive',
    unknown: 'When the Fed cuts first\nWhether margins hold in H2',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'topic',   label: 'Topic', type: 'text' },
    { key: 'known',   label: 'What We Know (one per line)', type: 'textarea' },
    { key: 'unknown', label: 'What We Don\'t (one per line)', type: 'textarea' },
    { key: 'accent',  label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, p.topic || '', accent, scale, t, D, 'center');

    const known = parseLines(p.known).slice(0, 3);
    const unknown = parseLines(p.unknown).slice(0, 3);

    const cardW = horizontal ? w * 0.40 : w * 0.84;
    const cardH = horizontal ? h * 0.54 : h * 0.30;
    const gap = horizontal ? w * 0.05 : h * 0.035;
    const x1 = horizontal ? (w - cardW * 2 - gap) / 2 : (w - cardW) / 2;
    const y1 = horizontal ? h * 0.26 + drift(t, 3 * scale, 0.45) : h * 0.24;
    const x2 = horizontal ? x1 + cardW + gap : x1;
    const y2 = horizontal ? y1 : y1 + cardH + gap;

    function drawCol(x, y, list, title, color, mark, delay, isUnknown) {
      const cP = seg(t, D, delay, 0.24, easeOutCubic);
      if (cP <= 0) return;
      const pulseA = isUnknown ? pulse(t, 1.35, 0.55, 1) : 1;

      ctx.save();
      popIn(ctx, cP, 0);
      ctx.translate((1 - cP) * (x < w / 2 ? -40 : 40) * scale, 0);

      drawPanel(ctx, x, y, cardW, cardH, 22, scale);
      if (isUnknown) {
        ctx.strokeStyle = withAlpha(color, 0.25 + 0.45 * pulseA);
        ctx.lineWidth = 3 * scale;
        roundRect(ctx, x, y, cardW, cardH, 22 * scale);
        ctx.stroke();
        drawSheen(ctx, x, y, cardW, cardH, t, 0.48);
      } else {
        drawSheen(ctx, x, y, cardW, cardH, t, 0.26);
      }

      ctx.fillStyle = withAlpha(color, isUnknown ? 0.10 + 0.10 * pulseA : 0.12);
      roundRect(ctx, x, y, cardW, 58 * scale, 22 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 24 * scale);
      ctx.fillStyle = color;
      ctx.fillText(title, x + 26 * scale, y + 30 * scale);

      list.forEach((item, i) => {
        const iP = seg(t, D, delay + 0.10 + i * 0.10, 0.20, easeOutCubic);
        if (iP <= 0) return;
        const iy = y + 88 * scale + i * 58 * scale;

        ctx.save();
        ctx.translate(x + 36 * scale, iy);
        ctx.scale(slamScale(iP) * (isUnknown ? pulse(t, 1.6, 0.92, 1.14) : 1), slamScale(iP));
        ctx.globalAlpha = cP * iP;
        setFont(ctx, 900, 26 * scale);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = color;
        drawMotionBlurText(ctx, mark, 0, 0, iP, color, 10 * scale);
        ctx.fillText(mark, 0, 0);
        ctx.restore();

        ctx.save();
        popIn(ctx, iP, 12 * scale);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        fitText(ctx, 600, 22 * scale, item, cardW - 100 * scale);
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(item, x + 64 * scale, iy);
        ctx.restore();
      });

      ctx.restore();
    }

    drawCol(x1, y1, known, 'KNOW', '#22c55e', '✓', 0.10, false);
    drawCol(x2, y2, unknown, "DON'T KNOW", '#f59e0b', '?', 0.28, true);

    drawImpactRing(ctx, x2 + cardW / 2, y2 + 30 * scale, seg(t, D, 0.58, 0.18, easeOutCubic), '#f59e0b', scale);
    drawGrowLine(ctx, w / 2, h * 0.90, w * 0.20, seg(t, D, 0.70, 0.14, easeOutCubic), accent, scale, 3);
  }
};

/* ==========================================================
   8. HOW IT WORKS STEPS
   ========================================================== */
export const HowItWorks = {
  id: 'how-it-works',
  name: 'How It Works',
  icon: '⚙️',
  category: 'Storytelling',
  duration: 6,
  defaults: {
    title: 'HOW A RATE CUT REACHES YOU',
    steps: 'Fed cuts overnight rate\nBanks lower prime rate\nCheaper mortgages & loans\nBusinesses invest & hire',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title', label: 'Title', type: 'text' },
    { key: 'steps', label: 'Steps (one per line, max 4)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, '⚙️ ' + (p.title || 'HOW IT WORKS'), accent, scale, t, D, 'center');

    const steps = parseLines(p.steps).slice(0, 4);
    const n = steps.length;
    if (!n) return;

    const travel = clamp((t / D - 0.16) / 0.70, 0, 1);
    const currentI = Math.min(n - 1, Math.floor(travel * n + 1e-6));
    const curPulse = pulse(t, 1.4, 0.88, 1.10);

    if (horizontal) {
      const gap = 60 * scale;
      const cardW = (w * 0.88 - gap * (n - 1)) / n;
      const cardH = h * 0.34;
      const y = h * 0.42;

      const trackY = y + cardH + 48 * scale;
      drawGrowLine(ctx, w / 2, trackY, w * 0.88, travel, accent, scale, 4);
      const gw = w * 0.88 * travel;
      ctx.save();
      ctx.beginPath();
      ctx.arc(w / 2 + gw / 2, trackY + 2 * scale, 7 * scale * pulse(t, 2, 0.85, 1.2), 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 14 * scale;
      ctx.fill();
      ctx.restore();

      steps.forEach((s, i) => {
        const x = w * 0.06 + i * (cardW + gap);
        const sP = seg(t, D, 0.12 + i * 0.14, 0.28, easeOutBack);
        if (sP <= 0) return;
        const isCur = i === currentI;
        const yCard = y + drift(t, 3 * scale, 0.6, i * 0.9);

        ctx.save();
        popIn(ctx, sP, 40 * scale);
        const cxC = x + cardW / 2, cyC = yCard + cardH / 2;
        ctx.translate(cxC, cyC);
        ctx.scale(slamScale(sP), slamScale(sP));
        ctx.translate(-cxC, -cyC);

        drawPanel(ctx, x, yCard, cardW, cardH, 20, scale);
        if (isCur) {
          ctx.strokeStyle = withAlpha(accent, pulse(t, 1.6, 0.4, 0.95));
          ctx.lineWidth = 3 * scale;
          roundRect(ctx, x, yCard, cardW, cardH, 20 * scale);
          ctx.stroke();
          drawSheen(ctx, x, yCard, cardW, cardH, t, 0.5);
        }

        ctx.beginPath();
        ctx.arc(x + cardW / 2, yCard, 34 * scale * (isCur ? curPulse : 1), 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 900, 30 * scale);
        ctx.fillStyle = '#050a12';
        const num = String(i + 1);
        drawMotionBlurText(ctx, num, x + cardW / 2, yCard, sP, '#050a12', 8 * scale);
        ctx.fillText(num, x + cardW / 2, yCard);

        setFont(ctx, 600, 26 * scale);
        const lines = wrapText(ctx, s, cardW - 40 * scale).slice(0, 3);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = '#f8fafc';
        const totalH = lines.length * 36 * scale;
        lines.forEach((ln, li) => {
          ctx.fillText(ln, x + cardW / 2, yCard + cardH / 2 + 20 * scale - totalH / 2 + li * 36 * scale);
        });
        ctx.restore();

        if (isCur) {
          drawImpactRing(ctx, x + cardW / 2, yCard, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
        }

        if (i < n - 1) {
          const aP = seg(t, D, 0.2 + i * 0.14, 0.2, easeOutCubic);
          if (aP > 0) {
            const ax = x + cardW + gap / 2;
            ctx.save();
            ctx.globalAlpha = aP * (i < currentI ? 1 : 0.45);
            ctx.strokeStyle = accent;
            ctx.lineWidth = 4 * scale;
            ctx.beginPath();
            ctx.moveTo(ax - 16 * scale, y + cardH / 2);
            ctx.lineTo(ax + 12 * scale, y + cardH / 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(ax + 4 * scale, y + cardH / 2 - 10 * scale);
            ctx.lineTo(ax + 16 * scale, y + cardH / 2);
            ctx.lineTo(ax + 4 * scale, y + cardH / 2 + 10 * scale);
            ctx.stroke();
            ctx.restore();
          }
        }
      });
    } else {
      const cardW = w * 0.80;
      const cardH = h * 0.13;
      const gap = h * 0.045;
      const x = (w - cardW) / 2;
      const y0 = h * 0.28;

      const trackX = x - 28 * scale;
      ctx.save();
      ctx.strokeStyle = withAlpha(accent, 0.18);
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(trackX, y0);
      ctx.lineTo(trackX, y0 + n * (cardH + gap) - gap);
      ctx.stroke();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(trackX, y0);
      ctx.lineTo(trackX, y0 + travel * (n * (cardH + gap) - gap));
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(trackX, y0 + travel * (n * (cardH + gap) - gap), 6 * scale * pulse(t, 2, 0.85, 1.2), 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale;
      ctx.fill();
      ctx.restore();

      steps.forEach((s, i) => {
        const y = y0 + i * (cardH + gap) + drift(t, 2 * scale, 0.55, i);
        const sP = seg(t, D, 0.12 + i * 0.14, 0.28, easeOutBack);
        if (sP <= 0) return;
        const isCur = i === currentI;

        ctx.save();
        popIn(ctx, sP, 0);
        ctx.translate((1 - sP) * -40 * scale, 0);
        const cxC = x + cardW / 2, cyC = y + cardH / 2;
        ctx.translate(cxC, cyC);
        ctx.scale(slamScale(sP), slamScale(sP));
        ctx.translate(-cxC, -cyC);

        drawPanel(ctx, x, y, cardW, cardH, 18, scale);
        if (isCur) {
          ctx.strokeStyle = withAlpha(accent, pulse(t, 1.6, 0.4, 0.95));
          ctx.lineWidth = 3 * scale;
          roundRect(ctx, x, y, cardW, cardH, 18 * scale);
          ctx.stroke();
          drawSheen(ctx, x, y, cardW, cardH, t, 0.5);
        }

        ctx.beginPath();
        ctx.arc(x + 44 * scale, y + cardH / 2, 28 * scale * (isCur ? curPulse : 1), 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 900, 26 * scale);
        ctx.fillStyle = '#050a12';
        const num = String(i + 1);
        drawMotionBlurText(ctx, num, x + 44 * scale, y + cardH / 2, sP, '#050a12', 8 * scale);
        ctx.fillText(num, x + 44 * scale, y + cardH / 2);

        ctx.textAlign = 'left';
        fitText(ctx, 600, 26 * scale, s, cardW - 110 * scale);
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(s, x + 90 * scale, y + cardH / 2);
        ctx.restore();

        if (isCur) {
          drawImpactRing(ctx, x + 44 * scale, y + cardH / 2, seg(t, D, 0.58, 0.16, easeOutCubic), accent, scale);
        }

        if (i < n - 1) {
          const aP = seg(t, D, 0.2 + i * 0.14, 0.2, easeOutCubic);
          ctx.save();
          ctx.globalAlpha = aP * (i < currentI ? 1 : 0.45);
          const ax = x + 44 * scale, ay = y + cardH + gap / 2;
          ctx.strokeStyle = accent;
          ctx.lineWidth = 4 * scale;
          ctx.beginPath();
          ctx.moveTo(ax, ay - 12 * scale);
          ctx.lineTo(ax, ay + 10 * scale);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(ax - 9 * scale, ay + 2 * scale);
          ctx.lineTo(ax, ay + 14 * scale);
          ctx.lineTo(ax + 9 * scale, ay + 2 * scale);
          ctx.stroke();
          ctx.restore();
        }
      });
    }
  }
};

/* ==========================================================
   9. HISTORY TIMELINE (horizontal)
   ========================================================== */
export const HistoryTimeline = {
  id: 'history-timeline',
  name: 'History Timeline',
  icon: '🕰️',
  category: 'Storytelling',
  duration: 6,
  defaults: {
    title: 'THE ROAD TO $100K BTC',
    events: '2009 | Genesis block\n2013 | First $1,000\n2017 | First $20,000\n2021 | $69K mania top\n2024 | Spot ETFs approved',
    accent: '#f7931a'
  },
  fields: [
    { key: 'title',  label: 'Title', type: 'text' },
    { key: 'events', label: 'Rows (Year | Event)', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#f7931a';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    drawHeading(ctx, w, h, p.title || 'HOW WE GOT HERE', accent, scale, t, D, 'center');
    drawGrowLine(ctx, w / 2, h * 0.175, w * 0.20, seg(t, D, 0.08, 0.16, easeOutCubic), accent, scale, 3);

    const events = parseLines(p.events).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { year: parts[0] || '', text: parts[1] || '' };
    }).slice(0, 5);
    const n = events.length;
    if (!n) return;

    const markerP = seg(t, D, 0.12, 0.70, easeInOutCubic);

    if (horizontal) {
      const left = w * 0.10, right = w * 0.90;
      const cy = h * 0.50 + drift(t, 3 * scale, 0.4);
      const span = right - left;

      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(left, cy);
      ctx.lineTo(right, cy);
      ctx.stroke();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5 * scale;
      ctx.lineCap = 'round';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * scale;
      ctx.beginPath();
      ctx.moveTo(left, cy);
      ctx.lineTo(left + span * markerP, cy);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.restore();

      const mx = left + span * markerP;
      ctx.save();
      ctx.translate(mx, cy);
      ctx.rotate(t * 1.1);
      ctx.beginPath();
      ctx.moveTo(0, -12 * scale);
      ctx.lineTo(10 * scale, 0);
      ctx.lineTo(0, 12 * scale);
      ctx.lineTo(-10 * scale, 0);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 16 * scale * pulse(t, 1.5, 0.5, 1);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();

      events.forEach((ev, i) => {
        const x = n > 1 ? left + (span * i) / (n - 1) : (left + right) / 2;
        const reach = n > 1 ? i / (n - 1) : 1;
        const nP = markerP >= reach - 0.02 ? seg(t, D, 0.12 + i * 0.10, 0.22, easeOutBack) : 0;
        if (nP <= 0) return;
        const isCur = Math.abs(markerP - reach) < 0.1 || (i === n - 1 && markerP > 0.92);

        ctx.save();
        popIn(ctx, nP, 10 * scale);
        ctx.beginPath();
        ctx.arc(x, cy, (isCur ? 16 : 13) * scale * slamScale(nP), 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, cy, 22 * scale * nP, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(accent, isCur ? pulse(t, 1.4, 0.35, 0.8) : 0.35);
        ctx.lineWidth = 2 * scale;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        setFont(ctx, 900, 32 * scale);
        ctx.fillStyle = '#ffffff';
        drawMotionBlurText(ctx, ev.year, x, cy - 50 * scale, nP, '#ffffff', 8 * scale);
        ctx.fillText(ev.year, x, cy - 50 * scale);

        if (isCur) {
          setFont(ctx, 600, 18 * scale);
          const pillW = Math.min(span / n + 20 * scale, 160 * scale);
          roundRect(ctx, x - pillW / 2, cy + 40 * scale, pillW, 56 * scale, 8 * scale);
          ctx.fillStyle = withAlpha(accent, 0.12);
          ctx.fill();
          drawSheen(ctx, x - pillW / 2, cy + 40 * scale, pillW, 56 * scale, t, 0.4);
        }

        setFont(ctx, 600, 20 * scale);
        const lines = wrapText(ctx, ev.text, span / n + 36 * scale).slice(0, 2);
        ctx.fillStyle = isCur ? '#e2e8f0' : '#94a3b8';
        lines.forEach((ln, li) => ctx.fillText(ln, x, cy + 54 * scale + li * 28 * scale));
        ctx.restore();
      });

      const lastX = n > 1 ? right : (left + right) / 2;
      drawImpactRing(ctx, lastX, cy, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
    } else {
      const top = h * 0.22, bot = h * 0.88;
      const cx = w * 0.22;
      const span = bot - top;

      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(cx, top);
      ctx.lineTo(cx, bot);
      ctx.stroke();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, top);
      ctx.lineTo(cx, top + span * markerP);
      ctx.stroke();
      ctx.restore();

      const my = top + span * markerP;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, my, 10 * scale * pulse(t, 1.6, 0.85, 1.15), 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 14 * scale;
      ctx.fill();
      ctx.restore();

      events.forEach((ev, i) => {
        const y = n > 1 ? top + (span * i) / (n - 1) : (top + bot) / 2;
        const reach = n > 1 ? i / (n - 1) : 1;
        const nP = markerP >= reach - 0.02 ? seg(t, D, 0.12 + i * 0.10, 0.22, easeOutBack) : 0;
        if (nP <= 0) return;
        const isCur = Math.abs(markerP - reach) < 0.1 || (i === n - 1 && markerP > 0.92);

        ctx.save();
        popIn(ctx, nP, 8 * scale);
        ctx.beginPath();
        ctx.arc(cx, y, (isCur ? 15 : 13) * scale * slamScale(nP), 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        setFont(ctx, 900, 28 * scale);
        ctx.fillStyle = '#ffffff';
        drawMotionBlurText(ctx, ev.year, cx + 36 * scale, y - 16 * scale, nP, '#ffffff', 8 * scale);
        ctx.fillText(ev.year, cx + 36 * scale, y - 16 * scale);
        setFont(ctx, 600, 22 * scale);
        ctx.fillStyle = isCur ? '#e2e8f0' : '#94a3b8';
        const lines = wrapText(ctx, ev.text, w * 0.62).slice(0, 2);
        lines.forEach((ln, li) => ctx.fillText(ln, cx + 36 * scale, y + 14 * scale + li * 26 * scale));
        ctx.restore();
      });

      drawImpactRing(ctx, cx, bot, seg(t, D, 0.58, 0.18, easeOutCubic), accent, scale);
      drawSheen(ctx, cx + 24 * scale, top, w * 0.66, span, t, 0.18);
    }
  }
};

/* ==========================================================
   10. ANALOGY CARD
   ========================================================== */
export const AnalogyCard = {
  id: 'analogy-card',
  name: 'Analogy Card',
  icon: '💡',
  category: 'Storytelling',
  duration: 4,
  defaults: {
    emoji: '💳',
    concept: 'THE US NATIONAL DEBT',
    analogy: 'is $105,000 owed by EVERY citizen — babies included.',
    accent: '#ef4444'
  },
  fields: [
    { key: 'emoji',   label: 'Emoji', type: 'text' },
    { key: 'concept', label: 'Concept', type: 'text' },
    { key: 'analogy', label: 'Analogy Line', type: 'textarea' },
    { key: 'accent',  label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    const horizontal = w >= h;

    const cardW = Math.min(w * 0.78, 1250 * scale);
    const cardH = horizontal ? h * 0.42 : h * 0.52;
    const cardX = (w - cardW) / 2;
    const cardY = (h - cardH) / 2;

    const cardP = seg(t, D, 0.08, 0.3, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = cardP;
    ctx.translate(0, (1 - cardP) * 40 * scale);

    drawPanel(ctx, cardX, cardY, cardW, cardH, 28, scale);

    // "IMAGINE THIS" kicker
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 900, 22 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('💡 IMAGINE THIS…', cardX + 50 * scale, cardY + 50 * scale);

    // Emoji bubble
    const eX = horizontal ? cardX + 140 * scale : cardX + cardW / 2;
    const eY = horizontal ? cardY + cardH / 2 + 30 * scale : cardY + 160 * scale;
    const float = Math.sin(t * 2.5) * 6 * scale;
    ctx.beginPath();
    ctx.arc(eX, eY + float, 70 * scale, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, 0.12);
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.4);
    ctx.lineWidth = 3 * scale;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 400, 62 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.emoji || '💡', eX, eY + float);

    // Concept
    const tX = horizontal ? cardX + 260 * scale : cardX + 50 * scale;
    const tY = horizontal ? cardY + cardH * 0.42 : cardY + 280 * scale;
    const cP = seg(t, D, 0.2, 0.25, easeOutCubic);
    ctx.globalAlpha = cardP * cP;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    fitText(ctx, 900, 46 * scale, p.concept || '', cardW - (horizontal ? 320 : 100) * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.concept || '', tX, tY);

    // Equals sign
    const eqP = seg(t, D, 0.35, 0.2, easeOutBack);
    ctx.globalAlpha = cardP * eqP;
    setFont(ctx, 900, 40 * scale);
    ctx.fillStyle = accent;
    ctx.fillText('=', tX, tY + 52 * scale);

    // Analogy lines
    setFont(ctx, 600, 30 * scale);
    const lines = wrapText(ctx, p.analogy || '', cardW - (horizontal ? 320 : 100) * scale).slice(0, 3);
    lines.forEach((ln, i) => {
      const lP = seg(t, D, 0.4 + i * 0.08, 0.22, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = cardP * lP;
      ctx.textAlign = 'left';
      setFont(ctx, 600, 30 * scale);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(ln, tX, tY + 100 * scale + i * 44 * scale);
      ctx.restore();
    });

    ctx.restore();
  }
};
