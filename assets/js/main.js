// Navigation mobile
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav-links');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Ouvrir le menu');
    });
  });
}

// Lightbox galerie
(function () {
  const items = Array.from(document.querySelectorAll('.gallery-btn'));
  const lightbox = document.getElementById('lightbox');
  if (!items.length || !lightbox) return;
  const img = lightbox.querySelector('.lightbox-img');
  const caption = lightbox.querySelector('.lightbox-caption');
  const counter = lightbox.querySelector('.lb-counter');
  const btnClose = lightbox.querySelector('.lb-close');
  const btnPrev = lightbox.querySelector('.lb-prev');
  const btnNext = lightbox.querySelector('.lb-next');
  let index = 0;
  let lastFocus = null;

  function render() {
    const btn = items[index];
    const full = btn.getAttribute('data-full');
    const alt = btn.getAttribute('data-alt') || '';
    const cap = btn.getAttribute('data-caption') || '';
    img.src = full;
    img.alt = alt;
    caption.textContent = cap;
    counter.textContent = (index + 1) + ' / ' + items.length;
  }
  function open(i) {
    index = i;
    lastFocus = document.activeElement;
    render();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    btnClose.focus();
  }
  function close() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    img.src = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function prev() { index = (index - 1 + items.length) % items.length; render(); }
  function next() { index = (index + 1) % items.length; render(); }

  items.forEach((btn, i) => btn.addEventListener('click', () => open(i)));
  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', prev);
  btnNext.addEventListener('click', next);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'Tab') {
      const focusable = lightbox.querySelectorAll('button');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
