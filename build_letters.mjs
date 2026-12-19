// data/letters.json: for every letter A–Z, pieces of real streets of the 47 cities that are shaped like it. node build_letters.mjs   (about 16 minutes)
// One street makes a one-stroke letter (L, O, S…); two streets that touch make the others (T, A, X…). Shapes are matched as clouds of points,
// so the direction of a street and the order of two streets do not matter. Each find keeps the streets around it, drawn thin behind the letter.
import fs from 'node:fs'; import { unpack, readCity } from './core.mjs';
const here = new URL('.', import.meta.url), local = async u => new Response(fs.readFileSync(new URL(u, here)));
const arc = (cx, cy, rx, ry, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + rx * Math.cos(a), cy - ry * Math.sin(a)]; });
// the letters, in a unit box with y going down; one array per stroke
export const SHAPES = {
  I: [[[.5, 0], [.5, 1]]], L: [[[0, 0], [0, 1], [.7, 1]]], V: [[[0, 0], [.5, 1], [1, 0]]], Z: [[[0, 0], [1, 0], [0, 1], [1, 1]]], N: [[[0, 1], [0, 0], [1, 1], [1, 0]]],
  M: [[[0, 1], [0, 0], [.5, .6], [1, 0], [1, 1]]], W: [[[0, 0], [.25, 1], [.5, .35], [.75, 1], [1, 0]]], U: [[[0, 0], ...arc(.5, .5, .5, .5, Math.PI, 2 * Math.PI, 12), [1, 0]]],
  C: [arc(.6, .5, .6, .5, .3 * Math.PI, 1.7 * Math.PI, 24)], O: [arc(.5, .5, .5, .5, 0, Math.PI * 2, 32)], J: [[[.9, 0], [.9, .6], ...arc(.5, .6, .4, .35, 0, -Math.PI, 12).slice(1)]],
  S: [[...arc(.5, .25, .45, .25, .15 * Math.PI, 1.5 * Math.PI, 12), ...arc(.5, .75, .45, .25, Math.PI / 2, -.85 * Math.PI, 12).slice(1)]],
  D: [[[0, 1], [0, 0], [.4, 0], ...arc(.4, .5, .6, .5, Math.PI / 2, -Math.PI / 2, 14).slice(1), [0, 1]]], P: [[[0, 1], [0, 0], [.4, 0], ...arc(.4, .27, .6, .27, Math.PI / 2, -Math.PI / 2, 10).slice(1), [0, .54]]],
  G: [[...arc(.55, .5, .55, .5, .25 * Math.PI, 1.95 * Math.PI, 22), [1, .55], [.55, .55]]],
  T: [[[0, 0], [1, 0]], [[.5, 0], [.5, 1]]], X: [[[0, 0], [1, 1]], [[1, 0], [0, 1]]], A: [[[0, 1], [.5, 0], [1, 1]], [[.22, .62], [.78, .62]]], Y: [[[0, 0], [.5, .5], [1, 0]], [[.5, .5], [.5, 1]]],
  K: [[[0, 0], [0, 1]], [[.8, 0], [0, .55], [.8, 1]]], F: [[[.8, 0], [0, 0], [0, 1]], [[0, .5], [.6, .5]]], E: [[[.8, 0], [0, 0], [0, 1], [.8, 1]], [[0, .5], [.6, .5]]],
  H: [[[0, 0], [0, 1]], [[1, 0], [1, 1]], [[0, .5], [1, .5]]], Q: [arc(.5, .45, .5, .45, 0, 2 * Math.PI, 24), [[.55, .7], [.95, 1]]],
  R: [[[0, 1], [0, 0], [.45, 0], ...arc(.45, .26, .35, .26, Math.PI / 2, -Math.PI / 2, 8).slice(1), [0, .52]], [[.35, .52], [.85, 1]]],
  B: [[[0, 1], [0, 0], [.45, 0], ...arc(.45, .24, .3, .24, Math.PI / 2, -Math.PI / 2, 8).slice(1), [0, .48]], [[0, .48], [.5, .48], ...arc(.5, .74, .35, .26, Math.PI / 2, -Math.PI / 2, 8).slice(1), [0, 1]]],
};
// letters of three streets, found apart: two that meet and a third touching both
const THREE = { A: [[[0, 1], [.5, 0]], [[.5, 0], [1, 1]], [[.22, .62], [.78, .62]]], K: [[[0, 0], [0, 1]], [[.8, 0], [0, .55]], [[0, .55], [.8, 1]]],
  // R and B: an upright with one or two bowls on its right, and the leg of the R
  R: [[[0, 0], [0, 1]], [[0, 0], [.4, 0], ...arc(.4, .26, .35, .26, Math.PI / 2, -Math.PI / 2, 10).slice(1), [0, .52]], [[.3, .52], [.8, 1]]],
  B: [[[0, 0], [0, 1]], [[0, 0], [.4, 0], ...arc(.4, .24, .3, .24, Math.PI / 2, -Math.PI / 2, 10).slice(1), [0, .48]], [[0, .48], [.45, .48], ...arc(.45, .74, .35, .26, Math.PI / 2, -Math.PI / 2, 10).slice(1), [0, 1]]] };
