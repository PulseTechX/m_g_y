import { TEMPLATES } from './js/templates/index.js';

const part7Ids = [
  "the-counter-intuitive-truth",
  "credit-card-debt-spiral",
  "credit-delinquency-cohorts",
  "single-word-impact-pulse",
  "comparison-card",
  "dual-kpi",
  "line-chart",
  "household-balance-sheet",
  "vicious-feedback-loop",
  "bar-chart",
  "bank-run-threshold",
  "bank-balance-sheet",
  "the-bottom-line-summary",
  "stat-with-editorial-context"
];

console.log("=== PART 7 TEMPLATE SCHEMAS ===");
part7Ids.forEach(id => {
  const t = TEMPLATES.find(tpl => tpl.id === id);
  if (t) {
    console.log(`\n• [${id}] - "${t.name}" (${t.category})`);
    const fields = (t.fields || []).map(f => `    - ${f.name || f.key || f.id}: ${f.type} (default: ${JSON.stringify(f.default)})`).join('\n');
    console.log(`  Fields:\n${fields || '    None'}`);
  } else {
    console.log(`❌ Not found: ${id}`);
  }
});
