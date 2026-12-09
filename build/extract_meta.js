const fs = require('fs');
// input: the art-plates viewer index.html (a cross-repo read — the META
// literal lives there, not in this repo). ART_PLATES_INDEX_PATH overrides;
// default is the taskitus monorepo copy (see gen.py's
// ART_PLATES_WORKSPACE_ROOT for the same note).
const INDEX = process.env.ART_PLATES_INDEX_PATH || '/home/hatch/workspace/vercel-apps/art-plates/index.html';
const html = fs.readFileSync(INDEX, 'utf8');
const start = html.indexOf('var META = ') + 'var META = '.length;
const end = html.indexOf('</script>', start);
let lit = html.slice(start, end).trim();
if (lit.endsWith(';')) lit = lit.slice(0, -1);
const META = JSON.parse(lit);
console.log('META keys:', Object.keys(META).length, Object.keys(META).join(','));
const s = html.indexOf('function esc(s)');
const e = html.indexOf('function isGroup');
eval(html.slice(s, e));
const out = {};
for (const k of Object.keys(META)) out[k] = renderMeta(META[k]);
fs.writeFileSync('/tmp/staticgen/meta_rendered.json', JSON.stringify(out));
fs.writeFileSync('/tmp/staticgen/meta.json', JSON.stringify(META));
console.log('rendered all; plate28 head:', out['28'].slice(0,200));
console.log('plate06 has File?', META['06'].includes('File:'));