// R and B of two streets come in two makings each: the P with a leg or a bowl, and the upright with the rest in one street
export const PAIR = { R: [SHAPES.R, [THREE.R[0], [...THREE.R[1].slice(0, -1), [.3, .52], [.8, 1]]]], B: [SHAPES.B, [THREE.B[0], [...THREE.B[1], ...THREE.B[2].slice(1)]]] };
// no street of the 47 cities writes an R or a B with north straight up, so for these two the map may be turned, by this many degrees at most; the tile says by how much
export const TURN = 30, TURNED = 'RB';
/** Points turned counterclockwise on the page (y goes down) by so many degrees. */
export const turn = (P, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return P.map(([x, y]) => [x * c + y * s, y * c - x * s]); };
/** An R or a B is read by its waist: half way down, the bowl comes back to the upright (an arch does not). A B also starts and ends at the upright, and both its halves stick out.
 *  S: standing strokes; the upright is the first, or the first stroke is the whole P. */
export const waist = (S, k, whole = false) => {
  const [x0, y0, x1, y1] = box(S.flat()), w = x1 - x0 || 1, h = y1 - y0 || 1; let rest = S.slice(1);
  if (whole) { const p = S[0][0][1] > S[0].at(-1)[1] ? S[0] : [...S[0]].reverse(), top = p.reduce((b, v, i) => v[1] < p[b][1] ? i : b, 0); rest = [p.slice(Math.min(top, p.length - 2)), ...rest]; }
  const Q = rest.flatMap(p => resample(p, 24)).map(([x, y]) => [(x - x0) / w, (y - y0) / h]), left = (a, b) => Math.min(9, ...Q.filter(q => q[1] >= a && q[1] <= b).map(q => q[0])), right = (a, b) => Math.max(-9, ...Q.filter(q => q[1] >= a && q[1] <= b).map(q => q[0]));
  const mid = left(.35, .68); return k === 'R' ? mid < .5 && left(0, .25) < .4 && right(0, .5) > mid + .2 && right(.85, 1) > mid + .2 : mid < .45 && left(0, .25) < .4 && left(.75, 1) < .4 && right(0, .45) > mid + .25 && right(.55, 1) > mid + .25;
};
// LETTERS=QRB node build_letters.mjs: look for these letters only and keep the others of data/letters.json as they are
const ONLY = process.env.LETTERS ? new Set(process.env.LETTERS) : null;
// for trying: CITIES=praha,brno to look at a few cities, LOOSE=.05 to widen every threshold and see what stands just outside, KEEP=24 to see more finds of a letter
const CITIES = process.env.CITIES ? new Set(process.env.CITIES.split(',')) : null, LOOSE = +process.env.LOOSE || 0;
// finds that pass the measure but do not read as the letter, judged by eye (18.12.2026): the measure cannot tell them apart
export const REJECTED = new Set(['praha/Lovosická × Prosek', 'praha/Dejvice × K Matěji', 'brno/náměstí SNP × Černá Pole']);
// R and B are chosen by eye among everything the measure lets through (18.12.2026), the best first: its order is not the order of a reader
export const CHOSEN = {"R": ["toronto/Jubilee CRES × Strathburn BLVD × Weston RD", "praha/Prusická × Strašnice", "praha/Lhotka × Slepá I", "brno/Pohankova × náměstí Karla IV.", "berlin/Fasanenweg × Freiheit", "firenze/Assente Il Prato × Piazzale Di Porta Al Prato"], "B": ["sevilla/Calle Estacada Ochuela × Urbanizacion Aljamar Vii", "berlin/Auguststraße × Karlstraße × Mädewalder Weg"]};
const KEEP = +process.env.KEEP || 6, N = 32;
const len = P => { let s = 0; for (let i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return s; };
const resample = (P, n) => { const D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const L = D.at(-1), o = []; let j = 1; for (let k = 0; k < n; k++) { const s = L * k / (n - 1); while (j < P.length - 1 && D[j] < s) j++; const f = (s - D[j - 1]) / (D[j] - D[j - 1] || 1); o.push([P[j - 1][0] + (P[j][0] - P[j - 1][0]) * f, P[j - 1][1] + (P[j][1] - P[j - 1][1]) * f]); } return o; };
const box = P => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return [x0, y0, x1, y1]; };
const unit = P => { const [x0, y0, x1, y1] = box(P), s = Math.max(x1 - x0, y1 - y0) || 1; return P.map(([x, y]) => [(x - (x0 + x1) / 2) / s, (y - (y0 + y1) / 2) / s]); };
export const cloud = strokes => { const L = strokes.map(len), t = L.reduce((a, b) => a + b, 0); return unit(strokes.flatMap((s, i) => resample(s, Math.max(4, Math.round(N * L[i] / t))))); };
const greedy = (A, B) => { const used = new Uint8Array(B.length); let s = 0; for (let i = 0; i < A.length; i++) { let bd = 1e9, bj = 0; for (let j = 0; j < B.length; j++) if (!used[j]) { const d = (A[i][0] - B[j][0]) ** 2 + (A[i][1] - B[j][1]) ** 2; if (d < bd) { bd = d; bj = j; } } used[bj] = 1; s += Math.sqrt(bd) * (1 - i / A.length * .5); } return s / A.length; };
/** How far a cloud of points is from a letter: 0 is the letter itself. */
export const far = (A, B) => Math.min(greedy(A, B), greedy(B, A));
// two strokes are compared stroke by stroke, in the box of both, each street against its own stroke of the letter (both ways round):
// a cloud alone lets the bar of an A hide inside its legs, and a Λ passes for an A
const M = 16, inBox = (S, b) => { const s = Math.max(b[2] - b[0], b[3] - b[1]) || 1; return S.map(P => resample(P, M).map(([x, y]) => [(x - (b[0] + b[2]) / 2) / s, (y - (b[1] + b[3]) / 2) / s])); };
const dl = (A, B) => { let a = 0, b = 0; for (let i = 0; i < M; i++) { a += Math.hypot(A[i][0] - B[i][0], A[i][1] - B[i][1]); b += Math.hypot(A[i][0] - B[M - 1 - i][0], A[i][1] - B[M - 1 - i][1]); } return Math.min(a, b) / M; };
// a closed stroke (the ring of a Q) has no start: a street loop is compared from every point of it (the last point repeats the first)
const shut = P => Math.hypot(P[0][0] - P.at(-1)[0], P[0][1] - P.at(-1)[1]) < .05;
const dring = (A, B) => { const n = M - 1; let best = 1e9; for (let s = 0; s < n; s++) for (const dir of [1, -1]) { let d = 0; for (let i = 0; i < n; i++) { const q = B[((s + dir * i) % n + n) % n]; d += Math.hypot(A[i][0] - q[0], A[i][1] - q[1]); } best = Math.min(best, d / n); } return best; };
const dd = (A, B) => shut(B) ? dring(A, B) : dl(A, B);
/** How far strokes are from a letter of as many strokes, best pairing of strokes. */
export const strokesFar = (S, T) => { const A = inBox(S, box(S.flat())), B = inBox(T, box(T.flat())); const perm = A.length === 2 ? [[0, 1], [1, 0]] : [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]; return Math.min(...perm.map(p => p.reduce((s, j, i) => s + dd(A[i], B[j]), 0) / p.length)); };
const TPL = Object.fromEntries(Object.entries(SHAPES).filter(([k]) => !ONLY || ONLY.has(k)).map(([k, v]) => [k, cloud(v)]));
// a one-stroke street piece is compared point by point (faster, and it keeps an L from passing for a J); a closed letter starts anywhere
const ONE = Object.fromEntries(Object.entries(SHAPES).filter(([k, v]) => v.length === 1 && (!ONLY || ONLY.has(k))).map(([k, v]) => [k, unit(resample(v[0], N))]));
const line = (A, B) => { let a = 0, b = 0; for (let i = 0; i < N; i++) { a += Math.hypot(A[i][0] - B[i][0], A[i][1] - B[i][1]); b += Math.hypot(A[i][0] - B[N - 1 - i][0], A[i][1] - B[N - 1 - i][1]); } return Math.min(a, b) / N; };
const ring = (A, B) => { let best = 1e9; for (let s = 0; s < N; s += 2) for (const dir of [1, -1]) { let d = 0; for (let i = 0; i < N; i++) { const q = B[((s + dir * i) % N + N) % N]; d += Math.hypot(A[i][0] - q[0], A[i][1] - q[1]); } best = Math.min(best, d / N); } return best; };

