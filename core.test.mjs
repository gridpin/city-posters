import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { unpack, readCity, readName, findName, fold, encode, decode, DEFAULT, STYLES, COUNTRY, kind, chains, SIZES, riddle, credit, spread } from './core.mjs';
const local = async u => new Response(fs.readFileSync(new URL(u, import.meta.url)));
// a copy of the repository carries Paris only: tests of other data files are skipped there, and they say so
const have = u => fs.existsSync(new URL(u, import.meta.url)), names = have('data/name') ? {} : { skip: 'the street names are not in this copy' };
const cities = JSON.parse(fs.readFileSync(new URL('data/cities.json', import.meta.url)));
test('every city opens, its doors lie in its box and its first street is in order', async () => {
  for (const m of cities.filter(m => have(`data/city/${m.id}.bin`))) { const c = readCity(await unpack(`data/city/${m.id}.bin`, local)); assert.equal(c.n, m.n); assert.equal(c.s[c.n - 1], c.names.length - 1, m.id);
    let bx = 0, by = 0; for (let i = 0; i < c.n; i++) { bx = Math.max(bx, Math.abs(c.x[i])); by = Math.max(by, Math.abs(c.y[i])); } assert.ok(bx <= m.hx * 2000 + 2 && by <= m.hy * 2000 + 2, m.id); assert.ok(c.lines.length > 1000, m.id); assert.ok(COUNTRY[m.cc]); } });
test('a known door is where it stands: 99 Rue de Rivoli, the Louvre', async () => {
  const m = cities.find(c => c.id === 'paris'), c = readCity(await unpack('data/city/paris.bin', local)), s = c.names.findIndex(n => n === 'Rue de Rivoli'); const i = [...c.s.keys()].find(i => c.s[i] === s && c.num[i] === 99);
  const lat = m.lat + c.y[i] / 2 / 110540; assert.ok(Math.abs(lat - 48.8622) < .002, String(lat)); });
test('a name is found without accents and an unknown one is empty', names, async () => {
  assert.equal(fold('Élodie'), 'elodie'); assert.equal(fold('Łukasz'), 'lukasz'); const s = await unpack('data/name/fr/ma.bin', local); const m = readName(s, 'marie'); assert.ok(m.count > 4000 && m.x.length === m.count); assert.equal(readName(s, 'mazzzz'), null); });
test('the link keeps the picture and survives nonsense', () => {
  const s = { ...DEFAULT, mode: 'two', city: 'roma', title: 'Мы & они', zoom: 1.5 }; assert.deepEqual(decode('#' + encode(s)), s);
  const x = decode('#mode=evil&style=nope&zoom=1e99&size=zz&foo=1'); assert.equal(x.mode, 'doors'); assert.equal(x.style, 'Neon'); assert.equal(x.zoom, 8); assert.equal(x.foo, undefined); });
