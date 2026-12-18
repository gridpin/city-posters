import { findCities, findCountries, findNames, nearNames, bare } from './search.mjs';
import { combo } from './combo.mjs';
import { unpack, readCity, findName, fold, draw, encode, decode, STYLES, SIZES, COUNTRY, DEFAULT, riddle, spread, spell } from './core.mjs';
const $ = i => document.getElementById(i), cv = $('cv'), note = t => { $('note').textContent = t; };
// A copy of the repository carries one city; data-far says where the other files are. A file of its own always comes first.
const FAR = document.documentElement.dataset.far;
const get = async u => {
  const r = await fetch(u).catch(e => { if (!FAR) throw e; }); if (!FAR || (r?.ok && !/html/.test(r.headers.get('content-type')))) return r;
  return fetch(FAR + u).catch(() => { throw new Error('its data come from ' + new URL(FAR).host + ', which does not answer'); });
};
const cities = await (await get('data/cities.json')).json(), meta = Object.fromEntries(cities.map(c => [c.id, c]));
const TEXT = ['name', 'number', 'title', 'sub'];
// a built site gives every city its own page (data-start says which picture it opens), so a shared link shows that city in its preview
const START = document.documentElement.dataset.start, start = () => decode(location.hash.length > 1 ? location.hash : START || '');
const url = () => new URL((START === undefined ? '' : (['name', 'two', 'letters'].includes(st.mode) ? st.mode : st.city) + '/') + '#' + encode(st), START === undefined ? location.href : document.baseURI).href;
// browsers refuse too many address changes in a row, and dragging makes hundreds: write the address when the hand stops
let ut = 0; const keep = () => { clearTimeout(ut); ut = setTimeout(() => history.replaceState(null, '', url()), 300); };
let st = start(), data = {}, job = 0;
const cache = new Map(), once = (k, f) => { if (!cache.has(k)) cache.set(k, f().catch(e => { cache.delete(k); throw e; })); return cache.get(k); };
const names = () => once('popular', async () => (await get('data/popular.json')).json());
const shard = async (cc, w) => { if (w.length < 2) return null; const map = await once('m:' + cc, () => unpack(`data/name/${cc}/map.bin`, get)), s = w.slice(0, 2); return map.head.shards.includes(s) ? once(`n:${cc}:${s}`, () => unpack(`data/name/${cc}/${s}.bin`, get)) : null; };
const city = id => { for (const k of [...cache.keys()].filter(k => k.startsWith('c:') && k !== 'c:' + st.city && k !== 'c:' + st.city2).slice(0, -2)) cache.delete(k); return once('c:' + id, async () => readCity(await unpack(`data/city/${id}.bin`, get))); };
Object.entries(SIZES).forEach(([k, v]) => $('size').append(new Option(v[2], k)));
for (const [k, z] of Object.entries(STYLES)) { const b = document.createElement('button'); b.title = k; b.setAttribute('aria-label', k); b.dataset.s = k; b.innerHTML = `<svg viewBox="0 0 50 50" preserveAspectRatio="none" aria-hidden="true"><rect width="50" height="50" fill="${z.bg}"/><path d="M0 16 50 8M0 34 50 26M14 0 22 50M34 0 42 50" stroke="${z.small}" stroke-width="2"/><path d="M0 46 50 4" stroke="${z.big}" stroke-width="4"/><path d="M0 8C20 10 25 36 50 42" stroke="${z.water}" stroke-width="3" fill="none"/></svg>`; $('styles').append(b); }

