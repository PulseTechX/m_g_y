import { TEMPLATES } from './js/templates/index.js';

const part4Ids = [
  "analogy-visual-card",
  "line-chart",
  "word-strike-replacement",
  "donut-chart",
  "comparison-card",
  "shrinkflation-scanner",
  "unit-margin-cost-stack",
  "waterfall-pl",
  "bubble-anatomy-curve",
  "two-sided-argument-slider",
  "vicious-feedback-loop",
  "feedback-loop",
  "the-bottom-line-summary",
  "stat-with-editorial-context"
];

console.log("=== PART 4 TEMPLATE SCHEMAS ===");
part4Ids.forEach(id => {
  const t = TEMPLATES.find(tpl => tpl.id === id);
  if (t) {
    console.log(`\n• [${id}] - "${t.name}" (${t.category})`);
    const fields = (t.fields || []).map(f => `    - ${f.name || f.key || f.id}: ${f.type} (default: ${JSON.stringify(f.default)})`).join('\n');
    console.log(`  Fields:\n${fields || '    None'}`);
  } else {
    console.log(`❌ Not found: ${id}`);
  }
});
