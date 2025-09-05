
// v27 scrollspy for nav links
(function(){
  const headerOffset = 120; // account for white header
  const links = Array.from(document.querySelectorAll('.nav a.nav-link[href^="#"]:not(.auth-link)'))
    .filter(a => a.getAttribute('href') !== '#contact' && !a.classList.contains('btn'));
  const map = new Map();
  links.forEach(a => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) map.set(id, {el, link:a});
  });
  if (map.size === 0) return;

  // Set initial active to home
  function setActive(id){
    links.forEach(a => a.classList.remove('active'));
    const entry = map.get(id);
    if (entry) entry.link.classList.add('active');
  }

  // IntersectionObserver to watch sections
  const obs = new IntersectionObserver((entries) => {
    // find the entry closest to top (positive y) and intersecting
    let best = null;
    for (const e of entries){
      if (!e.isIntersecting) continue;
      const top = e.boundingClientRect.top;
      if (best === null || Math.abs(top) < Math.abs(best.top)){
        best = {id: e.target.id, top};
      }
    }
    if (best) setActive(best.id);
  }, { root: null, rootMargin: `-${headerOffset}px 0px -55% 0px`, threshold: [0, 0.25, 0.5, 0.75, 1] });

  map.forEach(({el}) => obs.observe(el));

  // Also update on hashchange / manual clicks
  window.addEventListener('hashchange', () => {
    const id = (location.hash || '#home').slice(1);
    if (map.has(id)) setActive(id);
  });

  // Kick off with current hash or home
  const start = (location.hash || '#home').slice(1);
  if (map.has(start)) setActive(start);
})();