function form() {
  document.querySelectorAll('#modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === st.mode)); document.querySelectorAll('#styles button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === st.style));
  idea();
  $('sname').textContent = st.style; $('f-city').hidden = st.mode === 'name' || st.mode === 'letters'; $('f-city2').hidden = st.mode !== 'two'; $('f-name').hidden = st.mode !== 'name' && st.mode !== 'letters'; for (const e of [$('country').closest('.combo') || $('country'), document.querySelector('label[for=country]')]) e.hidden = st.mode === 'letters'; $('f-number').hidden = st.mode !== 'number'; pad(); $('l-city').textContent = st.mode === 'two' ? 'First city' : 'City';
  const can = riddle({ ...st, quiz: 1 }, meta[st.city], meta[st.city2]); $('quiz').checked = can && !!st.quiz; $('quiz').disabled = !can; $('f-quiz').hidden = ['name', 'words', 'letters'].includes(st.mode); $('quizno').hidden = can;
  for (const k of ['size', ...TEXT]) if (document.activeElement !== $(k)) $(k).value = st[k];
  for (const k of ['city', 'city2']) if (document.activeElement !== $(k)) $(k).value = meta[st[k]].name; if (document.activeElement !== $('country')) $('country').value = bare(st.country);
}
async function load() {
  if (st.mode === 'letters') return { picks: spell(st.name, await letters()), all: meta };
  if (st.mode === 'name') { const cc = st.country, w = fold(st.name), [map, sh] = await Promise.all([once('m:' + cc, () => unpack(`data/name/${cc}/map.bin`, get)), shard(cc, w)]); const hits = sh && w.length > 2 ? findName(sh, cc, w) : null; return { map, hits, near: hits ? [] : nearNames(cc, (await names())[cc], sh && sh.head, st.name) }; }
  const [a, b] = await Promise.all([city(st.city), st.mode === 'two' ? city(st.city2) : null]); return { city: a, meta: meta[st.city], city2: b, meta2: meta[st.city2] };
}
async function go(push = true) {
  if (!meta[st.city]) st.city = DEFAULT.city; if (!meta[st.city2]) st.city2 = DEFAULT.city2; if (!COUNTRY[st.country]) st.country = DEFAULT.country;
  const me = ++job; form(); if (push) keep(); const t = setTimeout(() => note('Opening the doors…'), 150);
  try { const d = await load(); if (me !== job) return; clearTimeout(t); note('Drawing…'); await new Promise(r => requestAnimationFrame(() => setTimeout(r))); if (me !== job) return; data = d; paint(); } catch (e) { if (me === job) note('Could not load this picture: ' + e.message + '. Try again.'); } finally { clearTimeout(t); }
}
let raf = 0, tm = 0, calm = 0; function paint(draft = false) { cancelAnimationFrame(raf); clearTimeout(calm); if (draft) calm = setTimeout(paint, 160); raf = requestAnimationFrame(() => { const [w, h] = SIZES[st.size]; const k = Math.min(1, 1300 / Math.max(w, h)); const W = Math.round(w * k), H = Math.round(h * k); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const n = draw(cv.getContext('2d'), W, H, st, data, draft);
  if (draft) return; note(st.mode === 'name' && !n ? (st.name.trim() ? 'No street with this name here.' : 'Type a name or pick one.') : st.mode === 'number' && !n ? 'No door with this number in view.' : st.mode === 'letters' && !n ? 'Type a name: letters A to Z.' : ''); if (st.mode === 'name' && !n) for (const t of data.near || []) { const b = document.createElement('button'); b.textContent = t; b.onclick = () => { $('name').value = t; set({ name: t }); }; $('note').append(b); } cv.setAttribute('aria-label', `Poster preview: ${st.mode}, ${st.mode === 'name' || st.mode === 'letters' ? st.name : meta[st.city].name}, style ${st.style}`); }); }
const set = (o, reload = true, draft = false) => { if (tm) { clearTimeout(tm); tm = 0; for (const k of TEXT) st[k] = $(k).value; } Object.assign(st, o); if (reload) go(); else { form(); keep(); paint(draft); } };

// the ideas are small tiles; the line under them names the one chosen, or the one under the pointer
const idea = (b = document.querySelector(`#modes [data-m="${st.mode}"]`)) => { const n = $('mname'); n.replaceChildren(Object.assign(document.createElement('b'), { textContent: b.title }), ': ' + b.dataset.d); };
for (const b of document.querySelectorAll('#modes button')) { b.onmouseenter = b.onfocus = () => idea(b); b.onmouseleave = b.onblur = () => idea(); }
$('modes').onclick = e => { const m = e.target.closest('button')?.dataset.m; if (m) set({ mode: m, title: '', sub: '' }); };
$('styles').onclick = e => { const s = e.target.closest('button')?.dataset.s; if (s) set({ style: s }, false); };
$('size').onchange = () => set({ size: $('size').value });
$('quiz').onchange = () => set({ quiz: +$('quiz').checked }, false);
for (const k of ['city', 'city2']) combo($(k), { find: q => findCities(cities, q), shown: () => meta[st[k]].name, pick: v => set(k === 'city' ? { city: v, zoom: 1, dx: 0, dy: 0, title: '' } : { city2: v, title: '' }), none: q => `“${q.trim()}” is not here yet. We have ${cities.length} cities in ${Object.keys(COUNTRY).length} countries; clear the field to see them all.` });
combo($('country'), { find: findCountries, shown: () => bare(st.country), pick: v => set({ country: v }), none: q => `“${q.trim()}” is not here yet. Clear the field to see all countries.` });
combo($('name'), { free: true, shown: () => st.name, pick: v => set({ name: v, title: '' }), none: () => 'No street begins like this. Try another spelling.', find: async q => { const [p, sh] = await Promise.all([names(), shard(st.country, fold(q))]); return findNames(st.country, p[st.country], sh && sh.head, q); } });
for (const k of TEXT) $(k).oninput = () => { clearTimeout(tm); tm = setTimeout(() => set({ [k]: $(k).value }, k === 'name'), 250); };
const zoom = f => set({ zoom: +Math.min(8, Math.max(.5, st.zoom * f)).toFixed(3) }, false);
// The city file ends a little past the picture, so the view never goes further than one city width from the centre.
const at = (x, y) => { const w = meta[st.city].w, c = v => +Math.min(w, Math.max(-w, v)).toFixed(2); return { dx: c(x), dy: c(y) }; };
const wide = () => meta[st.city].w * spread(st.size) / st.zoom;
const step = (x, y) => { const k = wide() * .15; set(at(st.dx + x * k, st.dy + y * k), false); };
function pad() {
  const on = movable(); $('pad').hidden = !on; cv.classList.toggle('moves', on); cv.tabIndex = on ? 0 : -1; $('how').hidden = !on; if (!on) return;
  $('zi').disabled = st.zoom >= 8; $('zo').disabled = st.zoom <= .5; $('zr').disabled = st.zoom === 1 && !st.dx && !st.dy; $('zp').textContent = Math.round(st.zoom * 100) + '%';
  const w = meta[st.city].w; $('left').disabled = st.dx <= -w; $('right').disabled = st.dx >= w; $('up').disabled = st.dy >= w; $('down').disabled = st.dy <= -w;
}
$('how').textContent = matchMedia('(hover:hover)').matches ? `Drag the map to move it. ${/Mac/.test(navigator.platform) ? '⌘' : 'Ctrl'} + scroll to zoom.` : 'Move and zoom the map with the buttons.';
$('left').onclick = () => step(-1, 0); $('right').onclick = () => step(1, 0); $('up').onclick = () => step(0, 1); $('down').onclick = () => step(0, -1);
cv.onkeydown = e => { if (!movable() || e.ctrlKey || e.metaKey || e.altKey) return; const f = { ArrowLeft: () => step(-1, 0), ArrowRight: () => step(1, 0), ArrowUp: () => step(0, 1), ArrowDown: () => step(0, -1), '+': () => zoom(1.3), '=': () => zoom(1.3), '-': () => zoom(1 / 1.3), 0: () => $('zr').click() }[e.key]; if (f) { e.preventDefault(); f(); } };
 $('zi').onclick = () => zoom(1.3); $('zo').onclick = () => zoom(1 / 1.3); $('zr').onclick = () => set({ zoom: 1, dx: 0, dy: 0 }, false);
const movable = () => ['doors', 'numbers', 'number', 'words'].includes(st.mode);
const letters = () => once('letters', async () => (await get('data/letters.json')).json()); let drag = null;
cv.onpointerdown = e => { if (movable() && e.pointerType === 'mouse') { drag = [e.clientX, e.clientY, st.dx, st.dy]; cv.setPointerCapture(e.pointerId); } };
cv.onpointermove = e => { if (!drag) return; const km = wide() / cv.clientWidth; set(at(drag[2] - (e.clientX - drag[0]) * km, drag[3] + (e.clientY - drag[1]) * km), false, true); };
cv.onpointerup = cv.onpointercancel = () => { if (drag) paint(); drag = null; };
cv.addEventListener('wheel', e => { if (!movable() || !(e.ctrlKey || e.metaKey)) return; e.preventDefault(); zoom(e.deltaY < 0 ? 1.1 : 1 / 1.1); }, { passive: false });
// a file is seen with its name in messengers, so a riddle keeps the city out of it
const file = s => ['gridpin-city-poster', ...(riddle(s, meta[s.city], meta[s.city2]) ? ['riddle'] : [s.mode === 'name' || s.mode === 'letters' ? fold(s.name) || 'name' : s.city, s.mode === 'two' ? s.city2 : '']), s.mode === 'number' ? s.number : s.mode === 'numbers' ? 'numbers' : '', s.style].filter(Boolean).join('-').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-') + '.png';
// the picture is frozen at the click and its own data are awaited: a click during loading must not save the previous city
$('save').onclick = async () => {
  if (tm) set({}, st.mode === 'name'); const s = { ...st }; $('save').disabled = true;
  try {
    const d = await load(); await new Promise(r => setTimeout(r, 30)); note('Drawing the full size…'); await new Promise(r => setTimeout(r, 30)); const c = document.createElement('canvas'); [c.width, c.height] = SIZES[s.size]; draw(c.getContext('2d'), c.width, c.height, s, d);
    const b = await new Promise(r => c.toBlob(r)); if (!b) throw new Error('the browser could not make it'); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = file(s); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5e3); note(`Saved ${c.width} × ${c.height}.`);
  } catch (e) { note('Could not save the picture: ' + e.message + '. Try again.'); } finally { $('save').disabled = false; }
};
$('link').onclick = async () => { try { await navigator.clipboard.writeText(url()); note(riddle(st, meta[st.city], meta[st.city2]) ? 'Link copied. Careful: the address names the city.' : 'Link copied. It opens this very picture.'); } catch { note('Copy the address from the address bar in a second: it holds the picture.'); } };
$('lucky').onclick = async () => { const r = a => a[Math.random() * a.length | 0], cc = r(Object.keys(COUNTRY)), p = (await names())[cc]; set({ mode: r(['doors', 'numbers', 'name', 'two', 'words', 'letters']), country: cc, name: r(p.slice(0, 40))[0], city: r(cities).id, city2: r(cities).id, style: r(Object.keys(STYLES)), zoom: 1, dx: 0, dy: 0, title: '', sub: '' }); };
addEventListener('hashchange', () => { st = start(); go(false); });
go(false); window.cityPosters = { get state() { return st; } };
