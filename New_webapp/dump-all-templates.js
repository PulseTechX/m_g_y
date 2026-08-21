import { TEMPLATES, CATEGORIES } from './js/templates/index.js';
import fs from 'fs';

console.log(`Total Registered Templates: ${TEMPLATES.length}`);
console.log(`Total Categories: ${CATEGORIES ? CATEGORIES.length : 0}`);

const catalog = TEMPLATES.map(t => {
  return {
    id: t.id,
    name: t.name || t.id,
    category: t.category || "Uncategorized",
    description: t.description || "",
    fields: t.fields ? t.fields.map(f => `${f.name || f.key || f.id} (${f.type || 'string'})`) : []
  };
});

fs.writeFileSync('all_336_templates.json', JSON.stringify(catalog, null, 2), 'utf-8');
console.log('Saved all_336_templates.json');

const byCat = {};
catalog.forEach(t => {
  byCat[t.category] = byCat[t.category] || [];
  byCat[t.category].push({ id: t.id, name: t.name });
});

for (const [cat, list] of Object.entries(byCat)) {
  console.log(`• ${cat}: ${list.length} templates`);
}
