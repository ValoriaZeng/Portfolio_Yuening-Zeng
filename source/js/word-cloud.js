// Packs the links on the Tags page and the home page into a word cloud, biggest word in the middle.
// Without JavaScript they stay a normal centred list.
(() => {
  const box = document.querySelector('.word-cloud');
  if (!box) return;
  const words = [...box.querySelectorAll('a')]; // biggest first
  let width = 0;

  const layout = () => {
    if (box.clientWidth === width) return;
    width = box.clientWidth;
    box.classList.add('packed');
    const wide = width > 600;
    const stretch = wide ? 2 : box.closest('.home') ? 1.4 : 1; // wider than high on a computer and on the home page
    const gap = wide ? 6 : 4;
    const placed = [];
    words.forEach((a, i) => {
      a.style.transform = '';
      const upright = wide && i > 0 && i % 4 === 0 && a.textContent.length < 7; // a short word stands on end
      const w = (upright ? a.offsetHeight : a.offsetWidth) + gap;
      const h = (upright ? a.offsetWidth : a.offsetHeight) + gap;
      // Of all free places, take the one that keeps the cloud roundest
      let spot;
      let best = Infinity;
      for (let x = -width / 2 + w / 2; x <= width / 2 - w / 2; x += 4) {
        for (let y = -500; y <= 500; y += 4) {
          const cost = ((Math.abs(x) + w / 2) / stretch) ** 2 + (Math.abs(y) + h / 2) ** 2;
          if (cost >= best || placed.some((p) => Math.abs(p.x - x) < (p.w + w) / 2 && Math.abs(p.y - y) < (p.h + h) / 2)) continue;
          best = cost;
          spot = { a, x, y, w, h, upright };
        }
      }
      placed.push(spot || { a, x: 0, y: Math.max(...placed.map((p) => p.y + p.h / 2)) + h / 2, w, h, upright });
    });
    const top = Math.min(...placed.map((p) => p.y - p.h / 2));
    const left = Math.min(...placed.map((p) => p.x - p.w / 2));
    const right = Math.max(...placed.map((p) => p.x + p.w / 2));
    box.style.height = Math.max(...placed.map((p) => p.y + p.h / 2)) - top + 'px';
    placed.forEach(({ a, x, y, upright }) => {
      a.style.left = width / 2 + x - (left + right) / 2 + 'px';
      a.style.top = y - top + 'px';
      a.style.transform = `translate(-50%, -50%)${upright ? ' rotate(-90deg)' : ''}`;
    });
  };

  layout();
  addEventListener('resize', layout);
  if (document.fonts) document.fonts.ready.then(() => { width = 0; layout(); });
})();
