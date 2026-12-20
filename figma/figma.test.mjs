// node --test figma/figma.test.mjs. Figma itself is replaced by a stand-in: what it accepts and how fast it is, only Figma shows.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import vm from 'node:vm';
import { unpack, readCity, DEFAULT, STYLES, SIZES, COUNTRY } from '../core.mjs';
import { layers, simplify, sourceLine, sparse, SHAPES } from './layers.mjs';
import { page, file } from './build.mjs';
const at = u => new URL('../data/' + u, import.meta.url), cities = JSON.parse(fs.readFileSync(at('cities.json'))), have = cities.filter(m => fs.existsSync(at(`city/${m.id}.bin`)));   // a copy of the repository carries Paris only
const open = async id => readCity(await unpack(at(`city/${id}.bin`), async u => new Response(fs.readFileSync(u))));
const paris = await open('paris'), P = cities.find(c => c.id === 'paris'), xy = d => { const q = d.match(/-?[\d.]+/g).map(Number); return [q.filter((_, i) => !(i % 2)), q.filter((_, i) => i % 2)]; }, low = a => a.reduce((x, y) => Math.min(x, y));

/** A stand-in for Figma that keeps the rules we rely on. */
function figma({ fonts = /./, broken } = {}) {
  const pg = { children: [], selection: [] }, said = [], make = type => { const n = { type, children: [], x: 0, y: 0, width: 100, height: 100, appendChild(c) { pg.children = pg.children.filter(x => x !== c); this.children = this.children.filter(x => x !== c); this.children.push(c); }, insertChild(i, c) { this.children.splice(i, 0, c); }, resize(w, h) { assert.ok(w > 0 && h > 0); this.width = w; this.height = h; }, remove() { pg.children = pg.children.filter(c => c !== n); }, clone() { return { ...n, effects: [] }; } };
    if (type === 'TEXT') { Object.defineProperty(n, 'width', { get: () => [...n.characters].length * (n.fontSize * .6 + n.letterSpacing.value) }); Object.defineProperty(n, 'height', { get: () => n.fontSize * 1.2 }); }
    if (type === 'VECTOR') Object.defineProperty(n, 'vectorPaths', { get: () => n.paths, set: v => { if (broken) throw new Error('Figma refused'); for (const p of v) assert.match(p.data, /^M -?[\d.]+ -?[\d.]+( [ML] -?[\d.]+ -?[\d.]+)*$/); n.paths = v; } });
    pg.children.push(n); return n; };
  const F = { showUI() {}, loadFontAsync: async f => { if (!fonts.test(f.family + ' ' + f.style)) throw new Error('absent'); }, createFrame: () => make('FRAME'), createVector: () => make('VECTOR'), createRectangle: () => make('RECTANGLE'), createText: () => make('TEXT'), createImage: b => { assert.ok(b.length); return { hash: 'h' }; }, currentPage: pg, viewport: { scrollAndZoomIntoView() {} }, commitUndo() {}, ui: { postMessage: m => said.push(m) } };
  vm.runInNewContext(fs.readFileSync(new URL('code.js', import.meta.url), 'utf8'), { figma: F, __html__: '' }); return { pg, said, send: p => F.ui.onmessage({ type: 'insert', poster: p }) };
}

test('every city becomes layers that Figma reads, with its own source line', async () => {
  for (const m of have) { const c = m.id === 'paris' ? paris : await open(m.id), p = layers(c, m, DEFAULT); assert.ok(p.lines > 500 && p.points > p.lines && p.points < 2e5, `${m.id}: ${p.lines} ${p.points}`);
    let n = 0; for (const l of p.layers) { n += l.d.split('M').length - 1; assert.match(l.d.slice(0, 300), /^M -?[\d.]+ -?[\d.]+ [ML]/); const [x, y] = xy(l.d); assert.equal(l.x, low(x), m.id); assert.equal(l.y, low(y), m.id); } assert.equal(n, p.lines, m.id);
    assert.ok(/via Overture Maps/.test(p.source) && p.source.endsWith('GridPin City Posters'), m.id); } });
test('every city names a source', () => { for (const m of cities) assert.ok(sourceLine(DEFAULT, m).length > 50 && COUNTRY[m.cc], m.id); });
test('lines stand where the doors are: the first door of a street, in every shape and zoom', () => {
  for (const size of SHAPES) for (const zoom of [1, 5]) { const st = { ...DEFAULT, size, zoom, dx: 1, dy: -1 }, p = layers(paris, P, st), [w, h] = SIZES[size], wide = w > h, u = Math.min(w, h * .75) / 1800; assert.equal(p.w, w); assert.equal(p.h, h); assert.ok(p.foot > 0 && p.foot < h);
    const k = w / (P.w * (wide ? 1.25 : w / h > .9 ? 1.1 : 1) * 2000) * zoom, cy = p.foot / 2 + 30 * u, all = new Set(p.layers.flatMap(l => l.d.split('M ').slice(1).map(s => s.split(' ').slice(0, 2).join(' '))));
    const q = paris.lines.find(q => { const x = w / 2 + (paris.x[q[0]] - 2000) * k, y = cy - (paris.y[q[0]] + 2000) * k; return x > 0 && x < w && y > 0 && y < p.foot; }), r = v => Math.round(v * 10) / 10;
    assert.ok(all.has(`${r(w / 2 + (paris.x[q[0]] - 2000) * k)} ${r(cy - (paris.y[q[0]] + 2000) * k)}`), `${size} ${zoom}`); } });
