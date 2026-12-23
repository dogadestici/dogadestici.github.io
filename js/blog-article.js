(() => {
  const container = document.querySelector('.academic-info-container');
  const articles = container ? Array.from(container.children).filter(element =>
    element.matches('details.academic-accordion, section.academic-section') && !element.id.endsWith('-giris')
  ) : [];
  const intro = container && container.querySelector('section[id$="-giris"]');
  const languageLink = document.querySelector('.detail-nav a[href*="blog-"]');
  const back = document.querySelector('.back-btn');

  function showSelectedArticle() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { id = ''; }
    const target = id && document.getElementById(id);
    const article = target && articles.find(item => item === target || item.contains(target));

    if (container) container.classList.toggle('article-view', Boolean(article));
    articles.forEach(item => { item.hidden = Boolean(article && item !== article); });
    if (intro) intro.hidden = Boolean(article);
    if (article && article.tagName === 'DETAILS') article.open = true;
    if (languageLink) languageLink.hash = article ? '#' + article.id : '';
  }

  articles.filter(item => item.tagName === 'DETAILS').forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) articles.forEach(other => { if (other !== item && other.tagName === 'DETAILS') other.open = false; });
    });
  });

  if (back) {
    back.classList.add('blog-article-back');
    back.href = 'blog.html';
    back.textContent = document.documentElement.lang === 'en' ? '← Back to all articles' : '← Tüm yazılara dön';
  }
  window.addEventListener('hashchange', showSelectedArticle);
  showSelectedArticle();
})();
