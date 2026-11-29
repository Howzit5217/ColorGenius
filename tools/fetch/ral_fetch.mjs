// RAL Classic screen colors, from Wikipedia's "List of RAL colours" (its sRGB values), into a folder for
// tools/build-data.mjs. RAL itself doesn't publish a table of screen colors (its color pages are closed to automated
// reading), and Wikipedia's values agree with Sikkens' own RAL colors (median color difference 2.2).
//   node tools/fetch/ral_fetch.mjs <raw-download-folder>
import fs from 'fs';
import path from 'path';

const OUT = process.argv[2];
if (!OUT) { console.error('Usage: node tools/fetch/ral_fetch.mjs <raw-download-folder>'); process.exit(1); }
const url = 'https://en.wikipedia.org/w/api.php?action=parse&page=List_of_RAL_colours&prop=wikitext&format=json&formatversion=2';
const r = await fetch(url, { headers: { 'user-agent': 'ColorGenius-color-list/1.0 (paint color app)' } });
const text = (await r.json()).parse.wikitext;
const clean = s => s.replace(/<ref[\s\S]*?(<\/ref>|\/>)/g, '').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/<[^>]*>/g, '')
  .replace(/\{\{[^}]*\}\}/g, '').replace(/'''?/g, '').trim();
// each color is a table row: |{{vanchor|RAL 1017}} || {{#invoke:biglist|coltit|F6A950}} || [[Saffron (color)|Saffron]] yellow ||
const rows = [], seen = new Set();
for (const line of text.split('\n')) {
  const m = line.match(/^\|\{\{vanchor\|RAL (\d{4})\}\}\s*\|\|(.*)$/);
  if (!m || seen.has(m[1])) continue;
  const cells = m[2].split('||'), hex = (cells[0].match(/coltit\|([0-9A-Fa-f]{6})/) || [])[1];
  if (!hex) continue;
  seen.add(m[1]);
  rows.push({ code: m[1], hex: hex.toUpperCase(), name: clean(cells[1] || '') });
}
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'wiki_ral.json'), JSON.stringify(rows));
console.log(`RAL Classic: ${rows.length} colors`);