// the search runs only as a program; tests import the shapes and the measures above
if (process.argv[1] && new URL(import.meta.url).pathname === fs.realpathSync(process.argv[1])) {
const cities = JSON.parse(fs.readFileSync(new URL('data/cities.json', here))), finds = Object.fromEntries(Object.keys(SHAPES).map(k => [k, []]));
const offer = (k, d, f) => { if ((ONLY && !ONLY.has(k)) || REJECTED.has(f.key)) return; const l = finds[k], o = l.findIndex(x => x.key === f.key); if (o >= 0) { if (l[o].d <= d) return; l.splice(o, 1); } if (l.length >= 60 && d >= l.at(-1).d) return; l.push({ d, ...f }); l.sort((a, b) => a.d - b.d); if (l.length > 60) l.pop(); };
const t0 = Date.now();
for (const meta of cities) { if (CITIES && !CITIES.has(meta.id)) continue;
  const c = readCity(await unpack(`data/city/${meta.id}.bin`, local)), W = [];
  for (const q of c.lines) {
    const P = q.map(i => [c.x[i], -c.y[i]]), L = len(P); if (L < 400) continue;   // units are half metres; doors stand left and right of the axis, so the piece is smoothed
    let R = resample(P, Math.max(3, Math.round(L / 40))); for (let p = 0; p < 4; p++) R = R.map((v, j) => j === 0 || j === R.length - 1 ? v : [(R[j - 1][0] + 2 * v[0] + R[j + 1][0]) / 4, (R[j - 1][1] + 2 * v[1] + R[j + 1][1]) / 4]);
    for (const w of [8, 13, 20, 30, 45, 65]) { if (w > R.length) break; for (let s = 0; s + w <= R.length; s += Math.max(2, w >> 2)) {
      const p = R.slice(s, s + w), b = box(p), size = Math.max(b[2] - b[0], b[3] - b[1]); const ends = Math.hypot(p[0][0] - p.at(-1)[0], p[0][1] - p.at(-1)[1]); if ((w <= 45 || ends < size * .25) && s % Math.max(2, w >> 1) === 0) W.push({ p, sn: c.s[q[0]], b, size });   // loops of any size, for the ring of a Q
      if (w < 13) continue; const A = unit(resample(p, N)), [x0, y0, x1, y1] = box(A), asp = (x1 - x0) / (y1 - y0 + 1e-9), closed = Math.hypot(A[0][0] - A[N - 1][0], A[0][1] - A[N - 1][1]);
      for (const [k, B] of Object.entries(ONE)) { if ((k === 'I') !== (asp < .15)) continue; const d = k === 'O' || k === 'D' ? (closed > .25 ? 9 : ring(A, B)) : line(A, B); if (d < .2) offer(k, d, { key: meta.id + '/' + c.names[c.s[q[0]]], city: meta.id, streets: [c.names[c.s[q[0]]]], strokes: [p] }); }
    } }
  }
  // two streets that touch: an end or the middle of one lies within 15 m of the other
  const cell = 200, grid = new Map(); W.forEach((w, i) => { for (const [x, y] of w.p) { const k = Math.floor(x / cell) + ',' + Math.floor(y / cell); let g = grid.get(k); if (!g) grid.set(k, g = []); if (g.at(-1) !== i) g.push(i); } });
  const seen = new Set(), hBar = new Map();   // hBar: who touches whom, for the H: a bar touching two uprights
  for (const [, g] of grid) for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) {
    const u = W[g[i]], v = W[g[j]], key = g[i] * 1e7 + g[j]; if (u.sn === v.sn || u.size > v.size * 4 || v.size > u.size * 4 || seen.has(key)) continue; seen.add(key);
    let near = 1e9; for (const [a, b] of [[u, v], [v, u]]) for (const p of [a.p[0], a.p.at(-1), a.p[a.p.length >> 1]]) for (const q of b.p) near = Math.min(near, Math.hypot(p[0] - q[0], p[1] - q[1])); if (near > 30) continue;
    const A = cloud([u.p, v.p]), names = [c.names[u.sn], c.names[v.sn]].sort();
    if (u.size > 30 && v.size > 30) { const H = hBar.get(g[i]); if (H) H.push(g[j]); else hBar.set(g[i], [g[j]]); const H2 = hBar.get(g[j]); if (H2) H2.push(g[i]); else hBar.set(g[j], [g[i]]); }
    for (const [k, B] of Object.entries(TPL)) if (SHAPES[k].length === 2 && !TURNED.includes(k) && far(A, B) < .2) { const d = strokesFar([u.p, v.p], SHAPES[k]); if (d < .12 + LOOSE) offer(k, d, { key: meta.id + '/' + names.join(' × '), city: meta.id, streets: names, strokes: [u.p, v.p] }); }
  }
  const up = w => { const [x0, y0, x1, y1] = w.b; return (x1 - x0) < (y1 - y0) * .25; }, flat = w => { const [x0, y0, x1, y1] = w.b; return (y1 - y0) < (x1 - x0) * .3; };
  for (const [bi, ts] of hBar) { const b = W[bi]; if (!flat(b)) continue; const ups = ts.filter(t => up(W[t]) && W[t].sn !== b.sn); for (let i = 0; i < ups.length; i++) for (let j = i + 1; j < ups.length; j++) { const p = W[ups[i]], q = W[ups[j]]; if (p.sn === q.sn) continue; const S = [p.p, q.p, b.p], d = strokesFar(S, SHAPES.H); if (d < .12) { const names = [...new Set([c.names[p.sn], c.names[b.sn], c.names[q.sn]])]; offer('H', d, { key: meta.id + '/' + names.join(' × '), city: meta.id, streets: names, strokes: S }); } } }
  // A: a bar touching two legs that meet; K: an upright touching two arms that meet. Directions first, so that only fitting threes are compared.
  const dir = w => { const a = w.p[0], b = w.p.at(-1); let t = Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI; if (t < 0) t += 180; return Math.hypot(b[0] - a[0], b[1] - a[1]) > len(w.p) * .85 ? t : -1; };
  const meet = (i, j) => (hBar.get(i) || []).includes(j);
  for (const [bi, ts] of hBar) { const b = W[bi], tb = dir(b); if (tb < 0) continue; const bar = tb < 20 || tb > 160, upright = tb > 75 && tb < 105; if (!bar && !upright) continue;
    const arms = ts.map(t => [t, dir(W[t])]).filter(([t, a]) => a > 20 && a < 160 && !(a > 75 && a < 105) && W[t].sn !== b.sn);
    for (let i = 0; i < arms.length; i++) for (let j = i + 1; j < arms.length; j++) { const [pi, ta] = arms[i], [qi, tq] = arms[j]; if ((ta < 90) === (tq < 90) || W[pi].sn === W[qi].sn || !meet(pi, qi)) continue;
      const k = bar ? 'A' : 'K', S = [W[pi].p, W[qi].p, b.p], d = strokesFar(S, THREE[k]); if (d < .1) { const names = [...new Set([W[pi].sn, W[qi].sn, b.sn].map(x => c.names[x]))]; offer(k, d, { key: meta.id + '/' + names.join(' × '), city: meta.id, streets: names, strokes: S }); } } }
  // R and B: every straight street is tried as the upright, the map turned until it stands; the rest lies on its right and touches it or each other
  const want = [...TURNED].filter(k => !ONLY || ONLY.has(k)); if (want.length) {
    const give = (k, d, S, ids, deg) => { const names = [...new Set(ids.map(x => c.names[W[x].sn]))].sort(); offer(k, d, { key: meta.id + '/' + names.join(' × '), city: meta.id, streets: names, strokes: S, turn: deg }); };
    const straight = p => Math.hypot(p[0][0] - p.at(-1)[0], p[0][1] - p.at(-1)[1]) / (len(p) || 1);
    for (const [ui, ts] of hBar) { const u = W[ui], tu = dir(u); if (tu < 90 - TURN || tu > 90 + TURN) continue; const deg = 90 - tu, up = turn(u.p, deg), [ux0, uy0, ux1, uy1] = box(up), h = uy1 - uy0, mem = new Map();
      const right = t => { let r = mem.get(t); if (r === undefined) { const p = turn(W[t].p, deg), [x0, y0, x1, y1] = box(p); r = W[t].sn !== u.sn && x0 > ux0 - h * .15 && x1 < ux1 + h && x1 > ux1 + h * .2 && y0 > uy0 - h * .15 && y1 < uy1 + h * .15 ? { t, p, st: straight(p) } : null; mem.set(t, r); } return r; };
      for (const t of ts) { const a = right(t); if (!a || a.st > .9) continue;   // a bowl bends
        for (const k of want) { const d = strokesFar([up, a.p], PAIR[k][1]); if (d < .18 + LOOSE && waist([up, a.p], k)) give(k, d, [up, a.p], [ui, t], deg); }
        for (const t2 of new Set([...ts, ...hBar.get(t)])) { const b = right(t2); if (!b || W[t2].sn === W[t].sn) continue; const k = b.st > .9 ? 'R' : 'B'; if (!want.includes(k)) continue; const S = [up, a.p, b.p], d = strokesFar(S, THREE[k]); if (d < .18 + LOOSE && waist(S, k)) give(k, d, S, [ui, t, t2], deg); } } }
    // the P in one street: its upright is not known, so a few turns are tried
    for (const [i, ts] of hBar) { const u = W[i]; if (straight(u.p) > .7) continue; const P = [-30, -20, -10, 0, 10, 20, 30].map(g => [g, turn(u.p, g)]).filter(([, p]) => { const [x0, y0, x1, y1] = box(p); return y1 - y0 > (x1 - x0) * 1.1; }); if (!P.length) continue;
      for (const t of ts) for (const [g, p] of P) { const q = turn(W[t].p, g); for (const k of want) { const d = strokesFar([p, q], PAIR[k][0]); if (d < .18 + LOOSE && waist([p, q], k, true)) give(k, d, [p, q], [i, t], g); } } }
  }
  process.stderr.write(meta.id + ' ');
}
// the best finds of each letter, no more than two from one city; each with the streets around it, in a square of 1000 units around the letter
const out = {}, byCity = {};
for (const [k, l0] of Object.entries(finds)) { const per = {}, l = CHOSEN[k] && !process.env.KEEP ? CHOSEN[k].map(key => { const f = l0.find(x => x.key === key); if (!f && !CITIES) console.error('not found again: ' + key); return f; }).filter(Boolean) : l0; out[k] = []; for (const f of l) { if (out[k].length >= KEEP) break; if ((per[f.city] = (per[f.city] || 0) + 1) > 2) continue; out[k].push(f); (byCity[f.city] ||= []).push(f); } }
for (const [id, fs2] of Object.entries(byCity)) {
  const c = readCity(await unpack(`data/city/${id}.bin`, local));
  for (const f of fs2) {
    const [x0, y0, x1, y1] = box(f.strokes.flat()), s = Math.max(x1 - x0, y1 - y0) * 1.35, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, T = ([x, y]) => [Math.round((x - cx) / s * 1000 + 500), Math.round((y - cy) / s * 1000 + 500)];
    const M2 = P => f.turn ? turn(P, f.turn) : P, inn = ([x, y]) => x > -100 && x < 1100 && y > -100 && y < 1100, ctx = [];
    for (const q of c.lines) { let n = 0; for (let j = 0; j < q.length; j += 3) if (inn(T(M2([[c.x[q[j]], -c.y[q[j]]]])[0]))) n++; if (n) ctx.push([n, q]); }
    ctx.sort((a, b) => b[0] - a[0]); const around = ctx.slice(0, 70).map(([, q]) => resample(M2(q.map(i => [c.x[i], -c.y[i]])), Math.max(2, Math.min(24, q.length))).map(T).flat());
    f.out = { city: id, streets: f.streets, d: +f.d.toFixed(3), ...(Math.round(f.turn || 0) ? { turn: Math.round(f.turn) } : {}), strokes: f.strokes.map(p => resample(p, Math.min(40, Math.max(8, p.length))).map(T).flat()), around };
  }
}
const was = ONLY ? JSON.parse(fs.readFileSync(new URL('data/letters.json', here))) : {};
fs.writeFileSync(new URL('data/letters.json', here), JSON.stringify(Object.fromEntries(Object.entries(out).map(([k, l]) => [k, ONLY && !ONLY.has(k) ? was[k] : l.map(f => f.out)]))));
console.error(`\n${Object.entries(out).map(([k, l]) => k + l.length).join(' ')}; ${(Date.now() - t0) / 1000} s`);
}
