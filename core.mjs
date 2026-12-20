// City Posters core: data files in, pictures out. No network except the static files next to the page.
export const COUNTRY = {
  fr: ['France', 'Base Adresse Nationale · Licence Ouverte 2.0'], nl: ['the Netherlands', 'Nationaal Georegister (Kadaster / BAG) · PDM 1.0'], de: ['Germany', 'Survey offices of the German Länder, see credits · CC BY 4.0, dl-de/by-2-0'],
  es: ['Spain', 'Obra derivada de CartoCiudad CC-BY 4.0 scne.es'], it: ['Italy', 'Archivio Nazionale dei Numeri Civici (ANNCSU) · CC BY 4.0'], pt: ['Portugal', 'Fonte: INE, Base Nacional de Moradas'],
  pl: ['Poland', 'Państwowy Rejestr Granic, GUGiK · geoportal.gov.pl'], cz: ['Czechia', '© ČÚZK, 2026 · RÚIAN · CC BY 4.0'], rs: ['Serbia', 'Извор: РГЗ, Адресни регистар, data.gov.rs'],
  be: ['Belgium', 'BeST Address: Digitaal Vlaanderen, SPW, Paradigm'], us: ['the United States', 'US National Address Database, state and county open data, U.S. Census Bureau TIGER/Line'], ca: ['Canada', 'Adapted from Statistics Canada, National Address Register, and Adresses Québec'],
  au: ['Australia', 'G-NAF © Geoscape Australia, Open G-NAF EULA'], nz: ['New Zealand', 'Sourced from LINZ · CC BY 4.0'], br: ['Brazil', 'IBGE, CNEFE 2022'], mx: ['Mexico', 'Fuente: INEGI · Correos de México'] };
export const VIA = ' · via Overture Maps';

// name: background, title, accent, small text; big streets, water, squares, ordinary; glow; gradient for house numbers; title font
const S = (bg, ink, accent, mute, big, water, sq, small, o = {}) => ({ bg, ink, accent, mute, big, water, sq, small, ...o });
const HOT = ['#3a1c8c', '#781eaa', '#d62882', '#ff6e3c', '#ffc83c', '#ffffdc'];
export const STYLES = {
  'Neon': S('#05040d', '#ffffff', '#22d3ff', '#6f6a8f', '#ff3ddb', '#ffcc33', '#33ffcc', '#33bbff', { glow: 1, thin: 1 }),
  'Ember': S('#0b0403', '#ffe6cc', '#ff8a3d', '#80553f', '#ffb347', '#ffe9a8', '#ff5a36', '#c8401c', { glow: 1, ramp: ['#3b0d06', '#7d1a0a', '#c8401c', '#ff7b29', '#ffc15a', '#fff3cf'] }),
  'Aurora': S('#03110f', '#eafff5', '#6effb4', '#4a7a6c', '#8affc1', '#6bd0ff', '#d0a6ff', '#1fa38a', { glow: 1, thin: 1, ramp: ['#0b3b3a', '#136f63', '#22aa7f', '#7be495', '#cff6a8', '#f5ffe0'] }),
  'Ultraviolet': S('#0a0416', '#f5e9ff', '#c77dff', '#6f5a8c', '#ff9ef5', '#7df9ff', '#ffe66d', '#7b2cbf', { glow: 1 }),
  'Midnight gold': S('#0a1128', '#f2d9a0', '#d4af6a', '#6f7a99', '#f2d9a0', '#5f86c9', '#f2d9a0', '#9c8352', { serif: 1, ramp: ['#24365f', '#3f5f97', '#7c8fb0', '#c3ab77', '#e8c97e', '#fff1cc'] }),
  'Noir': S('#0b0b0b', '#f5f5f5', '#bdbdbd', '#6b6b6b', '#ffffff', '#8c8c8c', '#e0e0e0', '#8f8f8f', { ramp: ['#303030', '#505050', '#777777', '#a3a3a3', '#d2d2d2', '#ffffff'] }),
  'Paper': S('#faf7f0', '#1c1b19', '#c8102e', '#9b9488', '#1c1b19', '#0a6fb8', '#c8102e', '#57524a', { ramp: ['#cfc7b6', '#a99d86', '#81745d', '#8c3b32', '#c8102e', '#5a0714'] }),
  'Blueprint': S('#123c7a', '#eaf3ff', '#a9cbff', '#7fa3d8', '#ffffff', '#86b6ff', '#ffffff', '#a9c6ee', { mono: 1, ramp: ['#2a5aa3', '#4c7cc2', '#79a5df', '#a8caf2', '#d6e8fc', '#ffffff'] }),
  'Terracotta': S('#f6e7d8', '#6b2d1a', '#c65d3b', '#b08d78', '#a63f1f', '#3f7c85', '#d98e4a', '#cf8264', { serif: 1, ramp: ['#e7c3a6', '#dda07c', '#cf7c55', '#b5542f', '#8a3419', '#4d1a0c'] }),
  'Sakura': S('#fff3f5', '#5a2a3c', '#e2688c', '#c39aa8', '#d94f7c', '#6aa5c9', '#f2a1b8', '#eaa0b6', { serif: 1, ramp: ['#f9d3dc', '#f4b1c2', '#ea86a2', '#d95a82', '#a93862', '#5f1b38'] }),
  'Forest': S('#0f1f17', '#eaf2df', '#a7c957', '#5f7a66', '#d9e8a8', '#6fb7c9', '#f2c14e', '#5d8f5a', { ramp: ['#1f4030', '#2f6145', '#4d8a55', '#86b35c', '#c5d977', '#f7f3c0'] }),
  'Ocean': S('#eaf4f4', '#073b4c', '#118ab2', '#8fb0b5', '#073b4c', '#06a5c0', '#ef8354', '#3d8ea3', { ramp: ['#bfe0e2', '#86c5cc', '#4ba6b5', '#1c7f99', '#0b5673', '#062f42'] }),
  'Sunset': S('#2b1233', '#ffe9d6', '#ff9e7a', '#8d6a8f', '#ffd27a', '#8ab6ff', '#ff6f91', '#e0607e', { ramp: ['#5b2a6b', '#93357a', '#cf4a7b', '#f77b6b', '#ffb36b', '#ffe9a6'] }),
  'Copper': S('#10201f', '#f3c9a5', '#4fb3a1', '#5c7773', '#e08e5b', '#4fb3a1', '#f3c9a5', '#9a6244', { serif: 1, ramp: ['#1d4a47', '#2f7a72', '#4fb3a1', '#c08457', '#e8a876', '#ffe2c4'] }),
  'Mint': S('#e9f7ef', '#14453d', '#2a9d8f', '#93b8ac', '#14453d', '#4a90d9', '#e9c46a', '#63b09f', { ramp: ['#c6e8d8', '#93d1ba', '#5cb39c', '#2e8f80', '#17665d', '#0b3a36'] }),
  'Bauhaus': S('#f2ead3', '#1d1d1b', '#d62b20', '#a39a80', '#d62b20', '#1d4e9e', '#f0b400', '#1d1d1b', { ramp: ['#1d4e9e', '#3f7fc4', '#f0b400', '#f08a1c', '#d62b20', '#1d1d1b'] }),
  'Matrix': S('#020a04', '#c8ffd4', '#39ff14', '#2f6b3b', '#b6ff9e', '#39d6ff', '#eaffea', '#15a03a', { glow: 1, mono: 1, ramp: ['#06351a', '#0b5c28', '#15a03a', '#39d353', '#8ef58a', '#eaffea'] }),
  'Ink wash': S('#f4f1ea', '#22201d', '#8c1c13', '#a49c90', '#22201d', '#7a8b99', '#8c1c13', '#8b857c', { serif: 1, thin: 1, ramp: ['#d9d3c7', '#b5aea1', '#8b857c', '#5f5a53', '#34312d', '#8c1c13'] }),
  'Candy': S('#fff9fb', '#3d2c5e', '#ff5d8f', '#b8a9cc', '#ff5d8f', '#4cc9f0', '#ffbe0b', '#a78bfa', { ramp: ['#4cc9f0', '#7aa7f7', '#a78bfa', '#ff5d8f', '#ff8f5a', '#ffbe0b'] }),
  'Mono blue': S('#f5f9ff', '#0b2c6b', '#2f6fed', '#9ab0d4', '#0b2c6b', '#6ea8ff', '#2f6fed', '#4d78c4', { ramp: ['#d3e2fb', '#a5c3f5', '#6f9cec', '#3d72d8', '#1c4aa6', '#081f4d'] }) };

