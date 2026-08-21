/**
 * Marketing, Stats Grid & Outro Screen Templates
 */

import {
  clamp, lerp, seg, easeOutCubic, easeOutExpo, linear,
  withAlpha, setFont, roundRect, drawPill, formatNumber,
  parseStats, truncate, drawBase
} from '../engine/renderer.js';

/**
 * 1. Stats 3-Grid Highlight Template
 */
export const statsGridTemplate = {
  id: 'stats-grid',
  name: 'Stats 3-Grid Highlight',
  icon: '🧮',
  category: 'Branding',
  duration: 5,
  defaults: {
    title: 'Q2 Performance Highlights',
    stats: 'Net ARR | 148 | $ | M\nGross Margin | 82 |  | %\nActive Accounts | 95000 | + | ',
    decimals: 0,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title', label: 'Grid Header Title', type: 'text' },
    { key: 'stats', label: 'Stats (Label | Value | Prefix | Suffix)', type: 'textarea' },
    { key: 'decimals', label: 'Decimals', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#38bdf8';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;
    const stats = parseStats(p.stats);
    if (!stats.length) return;

    // Header Title
    const titleP = seg(t, D, 0.05, 0.22, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = titleP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    setFont(ctx, 800, 56 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.title || '', w / 2, h * 0.14);
    ctx.restore();

    const horizontal = w >= h;

    stats.forEach((stat, i) => {
      let x, y, cardW, cardH;
      if (horizontal) {
        const gap = 32 * scale;
        cardW = (w * 0.86 - gap * 2) / 3;
        cardH = h * 0.36;
        x = w * 0.07 + i * (cardW + gap);
        y = h * 0.34;
      } else {
        cardW = w * 0.8;
        cardH = h * 0.15;
        x = w * 0.1;
        y = h * 0.25 + i * (cardH + h * 0.035);
      }

      const cardP = seg(t, D, 0.12 + i * 0.1, 0.3, easeOutCubic);
      const countP = seg(t, D, 0.2 + i * 0.1, 0.5, easeOutExpo);
      const animatedValue = lerp(0, stat.value, countP);

      ctx.save();
      ctx.globalAlpha = cardP;
      ctx.translate(0, (1 - cardP) * 36 * scale);

      // Glass Card
      roundRect(ctx, x, y, cardW, cardH, 24 * scale);
      ctx.fillStyle = 'rgba(8, 15, 30, 0.84)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      // Accent mini bar
      ctx.fillStyle = withAlpha(accent, 0.9);
      roundRect(ctx, x + 32 * scale, y + 28 * scale, 52 * scale, 8 * scale, 4 * scale);
      ctx.fill();

      // Metric Label
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      setFont(ctx, 700, 32 * scale);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(truncate(stat.label, 22), x + 32 * scale, y + 84 * scale);

      // Value Counter
      setFont(ctx, 800, horizontal ? 74 * scale : 60 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(formatNumber(animatedValue, stat.prefix, stat.suffix, p.decimals), x + 32 * scale, y + cardH - 38 * scale);

      ctx.restore();
    });
  }
};

/**
 * 2. CTA & Outro Screen Template
 */
export const ctaOutroTemplate = {
  id: 'cta-outro',
  name: 'CTA & YouTube End Screen',
  icon: '📣',
  category: 'Branding',
  duration: 4.5,
  defaults: {
    headline: 'Subscribe for Weekly Alpha',
    sub: 'Deep-dive macroeconomic breakdowns and portfolio strategy.',
    button: 'SUBSCRIBE',
    website: 'youtube.com/@FinanceInsights',
    accent: '#ef4444'
  },
  fields: [
    { key: 'headline', label: 'Outro Headline', type: 'text' },
    { key: 'sub', label: 'Call to Action Subtitle', type: 'text' },
    { key: 'button', label: 'Button Text', type: 'text' },
    { key: 'website', label: 'Channel / Website Link', type: 'text' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;
    const cx = w / 2;

    // Headline
    const headP = seg(t, D, 0.08, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = headP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.translate(0, (1 - headP) * 42 * scale);
    setFont(ctx, 800, 88 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.headline || '', cx, h * 0.33);
    ctx.restore();

    // Subtitle
    const subP = seg(t, D, 0.22, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = subP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 500, 40 * scale);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(p.sub || '', cx, h * 0.45);
    ctx.restore();

    // Pulsating Subscribe Button
    const buttonP = seg(t, D, 0.36, 0.28, easeOutCubic);
    const pulse = 1 + Math.sin(t * 5) * 0.035 * seg(t, D, 0.45, 0.2, linear);
    const btnW = 420 * scale * buttonP * pulse;
    const btnH = 100 * scale * buttonP * pulse;
    const btnX = cx - btnW / 2;
    const btnY = h * 0.56;

    if (buttonP > 0.01) {
      ctx.save();
      ctx.shadowColor = withAlpha(accent, 0.45);
      ctx.shadowBlur = 50 * scale;
      roundRect(ctx, btnX, btnY, btnW, btnH, btnH / 2);
      const btnGrad = ctx.createLinearGradient(btnX, btnY, btnX + btnW, btnY + btnH);
      btnGrad.addColorStop(0, accent);
      btnGrad.addColorStop(1, withAlpha(accent, 0.8));
      ctx.fillStyle = btnGrad;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = buttonP;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFont(ctx, 800, 42 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(p.button || 'Subscribe', cx, btnY + btnH / 2);
      ctx.restore();
    }

    // Website Link
    const siteP = seg(t, D, 0.52, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = siteP;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 600, 32 * scale);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.fillText(p.website || '', cx, h * 0.82);
    ctx.restore();
  }
};

/**
 * 3. Breaking Financial News Alert Banner
 */
export const breakingNewsTemplate = {
  id: 'breaking-news',
  name: 'Breaking News Alert Banner',
  icon: '🚨',
  category: 'Branding',
  duration: 4.5,
  defaults: {
    headline: 'FEDERAL RESERVE CUTS BENCHMARK RATE BY 50 BPS',
    tag: 'BREAKING NEWS',
    crawl: 'MARKET REACTION: S&P 500 +1.4% • 10-YEAR YIELD FALLS TO 3.72% • GOLD REACHES NEW ALL-TIME HIGH',
    accent: '#ef4444'
  },
  fields: [
    { key: 'headline', label: 'Breaking News Headline', type: 'text' },
    { key: 'tag', label: 'Badge Label (e.g. FLASH / BREAKING)', type: 'text' },
    { key: 'crawl', label: 'Sub-Crawl Info Text', type: 'text' },
    { key: 'accent', label: 'Badge & Banner Color', type: 'color' }
  ],
  draw(ctx, w, h, t, D, p, settings, logo) {
    const accent = p.accent || '#ef4444';
    drawBase(ctx, w, h, accent, t, logo, settings);
    const scale = Math.min(w, h) / 1080;

    const bannerH = 170 * scale;
    const bannerY = h * 0.74;

    const slideP = seg(t, D, 0.06, 0.28, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = slideP;
    ctx.translate(0, (1 - slideP) * 100 * scale);

    // Dark Bottom Banner Bar
    ctx.fillStyle = 'rgba(5, 10, 22, 0.95)';
    ctx.fillRect(0, bannerY, w, bannerH);
    ctx.fillStyle = accent;
    ctx.fillRect(0, bannerY, w, 5 * scale);

    // Animated Flashing "BREAKING" Pill Badge
    const flash = 0.75 + Math.sin(t * 8) * 0.25;
    ctx.save();
    ctx.fillStyle = withAlpha(accent, flash);
    roundRect(ctx, w * 0.05, bannerY + 24 * scale, 220 * scale, 44 * scale, 8 * scale);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 22 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.tag || 'BREAKING', w * 0.05 + 110 * scale, bannerY + 46 * scale);
    ctx.restore();

    // Main Headline Text
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 36 * scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(truncate(p.headline || '', 60), w * 0.05 + 245 * scale, bannerY + 46 * scale);

    // Crawl Subtext
    const crawlY = bannerY + 112 * scale;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fillRect(0, bannerY + 84 * scale, w, 1);

    setFont(ctx, 600, 26 * scale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(p.crawl || '', w * 0.05, crawlY);

    ctx.restore();
  }
};
