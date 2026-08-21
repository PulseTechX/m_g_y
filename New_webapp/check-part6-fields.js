import { TEMPLATES } from './js/templates/index.js';

const part6Ids = [
  "acronym-expander",
  "memory-bus-highway",
  "memory-bus-highway-b7",
  "single-word-impact-pulse",
  "comparison-card",
  "dual-kpi",
  "gpu-memory-bandwidth-bottleneck",
  "3d-chiplet-exploded-view",
  "chiplet-exploded",
  "semi-supply-chain",
  "nvidia-revenue-waterfall",
  "wafer-yield-loss-heat-map",
  "the-counter-intuitive-truth",
  "thesis-breakdown-card",
  "stat-with-editorial-context"
];

console.log("=== PART 6 TEMPLATE SCHEMAS ===");
part6Ids.forEach(id => {
  const t = TEMPLATES.find(tpl => tpl.id === id);
  if (t) {
    console.log(`\n• [${id}] - "${t.name}" (${t.category})`);
    const fields = (t.fields || []).map(f => `    - ${f.name || f.key || f.id}: ${f.type} (default: ${JSON.stringify(f.default)})`).join('\n');
    console.log(`  Fields:\n${fields || '    None'}`);
  } else {
    console.log(`❌ Not found: ${id}`);
  }
});
