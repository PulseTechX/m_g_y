import fs from 'fs';
const templates = JSON.parse(fs.readFileSync('all_336_templates.json', 'utf-8'));

function search(kw) {
  return templates.filter(t => 
    t.id.toLowerCase().includes(kw.toLowerCase()) || 
    t.name.toLowerCase().includes(kw.toLowerCase()) ||
    t.category.toLowerCase().includes(kw.toLowerCase()) ||
    t.description.toLowerCase().includes(kw.toLowerCase())
  ).map(t => ({ id: t.id, name: t.name, category: t.category }));
}

console.log("=== KEYWORDS TEST ===");
['repo', 'liquidity', 'treasury', 'auction', 'lng', 'chokepoint', 'cocoa', 'commodity', 'glass', 'chip', 'hbm', 'delinquency', 'credit', 'cre', 'maturity', 'sovereign', 'ai', 'india', 'rbi', 'kinetic', 'slam', 'translator', 'memo', 'diff', 'domino'].forEach(k => {
  const res = search(k);
  console.log(`Keyword '${k}': ${res.length} matches -> ${res.slice(0, 4).map(r => `${r.id} (${r.category})`).join(', ')}`);
});
