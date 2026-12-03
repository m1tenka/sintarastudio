/* Подвал: спираль ДНК из цифр. Кадры зацикленного ролика Veo раскладываются на цифры — цифры вращаются вместе со спиралью.
   Всё чуть тянется к курсору, цифры у курсора фиолетовые. Рисуем, только пока подвал на экране. */
(() => {
  const cv = document.querySelector('.ft-dna'); if (!cv || !matchMedia('(min-width: 901px)').matches) return;
  const g = cv.getContext('2d'), vid = document.createElement('video'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sc = document.createElement('canvas'); sc.width = 300; sc.height = 400; const sg = sc.getContext('2d', { willReadFrequently: true });
  const CELL = 8; let px, W, H, dpr, dig = [], ex = 0, ey = 0, MX = -1, MY = -1, live = false, run = false;
  addEventListener('pointermove', e => { MX = e.clientX; MY = e.clientY; }, { passive: true });
  vid.muted = true; vid.loop = true; vid.playsInline = true; vid.src = 'img/dna-loop.mp4?v=3';   // v3: обрезан на кадре 184 — там Veo вернулся к первому кадру, стык без рывка
  function size() { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
    dig = Array.from({ length: Math.ceil(W / CELL) * Math.ceil(H / CELL) }, () => Math.random() * 10 | 0); }
  const lum = (u, v) => { const x = Math.max(0, Math.min(sc.width - 1, u * sc.width | 0)), y = Math.max(0, Math.min(sc.height - 1, v * sc.height | 0)); return px[(y * sc.width + x) * 4] / 255; };
  function frame(t) {
    if (!live || !vid.readyState) { run = false; return; }
    if (!reduce) requestAnimationFrame(frame); else run = false;
    sg.drawImage(vid, 0, 0, sc.width, sc.height); px = sg.getImageData(0, 0, sc.width, sc.height).data;
    const s = t / 1000, r = cv.getBoundingClientRect();
    const dx = MX < 0 ? 0 : (MX - (r.left + r.width / 2)) / r.width, dy = MY < 0 ? 0 : (MY - (r.top + r.height / 2)) / r.height;
    ex += (Math.max(-1, Math.min(1, dx)) * .02 - ex) * .06; ey += (Math.max(-1, Math.min(1, dy)) * .02 - ey) * .06;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${CELL}px "JetBrains Mono",monospace`;
    let i = 0;
    for (let y = CELL / 2; y < H; y += CELL) for (let x = CELL / 2; x < W; x += CELL, i++) {
      const u = x / W, v = y / H, near = (u + v) / 2, breathe = Math.sin(s * .6) * .006;
      const L = lum(u - ex * (.4 + near) - breathe, v - .12 - ey * (.4 + near) + breathe * .5);   // опущена на 12 %: правый бок уходит в нижний край
      const edge = Math.min(1, (1 - u) / .12) * Math.min(1, v / .1);   // правый и верхний края растворяются в чёрном
      const a = Math.pow(L, .85) * 1.35 * edge;
      if (L < .14 || a < .07) continue;
      if (Math.random() < .005) dig[i] = (dig[i] + 1) % 10;
      g.globalAlpha = Math.min(1, a); g.fillStyle = L > .3 && Math.hypot(r.left + x - MX, r.top + y - MY) < 70 ? '#8b5cff' : '#ebe9e4'; g.fillText(dig[i], x, y);   // фиолетовый = внимание: только у курсора
    }
  }
  const go = () => { if (live && !run) { run = true; requestAnimationFrame(frame); } };
  new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live) { vid.play().catch(() => {}); go(); } else vid.pause(); }).observe(cv);
  vid.addEventListener('loadeddata', go);
  size(); addEventListener('resize', size);
})();