test('zoom leaves out what is outside the frame', () => { const a = layers(paris, P, DEFAULT), b = layers(paris, P, { ...DEFAULT, zoom: 6 }); assert.ok(b.lines < a.lines / 8 && b.lines > 50, `${b.lines} of ${a.lines}`); });
test('simplify keeps ends and corners and drops what lies on the line', () => { assert.deepEqual(simplify([[0, 0], [5, .1], [10, 0], [10, 9]], .7), [[0, 0], [10, 0], [10, 9]]); assert.deepEqual(simplify([[0, 0], [5, 3], [0, 0]], .7).length, 3); });
test('cities of single doors are offered as a picture', { skip: have.length < cities.length && 'only Paris is in this copy' }, async () => { const L = []; for (const m of have) if (sparse(m.id === 'paris' ? paris : await open(m.id))) L.push(m.id); assert.deepEqual(L.sort(), ['brno', 'praha', 'rio', 'sao-paulo']); });

test('the frame: layers below the fade, the caption above it, the map locked, the source kept', async () => {
  for (const style of ['Neon', 'Paper', 'Midnight gold', 'Matrix']) for (const size of SHAPES) { const f = figma(); await f.send(layers(paris, P, { ...DEFAULT, style, size })); assert.equal(f.said[0].type, 'done', JSON.stringify(f.said)); const [fr] = f.pg.children, names = fr.children.map(n => n.name); assert.equal(f.pg.children.length, 1);
    assert.deepEqual(names.filter(n => !/glow/.test(n)), ['Streets', 'Squares', 'Avenues', 'Waterfront', 'Fade', 'City', 'Doors', 'Source (please keep)']); assert.equal(names.some(n => /glow/.test(n)), !!STYLES[style].glow); if (STYLES[style].glow) assert.ok(names.indexOf('Avenues glow') < names.indexOf('Avenues'));
    for (const n of fr.children) { assert.equal(!!n.locked, n.type !== 'TEXT', n.name); if (n.type === 'TEXT') assert.ok(n.x >= 0 && n.width <= fr.width * .91 && n.y > 0 && n.y + n.height * .78 <= fr.height, `${size} ${n.name}`); }
    assert.ok(!/gridpin\.dev|Made with/.test(JSON.stringify(fr.children.filter(n => n.type === 'TEXT').map(n => n.characters)))); } });
test('a long name shrinks into the frame', async () => { const f = figma(); await f.send(layers(paris, { ...P, name: 'Los Angeles' }, DEFAULT)); const t = f.pg.children[0].children.find(n => n.name === 'City'); assert.ok(t.width <= 1620.1 && t.width > 1400, String(t.width)); });
test('a second poster stands beside the first, not on it', async () => { const f = figma(), p = layers(paris, P, DEFAULT); await f.send(p); await f.send(p); const [a, b] = f.pg.children; assert.equal(b.x, a.x + a.width + 200); assert.equal(a.y, b.y); });
test('a picture goes in as an image', async () => { const f = figma(); await f.send({ kind: 'picture', name: 'Paris', w: 1800, h: 2400, bytes: new Uint8Array(9) }); assert.equal(f.said[0].type, 'done'); assert.equal(f.pg.children[0].fills[0].imageHash, 'h'); });
test('without a font the next one serves, and without any the page stays clean', async () => {
  const a = figma({ fonts: /^Inter Regular/ }); await a.send(layers(paris, P, { ...DEFAULT, style: 'Copper' })); assert.equal(a.said[0].type, 'done');
  const b = figma({ fonts: /^$/ }); await b.send(layers(paris, P, DEFAULT)); assert.equal(b.said[0].type, 'error'); assert.equal(b.pg.children.length, 0);
});
test('a refusal of Figma is told and leaves no half of a poster', async () => { const f = figma({ broken: true }); await f.send(layers(paris, P, DEFAULT)); assert.deepEqual(f.said.map(m => [m.type, m.text]), [['error', 'Figma refused']]); assert.equal(f.pg.children.filter(n => n.type === 'FRAME').length, 0); });
test('ui.html is built from its sources and speaks to one address', () => { assert.equal(fs.readFileSync(file, 'utf8'), page); const m = JSON.parse(fs.readFileSync(new URL('manifest.json', import.meta.url))); assert.deepEqual(m.networkAccess.allowedDomains, ['https://posters.gridpin.dev']); assert.ok(!/(src|rel="stylesheet" href)="?https?:/.test(page)); assert.deepEqual([...new Set(page.match(/fetch\(([^)]*)/g))].filter(x => !/FAR|fetcher|url/.test(x)), []); });
test('while a city loads, the window names that city, whatever else is pressed', () => { const ui = fs.readFileSync(new URL('ui.mjs', import.meta.url), 'utf8'), hint = ui.match(/^const hint = .*$/m)[0], f = new Function('pending', 'city', 'st', 'as', 'meta', 'sparse', hint + ' return hint();'); assert.equal(f('Praha', null, { mode: 'doors' }, 'layers', { name: 'Paris' }, () => false), 'Loading Praha…'); assert.match(ui, /shown: \(\) => pending \|\| meta\?\.name/); });
