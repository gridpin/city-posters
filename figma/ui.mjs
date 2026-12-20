// The plugin window: choose a city and a style, move the map, insert. The picture is drawn by the same draw() as on posters.gridpin.dev.
import { unpack, readCity, draw, STYLES, SIZES, DEFAULT } from '../core.mjs';
import { findCities } from '../search.mjs';
import { combo } from '../combo.mjs';
import { layers, sourceLine, sparse, SHAPES } from './layers.mjs';
const FAR = 'https://posters.gridpin.dev/data/', $ = i => document.getElementById(i), cv = $('cv'), note = t => { $('note').textContent = t; };
const st = { ...DEFAULT }, cache = new Map(); let cities = [], meta, city, as = 'layers', job = 0, pending = '', busy = false, wait, frame = 0;
const once = (k, f) => { if (!cache.has(k)) cache.set(k, f().catch(e => { cache.delete(k); throw e; })); return cache.get(k); };
const load = async id => { const r = await once(id, async () => readCity(await unpack(FAR + `city/${id}.bin`))); for (const k of [...cache.keys()].filter(k => k !== id).slice(0, -2)) cache.delete(k); return r; };
// vector layers carry no single doors: the preview must not promise them
const shown = () => st.mode === 'doors' && as === 'layers' ? { ...city, loose: [] } : city;
const render = (canvas, w, draft) => { const [W, H] = SIZES[st.size]; canvas.width = w; canvas.height = Math.round(w * H / W); draw(canvas.getContext('2d'), canvas.width, canvas.height, st, { city: shown(), meta, source: sourceLine(st, meta) }, draft); };
const paint = draft => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { if (!city) return; const [W, H] = SIZES[st.size]; render(cv, Math.round(Math.min(312, 272 * W / H) * 2), draft); }); };
function panel() {
  $('mode').value = st.mode; $('size').value = st.size; $('f-number').hidden = st.mode !== 'number'; $('f-as').hidden = st.mode !== 'doors'; $('sname').textContent = st.style; $('zr').hidden = st.zoom === 1 && !st.dx && !st.dy;
  for (const b of $('styles').children) b.setAttribute('aria-pressed', b.dataset.s === st.style); for (const k of ['layers', 'picture']) $('as-' + k).setAttribute('aria-pressed', as === k); $('go').disabled = busy || !city;
}
const hint = () => pending ? `Loading ${pending}…` : !city ? '' : st.mode !== 'doors' ? 'This picture is inserted as an image.' : as === 'picture' ? (sparse(city) ? `${meta.name} has many single doors that lines cannot show, so it looks best as a picture.` : 'Inserted as one image.') : 'To recolour the map, select the poster and use Selection colors.';
const set = (x, draft) => { Object.assign(st, x); panel(); paint(draft); if (!busy) note(hint()); };
async function choose(id) {
  const me = ++job, m = cities.find(c => c.id === id); city = null; pending = $('city').value = m.name; panel(); note(hint());
  try { const c = await load(id); if (me !== job) return; city = c; meta = m; pending = ''; as = sparse(c) ? 'picture' : 'layers'; set({ city: id, zoom: 1, dx: 0, dy: 0 }); }
  catch { if (me === job) { pending = ''; $('city').value = meta.name; note('The city did not load. Check the connection and choose it again.'); } }
}
const span = () => { const [W, H] = SIZES[st.size]; return meta.w * (W > H ? 1.25 : W / H > .9 ? 1.1 : 1) / st.zoom; }, lim = (v, m) => Math.max(-m, Math.min(m, v));
const move = (dx, dy, draft) => set({ dx: lim(dx, meta.hx), dy: lim(dy, meta.hy) }, draft), zoom = f => { if (city) set({ zoom: Math.max(1, Math.min(8, st.zoom * f)) }); };
for (const [k, z] of Object.entries(STYLES)) { const b = document.createElement('button'); b.title = k; b.setAttribute('aria-label', k); b.dataset.s = k; b.innerHTML = `<svg viewBox="0 0 50 50" preserveAspectRatio="none" aria-hidden="true"><rect width="50" height="50" fill="${z.bg}"/><path d="M0 18 50 8M14 0 22 50" stroke="${z.small}" stroke-width="3"/><path d="M0 46 50 4" stroke="${z.big}" stroke-width="6"/><path d="M0 8C20 10 25 36 50 42" stroke="${z.water}" stroke-width="4" fill="none"/></svg>`; b.onclick = () => set({ style: k }); $('styles').append(b); }
for (const k of SHAPES) $('size').add(new Option(SIZES[k][2], k));
$('mode').onchange = e => set({ mode: e.target.value }); $('size').onchange = e => set({ size: e.target.value }); $('number').value = st.number;
$('number').oninput = e => { const v = e.target.value.replace(/\D/g, ''); e.target.value = v; if (v) set({ number: v }); };
for (const k of ['layers', 'picture']) $('as-' + k).onclick = () => { as = k; set({}); };
$('zi').onclick = () => zoom(1.4); $('zo').onclick = () => zoom(1 / 1.4); $('zr').onclick = () => set({ zoom: 1, dx: 0, dy: 0 });
let drag; cv.onpointerdown = e => { if (!city) return; drag = [e.clientX, e.clientY, st.dx, st.dy]; cv.setPointerCapture(e.pointerId); };
cv.onpointermove = e => { if (!drag || !city) return; const km = span() / cv.clientWidth; move(drag[2] - (e.clientX - drag[0]) * km, drag[3] + (e.clientY - drag[1]) * km, true); };
cv.onpointerup = cv.onpointercancel = () => { if (drag) paint(); drag = null; };
cv.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.08 : 1 / 1.08); }, { passive: false });
cv.onkeydown = e => { const s = city && span() * .08, d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (d && s) { e.preventDefault(); move(st.dx + d[0] * s, st.dy + d[1] * s); } else if (e.key === '+' || e.key === '=') zoom(1.4); else if (e.key === '-') zoom(1 / 1.4); };
combo($('city'), { find: q => findCities(cities, q), pick: choose, shown: () => pending || meta?.name || '', none: q => `No ${q.trim()} yet: the plugin has ${cities.length} cities` });

