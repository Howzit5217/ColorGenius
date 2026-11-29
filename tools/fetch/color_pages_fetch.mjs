// Reads a brand's own color pages, listed in its public sitemap, one page at a time with a pause, and saves each
// color's name, code and value. A second run picks up where the first stopped.
//   node tools/fetch/color_pages_fetch.mjs <raw-download-folder> <brand>
// Brands:
//   duluxvalentine (France), coral (Brazil), flexa (Netherlands), sikkens (Germany, Sikkens' trade colors): AkzoNobel's
//     sites, whose color pages carry the color's name, AkzoNobel's color number and its value.
//   suvinil (Brazil): each color page carries the color's name, code (like K149), RGB and NCS.
import fs from 'fs';
import path from 'path';

const [OUT, brand] = process.argv.slice(2);
const SITES = {
  duluxvalentine: { sitemap: 'https://duluxvalentine.com/fr/sitemap.xml', match: /\/fr\/couleurs\/[^/]+-\d+$/, parse: akzo },
  coral: { sitemap: 'https://www.coral.com.br/pt/sitemap.xml', match: /\/pt\/paletas-de-cor\/[^/]+-\d+$/, parse: akzo },
  flexa: { sitemap: 'https://www.flexa.nl/nl/sitemap.xml', match: /\/nl\/kleur-informatie\/[^/]+-\d+$/, parse: flexa },
  sikkens: { sitemap: 'https://www.sikkens.de/de/sitemap.xml', match: /\/de\/farben\/[^/]+-\d+$/, parse: akzo },
  suvinil: { sitemap: 'https://www.suvinil.com.br/sitemap-colors.xml', match: /\/cores\/[^/]+$/, parse: suvinil },
};
const site = SITES[brand];
if (!OUT || !site) { console.error('Usage: node tools/fetch/color_pages_fetch.mjs <raw-download-folder> <' + Object.keys(SITES).join('|') + '>'); process.exit(1); }
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const wait = ms => new Promise(r => setTimeout(r, ms));
const dec = s => String(s || '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;|&#039;/g, "'").replace(/&quot;/g, '"').replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).trim();

// AkzoNobel (Dulux Valentine, Coral): the page's analytics names the color and its number, and the "add to
// workspace" button or the color's buttons carry its value
function akzo(t) {
  if (!/templateName: 't21\\u002Dcolor\\u002Ddetails'/.test(t)) return null;
  const id = (t.match(/subCategory4: '(\d+)'/) || [])[1], name = (t.match(/subCategory5: '([^']*)'/) || [])[1];
  const family = (t.match(/subCategory1: '([^']*)'/) || [])[1] || '';
  const hex = (t.match(new RegExp(`data-item-id="${id}" data-item-hex="#([0-9A-Fa-f]{6})"`)) || t.match(new RegExp(`data-rgb="([0-9A-Fa-f]{6})" data-uniqueid="${id}"`)) || [])[1];
  return id && name && hex ? { id, name: dec(name), hex: hex.toUpperCase(), family } : null;
}
// Flexa: the color banner at the top of the page
function flexa(t, url) {
  const m = t.match(/<akzo-color-banner heading="([^"]*)"[^>]*?description="([^"]*)"[^>]*?background-color="#([0-9A-Fa-f]{6})"/);
  const id = (url.match(/-(\d+)$/) || [])[1];
  const family = (t.match(/verf in de kleur ([^|"]+?) \|/) || [])[1] || '';
  return m && id ? { id, name: dec(m[1]), hex: m[3].toUpperCase(), collection: dec(m[2]), family } : null;
}
// Suvinil: the page's own data
function suvinil(t) {
  const m = t.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/); if (!m) return null;
  try {
    const p = JSON.parse(m[1]).props.pageProps;
    if (!p || !p.rgb || !p.code) return null;
    return { id: String(p.id), name: dec(p.name), code: p.code, rgb: p.rgb, ncs: p.ncs || '', yearly: !!p.yearlyColor };
  } catch (e) { return null; }
}

async function get(url) {
  for (let tries = 0; tries < 4; tries++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/html,application/xml' }, signal: AbortSignal.timeout(40000) });
      if (r.status === 404) return '';
      if (r.ok) return await r.text();
      if (r.status === 429 || r.status >= 500) { await wait(8000 * (tries + 1)); continue; }
      return '';
    } catch (e) { await wait(4000 * (tries + 1)); }
  }
  return '';
}
const dir = path.join(OUT, 'pages'); fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, brand + '.jsonl');
const done = new Set();
if (fs.existsSync(file)) for (const l of fs.readFileSync(file, 'utf8').split('\n')) if (l) try { done.add(JSON.parse(l).url); } catch (e) { /* half-written line */ }
const map = await get(site.sitemap);
const urls = [...new Set([...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => dec(m[1])))].filter(u => site.match.test(u));
const todo = urls.filter(u => !done.has(u));
console.log(`${brand}: ${urls.length} color pages, ${done.size} already read, ${todo.length} to go`);
// CONC=2 or 3 reads that many pages at a time (each still pausing between pages); 1 by default
let ok = 0, none = 0, next = 0;
async function worker() {
  while (next < todo.length) {
    const u = todo[next++];
    const t = await get(u);
    const rec = t ? site.parse(t, u) : null;
    fs.appendFileSync(file, JSON.stringify(rec ? { url: u, ...rec } : { url: u, none: true }) + '\n');
    rec ? ok++ : none++;
    if ((ok + none) % 100 === 0) console.log(`${brand}: ${ok + none}/${todo.length} (${ok} colors, ${none} other pages)`);
    await wait(700);
  }
}
await Promise.all(Array.from({ length: Math.max(1, Math.min(3, Number(process.env.CONC) || 1)) }, worker));
console.log(`${brand}: done, ${ok} colors, ${none} other pages`);
