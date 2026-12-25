// Animated night sky behind the home page.
(() => {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const FRAME = 1000 / 30; // 30 frames per second is smooth enough and saves battery
  let w, h, stars = [], meteor = null, nextMeteor = 2500, last = 0, timer = 0;

  const makeStars = () => {
    const count = Math.min(320, Math.round(w * h / 5000));
    stars = Array.from({ length: count }, () => {
      const depth = Math.random() ** 3; // mostly small, far stars
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.5 + depth * 1.3,
        speed: 1.5 + depth * 5, // pixels per second
        phase: Math.random() * 6.28,
        twinkle: 0.5 + Math.random() * 1.3,
        gold: Math.random() < 0.18
      };
    });
  };

  const resize = () => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const oldW = w;
    const newH = innerHeight;
    // Phones change the height while scrolling: keep the same stars then
    if (oldW === innerWidth && newH <= h) return;
    w = innerWidth;
    h = newH;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    makeStars();
    draw(last, 0);
  };

  const draw = (now, dt) => {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.x -= s.speed * dt;
      if (s.x < -2) { s.x = w + 2; s.y = Math.random() * h; }
      ctx.globalAlpha = 0.6 + 0.35 * Math.sin(now / 1000 * s.twinkle + s.phase);
      ctx.fillStyle = s.gold ? '#e6d9a8' : '#ffffff';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, 6.2832);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!dt) return;
    if (!meteor && now > nextMeteor) {
      meteor = { x: w * (0.3 + Math.random() * 0.7), y: Math.random() * h * 0.3, age: 0, rgb: Math.random() < 1 / 3 ? '230,207,135' : '255,255,255' };
    }
    if (meteor) {
      meteor.age += dt;
      meteor.x -= 520 * dt;
      meteor.y += 230 * dt;
      const a = Math.sin(Math.min(meteor.age / 1.1, 1) * Math.PI) * 0.8;
      const tail = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x + 110, meteor.y - 49);
      tail.addColorStop(0, `rgba(${meteor.rgb},${a})`);
      tail.addColorStop(1, `rgba(${meteor.rgb},0)`);
      ctx.strokeStyle = tail;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(meteor.x, meteor.y);
      ctx.lineTo(meteor.x + 110, meteor.y - 49);
      ctx.stroke();
      if (meteor.age > 1.1) { meteor = null; nextMeteor = now + 5000 + Math.random() * 4000; }
    }
  };

  const loop = (now) => {
    timer = requestAnimationFrame(loop);
    if (now - last < FRAME - 2) return;
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    draw(now, dt);
  };

  // No motion for people who turned animations off, or while the tab is hidden
  const update = () => {
    cancelAnimationFrame(timer);
    if (still.matches) { meteor = null; draw(0, 0); }
    else if (!document.hidden) timer = requestAnimationFrame(loop);
  };

  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', update);
  still.addEventListener('change', update);
  resize();
  update();
})();
