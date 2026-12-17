// Light or dark page. Follows the system until the visitor presses the button; the choice stays in this browser.
(() => {
  const root = document.documentElement, dark = matchMedia('(prefers-color-scheme: dark)');
  let own = null; try { own = localStorage.getItem('city-posters-theme'); } catch { /* storage is closed: follow the system */ }
  if (own !== 'light' && own !== 'dark') own = null;
  const show = () => { const t = own || (dark.matches ? 'dark' : 'light'); root.dataset.theme = t; const b = document.getElementById('theme'); if (b) b.textContent = t === 'dark' ? '☀ Light' : '☾ Dark', b.setAttribute('aria-label', t === 'dark' ? 'Switch the page to light' : 'Switch the page to dark'); };
  show(); dark.addEventListener('change', show);
  addEventListener('DOMContentLoaded', () => { show(); document.getElementById('theme').onclick = () => { own = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('city-posters-theme', own); } catch { /* works until the page closes */ } show(); }; });
})();
