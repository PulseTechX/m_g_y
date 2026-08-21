import { TEMPLATES } from './js/templates/index.js';

const part5Ids = [
  "acronym-expander",
  "big-tech-capex",
  "single-word-impact-pulse",
  "comparison-card",
  "dual-kpi",
  "tgv-laser-micro-drill",
  "chiplet-exploded",
  "3d-chiplet-exploded-view",
  "semi-supply-chain",
  "transistor-scaling-limit",
  "capex-vs-depreciation-gap",
  "thesis-breakdown-card",
  "monopoly-radar",
  "stat-with-editorial-context"
];

console.log("=== PART 5 TEMPLATE SCHEMAS ===");
part5Ids.forEach(id => {
  const t = TEMPLATES.find(tpl => tpl.id === id);
  if (t) {
    console.log(`\n• [${id}] - "${t.name}" (${t.category})`);
    const fields = (t.fields || []).map(f => `    - ${f.name || f.key || f.id}: ${f.type} (default: ${JSON.stringify(f.default)})`).join('\n');
    console.log(`  Fields:\n${fields || '    None'}`);
  } else {
    console.log(`❌ Not found: ${id}`);
  }
});