// Contrast floors: text of every style reads (4.5), and on light paper ordinary streets and low house numbers do not fade away.
const rgb3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), lum = h => { const [r, v, b] = rgb3(h).map(c => (c /= 255) <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * v + .0722 * b; };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const firm = (c, z, min) => { const p = rgb3(c), q = rgb3(z.ink); let h = c; for (let t = .04; t <= 1 && contrast(h, z.bg) < min; t += .04) h = '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); return h; };
for (const z of Object.values(STYLES)) {
  z.mute = firm(z.mute, z, 4.5); z.accent = firm(z.accent, z, 4.5);
  if (lum(z.bg) > .5) { z.small = firm(z.small, z, 3); z.water = firm(z.water, z, 3); z.ramp = z.ramp.map((c, i) => firm(c, z, [2.7, 3.1, 3.5, 0, 0, 0][i])); }
}

export async function unpack(url, fetcher = fetch) {
  const r = await fetcher(url); if (!r.ok) throw new Error(url + ': ' + r.status);
  const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const h = new DataView(b).getUint32(0, true);
  return { head: JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, h))), buf: b, at: 4 + h };
}
const sum = (d, T) => { const o = new T(d.length); let s = 0; for (let i = 0; i < d.length; i++) { s += d[i]; o[i] = s; } return o; };
const pad = n => n + (-n & 3);
// city file: x, y in half metres from the centre, house number, street; stored as differences
export function readCity({ head, buf, at }) {
  const n = head.n, a = k => new Int16Array(buf, at + k * pad(n * 2), n);
  const x = sum(a(0), Int16Array), y = sum(a(1), Int16Array), num = sum(a(2), Uint16Array), s = sum(new Uint8Array(buf, at + 3 * pad(n * 2), n), Int32Array);
  const c = { n, x, y, num, s, names: head.names }; c.kind = c.names.map(kind); c.lines = chains(c); const used = new Uint8Array(n); for (const q of c.lines) for (const i of q) used[i] = 1; c.loose = []; for (let i = 0; i < n; i++) if (!used[i]) c.loose.push(i); return c;
}
const BIG = /^(boulevard|bd|avenue|av|avinguda|avenida|corso|viale|aleja|aleje|al|gran via|paseo|passeig|булевар|calzada|via appia|cours)\b|(allee|damm|avenue|boulevard|laan|třída|broadway|parkway|chaussee|steenweg|highway|булевар)$/i;
const WATER = /^(quai|lungo|nabrzeże|nábřeží|кеј|moll|cais|ribeira|muelle|malecón|wybrzeże|avenida beira)|(gracht|kade|singel|kaai|ufer|nábřeží|embankment|esplanade|quay|кеј|wharf)/i;
const SQUARE = /^(place|plaça|plaza|piazza|praça|largo|plac|náměstí|трг|square|villa|cité|passage|rynek)\b|(platz|plein|náměstí|square|markt| трг)$/i;
export const kind = t => WATER.test(t) ? 'water' : BIG.test(t) ? 'big' : SQUARE.test(t) ? 'sq' : 'small';
// a street is drawn by joining its doors in number order, odd and even side apart; a gap over 170 m breaks the line
export function chains(c, gap = 340) {
  const L = []; let i = 0;
  while (i < c.n) {
    let j = i; const s = c.s[i], side = [[], []];
    while (j < c.n && c.s[j] === s) { side[c.num[j] & 1].push(j); j++; }
    for (const q of side) { let u = []; for (const a of q) { if (u.length) { const b = u[u.length - 1]; if (Math.hypot(c.x[a] - c.x[b], c.y[a] - c.y[b]) > gap) { if (u.length > 1) L.push(u); u = []; } } u.push(a); } if (u.length > 1) L.push(u); }
    i = j;
  }
  return L.filter(u => !saw(c, u));
}
// doors around a courtyard zigzag; such a chain is not a street line
function saw(c, u) { let b = 0, n = 0; for (let i = 1; i < u.length - 1; i++) { const ax = c.x[u[i]] - c.x[u[i - 1]], ay = c.y[u[i]] - c.y[u[i - 1]], bx = c.x[u[i + 1]] - c.x[u[i]], by = c.y[u[i + 1]] - c.y[u[i]], A = Math.hypot(ax, ay), B = Math.hypot(bx, by); if (A < 4 || B < 4) continue; n++; if ((ax * bx + ay * by) / (A * B) < .3) b++; } return n > 2 && b / n > .4; }
const CYR = Object.fromEntries('а:a б:b в:v г:g д:d е:e ё:e ж:zh з:z и:i й:i к:k л:l м:m н:n о:o п:p р:r с:s т:t у:u ф:f х:h ц:c ч:ch ш:sh щ:sh ъ: ы:y ь: э:e ю:yu я:ya ђ:dj ј:j љ:lj њ:nj ћ:c џ:dz'.split(' ').map(x => x.split(':')));
export const fold = s => s.toLowerCase().replace(/[а-џ]/g, c => CYR[c] ?? c).replace(/ß/g, 'ss').replace(/ł/g, 'l').replace(/ø/g, 'o').replace(/đ/g, 'dj').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
// Slavic streets carry the name in the genitive (Maria -> ulica Marii) or as an adjective (Karel -> Karlova)
export function forms(cc, w) {
  const o = [w], cut = n => w.slice(0, -n), put = (...x) => o.push(...x);
  if (cc === 'pl') { if (/(i|j|k|g|l)a$/.test(w)) put(cut(1) + 'i', cut(1) + 'y'); else if (/a$/.test(w)) put(cut(1) + 'y'); else if (/i$/.test(w)) put(w + 'ego'); else if (/y$/.test(w)) put(cut(1) + 'ego'); else if (/ek$/.test(w)) put(cut(2) + 'ka', cut(2) + 'ego'); else if (/el$/.test(w)) put(cut(2) + 'la', w + 'a'); else put(w + 'a'); }
  if (cc === 'cz') { if (/a$/.test(w)) put(cut(1) + 'y', cut(1) + 'ina'); else if (/ie$/.test(w)) put(cut(1)); else if (/e[lk]$/.test(w)) { const t = cut(2) + w.slice(-1); put(t + 'a', t + 'ova', w + 'a', w + 'ova'); } else put(w + 'a', w + 'ova', w + 'e'); }
  if (cc === 'rs') { if (/a$/.test(w)) put(cut(1) + 'e', cut(1) + 'ina'); else if (/e$/.test(w)) put(cut(1) + 'a'); else put(w + 'a', w + 'ova'); }
  if (HIS.test(w) && ['pl', 'cz', 'rs'].includes(cc)) o.shift();
  return [...new Set(o)];
}
/** The finds that write a name: A to Z only, ten letters at most; a letter met again takes its next find, so OLIVIA has two different I. */
export function spell(name, letters) { const seen = {}; return [...fold(name).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 10)].map(k => { const l = letters[k] || [], i = seen[k] = (seen[k] ?? -1) + 1; return { k, f: l.length ? l[i % l.length] : null }; }); }
// these women's names read exactly like the genitive of a man's one: ulica Jana is the street of Jan
const HIS = /^(jan|jozef|stanislaw|bronislaw|wladyslaw|jovan|ivan|stefan|milan|stanislav|aleksandr)a$/;
export function findName(shard, cc, w) {
  const h = forms(cc, w).map(f => readName(shard, f)).filter(Boolean); if (h.length < 2) return h[0] || null;
  const j = k => { const r = new Uint16Array(h.reduce((s, x) => s + x[k].length, 0)); let p = 0; for (const x of h) { r.set(x[k], p); p += x[k].length; } return r; };
  return { count: h.reduce((s, x) => s + x.count, 0), x: j('x'), y: j('y') };
}
export function readName({ head, buf, at }, word) {
  let off = 0, total = 0, hit = null; for (const w in head) { if (w === word) hit = [off, ...head[w]]; off += head[w][1]; total += head[w][1]; }
  if (!hit) return null; const [o, n, m] = hit;
  return { count: n, x: new Uint16Array(buf, at, total).subarray(o, o + m), y: new Uint16Array(buf, at + pad(total * 2), total).subarray(o, o + m) };
}

