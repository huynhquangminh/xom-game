// XómGem landing page — language switch (VI/EN) + mobile menu.
// The language is picked before paint by the small inline script in each page's <head>
// (?lang=vi|en  >  saved choice  >  browser language). This file wires up the buttons.
(function () {
  var root = document.documentElement;

  function applyTitle(lang) {
    var t = root.getAttribute('data-title-' + lang);
    if (t) document.title = t;
    var d = root.getAttribute('data-desc-' + lang);
    var m = document.querySelector('meta[name="description"]');
    if (d && m) m.setAttribute('content', d);
  }

  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    try { localStorage.setItem('xg-lang', lang); } catch (e) { /* private mode */ }
    applyTitle(lang);
    var btns = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-set-lang') === lang ? 'true' : 'false');
    }
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-set-lang]');
    if (b) { setLang(b.getAttribute('data-set-lang')); return; }

    var m = e.target.closest && e.target.closest('.menu-btn');
    var header = document.querySelector('.site-header');
    if (m && header) {
      var open = header.classList.toggle('open');
      m.setAttribute('aria-expanded', open ? 'true' : 'false');
      return;
    }
    // close the mobile menu after picking a link
    if (header && header.classList.contains('open') && e.target.closest && e.target.closest('.menu a')) {
      header.classList.remove('open');
      var mb = document.querySelector('.menu-btn');
      if (mb) mb.setAttribute('aria-expanded', 'false');
    }
  });

  // App Store button is disabled until the app is live (see README).
  document.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('a[aria-disabled="true"]');
    if (s) e.preventDefault();
  });

  setLang(root.getAttribute('data-lang') === 'en' ? 'en' : 'vi');

  var y = document.querySelectorAll('[data-year]');
  for (var i = 0; i < y.length; i++) y[i].textContent = String(new Date().getFullYear());
})();
