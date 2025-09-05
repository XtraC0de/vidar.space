
/*! v34 smooth scroll with sticky-header offset */
(function () {
  const header = document.querySelector('header.site-header') || document.querySelector('header');
  const headerH = () => (header ? header.getBoundingClientRect().height : 0);

  function scrollToHash(hash) {
    if (!hash || hash === '#') return;
    if (hash === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(hash);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.pageYOffset - headerH() - 8;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }

  // Link clicks
  document.addEventListener('click', function (e) {
    const a = e.target.closest('a');
    if (!a) return;
    if (a.hasAttribute('data-placeholder')) { e.preventDefault(); return; }
    const href = a.getAttribute('href') || '';
    if (href.startsWith('#')) {
      const withinNav = a.closest('.site-nav');
      if (!withinNav) return; // only hijack top nav
      e.preventDefault();
      history.replaceState(null, '', href);
      scrollToHash(href);
    }
  }, false);

  // On load with hash
  window.addEventListener('load', function () {
    if (location.hash) {
      setTimeout(() => scrollToHash(location.hash), 50);
    }
  });
})();
