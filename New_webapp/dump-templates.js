import { TEMPLATES } from './js/templates/index.js';

console.log(`Total Templates: ${TEMPLATES.length}`);
const summary = TEMPLATES.map(t => {
  return {
    id: t.id,
    name: t.name,
    category: t.category,
    description: t.description,
    fields: t.fields ? t.fields.map(f => `${f.name || f.key} (${f.type})`) : []
  };
});

import fs from 'fs';
fs.writeFileSync('templates_catalog.json', JSON.stringify(summary, null, 2), 'utf-8');
console.log('Saved templates_catalog.json');
