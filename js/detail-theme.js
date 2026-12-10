(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('detail-theme-toggle');
  function applyTheme(theme) { root.dataset.theme = theme; }
  try { applyTheme(localStorage.getItem('portfolio-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')); } catch (_) { applyTheme('light'); }
  toggle.addEventListener('click', () => { const next = root.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(next); try { localStorage.setItem('portfolio-theme', next); } catch (_) {} });
})();
