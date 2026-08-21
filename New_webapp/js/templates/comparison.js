/* ============================================
   comparison.js
   - Comparison Card (A vs B)
   - Myth vs Fact
   - Pros & Cons
   - Risk / Reward
   ============================================ */

import {
  seg, lerp, clamp, withAlpha, setFont, roundRect, drawPanel, drawHeading,
  drawBase, formatNumber, truncate, parseLines, wrapText,
  easeOutCubic, easeOutBack, pulse, drift, popIn, slamScale,
  drawSheen, drawImpactRing, drawGrowLine
} from '../engine/renderer.js';

export const ComparisonCard = {
  id: 'comparison-card',
  name: 'Comparison Card',
  icon: '⚖️',
  category: 'Comparison',
  duration: 5,
  defaults: {
    title: 'Efficiency Comparison',
    leftTitle: 'Before',  leftValue: 42,
    rightTitle: 'After',  rightValue: 78,
    prefix: '', suffix: '%', decimals: 0,
    leftColor: '#f59e0b', rightColor: '#22c55e',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',      label: 'Title',       type: 'text' },
    { key: 'leftTitle',  label: 'Left Title',  type: 'text' },
    { key: 'leftValue',  label: 'Left Value',  type: 'number' },
    { key: 'rightTitle', label: 'Right Title', type: 'text' },
    { key: 'rightValue', label: 'Right Value', type: 'number' },
    { key: 'prefix',     label: 'Prefix',      type: 'text' },
    { key: 'suffix',     label: 'Suffix',      type: 'text' },
    { key: 'decimals',   label: 'Decimals',    type: 'number' },
    { key: 'leftColor',  label: 'Left Color',  type: 'color' },
    { key: 'rightColor', label: 'Right Color', type: 'color' },
    { key: 'accent',     label: 'Accent Color',type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'center');

    const horizontal = w >= h;
    const leftValue = Number(p.leftValue) || 0;
    const rightValue = Number(p.rightValue) || 0;
    const max = Math.max(leftValue, rightValue, 1);

    function drawCard(x, y, cardW, cardH, title, value, color, delay) {
      const cardP = seg(t, D, delay, 0.28, easeOutCubic);
      const barP = seg(t, D, delay + 0.1, 0.42, easeOutCubic);
      const animatedValue = lerp(0, value, barP);
      const targetBarW = Math.max(0, (value / max) * (cardW - 120 * scale));
      const barW = targetBarW * barP;

      ctx.save();
      ctx.globalAlpha = cardP;
      ctx.translate(0, (1 - cardP) * 34 * scale);

      drawPanel(ctx, x, y, cardW, cardH, 26, scale);

      ctx.fillStyle = color;
      roundRect(ctx, x, y, cardW, 10 * scale, 5 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 38 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(truncate(title || '', 22), x + 52 * scale, y + 72 * scale);

      setFont(ctx, 800, 78 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(formatNumber(animatedValue, p.prefix || '', p.suffix || '', p.decimals), x + 52 * scale, y + cardH * 0.52);

      const barY = y + cardH - 56 * scale;
      roundRect(ctx, x + 52 * scale, barY, cardW - 104 * scale, 16 * scale, 8 * scale);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fill();

      if (barW > 0) {
        roundRect(ctx, x + 52 * scale, barY, barW, 16 * scale, 8 * scale);
        ctx.fillStyle = color;
        ctx.fill();
      }

      ctx.restore();
    }

    if (horizontal) {
      const cardW = w * 0.36;
      const cardH = h * 0.38;
      drawCard(w * 0.09, h * 0.35, cardW, cardH, p.leftTitle, leftValue, p.leftColor || '#f59e0b', 0.14);
      drawCard(w * 0.55, h * 0.35, cardW, cardH, p.rightTitle, rightValue, p.rightColor || '#22c55e', 0.22);
    } else {
      const cardW = w * 0.72;
      const cardH = h * 0.22;
      drawCard(w * 0.14, h * 0.28, cardW, cardH, p.leftTitle, leftValue, p.leftColor || '#f59e0b', 0.14);
      drawCard(w * 0.14, h * 0.56, cardW, cardH, p.rightTitle, rightValue, p.rightColor || '#22c55e', 0.22);
    }

    const vsP = seg(t, D, 0.35, 0.25, easeOutBack);
    if (vsP > 0) {
      const cx = w / 2;
      const cy = horizontal ? h * 0.5 : h * 0.47;
      const r = 44 * scale * (vsP > 0.9 ? pulse(t, 1.2, 0.96, 1.08) : vsP);
      ctx.save();
      ctx.globalAlpha = vsP;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      if (vsP > 0.9) drawImpactRing(ctx, cx, cy, (t * 0.5) % 1, accent, scale * 0.7);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 28 * scale);
      ctx.fillText('VS', cx, cy);
      ctx.restore();
    }
  }
};

export const MythFact = {
  id: 'myth-fact',
  name: 'Myth vs Fact',
  icon: '🧠',
  category: 'Comparison',
  duration: 5,
  defaults: {
    title: 'Common Misconception',
    myth: 'More features always increase product value.',
    fact: 'Clear outcomes and pricing clarity drive conversion.',
    accent: '#a78bfa'
  },
  fields: [
    { key: 'title',  label: 'Title',     type: 'text' },
    { key: 'myth',   label: 'Myth Text', type: 'textarea' },
    { key: 'fact',   label: 'Fact Text', type: 'textarea' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'center');

    const horizontal = w >= h;
    const mythColor = '#ef4444';
    const factColor = '#22c55e';

    function drawSide(x, y, cardW, cardH, label, text, color, icon, delay, slideDir, strike) {
      const cardP = seg(t, D, delay, 0.3, easeOutBack);
      const winner = !strike;
      ctx.save();
      ctx.globalAlpha = cardP;
      ctx.translate((1 - cardP) * 70 * scale * slideDir, winner ? drift(t, 2.4 * scale, 0.6) : 0);
      const cx = x + cardW / 2;
      const cy = y + cardH / 2;
      ctx.translate(cx, cy);
      const hold = winner && cardP > 0.9 ? pulse(t, 1.1, 0.985, 1.025) : 1;
      ctx.scale(slamScale(cardP) * hold, slamScale(cardP) * hold);
      ctx.translate(-cx, -cy);

      drawPanel(ctx, x, y, cardW, cardH, 28, scale);

      if (winner) {
        roundRect(ctx, x, y, cardW, cardH, 28 * scale);
        ctx.strokeStyle = withAlpha(color, 0.5 * pulse(t, 1.3, 0.5, 1));
        ctx.lineWidth = 3 * scale;
        ctx.stroke();
      }

      ctx.save();
      roundRect(ctx, x, y, cardW, cardH, 28 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, cardW, cardH, t, winner ? 0.48 : 0.28);
      ctx.restore();

      ctx.fillStyle = withAlpha(color, winner ? 0.16 + 0.1 * pulse(t, 1.2, 0.4, 1) : 0.14);
      roundRect(ctx, x, y, cardW, 86 * scale, 28 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      setFont(ctx, 900, 42 * scale);
      ctx.fillStyle = color;
      ctx.fillText(`${icon} ${label}`, x + 40 * scale, y + 48 * scale);

      if (winner) {
        drawGrowLine(ctx, x + cardW * 0.28, y + 78 * scale, cardW * 0.36, cardP, color, scale, 3);
      }

      setFont(ctx, 600, 40 * scale);
      const lines = wrapText(ctx, text || '', cardW - 80 * scale);
      lines.slice(0, 4).forEach((line, i) => {
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(line, x + 40 * scale, y + 135 * scale + i * 60 * scale);
      });

      if (strike) {
        const sP = seg(t, D, delay + 0.22, 0.18, easeOutCubic);
        if (sP > 0) {
          ctx.strokeStyle = withAlpha('#ef4444', 0.85);
          ctx.lineWidth = 4 * scale;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x + 36 * scale, y + 150 * scale);
          ctx.lineTo(x + 36 * scale + (cardW - 80 * scale) * sP, y + 150 * scale + 8 * scale);
          ctx.stroke();
        }
      }

      ctx.restore();
    }

    let factX, factY, factW, factH;
    if (horizontal) {
      const cardW = w * 0.36, cardH = h * 0.42;
      drawSide(w * 0.09, h * 0.32, cardW, cardH, 'MYTH', p.myth || '', mythColor, '✕', 0.15, -1, true);
      factX = w * 0.55; factY = h * 0.32; factW = cardW; factH = cardH;
      drawSide(factX, factY, factW, factH, 'FACT', p.fact || '', factColor, '✓', 0.24, 1, false);
    } else {
      const cardW = w * 0.76, cardH = h * 0.24;
      drawSide(w * 0.12, h * 0.27, cardW, cardH, 'MYTH', p.myth || '', mythColor, '✕', 0.15, -1, true);
      factX = w * 0.12; factY = h * 0.55; factW = cardW; factH = cardH;
      drawSide(factX, factY, factW, factH, 'FACT', p.fact || '', factColor, '✓', 0.24, 1, false);
    }

    const vsP = seg(t, D, 0.32, 0.24, easeOutBack);
    if (vsP > 0) {
      const vsX = horizontal ? w / 2 : w / 2;
      const vsY = horizontal ? h * 0.53 : h * 0.51;
      const r = 40 * scale * (vsP > 0.9 ? pulse(t, 1.15, 0.94, 1.08) : vsP);
      ctx.save();
      ctx.globalAlpha = vsP;
      ctx.beginPath();
      ctx.arc(vsX, vsY, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 26 * scale);
      ctx.fillText('VS', vsX, vsY);
      ctx.restore();
    }

    drawImpactRing(
      ctx,
      factX + factW - 48 * scale,
      factY + 48 * scale,
      seg(t, D, 0.58, 0.18, easeOutCubic),
      factColor,
      scale * 0.7
    );
  }
};

export const ProsCons = {
  id: 'pros-cons',
  name: 'Pros & Cons',
  icon: '⚡',
  category: 'Comparison',
  duration: 5,
  defaults: {
    title: 'Buyback vs Dividend',
    pros: 'Tax efficient\nFlexible timing\nSupports EPS',
    cons: 'Less visible income\nCan signal limited growth',
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',  label: 'Title',                 type: 'text' },
    { key: 'pros',   label: 'Pros (one per line)',    type: 'textarea' },
    { key: 'cons',   label: 'Cons (one per line)',    type: 'textarea' },
    { key: 'accent', label: 'Accent Color',           type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'center');

    const pros = parseLines(p.pros).slice(0, 4);
    const cons = parseLines(p.cons).slice(0, 4);
    const horizontal = w >= h;

    function drawColumn(x, y, colW, colH, title, items, color, symbol, delay, isPro) {
      const cardP = seg(t, D, delay, 0.28, easeOutCubic);
      ctx.save();
      popIn(ctx, cardP, 28 * scale);
      ctx.translate(0, drift(t, 1.6 * scale, 0.5, delay));
      drawPanel(ctx, x, y, colW, colH, 28, scale);

      ctx.save();
      roundRect(ctx, x, y, colW, colH, 28 * scale);
      ctx.clip();
      drawSheen(ctx, x, y, colW, colH, t + delay, 0.42);
      ctx.restore();

      ctx.fillStyle = color;
      roundRect(ctx, x, y, colW, 10 * scale, 5 * scale);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 900, 42 * scale);
      ctx.fillStyle = color;
      ctx.fillText(title, x + 42 * scale, y + 78 * scale);
      drawGrowLine(ctx, x + 90 * scale, y + 92 * scale, 96 * scale, cardP, color, scale, 3);

      items.forEach((item, i) => {
        const itemP = seg(t, D, delay + 0.1 + i * 0.07, 0.22, easeOutCubic);
        ctx.save();
        ctx.globalAlpha = itemP;
        ctx.translate((1 - itemP) * 18 * scale, 0);
        const itemY = y + 145 * scale + i * 68 * scale;
        const mark = isPro && itemP > 0.9 ? pulse(t, 1.2, 0.92, 1.08) : 1;

        ctx.beginPath();
        ctx.arc(x + 52 * scale, itemY, 14 * scale * mark, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha(color, 0.18 + (isPro ? 0.12 * pulse(t, 1.1, 0.4, 1) : 0));
        ctx.fill();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 900, 28 * scale * mark);
        ctx.fillStyle = color;
        ctx.fillText(symbol, x + 52 * scale, itemY);

        ctx.textAlign = 'left';
        setFont(ctx, 600, 36 * scale);
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(truncate(item, 44), x + 90 * scale, itemY);
        ctx.restore();
      });

      ctx.restore();
    }

    if (horizontal) {
      const colW = w * 0.36, colH = h * 0.48;
      drawColumn(w * 0.09, h * 0.28, colW, colH, 'PROS', pros, '#22c55e', '+', 0.14, true);
      drawColumn(w * 0.55, h * 0.28, colW, colH, 'CONS', cons, '#ef4444', '-', 0.22, false);
      drawImpactRing(ctx, w * 0.09 + 52 * scale, h * 0.28 + 145 * scale, seg(t, D, 0.58, 0.18, easeOutCubic), '#22c55e', scale * 0.55);
    } else {
      const colW = w * 0.78, colH = h * 0.26;
      drawColumn(w * 0.11, h * 0.25, colW, colH, 'PROS', pros, '#22c55e', '+', 0.14, true);
      drawColumn(w * 0.11, h * 0.54, colW, colH, 'CONS', cons, '#ef4444', '-', 0.22, false);
      drawImpactRing(ctx, w * 0.11 + 52 * scale, h * 0.25 + 145 * scale, seg(t, D, 0.58, 0.18, easeOutCubic), '#22c55e', scale * 0.5);
    }
  }
};

