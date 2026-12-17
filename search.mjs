// Suggestions for the three fields: city, country, name. No page code here, so it can be tested.
import { fold, forms, COUNTRY } from './core.mjs';
export const bare = cc => { const n = COUNTRY[cc][0].replace('the ', ''); return n[0].toUpperCase() + n.slice(1); };
const ALIAS = { paris: 'Париж Parigi Parijs', lyon: 'Lyons Лион', marseille: 'Marseilles Марсель Marsiglia', bordeaux: 'Бордо', amsterdam: 'Амстердам', rotterdam: 'Роттердам', utrecht: 'Утрехт', berlin: 'Берлин Berlino', hamburg: 'Гамбург Hambourg', koeln: 'Cologne Koeln Кёльн Colonia', muenchen: 'Munich Muenchen Мюнхен Monaco', frankfurt: 'Франкфурт Francfort', madrid: 'Мадрид', barcelona: 'Барселона Barcelone', valencia: 'Валенсия', sevilla: 'Seville Севилья', roma: 'Rome Рим Rom', milano: 'Milan Милан Mailand', firenze: 'Florence Флоренция Florenz', napoli: 'Naples Неаполь Neapel', torino: 'Turin Турин', lisboa: 'Lisbon Лиссабон Lissabon Lisbonne', porto: 'Oporto Порту', warszawa: 'Warsaw Варшава Warschau Varsovie', krakow: 'Cracow Краков Krakau', praha: 'Prague Прага Prag', brno: 'Брно Brünn', beograd: 'Belgrade Белград Belgrad Београд', brussels: 'Bruxelles Brussel Брюссель Brüssel', antwerpen: 'Antwerp Anvers Антверпен', gent: 'Ghent Gand Гент', 'new-york': 'NYC Manhattan Нью-Йорк Nueva York', 'san-francisco': 'SF Сан-Франциско', 'los-angeles': 'LA Лос-Анджелес Hollywood', chicago: 'Чикаго', boston: 'Бостон', washington: 'DC Вашингтон', toronto: 'Торонто', montreal: 'Монреаль', vancouver: 'Ванкувер', sydney: 'Сидней', melbourne: 'Мельбурн', auckland: 'Окленд', wellington: 'Веллингтон', 'sao-paulo': 'Сан-Паулу', rio: 'Рио', 'mexico-city': 'Mexico City CDMX Мехико' };
const LAND = { fr: 'Франция', nl: 'Holland Nederland Нидерланды Голландия', de: 'Deutschland Германия', es: 'España Испания', it: 'Italia Италия', pt: 'Португалия', pl: 'Polska Польша', cz: 'Czech Republic Česko Чехия', rs: 'Srbija Сербия', be: 'Belgique België Бельгия', us: 'USA America Америка США', ca: 'Канада', au: 'Австралия', nz: 'Aotearoa Новая Зеландия', br: 'Brasil Бразилия', mx: 'México Мексика' };

// letters apart: insert, drop, change, swap of neighbours; stops early above the limit
export function far(a, b, max = 2) {
  if (Math.abs(a.length - b.length) > max) return max + 1; let p2, p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const r = [i]; let lo = i; for (let j = 1; j <= b.length; j++) { let v = Math.min(p[j] + 1, r[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1); r.push(v); lo = Math.min(lo, v); } if (lo > max) return max + 1; p2 = p; p = r; }
  return p[b.length];
}
const limit = q => q.length < 4 ? 0 : q.length < 7 ? 1 : 2;
// 0: the name itself, 1: another name or a later word, 2: its country, 3: a slip of the hand
function rank(q, main, other, land) {
  if (fold(main).startsWith(q)) return 0;
  const words = [...main.split(/[\s-]+/), ...other.split(/\s+/)].map(fold); if (words.some(w => w.startsWith(q)) || fold(other).startsWith(q)) return 1;
  if (land.some(w => fold(w).startsWith(q))) return 2;
  const m = limit(q); return m && [fold(main), ...words].some(w => far(q, w, m) <= m || (w.length > q.length && far(q, w.slice(0, q.length), m) < m)) ? 3 : 9;
}
export function findCities(cities, typed) {
  const q = fold(typed), by = (a, b) => a.c.name.localeCompare(b.c.name), row = c => ({ value: c.id, label: c.name, hint: bare(c.cc) });
  if (!q) return typed.trim() ? [] : cities.map(c => ({ c })).sort((a, b) => bare(a.c.cc).localeCompare(bare(b.c.cc)) || by(a, b)).map(({ c }) => ({ ...row(c), hint: '', group: bare(c.cc) }));
  const L = cities.map(c => ({ c, r: rank(q, c.name, ALIAS[c.id] || '', q.length > 1 ? [bare(c.cc), ...LAND[c.cc].split(' ')] : []) })).filter(x => x.r < 9), best = Math.min(...L.map(x => x.r));
  return L.filter(x => x.r < 3 || best === 3).sort((a, b) => a.r - b.r || by(a, b)).map(x => row(x.c));
}
export function findCountries(typed) {
  const q = fold(typed), L = Object.keys(COUNTRY).map(cc => ({ value: cc, label: bare(cc), r: q ? rank(q, bare(cc), LAND[cc], []) : 0 })).filter(x => x.r < 9), best = Math.min(...L.map(x => x.r));
  return typed.trim() && !q ? [] : L.filter(x => x.r < 3 || best === 3).sort((a, b) => a.r - b.r || a.label.localeCompare(b.label)).map(({ value, label }) => ({ value, label }));
}
// popular: [[name, streets]…], head: words of the shard {word: [streets, kept, spelling]}. First names come first, then any word of a street name
export function findNames(cc, popular, head, typed) {
  const q = fold(typed), n = k => k.toLocaleString('en-US') + (k === 1 ? ' street' : ' streets'), row = ([t, k]) => ({ value: t, label: t, hint: n(k) });
  if (!q) return typed.trim() ? [] : popular.slice(0, 8).map(x => ({ ...row(x), group: 'Most frequent in ' + COUNTRY[cc][0] }));
  const names = popular.filter(x => fold(x[0]).startsWith(q)), known = new Set(popular.flatMap(x => forms(cc, fold(x[0]))));
  const exact = names.filter(x => fold(x[0]) === q), rest = names.filter(x => fold(x[0]) !== q), word = ([w, v]) => [v[2] || w[0].toUpperCase() + w.slice(1), v[0]];
  const words = Object.entries(head || {}).filter(([w]) => w.startsWith(q) && !known.has(w)).sort((a, b) => (b[0] === q) - (a[0] === q) || b[1][0] - a[1][0]).map(word);
  return [...exact, ...rest.slice(0, words.length ? 5 : 8), ...words].slice(0, 8).map(row);
}
export function nearNames(cc, popular, head, typed, k = 4) {
  const q = fold(typed), seen = new Set(), L = []; if (q.length < 3) return [];
  for (const [t, c] of popular) { const d = far(q, fold(t)); if (d <= 2 && d < q.length - 1) { L.push([d, c * 20, t]); seen.add(fold(t)); } }
  for (const [w, v] of Object.entries(head || {})) { if (seen.has(w)) continue; const d = far(q, w); if (d <= 2 && d < q.length - 1) L.push([d, v[0], v[2] || w[0].toUpperCase() + w.slice(1)]); }
  return L.sort((a, b) => a[0] - b[0] || b[1] - a[1]).slice(0, k).map(x => x[2]);
}
