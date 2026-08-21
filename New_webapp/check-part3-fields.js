import { TEMPLATES } from './js/templates/index.js';

const part3Ids = [
  "trade-route-divert-map",
  "trade-route-divert",
  "maritime-chokepoint",
  "kinetic-statement-slam",
  "commodities-board",
  "dual-kpi",
  "chokepoint-insurance-war-risk",
  "energy-pipeline-network",
  "crude-oil-barrel",
  "causality-domino-chain",
  "strategic-reserve-crosshair",
  "the-counter-intuitive-truth",
  "monopoly-node-radar"
];

console.log("=== PART 3 TEMPLATE SCHEMAS ===");
part3Ids.forEach(id => {
  const t = TEMPLATES.find(tpl => tpl.id === id);
  if (t) {
    console.log(`\n• [${id}] - "${t.name}" (${t.category})`);
    const fields = (t.fields || []).map(f => `    - ${f.name || f.key || f.id}: ${f.type} (default: ${JSON.stringify(f.default)})`).join('\n');
    console.log(`  Fields:\n${fields || '    None'}`);
  } else {
    console.log(`❌ Not found: ${id}`);
  }
});
