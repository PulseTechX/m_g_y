import { TEMPLATES } from './js/templates/index.js';

const introIds = [
  "daily-edition",
  "single-word-impact-pulse",
  "agenda-rundown",
  "kinetic-statement-slam",
  "banner"
];

console.log("=== INTRO TEMPLATE SCHEMAS ===");
introIds.forEach(id => {
  const t = TEMPLATES.find(tpl => tpl.id === id);
  if (t) {
    console.log(`\n• [${id}] - "${t.name}" (${t.category})`);
    console.log(`  Description: ${t.description || ''}`);
    const fields = (t.fields || []).map(f => `    - ${f.name || f.key || f.id}: ${f.type} (default: ${JSON.stringify(f.default)})`).join('\n');
    console.log(`  Fields:\n${fields || '    None'}`);
  } else {
    console.error(`❌ Template not found: ${id}`);
  }
});
