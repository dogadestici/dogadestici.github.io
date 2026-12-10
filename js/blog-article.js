(() => {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target && target.tagName === 'DETAILS') target.open = true;
  const back = document.querySelector('.back-btn');
  if (back) { back.href = 'blog.html'; back.textContent = document.documentElement.lang === 'en' ? '← Back to all articles' : '← Tüm yazılara dön'; }
})();
