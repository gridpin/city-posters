// The "city of doors" as vector paths for Figma: the same view, colours and line widths as draw() in core.mjs.
import { STYLES, SIZES, credit } from '../core.mjs';

export const SHAPES = ['poster', 'square', 'story', 'wide'];   // the sizes whose caption stands below the map
export const sourceLine = (st, meta) => credit(st, meta) + ' · GridPin City Posters';
/** Where single doors that join no street are a third of the city or more, lines alone leave it half empty. */
export const sparse = c => c.loose.length > c.n / 3;

/** Ramer–Douglas–Peucker: leaves out points closer than e to the line. */
export function simplify(P, e) {
  const keep = new Uint8Array(P.length), st = [[0, P.length - 1]]; keep[0] = keep[P.length - 1] = 1;
  while (st.length) {
    const [a, b] = st.pop(), [x0, y0] = P[a], [x1, y1] = P[b], L = Math.hypot(x1 - x0, y1 - y0); let m = 0, j = -1;
    for (let i = a + 1; i < b; i++) { const d = L ? Math.abs((y1 - y0) * P[i][0] - (x1 - x0) * P[i][1] + x1 * y0 - y1 * x0) / L : Math.hypot(P[i][0] - x0, P[i][1] - y0); if (d > m) { m = d; j = i; } }
    if (m > e) { keep[j] = 1; st.push([a, j], [j, b]); }
  }
  return P.filter((_, i) => keep[i]);
}

const NAME = { small: 'Streets', sq: 'Squares', big: 'Avenues', water: 'Waterfront' };
/** c: readCity(), meta: its row of cities.json, st: {style, size, zoom, dx, dy}. Returns everything code.js needs to build the frame. */
export function layers(c, meta, st, eps = .7) {
  const z = STYLES[st.style], [W, H] = SIZES[st.size], u = Math.min(W, H * .75) / 1800, wide = W > H, foot = H - (wide ? 375 : 405) * u, cy = foot / 2 + 30 * u;
  const k = W / (meta.w * (wide ? 1.25 : W / H > .9 ? 1.1 : 1) * 2000) * st.zoom, t = Math.min(2.2, Math.max(.8, k * 18)) * u * (z.thin ? .9 : z.glow ? 1 : 1.35);
  const X = i => W / 2 + (c.x[i] - st.dx * 2000) * k, Y = i => cy - (c.y[i] - st.dy * 2000) * k, by = { small: [], sq: [], big: [], water: [] };
  let doors = 0, lines = 0, points = 0;
  for (let i = 0; i < c.n; i++) { const x = X(i), y = Y(i); if (x >= 0 && y >= 0 && x < W && y < foot) doors++; }
  for (const q of c.lines) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; const P = q.map(i => { const x = X(i), y = Y(i); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); return [x, y]; });
    if (x1 > 0 && x0 < W && y1 > 0 && y0 < foot) by[c.kind[c.s[q[0]]]].push(simplify(P, eps * u));
  }
  const out = [];
  for (const kd of ['small', 'sq', 'big', 'water']) {
    if (!by[kd].length) continue; const main = kd === 'big' || kd === 'water', d = []; let x0 = Infinity, y0 = Infinity;
    for (const P of by[kd]) { lines++; points += P.length; P.forEach(([x, y], j) => { x = Math.round(x * 10) / 10 || 0; y = Math.round(y * 10) / 10 || 0; x0 = Math.min(x0, x); y0 = Math.min(y0, y); d.push(j ? 'L' : 'M', x, y); }); }
    out.push({ name: NAME[kd], color: z[kd], width: t * 2 * (main ? 1.5 : .82), glow: !!z.glow && main, x: x0, y: y0, d: d.join(' ') });
  }
  return { kind: 'layers', name: meta.name, w: W, h: H, u, foot, bg: z.bg, ink: z.ink, accent: z.accent, mute: z.mute, face: z.serif ? 'serif' : z.thin ? 'thin' : 'bold', mono: !!z.mono, sub: doors.toLocaleString('en-US') + ' DOORS', source: sourceLine(st, meta), layers: out, lines, points };
}
