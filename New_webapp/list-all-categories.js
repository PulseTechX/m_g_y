import fs from 'fs';
const templates = JSON.parse(fs.readFileSync('all_336_templates.json', 'utf-8'));

const byCat = {};
templates.forEach(t => {
  byCat[t.category] = byCat[t.category] || [];
  byCat[t.category].push({ id: t.id, name: t.name });
});

for (const [cat, items] of Object.entries(byCat)) {
  console.log(`\n=== ${cat.toUpperCase()} (${items.length}) ===`);
  items.forEach(i => console.log(`  • ${i.id} -> "${i.name}"`));
}
