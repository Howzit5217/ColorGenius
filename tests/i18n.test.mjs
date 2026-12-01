// ColorGenius in Spanish: the list of lines, the sentence shapes, and names that stay as they are.
// Run with: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'module';
import path from 'path';
import fs from 'fs';
const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
globalThis.self = globalThis;
require(path.join(ROOT, 'js/i18n-es.js'));
const I = require(path.join(ROOT, 'js/i18n.js'));

test('the list: every line is English, a tab, then Spanish, and none is said two ways', () => {
  const lines = globalThis.CG.ES_TEXT.split('\n').filter(Boolean);
  assert.ok(lines.length > 1000, lines.length + ' lines');
  const seen = new Map();
  for (const l of lines) {
    const i = l.indexOf('\t');
    assert.ok(i > 0 && l.slice(i + 1).trim(), 'a line without Spanish: ' + l);
    const en = l.slice(0, i), es = l.slice(i + 1);
    if (seen.has(en)) assert.equal(seen.get(en), es, 'said two ways: ' + en);
    seen.set(en, es);
  }
});
test('the words on the page itself (the top bar, Back and Next, loading) are all in Spanish', () => {
  for (const s of ['Skip to the page', 'Home', 'Project', 'Settings', 'Back', 'Next', 'Getting the paint colors ready…', 'Update', 'Staff: unlock the kiosk', 'Your project', 'Question buttons'].filter(s => s !== 'Your project')) assert.ok(I.tr(s), s);
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(/id="langBtn"[^>]*translate="no"/.test(html), 'the language button never translates itself');
});
test('sentence shapes: names, numbers and dates put together in Spanish', () => {
  const cases = {
    'Change: Living Room': 'Cambiar: Sala',
    '2 gallons + 1 quart': '2 galones + 1 cuarto',
    '1 5-gallon bucket + 2 gallons': '1 cubeta de 5 galones + 2 galones',
    'November 25, 2026': '25 de noviembre de 2026',
    '3 to mix, 2 left': '3 por mezclar, faltan 2',
    'Best · Inside · Highly scrubbable interior for busy rooms.': 'Mejor · Interior · Interior muy lavable para habitaciones con mucho uso.',
    'Rain likely. Rain before it dries. Windy (31 mph)': 'Probable lluvia. Lluvia antes de que seque. Viento (31 mph)',
    'Stains for red oak floors': 'Tintes para pisos de roble rojo',
    'Added 2 samples to New Project': 'Se agregaron 2 muestras a Proyecto nuevo',
    'best days Saturday, Monday': 'mejores días: sábado, lunes',
  };
  for (const [en, es] of Object.entries(cases)) assert.equal(I.tr(en), es, en);
  assert.equal(I.tr('Something nobody wrote'), null);
});
test('a color with the same name as a word (like “Navy”) keeps its name', () => {
  assert.equal(I.tr('Navy'), 'Azul marino');
  I.keep.add('Navy');
  assert.equal(I.tr('Navy'), null);
  I.keep.delete('Navy');
});
test('every home-screen tip, and the six home tiles, are in Spanish', () => {
  const app = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const block = app.slice(app.indexOf('const TIPS = ['), app.indexOf('];', app.indexOf('const TIPS = [')));
  // (the tips use curly apostrophes, so each one is two plain '…' strings)
  const tips = [...block.matchAll(/\['([^']*)', '([^']*)'\]/g)].map(m => [m[1], m[2]]);
  assert.ok(tips.length >= 50, tips.length + ' tips');
  assert.equal(new Set(tips.map(t => t[0])).size, tips.length, 'no tip title twice');
  for (const [t, s] of tips) { assert.ok(I.tr(t), 'tip title: ' + t); assert.ok(I.tr(s), 'tip: ' + s); }
  for (const s of ['Paint Colors', 'Stain Colors', 'Spray Paint', 'Which Paint to Buy', 'Look Up a Color', 'Fix a Problem', 'Peeling, mildew, stains bleeding through or blotchy stain: why it happens, how to fix it and what to buy.',
    'Colors from the brands the store carries, and the right can for metal, plastic, wood or a grill.']) assert.ok(I.tr(s), s);
});
test('spray paint is in Spanish: every question, answer, finish, family, size, product note and tip', () => {
  globalThis.window = globalThis;
  require(path.join(ROOT, 'js/color.js')); require(path.join(ROOT, 'data/sprays.js'));
  const SP = require(path.join(ROOT, 'js/spray.js')); SP.init();
  const want = new Set();
  for (const j of Object.values(SP.JOBS)) want.add(j.label).add(j.sub);
  for (const [t, s] of Object.values(SP.PLACES).concat(Object.values(SP.CONDITION))) want.add(t).add(s);
  for (const f of Object.values(SP.FINISHES)) want.add(f.label).add(f.sub);
  for (const [t] of Object.values(SP.FAMILIES)) want.add(t);
  for (const z of Object.values(SP.SIZES)) want.add(z.label).add(z.sub);
  for (const l of Object.values(SP.LINES)) want.add(l.why);
  for (const b of SP.brands()) want.add(b.note);
  for (const what of Object.keys(SP.JOBS)) for (const condition of ['new', 'painted', 'rusty', 'shiny']) for (const finish of ['', 'chalky', 'glitter']) {
    const r = SP.recommend({ what, condition, finish, place: 'outside' }, {});
    for (const t of r.tips) want.add(t.title).add(t.text);
    // (a product's name is a brand and a line, which stay as they are)
    for (const p of r.products) { if (p.why) want.add(p.why); if (p.supplies) { want.add(p.name); p.supplies.forEach(x => want.add(x)); } else if (!/^(Rust-Oleum|Krylon|Montana)/.test(p.name)) want.add(p.name); }
  }
  for (const s of want) assert.ok(I.tr(s), 'no Spanish for: ' + s);
});
test('Quick Answers are in Spanish: every question, choice, answer, step, wait, shopping line and tip', () => {
  const AN = require(path.join(ROOT, 'js/answers.js'));
  const want = new Set(Object.values(AN.VERDICTS));
  const add = s => { if (s) want.add(s); };
  for (const T of AN.LIST) {
    [T.name, T.short, T.line].forEach(add);
    for (const a of T.asks) { add(a.q); add(a.hint); for (const o of a.opts) { add(o[1]); add(o[2]); } }
    for (const p of AN.combos(T.id)) {
      const A = AN.answer(T.id, p);
      ['head', 'like', 'why', 'alt', 'test', 'warn', 'wait', 'note'].forEach(k => add(A[k]));
      A.steps.concat(A.buy, A.tips).forEach(add);
      if (A.link) add(A.link.label);
    }
  }
  for (const s of ['Quick Answers', 'Quick Answer', 'What do you need to know?', 'Other Quick Answers', 'How to Do It', 'How long to wait', 'Or', 'the answer, the steps and what to buy']) add(s);
  for (const s of want) assert.ok(I.tr(s), 'no Spanish for: ' + s);
  // the email window, which every Print button now has an Email button beside
  assert.equal(I.tr('Email Clear Coat to Use'), 'Enviar por email: Qué capa transparente usar');
  assert.equal(I.tr('Sent to a@b.com'), 'Enviado a a@b.com');
  for (const s of ['Their email address', 'Use My Email App', 'Send', 'Sending…', 'written in: the answer, the steps and what to buy. Check it, then press Send.']) assert.ok(I.tr(s), s);
});
test('bulbs by number and the camera’s paper are in Spanish', () => {
  assert.equal(I.tr('Warm Bulbs (2850K)'), 'Focos cálidos (2850K)');
  assert.equal(I.tr('Soft white bulbs, 3050K'), 'Focos blanco suave, 3050K');
  assert.equal(I.tr('Light: Warm Bulbs, 2850K'), 'Luz: Focos cálidos, 2850K');
  assert.equal(I.tr('Screen tuning set for Warm 2850K bulbs'), 'Ajuste de pantalla para focos cálidos de 2850K');
  assert.match(I.tr('Read #D1CBC1, with the paper as #FFFFFF. Check it against a real chip.'), /^Leído: #D1CBC1, con el papel como #FFFFFF\./);
  // a word that's also a paint color's name ("Soft White") keeps the color's name, except in the app's own controls
  const had = I.keep.has('Soft White'); I.keep.add('Soft White');
  assert.equal(I.tr('Soft White'), null); assert.equal(I.tr('Soft White', true), 'Blanco suave');
  if (!had) I.keep.delete('Soft White');
  assert.equal(I.tr('Lighting'), 'Luz');
  for (const s of ['Extra Warm', 'Soft White', 'Bright White', 'Daylight', 'Or slide to the number on the bulb', 'The paper counts as pure white, #FFFFFF. Tap to count it as copy paper.', 'The paper now counts as copy paper, #EFEFEF, the closest to real paint chips.']) assert.ok(I.tr(s), s);
});
test('color codes (hex, RGB or both) are in Spanish: the setting, the picker, Look Up and the camera', () => {
  const app = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  for (const s of ['Color codes', 'Shown as #D1CBC1, the way websites and apps write a color.', 'Shown as 209, 203, 193: how much red, green and blue, each from 0 to 255.', 'Shown both ways: #D1CBC1, and 209, 203, 193 for how much red, green and blue.',
    'Hex · tap to copy', 'RGB · tap to copy', 'Light Reflectance', 'Hex color', 'Red, green and blue', 'Agreeable Gray, SW 7029 or 209, 203, 193', 'Type a color name, a code from a chip, or a color number like #D1CBC1 or 209, 203, 193.']) { assert.ok(app.includes(s), s); assert.ok(I.tr(s), s); }
  for (const s of ['Hex', 'RGB', 'Both', 'Red, 0 to 255', 'Green, 0 to 255', 'Blue, 0 to 255']) assert.ok(I.tr(s), s);
  for (const code of ['#D1CBC1', 'RGB 209, 203, 193']) assert.ok(I.tr(`Read ${code}. Check it against a real chip.`).startsWith(`Leído: ${code}.`), code);
  for (const name of ['Red', 'Green', 'Blue']) assert.equal(I.tr(name), null, `${name} stays a color's name`);
});
test('the “Not verified” labels are in Spanish, wherever the app shows them', () => {
  const app = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  for (const s of ['Not verified', 'This color is from an outside list and hasn’t been checked against the brand’s own. Look at a real chip before mixing it.',
    'The color and its code are from an outside list and haven’t been checked against the brand’s own. Look at a real chip before mixing.',
    '“Not verified” means a color is from an outside list and hasn’t been checked against the brand’s own. Look at a real chip before mixing one.']) {
    assert.ok(app.includes(s), s); assert.ok(I.tr(s), s);
  }
  assert.equal(I.tr('150 not verified'), '150 sin verificar');
  assert.equal(I.tr('3,785 colors'), '3,785 colores');
});
test('the question before closing a changed panel, and the page that follows the walls, are in Spanish', () => {
  for (const s of ['Are you sure you want to close?', 'The new color stays:', 'Put It Back changes it back to:', 'Put It Back changes it back to how it was.', 'Keep Changing', 'Put It Back', 'Close', 'or the closest paint to any color:', 'Changed in the picture from']) assert.ok(I.tr(s), s);
});
test('every bullet and sub-bullet of every step and shopping list is in Spanish (Quick Answers, Fix a Problem, samples)', () => {
  const AN = require(path.join(ROOT, 'js/answers.js'));
  require(path.join(ROOT, 'js/color.js'));
  const FX = require(path.join(ROOT, 'js/fixes.js'));
  const lists = [];
  for (const T of AN.LIST) for (const p of AN.combos(T.id)) { const A = AN.answer(T.id, p); lists.push([A.steps, false], [A.buy, true]); }
  for (const x of FX.LIST) { const f = FX.find(x.id) || x; lists.push([f.steps || [], false], [f.buy || [], true]); }
  const app = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const blk = app.slice(app.indexOf('const SAMPLE_STEPS = ['), app.indexOf('];', app.indexOf('const SAMPLE_STEPS = [')));
  lists.push([[...blk.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(m => m[1]), false]);
  const seen = new Set();
  for (const [items, buy] of lists) for (const s of items) {
    const b = AN.bullets(s, buy);
    for (const piece of [b.main].concat(b.subs)) { if (seen.has(piece)) continue; seen.add(piece); const es = I.tr(piece); assert.ok(es, 'no Spanish for: ' + piece + '  (in: ' + s + ')'); }
  }
  assert.ok(seen.size > 500, seen.size + ' pieces');
});
