// One field for choosing: click shows the whole list, typing narrows it. Arrows, Enter, Escape and a finger all work.
export function combo(input, { find, pick, shown, none, free = false }) {
  const box = document.createElement('div'), list = document.createElement('div'), id = input.id + '-list'; box.className = 'combo'; input.before(box); box.append(input, list);
  list.id = id; list.className = 'list'; list.hidden = true; list.setAttribute('role', 'listbox'); list.setAttribute('aria-label', 'Suggestions');
  for (const [k, v] of Object.entries({ role: 'combobox', 'aria-autocomplete': 'list', 'aria-expanded': 'false', 'aria-controls': id, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' })) input.setAttribute(k, v);
  let rows = [], at = -1, job = 0, typed = false;
  const close = () => { job++; list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); at = -1; };
  const mark = (i, see = true) => { at = i; [...list.querySelectorAll('[role=option]')].forEach((e, j) => { const on = j === i; e.setAttribute('aria-selected', on); if (on && see) e.scrollIntoView({ block: 'nearest' }); }); i < 0 ? input.removeAttribute('aria-activedescendant') : input.setAttribute('aria-activedescendant', `${id}-${i}`); };
  const choose = i => { const r = rows[i]; if (!r) return; input.value = r.label; typed = false; close(); pick(r.value); };
  async function open(q) {
    const me = ++job; let L; try { L = await find(q); } catch { L = []; } if (me !== job || document.activeElement !== input) return; rows = L; list.textContent = ''; let g;
    L.forEach((r, i) => { if (r.group && r.group !== g) { g = r.group; const h = document.createElement('div'); h.className = 'group'; h.textContent = g; h.setAttribute('role', 'presentation'); list.append(h); }
      const e = document.createElement('div'), a = document.createElement('span'); e.setAttribute('role', 'option'); e.id = `${id}-${i}`; a.textContent = r.label; e.append(a); if (r.hint) { const b = document.createElement('small'); b.textContent = r.hint; e.append(b); } e.onclick = () => choose(i); list.append(e); });
    if (!L.length) { const e = document.createElement('div'); e.className = 'group'; e.textContent = none(q); list.append(e); }
    list.hidden = false; input.setAttribute('aria-expanded', 'true'); const now = q ? -1 : L.findIndex(r => r.label === shown()); mark(now >= 0 ? now : q && !free && L.length ? 0 : -1); if (now < 0) list.scrollTop = 0;
  }
  list.onpointerdown = e => { if (e.pointerType === 'mouse') e.preventDefault(); };
  list.onmousedown = e => e.preventDefault();   // the field keeps the focus while the list is pressed
  input.addEventListener('focus', () => { typed = false; input.select(); open(''); }); input.addEventListener('click', () => { if (list.hidden) { input.select(); open(''); } });
  input.addEventListener('input', () => { typed = true; open(input.value); });
  input.addEventListener('blur', () => { close(); if (!free) input.value = shown(); });
  input.addEventListener('keydown', e => { const n = rows.length;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (list.hidden) return open(typed ? input.value : ''); if (n) mark(e.key === 'ArrowDown' ? (at + 1) % n : (at <= 0 ? n : at) - 1); }
    else if (e.key === 'Enter') { if (!list.hidden && at >= 0) { e.preventDefault(); choose(at); } else close(); }
    else if (e.key === 'Escape' && !list.hidden) { e.preventDefault(); close(); if (!free) { input.value = shown(); input.select(); } } });
}
