import { TEMPLATES } from './js/templates/index.js';

const part1Ids = [
  "plain-english-translator",
  "liquidity-tank",
  "word-strike-replacement",
  "sponge-saturation-tank",
  "dual-kpi",
  "fed-statement-diff",
  "liquidity-pipes",
  "tri-party-repo-clearing",
  "rate-path",
  "central-bank-liquidity-swap-lines",
  "the-bottom-line-summary",
  "stat-with-editorial-context"
];

console.log("=== PART 1 TEMPLATE SCHEMAS ===");
part1Ids.forEach(id => {
  const t = TEMPLATES.find(tpl => tpl.id === id);
  if (t) {
    console.log(`\n• [${id}] - "${t.name}" (${t.category})`);
    const fields = (t.fields || []).map(f => `    - ${f.name || f.key || f.id}: ${f.type} (default: ${JSON.stringify(f.default)})`).join('\n');
    console.log(`  Fields:\n${fields || '    None'}`);
  } else {
    console.error(`❌ Template not found: ${id}`);
  }
});
