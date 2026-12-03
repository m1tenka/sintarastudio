/* Вода из цифр под портфолио: фоновая рябь, клин за курсором и «живая» волна от наведения на кейс.
   Логика та же, что на ripple.html, только координаты — внутри холста секции. */
(() => {
  const cv = document.getElementById('waterCanvas'); if (!cv) return;
  const g = cv.getContext('2d'), CELL = 14, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, dpr, pts = [], waves = [], drops = [], lastDrop = 0, live = false;
  function size() {
    dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
    pts = []; for (let y = CELL / 2; y < H; y += CELL) for (let x = CELL / 2; x < W; x += CELL)
      pts.push({ x, y, ox: 0, oy: 0, vx: 0, vy: 0, d: Math.random() * 10 | 0, a: .06 + Math.random() * .1, h: 0 });
  }
  const local = (cx, cy) => { const r = cv.getBoundingClientRect(); return [cx - r.left, cy - r.top]; };
  // «живая» волна: у каждой своя неровная форма
  const hit = (x, y) => { if (!reduce) waves.push({ x, y, t: performance.now(), ph: [Math.random() * 6.28, Math.random() * 6.28] }); };
  function frame() {
    requestAnimationFrame(frame);
    const rc = cv.getBoundingClientRect(); live = rc.bottom > 0 && rc.top < innerHeight;   // рисуем, только пока секция на экране
    if (!live) return;
    const t = performance.now();
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    g.font = `11px "JetBrains Mono", monospace`; g.textAlign = 'center'; g.textBaseline = 'middle';
    waves = waves.filter(w => t - w.t < 1800); drops = drops.filter(d => t - d.t < 2200);
    for (const p of pts) {
      for (const w of waves) {
        const age = t - w.t, dx = p.x - w.x, dy = p.y - w.y, d = Math.hypot(dx, dy) || 1, a = Math.atan2(dy, dx);
        const k1 = .13 * Math.sin(2 * a + w.ph[0] + age * .0012) + .08 * Math.sin(3 * a + w.ph[1] - age * .0009);
        const band = Math.exp(-((d - age * .9 * (1 + k1)) ** 2) / 1800); if (band < .02) continue;
        p.vx += dx / d * band * 2.4; p.vy += dy / d * band * 2.4; p.h = Math.max(p.h, band);
        p.vx *= .6; p.vy += band * 1.2;
      }
      p.vx += -p.ox * .06; p.vy += -p.oy * .06; p.vx *= .86; p.vy *= .86; p.ox += p.vx; p.oy += p.vy; p.h *= .95;
      let gx = 0, gy = 0, rb = 0;
      for (const d of drops) { const age = t - d.t, dx = p.x - d.x, dy = p.y - d.y, dist = Math.hypot(dx, dy) || 1;
        const band = Math.exp(-((dist - age * .05) ** 2) / 260); if (band < .01) continue;
        const amp = band * Math.exp(-age / 900); gx += dx / dist * amp; gy += dy / dist * amp; rb += amp; }
      const s1 = Math.sin(p.x * .012 + p.y * .006 - t * .0011), s2 = Math.sin(p.y * .015 - p.x * .004 - t * .0007);
      const amb = reduce ? 0 : (s1 + s2) * .5;
      const ax = s2 * 1.5 + Math.max(-2.5, Math.min(2.5, gx * 1.6)), ay = amb * 3.5 + Math.max(-2.5, Math.min(2.5, gy * 1.6));
      g.globalAlpha = p.a + Math.max(0, amb) * .1 + Math.min(.12, rb * .08) + Math.min(1, Math.hypot(p.ox, p.oy) / 30) * .5 + p.h * .45;
      g.fillStyle = p.h > .12 ? `rgb(${139 + 103 * (1 - p.h)},${92 + 148 * (1 - p.h)},${255 - 20 * (1 - p.h)})` : '#f2f0eb';
      if (p.h > .3 && Math.random() < .05) p.d = Math.random() * 10 | 0;
      g.fillText(p.d, p.x + p.ox + ax, p.y + p.oy + ay);
    }
  }
  size(); new ResizeObserver(size).observe(cv)
  requestAnimationFrame(frame);
  addEventListener('pointermove', e => { if (!live || reduce) return; const n = performance.now(); if (n - lastDrop < 35) return;
    const [x, y] = local(e.clientX, e.clientY); if (x < 0 || y < 0 || x > W || y > H) return; drops.push({ x, y, t: n }); lastDrop = n; });
  // наведение на кейс: волна расходится от карточки
  document.querySelectorAll('#system .card').forEach(c => c.addEventListener('mouseenter', () => {
    const r = c.getBoundingClientRect(), [x, y] = local(r.left + r.width / 2, r.top + r.height / 2); hit(x, y); }));
  addEventListener('pointerdown', e => { if (!live) return; const [x, y] = local(e.clientX, e.clientY); if (x >= 0 && y >= 0 && x <= W && y <= H) hit(x, y); });
})();