addEventListener('message', e => { const m = e.data?.pluginMessage; if (!m || !wait) return; const [ok, no] = wait; wait = null; m.type === 'done' ? ok() : no(new Error(m.text)); });
async function poster() {
  if (!city) throw new Error('the city is still loading');
  if (st.mode === 'doors' && as === 'layers') return layers(city, meta, st);
  const [w, h] = SIZES[st.size], c = document.createElement('canvas'); render(c, Math.floor(w * Math.min(2, 4096 / Math.max(w, h))), false);   // Figma takes images up to 4096 pixels
  const b = await new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('The picture could not be made')), 'image/png')); return { kind: 'picture', name: meta.name, w, h, bytes: new Uint8Array(await b.arrayBuffer()) };
}
$('go').onclick = async () => {
  if (busy || !city) return; busy = true; panel(); note('Inserting…'); await new Promise(r => setTimeout(r, 30));   // let the word appear before the work
  try { const p = await poster(); await new Promise((ok, no) => { wait = [ok, no]; parent.postMessage({ pluginMessage: { type: 'insert', poster: p } }, '*'); }); busy = false; note(`${p.name} is in your file. ` + (p.kind === 'layers' ? 'To recolour the map, select the poster and use Selection colors.' : '')); }
  catch (e) { busy = false; note('Not inserted: ' + e.message + '.'); }
  panel();
};
(async () => { try { cities = await (await fetch(FAR + 'cities.json')).json(); meta = cities.find(c => c.id === st.city); $('city').value = meta.name; await choose(st.city); } catch { note('The list of cities did not load. Check the connection and open the plugin again.'); } })();
