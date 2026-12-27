/* GymJody website v2 (27 Dec): what every page shares. Load at the end of <body>.
   Contact and store links: fill these in and every page follows. */
window.GJ = {
  // Where "Contact us" goes: 'mailto:…', 'tel:…' or a form's address. Empty: the button waits and says "Contact details to come".
  // The nav and the hero's "Bring GymJody to your gym" go to the contact section either way.
  CONTACT: '',
  // The store listings, once the apps are live. Empty: "Coming soon to Google Play and the App Store".
  // At launch, swap the text buttons below for the official store badges (Google's and Apple's artwork, linked to the listing).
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
  if (GJ.CONTACT) document.querySelectorAll('[data-contact-soon]').forEach(s => s.remove());
  // store links for members of partner gyms, once the apps are live
  const stores = [['play', 'Get it on Google Play'], ['appStore', 'Download on the App Store']].filter(([k]) => GJ.STORES[k]);
  if (stores.length) document.querySelectorAll('[data-stores]').forEach(box => {
    box.innerHTML = stores.map(([k, label]) => `<a class="btn btn-o" href="${GJ.STORES[k]}" target="_blank" rel="noopener">${label}</a>`).join('');
  });
  // a link that isn't live yet goes nowhere
  document.addEventListener('click', e => { if (e.target.closest('a[aria-disabled="true"]')) e.preventDefault(); });

  // reveal on scroll
  const rv = document.querySelectorAll('.reveal');
  if (GJ.reduce || !('IntersectionObserver' in window)) rv.forEach(el => el.classList.add('in'));
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); rv.forEach(el => io.observe(el)); }
})();