test('twenty styles, each whole', () => { assert.equal(Object.keys(STYLES).length, 20); for (const z of Object.values(STYLES)) { for (const k of ['bg', 'ink', 'accent', 'mute', 'big', 'water', 'sq', 'small']) assert.match(z[k], /^#[0-9a-f]{6}$/); if (z.ramp) assert.equal(z.ramp.length, 6); } });
test('street kinds and the gap rule', () => { assert.equal(kind('Boulevard Raspail'), 'big'); assert.equal(kind('Prinsengracht'), 'water'); assert.equal(kind('Alexanderplatz'), 'sq'); assert.equal(kind('Rue Cler'), 'small');
  assert.equal(chains({ n: 4, s: [0, 0, 0, 0], num: [1, 3, 5, 7], x: [0, 20, 900, 920], y: [0, 0, 0, 0] }).length, 2); });
test('Slavic streets are found by the plain name', names, async () => {
  const n = async (cc, w) => findName(await unpack(`data/name/${cc}/${w.slice(0, 2)}.bin`, local), cc, w)?.count || 0;
  for (const [cc, w, min] of [['pl', 'maria', 300], ['pl', 'jan', 1000], ['pl', 'antoni', 50], ['pl', 'lucja', 1], ['cz', 'karel', 50], ['cz', 'jan', 20], ['rs', 'nikola', 100], ['rs', 'jovan', 50]]) { const k = await n(cc, w); console.log(cc, w, k); assert.ok(k >= min, `${cc} ${w} ${k}`); }
  assert.equal(await n('fr', 'marie'), readName(await unpack('data/name/fr/ma.bin', local), 'marie').count); });
import { findCities, findCountries, findNames, nearNames, far } from './search.mjs';
const ids = q => findCities(cities, q).map(x => x.value);
test('a city is found by first letters, by other names, by country and with a slip', () => {
  assert.equal(ids('').length, cities.length); assert.equal(ids('auc')[0], 'auckland'); assert.equal(ids('mun')[0], 'muenchen'); assert.equal(ids('Мюн')[0], 'muenchen'); assert.equal(ids('münch')[0], 'muenchen'); assert.equal(ids('york')[0], 'new-york'); assert.equal(ids('new york')[0], 'new-york');
  assert.deepEqual(ids('italy').sort(), ['firenze', 'milano', 'napoli', 'roma', 'torino']); assert.equal(ids('barselona')[0], 'barcelona'); assert.equal(ids('amsterdma')[0], 'amsterdam'); assert.deepEqual(ids('tokyo'), []); assert.deepEqual(ids('!!!'), []); assert.deepEqual(ids('m').map(x => x[0]).filter(x => x !== 'm').filter(x => x !== 'n' && x !== 'b'), []);
  for (const c of cities) assert.equal(ids(c.name)[0], c.id, c.name); });
test('countries', () => { assert.equal(findCountries('').length, 16); assert.equal(findCountries('holl')[0].value, 'nl'); assert.equal(findCountries('usa')[0].value, 'us'); assert.equal(findCountries('new z')[0].value, 'nz'); });
test('names are suggested and a missing one gets neighbours', names, async () => {
  const pop = JSON.parse(fs.readFileSync(new URL('data/popular.json', import.meta.url))), sh = async (cc, s) => (await unpack(`data/name/${cc}/${s}.bin`, local)).head;
  const L = async (cc, q) => findNames(cc, pop[cc], await sh(cc, fold(q).slice(0, 2)), q).map(x => x.label);
  assert.equal((await L('fr', 'elo'))[0], 'Élodie'); assert.equal((await L('fr', 'marie'))[0], 'Marie'); assert.equal((await L('pl', 'mari'))[0], 'Maria'); assert.ok(!(await L('pl', 'mari')).includes('Marii')); assert.ok((await L('fr', 'basil')).includes('Basile'));
  assert.equal(findNames('fr', pop.fr, null, '').length, 8); assert.ok(nearNames('fr', pop.fr, await sh('fr', 'ma'), 'Mathilda').includes('Mathilde')); assert.equal(far('abcd', 'abdc'), 1);
  for (const cc in pop) { assert.ok(pop[cc].length > 60, cc); for (const q of ['', 'a', 'an', 'Jo']) assert.ok(findNames(cc, pop[cc], q.length > 1 ? await sh(cc, fold(q)) : null, q).length, cc + q); } });

test('every style keeps its text readable and its light paper drawn', async () => {
  const { STYLES, contrast } = await import('./core.mjs');
  for (const [k, z] of Object.entries(STYLES)) {
    for (const f of ['ink', 'accent', 'mute']) assert.ok(contrast(z[f], z.bg) >= 4.5, `${k}: ${f} ${contrast(z[f], z.bg).toFixed(2)}`);
    if (contrast(z.bg, '#000000') > 11) { assert.ok(contrast(z.small, z.bg) >= 3, `${k}: streets`); assert.ok(contrast(z.ramp[0], z.bg) >= 2.7 && contrast(z.water, z.bg) >= 3, `${k}: low numbers`); }
  }
});

test('a riddle never names its city, and Hamburg, whose licence names it, has none', () => {
  for (const m of cities) {
    const st = { ...DEFAULT, quiz: 1, city: m.id };
    if (m.id === 'hamburg') { assert.equal(riddle(st, m), false); assert.match(credit(st, m), /Hamburg/); continue; }
    assert.equal(riddle(st, m), true, m.id); assert.ok(!fold(credit(st, m)).includes(fold(m.name)), `${m.id}: ${credit(st, m)}`);
  }
  const by = id => cities.find(m => m.id === id), two = { ...DEFAULT, mode: 'two', quiz: 1 };
  assert.equal(riddle(two, by('paris'), by('hamburg')), false); assert.equal(riddle({ ...two, mode: 'name' }, by('paris')), false);
  assert.match(credit({ ...DEFAULT, quiz: 0 }, by('berlin')), /Geoportal Berlin/); assert.match(credit(two, by('paris'), by('new-york')), /Adresse Nationale.*National Address Database/);
  assert.equal(decode('quiz=1').quiz, 1); assert.equal(decode('quiz=-7').quiz, 1); assert.equal(decode('').quiz, 0); assert.equal(encode({ ...DEFAULT, quiz: 1 }), 'quiz=1');
});
test('the sizes for social networks are exact and survive the address', () => {
  for (const [k, w, h] of [['feed', 1080, 1350], ['pin', 1000, 1500], ['card', 1200, 630]]) { assert.deepEqual(SIZES[k].slice(0, 2), [w, h]); assert.equal(decode('size=' + k).size, k); }
  assert.equal(spread('poster'), 1); assert.equal(spread('wide'), 1.25); assert.ok(Math.abs(spread('card') - 1.25 / .61) < 1e-9);
});

test('every button and field of the page has its handler', () => {
  const page = fs.readFileSync(new URL('index.html', import.meta.url), 'utf8'), code = ['app.mjs', 'theme.js'].map(f => fs.readFileSync(new URL(f, import.meta.url), 'utf8')).join('\n');
  const ids = [...page.matchAll(/<button[^>]*\bid="([^"]+)"/g)].map(m => m[1]); assert.ok(ids.length > 8);
  for (const id of ids.filter(i => i !== 'theme')) assert.ok(code.includes(`$('${id}').onclick`), `${id} does nothing`);
});

test('a whole city is drawn by hundreds of commands, not by one for every street', async () => {
  const { draw } = await import('./core.mjs'); let n = 0;
  const pen = new Proxy({}, { get: (o, k) => k in o ? o[k] : k === 'measureText' ? t => ({ width: t.length * 9 }) : k === 'createLinearGradient' ? () => ({ addColorStop() {} }) : () => { if (['stroke', 'fill', 'fillRect'].includes(k)) n++; }, set: (o, k, v) => { o[k] = v; return true; } });
  for (const id of ['paris', 'sao-paulo'].filter(id => have(`data/city/${id}.bin`))) { n = 0; const meta = cities.find(c => c.id === id), city = readCity(await unpack(`data/city/${id}.bin`, local)); assert.ok(city.lines.length > 5000); assert.ok(draw(pen, 975, 1300, { ...DEFAULT, city: id }, { city, meta }) > 50000); assert.ok(n > 50 && n < 1500, `${id}: ${n}`); }
});
