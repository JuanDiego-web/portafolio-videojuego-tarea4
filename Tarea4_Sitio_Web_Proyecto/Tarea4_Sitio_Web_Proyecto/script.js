(() => {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('primaryNav');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Abrir menú');
  }));

  // Accessible project-stage tabs.
  const tabs = [...document.querySelectorAll('.process-tab')];
  const panels = [...document.querySelectorAll('.process-panel')];
  function activateTab(tab, moveFocus = false) {
    tabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
    });
    panels.forEach(p => { p.hidden = p.id !== tab.getAttribute('aria-controls'); });
    if (moveFocus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', e => {
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); activateTab(next, true); }
    });
  });
  if (tabs.length) activateTab(tabs[0]);

  // Lightbox gallery with previous/next and keyboard support.
  const items = [...document.querySelectorAll('.gallery-item')];
  const box = document.getElementById('lightbox');
  const boxImg = document.getElementById('lightboxImage');
  const boxCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  let current = 0;
  let lastFocus = null;
  function showImage(index) {
    current = (index + items.length) % items.length;
    const item = items[current];
    boxImg.src = item.dataset.full;
    boxImg.alt = item.querySelector('img')?.alt || 'Captura del videojuego';
    boxCaption.textContent = item.dataset.caption || '';
  }
  function openBox(index) {
    lastFocus = document.activeElement;
    showImage(index);
    box.classList.add('is-open');
    box.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function closeBox() {
    box.classList.remove('is-open');
    box.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus?.focus();
  }
  items.forEach((item, index) => item.addEventListener('click', () => openBox(index)));
  closeBtn.addEventListener('click', closeBox);
  document.getElementById('lightboxPrev').addEventListener('click', () => showImage(current - 1));
  document.getElementById('lightboxNext').addEventListener('click', () => showImage(current + 1));
  box.addEventListener('click', e => { if (e.target === box) closeBox(); });
  document.addEventListener('keydown', e => {
    if (!box.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeBox();
    if (e.key === 'ArrowLeft') showImage(current - 1);
    if (e.key === 'ArrowRight') showImage(current + 1);
  });
})();