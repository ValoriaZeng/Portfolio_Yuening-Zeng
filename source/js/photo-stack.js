// Shows the photo grid as a small stack of prints with an "Expand" button that opens the
// whole grid. The figures marked data-stack="0|1|2" form the stack (0 is in front).
// Without JavaScript the plain grid stays.
document.querySelectorAll('.photos').forEach((box) => {
  const cards = [...box.querySelectorAll('figure')];
  const wrap = document.createElement('div');
  const button = document.createElement('button');
  wrap.className = 'photo-stack';
  button.type = 'button';
  box.id = box.id || 'photos';
  button.setAttribute('aria-controls', box.id);
  box.before(wrap);
  wrap.append(box, button);

  // Photos outside the stack are only downloaded when the grid is opened
  const later = cards.filter((card) => !card.dataset.stack).map((card) => card.querySelector('img'));
  later.forEach((img) => { img.dataset.later = img.getAttribute('src'); img.removeAttribute('src'); img.removeAttribute('srcset'); });
  const load = () => later.splice(0).forEach((img) => { img.src = img.dataset.later; });

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const setOpen = (open) => {
    const stacked = cards.filter((card) => card.dataset.stack);
    const before = new Map(stacked.map((card) => [card, card.getBoundingClientRect()]));
    wrap.classList.toggle('closed', !open);
    cards.forEach((card) => { card.inert = !open; });
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? 'Collapse' : 'Expand';
    return before;
  };
  const toggle = (open) => {
    if (open) load();
    const before = setOpen(open);
    if (!open) wrap.scrollIntoView({ block: 'center', behavior: 'instant' });
    if (calm.matches) return;
    cards.forEach((card) => {
      const from = before.get(card);
      const to = card.getBoundingClientRect();
      if (!to.width) return;
      const frames = open && from
        ? [{ transformOrigin: '0 0', transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})` },
          { transformOrigin: '0 0', transform: 'none' }]
        : [{ opacity: 0 }, { opacity: 1 }];
      card.animate(frames, { duration: 350, easing: 'ease' });
    });
  };

  button.addEventListener('click', () => toggle(wrap.classList.contains('closed')));
  box.addEventListener('click', () => { if (wrap.classList.contains('closed')) toggle(true); });
  setOpen(false);
});
