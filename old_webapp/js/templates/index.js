/**
 * MotionForge Master Template Registry
 */

import { kpiCounterTemplate, targetProgressTemplate } from './finance-kpi.js';
import { barChartTemplate, lineChartTemplate, donutChartTemplate, candlestickChartTemplate } from './finance-charts.js';
import { stockTickerTemplate, cryptoSparklineTemplate, waterfallTemplate } from './finance-metrics.js';
import { comparisonTemplate } from './comparison.js';
import { titleCardTemplate, lowerThirdTemplate, bulletListTemplate, quoteCardTemplate } from './typography.js';
import { statsGridTemplate, ctaOutroTemplate, breakingNewsTemplate } from './marketing.js';

export const TEMPLATES = [
  // Finance & Metrics
  kpiCounterTemplate,
  targetProgressTemplate,
  stockTickerTemplate,
  cryptoSparklineTemplate,
  waterfallTemplate,
  comparisonTemplate,
  statsGridTemplate,

  // Charts
  barChartTemplate,
  lineChartTemplate,
  donutChartTemplate,
  candlestickChartTemplate,

  // Typography & Narrative
  titleCardTemplate,
  lowerThirdTemplate,
  bulletListTemplate,
  quoteCardTemplate,

  // Branding & Marketing
  breakingNewsTemplate,
  ctaOutroTemplate
];

export const CATEGORIES = ['All', 'Finance', 'Charts', 'Typography', 'Branding'];

export function getTemplateById(id) {
  return TEMPLATES.find(t => t.id === id) || TEMPLATES[0];
}