export const RiskReward = {
  id: 'risk-reward',
  name: 'Risk / Reward',
  icon: '🎯',
  category: 'Comparison',
  duration: 5,
  defaults: {
    title: 'Investment Setup',
    riskLabel: 'Downside Risk',    riskValue: 12,
    rewardLabel: 'Upside Potential', rewardValue: 38,
    decimals: 0,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title',       label: 'Title',         type: 'text' },
    { key: 'riskLabel',   label: 'Risk Label',    type: 'text' },
    { key: 'riskValue',   label: 'Risk Value',    type: 'number' },
    { key: 'rewardLabel', label: 'Reward Label',  type: 'text' },
    { key: 'rewardValue', label: 'Reward Value',  type: 'number' },
    { key: 'decimals',    label: 'Decimals',      type: 'number' },
    { key: 'accent',      label: 'Accent Color',  type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings.showLogo);
    const scale = Math.min(w, h) / 1080;
    drawHeading(ctx, w, h, p.title || '', accent, scale, t, D, 'center');

    const riskValue = Number(p.riskValue) || 0;
    const rewardValue = Number(p.rewardValue) || 0;
    const max = Math.max(riskValue, rewardValue, 1);
    const sum = Math.max(riskValue + rewardValue, 1);
    const ratio = rewardValue / sum;
    const rewardWins = rewardValue >= riskValue;
    const horizontal = w >= h;

    const settle = seg(t, D, 0.16, 0.5, easeOutCubic);
    const tilt = ((rewardValue - riskValue) / sum) * 0.22 * settle
      + (settle >= 0.98 ? drift(t, 0.035, 2.2) : 0);

    const cx = w / 2;
    const cy = horizontal ? h * 0.42 : h * 0.40;
    const beamW = horizontal ? w * 0.62 : w * 0.56;
    const panW = horizontal ? w * 0.24 : w * 0.28;
    const panH = horizontal ? h * 0.16 : h * 0.14;

    ctx.save();
    ctx.globalAlpha = seg(t, D, 0.1, 0.22, easeOutCubic);
    ctx.beginPath();
    ctx.moveTo(cx, cy + 10 * scale);
    ctx.lineTo(cx - 34 * scale, cy + 72 * scale);
    ctx.lineTo(cx + 34 * scale, cy + 72 * scale);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.35);
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = clamp(settle * 1.8, 0, 1);
    ctx.translate(cx, cy);
    ctx.rotate(tilt);

    roundRect(ctx, -beamW / 2, -7 * scale, beamW, 14 * scale, 7 * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fill();
    const beamGrad = ctx.createLinearGradient(-beamW / 2, 0, beamW / 2, 0);
    beamGrad.addColorStop(0, withAlpha('#ef4444', 0.85));
    beamGrad.addColorStop(0.5, 'rgba(255,255,255,0.35)');
    beamGrad.addColorStop(1, withAlpha('#22c55e', 0.85));
    ctx.fillStyle = beamGrad;
    roundRect(ctx, -beamW / 2, -7 * scale, beamW, 14 * scale, 7 * scale);
    ctx.fill();

    function drawPan(side, label, value, color, wins) {
      const px = side * (beamW / 2 - 18 * scale);
      ctx.save();
      ctx.translate(px, 0);
      ctx.rotate(-tilt);

      ctx.strokeStyle = withAlpha(color, 0.55);
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 8 * scale);
      ctx.lineTo(0, 36 * scale);
      ctx.stroke();

      const panX = -panW / 2;
      const panY = 36 * scale;
      const hold = wins && settle > 0.9 ? pulse(t, 1.15, 0.985, 1.03) : 1;
      ctx.translate(0, panY + panH / 2);
      ctx.scale(slamScale(settle) * hold, slamScale(settle) * hold);
      ctx.translate(0, -(panY + panH / 2));

      drawPanel(ctx, panX, panY, panW, panH, 22, scale);
      if (wins) {
        roundRect(ctx, panX, panY, panW, panH, 22 * scale);
        ctx.strokeStyle = withAlpha(color, 0.5 * pulse(t, 1.3, 0.5, 1));
        ctx.lineWidth = 2.5 * scale;
        ctx.stroke();
        ctx.save();
        roundRect(ctx, panX, panY, panW, panH, 22 * scale);
        ctx.clip();
        drawSheen(ctx, panX, panY, panW, panH, t, 0.44);
        ctx.restore();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 700, 22 * scale);
      ctx.fillStyle = color;
      ctx.fillText(truncate(label || '', 22), 0, panY + panH * 0.28);

      setFont(ctx, 800, 44 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(formatNumber(lerp(0, value, settle), '', '', p.decimals), 0, panY + panH * 0.68);
      ctx.restore();
    }

    drawPan(-1, p.riskLabel || 'Risk', riskValue, '#ef4444', !rewardWins);
    drawPan(1, p.rewardLabel || 'Reward', rewardValue, '#22c55e', rewardWins);

    ctx.beginPath();
    ctx.arc(0, 0, 12 * scale * pulse(t, 1.2, 0.9, 1.1), 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    const barY = horizontal ? h * 0.84 : h * 0.82;
    const trackX = w * 0.16;
    const trackW = w * 0.68;
    const barP = settle;
    ctx.save();
    ctx.globalAlpha = seg(t, D, 0.22, 0.24, easeOutCubic);
    roundRect(ctx, trackX, barY, trackW, 18 * scale, 9 * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    const riskW = Math.max(0, (riskValue / max) * trackW * 0.46 * barP);
    const rewardW = Math.max(0, (rewardValue / max) * trackW * 0.46 * barP);
    roundRect(ctx, trackX + trackW / 2 - riskW, barY, riskW, 18 * scale, 9 * scale);
    ctx.fillStyle = '#ef4444';
    ctx.fill();
    roundRect(ctx, trackX + trackW / 2, barY, rewardW, 18 * scale, 9 * scale);
    ctx.fillStyle = '#22c55e';
    ctx.fill();

    const needleX = trackX + trackW * clamp(0.5 + (ratio - 0.5) * barP, 0.08, 0.92)
      + (settle >= 0.98 ? drift(t, 6 * scale, 2.3) : 0);
    ctx.beginPath();
    ctx.moveTo(needleX, barY - 10 * scale);
    ctx.lineTo(needleX - 7 * scale, barY - 26 * scale);
    ctx.lineTo(needleX + 7 * scale, barY - 26 * scale);
    ctx.closePath();
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.restore();

    drawGrowLine(ctx, cx, barY + 32 * scale, trackW * 0.42, settle, accent, scale, 3);
    const panPx = (rewardWins ? 1 : -1) * (beamW / 2 - 18 * scale);
    drawImpactRing(
      ctx,
      cx + panPx * Math.cos(tilt),
      cy + panPx * Math.sin(tilt) + 36 * scale + panH * 0.5,
      seg(t, D, 0.58, 0.18, easeOutCubic),
      rewardWins ? '#22c55e' : '#ef4444',
      scale * 0.75
    );
  }
};
