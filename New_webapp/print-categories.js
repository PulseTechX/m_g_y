import fs from 'fs';
const templates = JSON.parse(fs.readFileSync('templates_catalog.json', 'utf-8'));
const byCat = {};
templates.forEach(t => {
  const cat = t.category || 'Other';
  byCat[cat] = byCat[cat] || [];
  byCat[cat].push({ id: t.id, name: t.name, desc: t.description });
});
for (const [cat, list] of Object.entries(byCat)) {
  console.log(`\n=== ${cat.toUpperCase()} (${list.length}) ===`);
  list.forEach(t => console.log(`  • ${t.id} - "${t.name}" -> ${t.desc || ''}`));
}
