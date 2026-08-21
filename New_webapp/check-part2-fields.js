import { TEMPLATES } from './js/templates/index.js';

const part2Ids = [
  "acronym-expander",
  "annotated-chart",
  "single-word-impact-pulse",
  "comparison-card",
  "us-debt-clock",
  "subpoena-evidence-tag",
  "bond-yield-board",
  "bond-convexity-cliff",
  "two-sided-argument-slider",
  "yield-curve-morpher",
  "thesis-breakdown-card",
  "settlement-chokepoint"
];

console.log("=== PART 2 TEMPLATE SCHEMAS ===");
part2Ids.forEach(id => {
  const t = TEMPLATES.find(tpl => tpl.id === id);
  if (t) {
    console.log(`\n• [${id}] - "${t.name}" (${t.category})`);
    const fields = (t.fields || []).map(f => `    - ${f.name || f.key || f.id}: ${f.type} (default: ${JSON.stringify(f.default)})`).join('\n');
    console.log(`  Fields:\n${fields || '    None'}`);
  } else {
    console.error(`❌ Template not found: ${id}`);
  }
});
