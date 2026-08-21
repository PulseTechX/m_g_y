import { TEMPLATES } from './js/templates/index.js';

const targetIds = [
  "daily-edition", "banner", "liquidity-tank", "dual-kpi", "rate-path",
  "annotated-chart", "comparison-card", "us-debt-clock", "maritime-chokepoint",
  "commodities-board", "line-chart", "donut-chart", "big-tech-capex",
  "semi-supply-chain", "delinquency-cliff", "debt-maturity-wall", "area-chart",
  "gdp-leaderboard", "key-takeaways", "subscribe-endscreen", "subscribe-bell"
];

console.log("=== FIELD SCHEMAS FOR TARGET TEMPLATES ===");
targetIds.forEach(id => {
  const t = TEMPLATES.find(tpl => tpl.id === id);
  if (t) {
    const fields = (t.fields || []).map(f => `${f.name || f.key}: ${f.type} (default: ${JSON.stringify(f.default)})`).join(', ');
    console.log(`\n• [${id}] - ${t.name}`);
    console.log(`  Fields: ${fields || 'None'}`);
  }
});
