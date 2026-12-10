(() => {
  const root = document.documentElement;
  const language = document.getElementById('language');
  const theme = document.getElementById('theme');
  const introLanguage = document.getElementById('intro-language');
  const introTheme = document.getElementById('intro-theme');
  const entrance = document.getElementById('entrance');
  if (location.hash) entrance.classList.add('is-gone');
  document.getElementById('enter-site').addEventListener('click', () => { entrance.classList.add('is-gone'); document.querySelector('.brand').focus(); });
  introLanguage.addEventListener('click', () => setLanguage(lang === 'en' ? 'tr' : 'en'));
  let lang = 'en';
  try { lang = localStorage.getItem('portfolio-language') || 'en'; } catch (_) {}
  function setLanguage(value) {
    lang = value === 'tr' ? 'tr' : 'en';
    root.lang = lang;
    document.querySelectorAll('[data-en][data-tr]').forEach(element => { element.textContent = element.dataset[lang]; });
    language.textContent = lang === 'en' ? 'TR' : 'EN';
    introLanguage.textContent = language.textContent;
    document.querySelectorAll('[data-page]').forEach(link => { link.href = (lang === 'en' ? 'en/' : '') + link.dataset.page; });
    language.setAttribute('aria-label', lang === 'en' ? 'Switch language to Turkish' : 'Switch language to English');
    theme.setAttribute('aria-label', lang === 'en' ? 'Toggle colour theme' : 'Renk temasını değiştir');
    introTheme.setAttribute('aria-label', theme.getAttribute('aria-label'));
    introTheme.title = theme.getAttribute('aria-label');
    try { localStorage.setItem('portfolio-language', lang); } catch (_) {}
  }
  language.addEventListener('click', () => setLanguage(lang === 'en' ? 'tr' : 'en'));
  function toggleTheme() { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch (_) {} }
  theme.addEventListener('click', toggleTheme);
  introTheme.addEventListener('click', toggleTheme);
  setLanguage(lang);
})();
