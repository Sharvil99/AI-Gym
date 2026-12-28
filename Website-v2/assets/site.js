/* GymJody website v2 (27 Dec): what every page shares. Load at the end of <body>.
   Contact and store links: fill these in and every page follows. */
window.GJ = {
  // Where "Contact us" goes: 'mailto:…', 'tel:…' or a form's address. Empty: the button shows but does nothing yet.
  // The nav and the hero's "Bring GymJody to your gym" go to the contact section either way.
  CONTACT: 'mailto:gymjody@devpixel.com',
  // The store listings. The official badges (assets/badges/) always show and link once set.
  // Google Play is live (28 Dec): put its listing address in play. The App Store is in review: it says "Coming soon" until appStore is set.
  STORES: { play: '', appStore: '' },
  themeHooks: [],   // the main page adds one: its app screens and live phones follow day / night
};

(() => {
  const GJ = window.GJ, root = document.documentElement, meta = document.querySelector('meta[name="theme-color"]');
  GJ.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // day / night: night is the default; the choice is remembered on this device (the head script applies it before paint)
  GJ.paintTheme = () => { const t = root.dataset.theme === 'light' ? 'light' : 'dark';
    document.querySelectorAll('[data-theme-set]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeSet === t)));
    if (meta) meta.content = t === 'light' ? '#f5f5f7' : '#000000';
    GJ.themeHooks.forEach(f => f(t)); };
  document.querySelectorAll('[data-theme-set]').forEach(b => b.addEventListener('click', () => {
    const t = b.dataset.themeSet; if ((root.dataset.theme || 'dark') === t) return;
    if (!GJ.reduce) { root.classList.add('theme-anim'); setTimeout(() => root.classList.remove('theme-anim'), 450); }
    root.dataset.theme = t;
    try { localStorage.setItem('gj-theme', t); } catch (e) {}
    GJ.paintTheme();
  }));
  GJ.paintTheme();

  // mobile menu
  const mb = document.querySelector('.menu-btn'), mm = document.getElementById('mobileMenu');
  if (mb && mm) {
    const setMenu = open => { mb.setAttribute('aria-expanded', open); mm.classList.toggle('open', open); };
    mb.addEventListener('click', () => setMenu(mb.getAttribute('aria-expanded') !== 'true'));
    mm.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  }

  // contact: one address for every Contact us button; until it exists the button waits
  document.querySelectorAll('[data-contact]').forEach(a => {
    if (GJ.CONTACT) { a.href = GJ.CONTACT; a.removeAttribute('aria-disabled'); if (/^https?:/.test(GJ.CONTACT)) { a.target = '_blank'; a.rel = 'noopener'; } }
    else a.setAttribute('aria-disabled', 'true');
  });
  // store badges for members of partner gyms: each links once its address is set, and its "Coming soon" goes
  document.querySelectorAll('[data-store]').forEach(a => { const u = GJ.STORES[a.dataset.store]; if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; a.removeAttribute('aria-disabled'); } });
  document.querySelectorAll('[data-store-soon]').forEach(t => { if (GJ.STORES[t.dataset.storeSoon]) t.remove(); });
  // a link that isn't live yet goes nowhere
  document.addEventListener('click', e => { if (e.target.closest('a[aria-disabled="true"]')) e.preventDefault(); });

  // reveal on scroll
  const rv = document.querySelectorAll('.reveal');
  if (GJ.reduce || !('IntersectionObserver' in window)) rv.forEach(el => el.classList.add('in'));
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); rv.forEach(el => io.observe(el)); }
})();
