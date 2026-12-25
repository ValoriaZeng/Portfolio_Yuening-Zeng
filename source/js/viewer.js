// Opens the pictures of a page over the page: links to picture files (honors, photo grids) and the
// pictures in the text. Close with the button, Escape, a click beside the picture or the Back button.
// Without JavaScript the links open the file.
(() => {
  const isPicture = (a) => /\.(jpe?g|png|webp|gif)$/i.test(a.pathname);
  const all = [...document.querySelectorAll('.honors a[href], .markdown-body a[href], .markdown-body img')]
    .filter((el) => (el.matches('a') ? isPicture(el) && el.querySelector('img') : !el.closest('a')));
  if (!all.length || !window.HTMLDialogElement) return;

  document.body.insertAdjacentHTML('beforeend', `<dialog class="viewer" aria-label="Picture">
    <button type="button" class="viewer-close" aria-label="Close">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
    <div class="viewer-stage"><img alt=""></div>
    <div class="viewer-bar">
      <button type="button" class="viewer-prev" aria-label="Previous picture"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg></button>
      <p aria-live="polite"></p>
      <button type="button" class="viewer-next" aria-label="Next picture"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg></button>
    </div></dialog>`);
  const viewer = document.querySelector('.viewer');
  const img = viewer.querySelector('img');
  const text = viewer.querySelector('p');
  const [prev, next] = ['.viewer-prev', '.viewer-next'].map((s) => viewer.querySelector(s));
  let group = [], at = 0, opener;

  const caption = (el) => el.dataset.caption
    || el.closest('figure, p')?.querySelector('figcaption')?.textContent.trim() || '';
  const show = (i) => {
    at = (i + group.length) % group.length;
    const el = group[at];
    const small = el.matches('img') ? el : el.querySelector('img');
    img.removeAttribute('src'); // no old picture while the new one loads
    img.src = el.href || el.getAttribute('src');
    img.alt = small.alt;
    text.textContent = caption(el);
    prev.hidden = next.hidden = group.length < 2;
  };
  const open = (el) => {
    opener = el;
    const box = el.closest('.honors, .markdown-body');
    group = all.filter((other) => box.contains(other));
    show(group.indexOf(el));
    viewer.showModal();
    if (!leaving) history.pushState({ viewer: true }, '');
  };

  all.forEach((el) => {
    if (el.matches('img')) {
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(el); } });
    }
    el.classList.add('opens-viewer');
    el.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return; // a new tab when asked for
      e.preventDefault();
      open(el);
    });
  });

  viewer.addEventListener('click', (e) => { if (e.target.closest('.viewer-close') || !e.target.closest('img, .viewer-bar')) viewer.close(); });
  prev.addEventListener('click', () => show(at - 1));
  next.addEventListener('click', () => show(at + 1));
  viewer.addEventListener('keydown', (e) => {
    if (group.length > 1 && e.key === 'ArrowLeft') show(at - 1);
    else if (group.length > 1 && e.key === 'ArrowRight') show(at + 1);
    else if (!/^(Arrow|Page|Home|End)/.test(e.key)) return;
    e.preventDefault();
  });
  // Back closes the picture; closing it another way takes its step out of the history
  let leaving = false;
  addEventListener('popstate', () => {
    if (leaving) {
      leaving = false;
      if (viewer.open) history.pushState({ viewer: true }, ''); // opened again in the meantime
    } else if (viewer.open && !history.state?.viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    if (history.state?.viewer && !leaving) { leaving = true; history.back(); }
    if (viewer.open) return;
    img.removeAttribute('src');
    opener.focus({ preventScroll: true });
  });
  // The page behind stays where it is; swipe left or right for the next picture
  viewer.addEventListener('wheel', (e) => { if (!e.ctrlKey) e.preventDefault(); }, { passive: false });
  let x = null;
  viewer.addEventListener('touchstart', (e) => { x = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  viewer.addEventListener('touchmove', (e) => { if (e.touches.length === 1 && !(window.visualViewport?.scale > 1)) e.preventDefault(); }, { passive: false });
  viewer.addEventListener('touchend', (e) => {
    const way = x === null || window.visualViewport?.scale > 1 ? 0 : e.changedTouches[0].clientX - x;
    if (group.length > 1 && Math.abs(way) > 50) show(at + (way < 0 ? 1 : -1));
    x = null;
  });
})();
