import { TEMPLATES } from './js/templates/index.js';

const part8Ids = [
  "the-counter-intuitive-truth",
  "debt-maturity-wall",
  "single-word-impact-pulse",
  "comparison-card",
  "dual-kpi",
  "regional-bank-cre-exposure-ratio",
  "lbo-debt-engineering-stack",
  "shadow-bank",
  "debt-covenant-tripwire",
  "vicious-feedback-loop",
  "the-bottom-line-summary",
  "stat-with-editorial-context"
];

console.log("=== PART 8 TEMPLATE SCHEMAS ===");
part8Ids.forEach(id => {
  const t = TEMPLATES.find(tpl => tpl.id === id);
  if (t) {
    console.log(`\n• [${id}] - "${t.name}" (${t.category})`);
    const fields = (t.fields || []).map(f => `    - ${f.name || f.key || f.id}: ${f.type} (default: ${JSON.stringify(f.default)})`).join('\n');
    console.log(`  Fields:\n${fields || '    None'}`);
  } else {
    console.log(`❌ Not found: ${id}`);
  }
});