// the address of the page holds the whole picture
export const DEFAULT = { mode: 'doors', city: 'paris', city2: 'new-york', country: 'fr', name: 'Marie', number: '42', style: 'Neon', zoom: 1, dx: 0, dy: 0, title: '', sub: '', size: 'poster', quiz: 0 };
// a link names only what its picture uses: a name left over from another picture would travel with it unseen
const USES = { doors: ['city', 'zoom', 'dx', 'dy', 'quiz'], numbers: ['city', 'zoom', 'dx', 'dy', 'quiz'], number: ['city', 'number', 'zoom', 'dx', 'dy', 'quiz'], name: ['country', 'name'], two: ['city', 'city2', 'quiz'], words: ['city', 'zoom', 'dx', 'dy'], letters: ['name'] };
const ALL = ['mode', 'style', 'title', 'sub', 'size'];
export const encode = s => new URLSearchParams(Object.entries(s).filter(([k, v]) => (ALL.includes(k) || (USES[s.mode] || []).includes(k)) && String(v) !== String(DEFAULT[k]))).toString();
export function decode(h) {
  const s = { ...DEFAULT }; for (const [k, v] of new URLSearchParams(h.replace(/^#/, ''))) if (k in s) s[k] = typeof s[k] === 'number' ? (Number.isFinite(+v) ? +v : s[k]) : v.slice(0, 60);
  if (!['doors', 'numbers', 'name', 'number', 'two', 'words', 'letters'].includes(s.mode)) s.mode = DEFAULT.mode; if (!STYLES[s.style]) s.style = DEFAULT.style; if (!SIZES[s.size]) s.size = DEFAULT.size; s.zoom = Math.min(8, Math.max(.5, s.zoom)); s.quiz = s.quiz ? 1 : 0; return s;
}
export const SIZES = { poster: [1800, 2400, 'Poster 3:4'], square: [2000, 2000, 'Square'], story: [1350, 2400, 'Phone 9:16'], wide: [2880, 1800, 'Desktop 16:10'],
  feed: [1080, 1350, 'Social feed 4:5'], pin: [1000, 1500, 'Pinterest 2:3'], card: [1200, 630, 'Link preview'] };
// feed, pin and card are seen on a phone, 390 points wide: their words are measured in those points. The card keeps its words beside the map.
const SOCIAL = ['feed', 'pin', 'card'], PANEL = .39;
/** How many widths of a plain poster's map the whole picture spans. */
export const spread = size => { const [w, h] = SIZES[size], m = size === 'card' ? w * (1 - PANEL) : w; return (m > h ? 1.25 : m / h > .9 ? 1.1 : 1) * w / m; };

const HN = '"Helvetica Neue",Helvetica,Arial,sans-serif', SERIF = 'Didot,"Bodoni 72",Georgia,serif', MONO = 'Menlo,Consolas,monospace';
const rgba = (h, a) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${a})`;
const num = n => n.toLocaleString('en-US');
const SCALES = [[0, 30, 90, 200, 350, 600], [0, 300, 900, 2000, 4000, 8000]];  // the second is for cities that count by blocks
// the picture itself must name its source; where a whole country has no single one, the city does
const SOURCE = { berlin: 'Geoportal Berlin · dl-de/zero-2-0', hamburg: 'LGV Hamburg · dl-de/by-2-0', koeln: 'Geobasis NRW · dl-de/zero-2-0', frankfurt: 'HLBG Hessen · dl-de/by-2-0', muenchen: 'Bayerische Vermessungsverwaltung – www.geodaten.bayern.de · CC BY 4.0' };
// A riddle must not name the city in its source line. Berlin's licence asks for no name; Hamburg's does, and the office is called Hamburg: no riddle there.
const source = (m, quiz) => quiz && m.id === 'berlin' ? 'Survey office of a German Land · dl-de/zero-2-0' : SOURCE[m.id] || COUNTRY[m.cc][1];
export const riddle = (st, a, b) => !!st.quiz && st.mode !== 'name' && st.mode !== 'words' && st.mode !== 'letters' && a?.id !== 'hamburg' && (st.mode !== 'two' || b?.id !== 'hamburg');
export const credit = (st, a, b, used) => { if (used) return [...new Set(used.map(m => source(m)))].join(' · ') + VIA; const q = riddle(st, a, b), x = st.mode === 'name' ? COUNTRY[st.country][1] : source(a, q), y = st.mode === 'two' && b ? source(b, q) : x; return (x === y ? x : x + ' · ' + y) + VIA; };
const dark = h => parseInt(h.slice(1, 3), 16) * .3 + parseInt(h.slice(3, 5), 16) * .59 + parseInt(h.slice(5, 7), 16) * .11 < 110;

// a soft round light, drawn once and stamped many times
function spot(R, stops) { const n = Math.ceil(R * 2), c = new OffscreenCanvas(n, n), g = c.getContext('2d'), q = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); for (const [a, b] of stops) q.addColorStop(a, b); g.fillStyle = q; g.fillRect(0, 0, n, n); return c; }


/** Draws one picture. d: {city, city2, map, hits}; W×H in pixels. Returns the number the caption speaks of. */
export function draw(g, W, H, st, d, draft = false) {   // draft: a quick frame while the picture is being dragged
  const z = STYLES[st.style], ramp = z.ramp || HOT, font = z.serif ? SERIF : z.mono ? MONO : HN, soc = SOCIAL.includes(st.size), card = st.size === 'card', quiz = riddle(st, d.meta, d.meta2);
  const full = W, e = W / 390, left = card ? W * PANEL : 0, cw = card ? left - 14 * e : W * .92, legend = st.mode === 'numbers' && !st.sub; W -= left;
  const fit = (t, px, max, w = 400) => { g.font = `${w} ${px}px ${HN}`; const out = ['']; for (const x of t.split(' ')) { const n = out.at(-1) ? out.at(-1) + ' ' + x : x; if (out.at(-1) && g.measureText(n).width > max) out.push(x); else out[out.length - 1] = n; } return out; };
  const used = d.picks && d.picks.filter(x => x.f).map(x => d.all[x.f.city]), srcs = soc ? fit(credit(st, d.meta, d.meta2, used), 8.5 * e, cw) : [], low = (8 + srcs.length * 10.5 + (card ? 33 : 19)) * e;   // low: the height of the maker's line and the sources
  const u = (card ? Math.min(W, H) : Math.min(W, H * .75)) / 1800, wide = W > H, foot = card ? H : soc ? H - low - (st.mode === 'name' ? 78 : legend ? 92 : 68) * e : H - (wide ? 375 : 405) * u;   // the picture lives above `foot`
  g.save(); g.globalCompositeOperation = 'source-over'; g.fillStyle = z.bg; g.fillRect(0, 0, full, H); g.lineCap = g.lineJoin = 'round';
  g.save(); if (card) { g.beginPath(); g.rect(left, 0, W, H); g.clip(); g.translate(left, 0); }
  const say = (t, x, y, px, col, o = {}) => { let s = px * u; const f = () => `${o.it ? 'italic ' : ''}${o.w || 400} ${s}px ${o.f || font}`; g.letterSpacing = (o.ls || 0) * u + 'px'; g.font = f(); const w = g.measureText(t).width, max = o.max || W * .9; if (w > max) { s *= max / w; g.letterSpacing = (o.ls || 0) * u * max / w + 'px'; g.font = f(); } g.fillStyle = col; g.textAlign = 'center'; g.fillText(t, x + (o.ls || 0) * u / 2, y); g.letterSpacing = '0px'; };
  const fade = (a, b) => { a = Math.round(a); b = Math.round(b); const r = g.createLinearGradient(0, a, 0, b); r.addColorStop(0, rgba(z.bg, 0)); r.addColorStop(1, rgba(z.bg, 1)); g.fillStyle = r; g.fillRect(0, a, W, b - a); g.fillStyle = z.bg; g.fillRect(0, b, W, H - b); };
  const cy = foot / 2 + (card ? 0 : 30 * u), view = (c, km, ox = W / 2, oy = cy, w = W, dx = st.dx, dy = st.dy) => { const k = w / (km * 2000) * st.zoom; return { X: i => ox + (c.x[i] - dx * 2000) * k, Y: i => oy - (c.y[i] - dy * 2000) * k, k }; };
  // A command of its own for every street is 100 000 commands for Paris, and Firefox on a phone needed two minutes for them. Streets go in batches;
  // neighbours in the list (two sides of one street) fall into different ones, so that their light still adds up where they touch.
  const strokes = (c, p, L) => { const n = Math.max(Math.ceil(L.length / 400), Math.min(24, L.length)); for (let k = 0; k < n; k++) { g.beginPath(); for (let m = k; m < L.length; m += n) { const q = L[m]; g.moveTo(p.X(q[0]), p.Y(q[0])); for (let j = 1; j < q.length; j++) g.lineTo(p.X(q[j]), p.Y(q[j])); } g.stroke(); } };
  const inside = (p, q, x0, y0, x1, y1) => { const a = p.X(q[0]), b = p.Y(q[0]), e = q[q.length - 1], c = p.X(e), f = p.Y(e), m = 400 * u; return !(Math.max(a, c) < x0 - m || Math.min(a, c) > x1 + m || Math.max(b, f) < y0 - m || Math.min(b, f) > y1 + m); };
  const streets = (c, p, box, only) => {
    const t = Math.min(2.2, Math.max(.8, p.k * 18)) * u * (z.thin ? .9 : z.glow ? 1 : 1.35), L = { small: [], sq: [], big: [], water: [] }; for (const q of c.lines) if (inside(p, q, ...box)) L[c.kind[c.s[q[0]]]].push(q);
    const pass = z.glow && !only && !draft ? [[7.5, .04], [3.3, .08], [1, .8]] : [[1, 1]]; if (pass.length > 1) g.globalCompositeOperation = 'lighter';
    g.fillStyle = rgba(only || z.small, z.glow ? .7 : 1); if (!draft) { let n = 0; g.beginPath(); for (const i of c.loose) { const a = p.X(i), b = p.Y(i); if (a > box[0] && a < box[2] && b > box[1] && b < box[3] + 90 * u) { g.rect(a - t * .8, b - t * .8, t * 1.6, t * 1.6); if (++n % 2000 === 0) { g.fill(); g.beginPath(); } } } g.fill(); }
    for (const [w, a] of pass) for (const kd of ['small', 'sq', 'big', 'water']) { const col = only || z[kd], b = kd === 'big' || kd === 'water'; g.strokeStyle = rgba(col, Math.min(1, b ? a * 1.4 : a * (z.glow ? .85 : 1))); g.lineWidth = t * 2 * w * (b ? 1.5 : .82) * (only && !b ? .85 : 1); strokes(c, p, L[kd]); }
    if (pass.length > 1) { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = t * .9; strokes(c, p, [...L.big, ...L.water]); g.globalCompositeOperation = 'source-over'; } };
  // the words of feed, pin and card, from the bottom up; sizes in points of a phone screen
  const words = () => {
    const cx = card ? left / 2 : W / 2, P = v => v * e / u, it = st.mode === 'name' || st.mode === 'two' || z.serif, o = it ? { it: 1, f: SERIF } : { w: z.thin ? 300 : 700, ls: P(z.thin ? 3 : 1) }; o.max = cw;
    const line = (t, y, px, col, q = {}) => say(t, cx, y, P(px), col, { f: HN, max: cw, ...q });
    srcs.forEach((t, i) => line(t, H - (8 + (srcs.length - 1 - i) * 10.5) * e, 8.5, z.mute));
    const y = H - (8 + srcs.length * 10.5 + 5) * e;
    if (card) { line('Made with GridPin', y - 13 * e, 11, z.ink, { w: 600 }); line('gridpin.dev', y, 11, z.accent); }
    else { g.textAlign = 'left'; const f = w => { g.font = `${w} ${11 * e}px ${HN}`; }; f(600); const a = g.measureText('Made with GridPin').width; f(400); const b = g.measureText('gridpin.dev').width, x = cx - (a + b + 5 * e) / 2; g.fillStyle = z.accent; g.fillText('gridpin.dev', x + a + 5 * e, y); f(600); g.fillStyle = z.ink; g.fillText('Made with GridPin', x, y); }
    let t = st.title || cap.title, rows = [it ? t : t.toUpperCase()]; const top = st.mode === 'name' ? 54 : it ? 42 : card ? 30 : 38;
    const size = q => { g.font = `${o.it ? 'italic ' : ''}${o.w || 400} 100px ${o.f || font}`; return Math.min(top, 100 * cw / e / Math.max(...q.map(x => g.measureText(x).width * (1 + (o.ls ? .06 : 0))))); };
    if (card) { const p = rows[0].split(' '); let best = size(rows) * 1.25; for (let i = 1; i < p.length; i++) { const q = [p.slice(0, i).join(' '), p.slice(i).join(' ')], v = size(q); if (v > best) { best = v; rows = q; } } }
    const px = size(rows), subs = card ? fit(st.sub || cap.sub, 12 * e, cw) : [st.sub || cap.sub], tall = rows.length * px + subs.length * 15 + (legend ? 26 : 6) + (it ? 6 : 0);
    let Y = card ? Math.max(10 * e, (H - low - tall * e) / 2) : H - low - (tall + 6) * e;
    if (z.glow) { g.shadowColor = z.big; g.shadowBlur = 9 * e; } for (const q of rows) { Y += px * e * (card ? 1 : .95); say(q, cx, Y - px * e * .1, P(px), z.ink, o); } g.shadowBlur = 0; g.shadowColor = 'transparent'; if (it) Y += 6 * e;   // room for the tails of g and y
    if (legend) { const w = Math.min(cw, 270 * e) - 12 * e, x = cx - w / 2, r = g.createLinearGradient(x, 0, x + w, 0); ramp.forEach((c, i) => r.addColorStop(i / 5, c)); g.fillStyle = r; g.fillRect(x, Y + 5 * e, w, 3 * e); stops.forEach((v, i) => say(i === 5 ? v + '+' : v || 1, x + w * i / 5, Y + 18 * e, P(8.5), z.mute, { f: HN })); Y += 20 * e; }
    subs.forEach(q => { Y += 15 * e; line(q, Y, 12, legend ? z.ink : z.accent, { f: z.mono ? MONO : HN }); });
  };
  const C = d.city, M = d.meta, cap = { title: '', sub: '' }; let count = 0, stops = SCALES[0];
  const km = M ? M.w * (wide ? 1.25 : W / H > .9 ? 1.1 : 1) : 1;

  if (st.mode === 'doors' || st.mode === 'numbers' || st.mode === 'number') {
    const p = view(C, km), vis = []; for (let i = 0; i < C.n; i++) { const a = p.X(i), b = p.Y(i); if (a >= 0 && b >= 0 && a < W && b < foot) vis.push(i); }
    if (st.mode === 'doors') { streets(C, p, [0, 0, W, foot]); count = vis.length; cap.sub = num(count) + ' DOORS'; }
    if (st.mode === 'numbers' && draft) { stops = SCALES[+(C.num[vis[vis.length >> 1]] > 500)]; for (let j = 0; j < 5; j++) { g.fillStyle = ramp[j + (dark(z.bg) ? 1 : 0)]; for (let q = 0; q < vis.length; q += 3) { const i = vis[q], v = C.num[i]; if (v >= stops[j] && (v < stops[j + 1] || j === 4)) g.fillRect(p.X(i) - u, p.Y(i) - u, 2.6 * u, 2.6 * u); } } }
    else if (st.mode === 'numbers') {
      vis.sort((a, b) => C.num[a] - C.num[b]); stops = SCALES[+(C.num[vis[vis.length >> 1]] > 500)]; const r = Math.max(1.25, Math.min(3.4, p.k * 24)) * u, bins = new Map();
      for (const i of vis) { const v = C.num[i]; let j = 1; while (j < 5 && v > stops[j]) j++; const f = Math.min(1, (v - stops[j - 1]) / (stops[j] - stops[j - 1])), key = (j - 1) * 8 + Math.round(f * 8); (bins.get(key) || bins.set(key, []).get(key)).push(i); }
      const mix = key => { const j = Math.min(4, Math.floor(key / 8)), f = key / 8 - j, A = ramp[j], B = ramp[j + 1]; return '#' + [1, 3, 5].map(o => Math.round(parseInt(A.slice(o, o + 2), 16) * (1 - f) + parseInt(B.slice(o, o + 2), 16) * f).toString(16).padStart(2, '0')).join(''); };
      const dots = (R, al) => { for (const [key, q] of [...bins].sort((a, b) => a[0] - b[0])) { g.fillStyle = rgba(mix(key), al); for (let o = 0; o < q.length; o += 3000) { g.beginPath(); for (const i of q.slice(o, o + 3000)) { const a = p.X(i), b = p.Y(i); g.moveTo(a + R, b); g.arc(a, b, R, 0, 7); } g.fill(); } } };  // one path of 180 000 arcs kills the canvas
      if (dark(z.bg)) { g.globalCompositeOperation = 'lighter'; dots(r * 3, .16); g.globalCompositeOperation = 'source-over'; } dots(r, 1);
    }
    if (st.mode === 'number') {
      const want = parseInt(st.number, 10) || 0; g.fillStyle = rgba(z.mute, .55); const r = Math.max(.7, Math.min(1.6, p.k * 10)) * u; for (let q = 0; q < vis.length; q += draft ? 4 : 1) g.fillRect(p.X(vis[q]) - r / 2, p.Y(vis[q]) - r / 2, r, r);
      const R = Math.max(4.5, Math.min(13, p.k * 55)) * u, hit = vis.filter(i => C.num[i] === want && p.Y(i) < foot); count = hit.length; if (dark(z.bg)) g.globalCompositeOperation = 'lighter';
      const dot = spot(R * 3.4, [[0, rgba(z.accent, .75)], [.3, rgba(z.accent, .25)], [1, rgba(z.accent, 0)]]); for (const i of hit) g.drawImage(dot, p.X(i) - R * 3.4, p.Y(i) - R * 3.4, R * 6.8, R * 6.8);
      g.globalCompositeOperation = 'source-over'; g.fillStyle = dark(z.bg) ? '#ffffff' : z.accent; g.beginPath(); for (const i of hit) { const a = p.X(i), b = p.Y(i); g.moveTo(a + R * .45, b); g.arc(a, b, R * .45, 0, 7); } g.fill();
      cap.title = String(want); cap.sub = `${num(count)} ${count === 1 ? 'door' : 'doors'} in ${quiz ? 'this city' : M.name}`;
    }
    if (st.mode === 'numbers') cap.sub = 'every dot is a door, its colour is the house number';
    if (!card) fade(foot - 330 * u, foot - 10 * u); cap.title ||= quiz ? 'Which city?' : M.name;
  }
  // the city written with the names of its streets, no lines: each name follows its street, the longest first, and a name never lies on another
  if (st.mode === 'words') {
    const p = view(C, km), cell = 8 * u, gw = Math.ceil(W / cell) + 2, occ = new Uint8Array(gw * (Math.ceil(foot / cell) + 2)), L = [], per = new Map(), hand = z.serif ? SERIF : z.mono ? MONO : HN;
    for (const q of C.lines) { if (!inside(p, q, 0, 0, W, foot)) continue; let s = 0; for (let j = 1; j < q.length; j++) s += Math.hypot(p.X(q[j]) - p.X(q[j - 1]), p.Y(q[j]) - p.Y(q[j - 1])); if (s > 50 * u) L.push([s, q]); }
    L.sort((a, b) => b[0] - a[0]); if (draft) L.length = Math.min(L.length, 250);
    const named = new Set(); g.textBaseline = 'middle';
    for (let [T, q] of L) {
      const sn = C.s[q[0]], k = C.kind[sn]; if ((per.get(sn) || 0) >= 3) continue;
      // doors stand left and right of the axis: the line of a side zigzags, and letters on it pile up. Resample, smooth, and give up on a street that still turns back.
      let P = q.map(i => [p.X(i), p.Y(i)]), R = [P[0]], left = 0; const st8 = 6 * u;
      for (let j = 1; j < P.length; j++) { const a = R.at(-1), b = P[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l + left < st8) { left += l; continue; } R.push(b); left = 0; }
      if (R.length < 3) R = [P[0], P.at(-1)]; for (let pass = 0; pass < 4; pass++) R = R.map((v, j) => j === 0 || j === R.length - 1 ? v : [(R[j - 1][0] + 2 * v[0] + R[j + 1][0]) / 4, (R[j - 1][1] + 2 * v[1] + R[j + 1][1]) / 4]);
      P = R; if (P.at(-1)[0] < P[0][0]) P.reverse();
      let turn = 0; for (let j = 2; j < P.length; j++) { let d = Math.atan2(P[j][1] - P[j - 1][1], P[j][0] - P[j - 1][0]) - Math.atan2(P[j - 1][1] - P[j - 2][1], P[j - 1][0] - P[j - 2][0]); d = Math.abs(((d + 3 * Math.PI) % (2 * Math.PI)) - Math.PI); turn += d; }
      if (turn > 3 + T / (200 * u)) continue;
      const D = [0]; for (let j = 1; j < P.length; j++) D.push(D[j - 1] + Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1])); T = D.at(-1);
      const at = s => { let j = 1; while (j < D.length - 1 && D[j] < s) j++; const a = P[j - 1], b = P[j], f = (s - D[j - 1]) / (D[j] - D[j - 1] || 1); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
      const name = C.names[sn].toUpperCase(), big = k === 'big' || k === 'water'; let fs = Math.min(big ? 52 : 38, Math.max(15, T * .055)) * u;
      g.font = `700 ${fs}px ${hand}`; g.letterSpacing = fs * .08 + 'px'; let w = g.measureText(name).width; const gap = fs * 1.6;
      if (w > T) { fs = Math.max(13 * u, fs * T / w); g.font = `700 ${fs}px ${hand}`; g.letterSpacing = fs * .08 + 'px'; w = g.measureText(name).width; }
      // a short street keeps the start of its name, a long one repeats it: the city is a texture of words, as on the draft
      const n = Math.max(1, Math.floor((T + gap) / (w + gap))), s0 = w > T ? 0 : (T - n * w - (n - 1) * gap) / 2;
      // cells under the words: if most are taken, the street is already written (its other side, a neighbour)
      const mine = []; for (let s = s0; s <= T - s0; s += cell * .7) { const [x, y] = at(s); if (x < 0 || y < 0 || x >= W || y >= foot) continue; const c = (y / cell | 0) * gw + (x / cell | 0); if (!mine.includes(c)) mine.push(c); }
      if (!mine.length || mine.filter(c => occ[c]).length > mine.length * .3) continue;
      for (const c of mine) for (const o of [0, 1, -1, gw, -gw]) if (c + o >= 0) occ[c + o] = 1;
      per.set(sn, (per.get(sn) || 0) + 1); named.add(sn);
      g.fillStyle = k === 'water' ? z.water : k === 'big' ? z.big : k === 'sq' ? z.sq : z.ink; g.globalAlpha = big || fs > 16 * u ? 1 : .85; g.textAlign = 'left';
      for (let r = 0; r < n; r++) { let s = s0 + r * (w + gap); for (const ch of name) { if (s > T) break; const cw2 = g.measureText(ch).width + fs * .08, [x, y, a] = at(s + cw2 / 2); g.save(); g.translate(x, y); g.rotate(a); g.fillText(ch, -cw2 / 2, 0); g.restore(); s += cw2; } }
    }
    g.globalAlpha = 1; g.letterSpacing = '0px'; g.textBaseline = 'alphabetic'; count = named.size;
    if (!card) fade(foot - 330 * u, foot - 10 * u); cap.title = M.name; cap.sub = 'written with the names of its streets';
  }
  // a name written by real places: each letter is a piece of one street, or two streets that meet, with the streets around it drawn thin
  if (st.mode === 'letters') {
    const P = d.picks, n = P.length, top = 70 * u, bw = W * .92, bh = foot - top - 40 * u, gap = 18 * u, lab = 62 * u; let cols = 1, side = 0;
    for (let c = 1; c <= Math.max(1, n); c++) { const r = Math.ceil(n / c), s = Math.min((bw - gap * (c - 1)) / c, (bh - gap * (r - 1)) / r - lab); if (s > side) { side = s; cols = c; } }
    const rows = Math.ceil(n / cols), x0 = (W - cols * side - (cols - 1) * gap) / 2, y0 = top + (bh - rows * (side + lab) - (rows - 1) * gap) / 2, light = !dark(z.bg);
    const ink = [z.big, z.water, z.accent, z.sq, ...(z.ramp || HOT).slice(2)].filter((c, i, a) => a.indexOf(c) === i && contrast(c, z.bg) > 1.6);
    P.forEach(({ k, f }, i) => {
      const r = i / cols | 0, c = i % cols, inRow = Math.min(cols, n - r * cols), x = x0 + c * (side + gap) + (cols - inRow) * (side + gap) / 2, y = y0 + r * (side + lab + gap), K = side / 1000;
      g.save(); g.beginPath(); g.roundRect(x, y, side, side + lab, 14 * u); g.fillStyle = rgba(light ? '#ffffff' : z.ink, light ? .7 : .05); g.fill(); g.beginPath(); g.rect(x, y, side, side); g.clip();
      if (f) {
        const path = a => { g.beginPath(); for (let j = 0; j < a.length; j += 2) j ? g.lineTo(x + a[j] * K, y + a[j + 1] * K) : g.moveTo(x + a[j] * K, y + a[j + 1] * K); };
        g.strokeStyle = rgba(z.mute, light ? .35 : .45); g.lineWidth = 2.2 * u; for (const a of f.around) { path(a); g.stroke(); }
        g.strokeStyle = ink[i % ink.length]; g.lineWidth = side * .045; if (z.glow) { g.shadowColor = g.strokeStyle; g.shadowBlur = side * .05; } for (const a of f.strokes) { path(a); g.stroke(); } g.shadowBlur = 0;
      } else say(k, x + side / 2, y + side * .72, side * .6 / u, rgba(z.mute, .6), { w: 700 });
      g.restore();
      const t = f ? f.streets.join(' × ') : 'no street writes it yet', m = f && d.all[f.city]; say(t, x + side / 2, y + side + 28 * u, 25, z.ink, { f: HN, w: 600, max: side * .94 }); if (m) say(m.name + (f.turn ? `, map turned ${Math.abs(f.turn)}°` : ''), x + side / 2, y + side + 52 * u, 20, z.mute, { f: HN, max: side * .94 });
    });
    count = P.filter(x => x.f).length; const nm = st.name.trim(); cap.title = P.map(x => x.k).join(' ') || nm; cap.sub = count ? `written by ${count === 1 ? 'one real place' : num(count) + ' real places'} on the map` : 'type a name: letters A to Z';
  }
  if (st.mode === 'name') {
    const { w, h } = d.map.head, grid = new Uint8Array(d.map.buf, d.map.at, w * h), bw = W * .92, bh = foot - 130 * u, k = Math.min(bw / w, bh / h), ox = (W - w * k) / 2, oy = 80 * u + (bh - h * k) / 2, light = !dark(z.bg);
    const pic = new OffscreenCanvas(w, h), pg = pic.getContext('2d'), im = pg.createImageData(w, h), col = light ? z.mute : z.small, rgb = [1, 3, 5].map(o => parseInt(col.slice(o, o + 2), 16));   // smooth scaling: squares of a fractional size leave stripes
    for (let i = 0; i < grid.length; i++) if (grid[i]) { const t = Math.min(1, grid[i] / 150); im.data.set(rgb, i * 4); im.data[i * 4 + 3] = 255 * (light ? .14 + t * .46 : .05 + t * .33); }
    pg.putImageData(im, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(pic, ox, oy, w * k, h * k);
    const N = d.hits; count = N ? N.count : 0;
    if (N) { const R = Math.max(5, Math.min(34, 560 / Math.sqrt(N.x.length + 260))) * u * (wide ? .8 : 1); if (!light) g.globalCompositeOperation = 'lighter';
      const dot = spot(R, light ? [[0, rgba(z.accent, .85)], [.35, rgba(z.accent, .4)], [1, rgba(z.accent, 0)]] : [[0, 'rgba(255,255,255,.9)'], [.14, rgba(z.accent, .6)], [.42, rgba(z.accent, .13)], [1, rgba(z.accent, 0)]]);
      for (let i = 0; i < N.x.length; i++) g.drawImage(dot, ox + N.x[i] / 65535 * w * k - R, oy + N.y[i] / 65535 * h * k - R, 2 * R, 2 * R);
      g.globalCompositeOperation = 'source-over'; }
    const nm = st.name.trim(), land = COUNTRY[st.country][0]; cap.title = nm === nm.toLowerCase() ? nm.slice(0, 1).toUpperCase() + nm.slice(1) : nm; cap.sub = count > 1 ? `${num(count)} streets in ${land} carry this name` : count ? `one single street in ${land} carries this name` : `no street in ${land} carries this name yet`;
  }
  if (st.mode === 'two') {
    const R = Math.min(W * .42, (foot - 150 * u) / 2), ox = W / 2, oy = 75 * u + R + (foot - 150 * u - 2 * R) / 2, A = z.big, B = z.water === z.big ? z.accent : z.water;
    [[C, M, -1, A], [d.city2, d.meta2, 1, B]].forEach(([c, m, s, col]) => { if (!c) return; g.save(); g.beginPath(); g.arc(ox, oy, R, s < 0 ? Math.PI / 2 : -Math.PI / 2, s < 0 ? Math.PI * 1.5 : Math.PI / 2); g.closePath(); g.clip(); g.fillStyle = rgba(col, .07); g.fill(); const w = 2 * R, p = view(c, Math.min(m.w, 11), ox + s * R / 2, oy, w, 0, 0); streets(c, p, [ox - R, oy - R, ox + R, oy + R], col); g.restore(); });
    g.strokeStyle = z.bg; g.lineWidth = 9 * u; g.lineCap = 'butt'; g.beginPath(); g.moveTo(ox, oy - R - 5); g.lineTo(ox, oy + R + 5); g.stroke();
    cap.title = quiz ? 'Which two cities?' : `${M.name} & ${d.meta2 ? d.meta2.name : ''}`; cap.sub = 'two homes, one circle';
  }
  if (card) { const r = g.createLinearGradient(0, 0, 26 * e, 0); r.addColorStop(0, z.bg); r.addColorStop(1, rgba(z.bg, 0)); g.fillStyle = r; g.fillRect(0, 0, 26 * e, H); }
  g.restore();
  if (soc) { words(); g.restore(); return count; }
  const t = st.title || cap.title, s = st.sub || cap.sub, T = H - 252 * u, long = t.length > 12, two = st.mode === 'two', nm = st.mode === 'name';
  if (z.glow) { g.shadowColor = z.big; g.shadowBlur = 45 * u; }
  if (nm || two || z.serif) say(t, W / 2, T, nm ? 190 : two ? 112 : 160, z.ink, { it: 1, f: SERIF });
  else say(z.thin || z.glow ? t.toUpperCase() : t.toUpperCase(), W / 2, T, long ? 110 : 165, z.ink, { w: z.thin ? 200 : 700, ls: z.thin ? 56 : 16 });
  g.shadowBlur = 0; g.shadowColor = 'transparent';
  if (st.mode === 'numbers' && !st.sub) { const x = W / 2 - 450 * u, y = T + 42 * u, r = g.createLinearGradient(x, 0, x + 900 * u, 0); ramp.forEach((c, i) => r.addColorStop(i / 5, c)); g.fillStyle = r; g.fillRect(x, y, 900 * u, 11 * u); stops.forEach((v, i) => say(i === 5 ? v + '+' : v || 1, x + 180 * u * i, y + 46 * u, 24, z.mute, { f: HN })); say(s, W / 2, T + 138 * u, 32, z.ink, { f: HN }); }
  else say(s, W / 2, T + 84 * u, st.mode === 'doors' && !st.sub ? 34 : 40, z.accent, { f: z.mono ? MONO : HN, w: st.mode === 'doors' && !st.sub ? 500 : 400, ls: st.mode === 'doors' && !st.sub ? 12 : 1 });
  // the maker's line stands on every picture, whatever the title; the sources go below it
  // Figma's rules allow no advertisement inside a file: its plugin passes a source line that carries the name, and the maker's line is left out
  if (d.source) { say(d.source, W / 2, H - 26 * u, 18, z.mute, { f: HN, ls: .5 }); g.restore(); return count; }
  const made = 'Made with GridPin', site = 'gridpin.dev', y = H - 66 * u; g.textAlign = 'left'; g.font = `600 ${27 * u}px ${HN}`; const w1 = g.measureText(made).width; g.font = `400 ${27 * u}px ${HN}`; const w2 = g.measureText(site).width, x = (W - w1 - 14 * u - w2) / 2;
  g.font = `600 ${27 * u}px ${HN}`; g.fillStyle = z.ink; g.fillText(made, x, y); g.font = `400 ${27 * u}px ${HN}`; g.fillStyle = z.accent; g.fillText(site, x + w1 + 14 * u, y);
  say(credit(st, M, d.meta2, used), W / 2, H - 26 * u, 18, z.mute, { f: HN, ls: .5 });
  g.restore(); return count;
}
