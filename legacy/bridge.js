// Перенесено из ../site/bridge.js без изменений логики
export default function init() {
/* Гладь воды из цифр в первой карточке «Смотрим со стороны»: рисуется только внутри карточки, координаты — от её угла.
   Без наведения серая на 30 %, будто кто-то хаотично водит пальцем; настоящая мышь оставляет фиолетовый развод клином. */
(() => {
  const cv = document.getElementById('bridgeCanvas'), el = document.querySelector('.sv.on .fc'); if (!cv || !el) return;
  el.prepend(cv); let live = false; new IntersectionObserver(([e]) => live = e.isIntersecting).observe(el);
  const g = cv.getContext('2d'), CELL = 14, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const S = window.water1 = window.water1 || { hover: 0, open: 0, show: 0 };
  let W, H, dpr, pts = [], drops = [], lastDrop = 0, hv = 0, offX = 0, offY = 0, mouseAt = -1e4, lastGhost = 0, trail = [];
  const TRAIL = 1300;   // сколько живёт след пальца, мс
  const GP = [0, 1, 2, 3].map(() => Math.random() * 6.28);   // свои фазы на каждую загрузку — путь каждый раз другой
  function size() {
    dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
    pts = []; for (let y = -CELL / 2; y < H; y += CELL) for (let x = -CELL / 2; x < W; x += CELL)   // с запасом: сетка сдвигается вправо и вниз под цифру 1
     
      pts.push({ x, y, ox: 0, oy: 0, vx: 0, vy: 0, d: Math.random() * 10 | 0, a: .06 + Math.random() * .1, h: 0 });
  }
  // цифры заранее нарисованы в атлас (серые и фиолетовые) — drawImage намного дешевле fillText для тысяч цифр
  const A = 16, atlas = document.createElement('canvas');
  const drawAtlas = () => { const k = Math.min(2, devicePixelRatio || 1); atlas.width = A * 10 * k; atlas.height = A * 2 * k; const a = atlas.getContext('2d'); a.scale(k, k);
    a.font = '11px "JetBrains Mono", monospace'; a.textAlign = 'center'; a.textBaseline = 'middle';
    for (let i = 0; i < 10; i++) { a.fillStyle = '#f2f0eb'; a.fillText(i, A * i + A / 2, A / 2); a.fillStyle = '#8b5cff'; a.fillText(i, A * i + A / 2, A * 1.5); } };
  drawAtlas(); document.fonts.ready.then(drawAtlas);
  let lastF = 0;
  function frame(tf) {
    requestAnimationFrame(frame);
    if (tf - lastF < 30) return; lastF = tf;   // 30 кадров в секунду — вода спокойная, больше не нужно
    if (!live) return;   // карточки нет на экране
    hv += ((S.hover || 0) - hv) * .06;
    const open = 0, rect = { l: 0, t: 0, r: W, b: H }, vis = S.show || 0;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    if (vis < .01) return;
    // без мыши в карточке будто кто-то водит по глади: плавно и хаотично, каждый раз по-разному, изредка ненадолго выходя за край
    { const n = performance.now();
      if (el && open < .3 && n - mouseAt > 1200 && n - lastGhost > 80 && !reduce) { const b = { left: 0, top: 0, width: W, height: H }, q = n / 1000;
        const wx = .62 * Math.sin(q * .37 + GP[0]) + .38 * Math.sin(q * .83 + GP[1]), wy = .62 * Math.sin(q * .29 + GP[2]) + .38 * Math.sin(q * .71 + GP[3]);
        drops.push({ x: b.left + b.width * (.5 + .56 * wx), y: b.top + b.height * (.5 + .54 * wy), t: n }); lastGhost = n; } }
    const t = performance.now(), I = (.3 + .7 * Math.max(hv, open)) * vis;   // без наведения — 30 %
    const aK = atlas.width / (A * 10);
    drops = drops.filter(d => t - d.t < 2200).slice(-24);
    trail = trail.filter(q => t - q.t < TRAIL).slice(-26);
    // цифра 1 вписана в гладь: вокруг неё цифры воды стоят вплотную, но не поверх, и она качается на воде вместе с ними
    const num = el && open < .5 ? el.querySelector('.n') : null, nb = num;   // нужен только сам факт и offsetLeft/Top — без чтения положения каждый кадр (аудит 26.11)
    const cb = { left: 0, top: 0 };   // центр цифры без её покачивания — от карточки, а не от сдвинутой цифры
    const ncx = nb ? cb.left + num.offsetLeft + num.offsetWidth / 2 : -1e4, ncy = nb ? cb.top + num.offsetTop + num.offsetHeight / 2 : -1e4; let bob = null, bd = 1e9;
    // сетка воды выровнена по цифре 1
    if (nb) { offX = ((ncx - CELL / 2) % CELL + CELL) % CELL; offY = ((ncy - CELL) % CELL + CELL) % CELL; }   // по рисунку Мити (Figma 47:2): столбец через центр цифры 1, а ряды — на полшага выше и ниже её центра, цифра занимает место двух рядов
    for (const p of pts) {
      if (p.x < rect.l - 20 || p.x > rect.r + 20 || p.y < rect.t - 20 || p.y > rect.b + 20) continue;
      p.vx += -p.ox * .06; p.vy += -p.oy * .06; p.vx *= .86; p.vy *= .86; p.ox += p.vx; p.oy += p.vy; p.h *= .95;
      let gx = 0, gy = 0, rb = 0, vb = 0;
      for (const d of drops) { const age = t - d.t, dx = p.x - d.x, dy = p.y - d.y; if (dx > 140 || dx < -140 || dy > 140 || dy < -140) continue; const dist = Math.hypot(dx, dy) || 1;
        const band = Math.exp(-((dist - age * .05) ** 2) / 260); if (band < .01) continue;
        const amp = band * Math.exp(-age / 900); gx += dx / dist * amp; gy += dy / dist * amp; rb += amp; }   // фиолетовое — только гребень отдельного кольца, без сложения в пятно
      const s1 = Math.sin(p.x * .012 + p.y * .006 - t * .0011), s2 = Math.sin(p.y * .015 - p.x * .004 - t * .0007);
      const amb = reduce ? 0 : (s1 + s2) * .5;
      const ax = s2 * 1.5 + Math.max(-2.5, Math.min(2.5, gx * 1.6)), ay = amb * 3.5 + Math.max(-2.5, Math.min(2.5, gy * 1.6));
      g.globalAlpha = Math.min(1, (p.a + Math.max(0, amb) * .1 + Math.min(.12, rb * .08) + Math.min(1, Math.hypot(p.ox, p.oy) / 30) * .5 + p.h * .45) * (.35 + .65 * I) * vis);
      // фиолетовый у гребня волны — только у живой воды (наведение или фон портфолио)
      // фиолетовым подкрашивается только рябь от настоящей мыши — ярко, тем же цветом, что номер карточки при наведении
      // след пальца: за курсором клин с двумя расходящимися краями, они расширяются с возрастом следа; бока неровные
      for (const q of trail) { const age = t - q.t, dx = p.x - q.x, dy = p.y - q.y; if (dx > 120 || dx < -120 || dy > 120 || dy < -120) continue; const d = Math.hypot(dx, dy); if (d > 120) continue;
        const side = Math.sign(dx * q.ny - dy * q.nx) || 1, wid = (6 + age * .05) * (side > 0 ? q.a : 2 - q.a), sg = 3.5 + age * .009;
        const v = (Math.exp(-((d - wid) ** 2) / (2 * sg * sg)) + .12 * Math.exp(-((d / Math.max(4, wid)) ** 2))) * (1 - age / TRAIL) ** 1.3;
        if (v > vb) vb = v; }
      const vk0 = Math.max(0, Math.min(1, (vb - .12) / .6)), vk = vk0 * vk0 * (3 - 2 * vk0);
      const va = vk > .08 ? Math.max(g.globalAlpha, Math.min(1, .25 + .75 * vk) * vis) : 0;
      if (p.h > .3 && Math.random() < .05) p.d = Math.random() * 10 | 0;
      const qx = p.x + offX, qy = p.y + offY;
      if (nb) { const d = Math.hypot(qx - ncx, qy - ncy); if (d < bd) { bd = d; bob = [p.ox + ax, p.oy + ay]; }
        if (Math.abs(qx - ncx) < num.offsetWidth / 2 + 2 && Math.abs(qy - ncy) < num.offsetHeight / 2 - 4) continue; }
      const X = qx + p.ox + ax - A / 2, Y = qy + p.oy + ay - A / 2;
      if (va) { g.globalAlpha = va * (1 - vk); g.drawImage(atlas, p.d * A * aK, 0, A * aK, A * aK, X, Y, A, A); g.globalAlpha = va * vk; g.drawImage(atlas, p.d * A * aK, A * aK, A * aK, A * aK, X, Y, A, A); }
      else g.drawImage(atlas, p.d * A * aK, 0, A * aK, A * aK, X, Y, A, A);
    }
    if (num) num.style.transform = bob ? `translate(${bob[0].toFixed(1)}px,${bob[1].toFixed(1)}px)` : '';
    g.globalAlpha = 1;
  }
  size(); addEventListener('resize', size); requestAnimationFrame(frame);
  el.addEventListener('pointermove', e => { if (reduce) return; const r = el.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top; const n = performance.now(); if (n - lastDrop < 60) return; drops.push({ x: X, y: Y, t: n }); lastDrop = n; mouseAt = n;
    const last = trail[trail.length - 1], mx = last ? X - last.x : 1, my = last ? Y - last.y : 0, ml = Math.hypot(mx, my) || 1;
    if (!last || ml > 6) trail.push({ x: X, y: Y, t: n, nx: mx / ml, ny: my / ml, a: .8 + Math.random() * .4 }); });   // точки следа пальца; a — неровность боков
})();

}
