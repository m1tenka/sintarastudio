// Перенесено из ../site/planet.js без изменений логики
export default function init() {
/* Четвёртая карточка «Остаёмся рядом»: Земля из цифр, три орбиты, серый космос. Рисунок Мити — Figma, рамка 39:75.
   Рисуется внутри карточки, координаты — от её угла. Номер «4» стоит на второй орбите — это спутник; при наведении за ним тянется рой цифр.
   Без наведения всё серое, при наведении возвращается фиолетовый. */
(() => {
  const cv = document.getElementById('sysCanvas'), el = document.querySelectorAll('.sv.on .fc')[3]; if (!cv || !el) return;
  el.append(cv);   // после своего холста карточки: steps.js берёт первый
  let live = false; new IntersectionObserver(([e]) => live = e.isIntersecting).observe(el);
  const g = cv.getContext('2d'), TAU = Math.PI * 2, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, dpr = 1;
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight;   /* без полосы прокрутки, иначе рисунок сжимается */ cv.width = W * dpr; cv.height = H * dpr; };
  size(); addEventListener('resize', size);
  const PL = { x: 72, y: 80, r: 41 };   // место и размер планеты в карточке 313×468
  // орбиты из рисунка Мити, центры подтянуты к планете (смещение ×0.3)
  const ORBS = [{ x: 47, y: 131.5, rx: 134, ry: 99.5, a: .8 }, { x: 18, y: 196, rx: 253, ry: 188, a: .5 }, { x: -17, y: 290, rx: 388, ry: 288, a: .3 }]
    .map(o => ({ ...o, dx: (o.x - PL.x) * .3, dy: (o.y - PL.y) * .3 }));
  const seq = Array.from({ length: 512 }, () => Math.random() * 10 | 0), scat = Array.from({ length: 512 }, () => [Math.random() * TAU, 160 + Math.random() * 380]);
  // космос вокруг: звёздная пыль, две далёкие луны и комета — серыми цифрами, чтобы карточка была в одном ряду с остальными
  // грубая карта Земли 36×18 (по 10°): строки — широта с севера на юг, столбцы — долгота от −180°
  const EARTH = [
    '...........####.....................',
    '....######.#####......#######.......',
    '..########..####...#############....',
    '....########.......#################',
    '.....#######......################..',
    '......######.....##.#############...',
    '.......####......#########..#####...',
    '........###......########...##.##...',
    '..........###.....######......##....',
    '..........#####....#####......####..',
    '...........####....####.......#.....',
    '...........###.....###......#####...',
    '...........##........#.......####...',
    '...........##..................#....',
    '............#.......................',
    '....................................',
    '##########...######...#############.',
    '####################################'];
  const STARS = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), d: Math.random() * 10 | 0, s: 6 + Math.random() * 3, a: .08 + Math.random() * .22, ph: Math.random() * TAU }));
  const MOONS = [{ x: .78, y: .36, r: 9 }, { x: .2, y: .62, r: 6 }];
  const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const S = window.eyeSat = window.eyeSat || { O: 0, hover: 0 };   // общий с scene.js
  let last = 0, hv = 0, hv4 = 0, VIO = '#8b5cff', GRAY1 = VIO;
  let lastF = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    if (!live || t - lastF < 30) return; lastF = t;   // 30 кадров в секунду
    const dt = Math.min(.05, (t - last) / 1000), ts = t / 1000; last = t;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    
    // когда все карточки появились, четвёртая без наведения серая, как остальные; при наведении фиолетовый возвращается
    hv4 += ((S.hover || 0) - hv4) * .08;
    const vk = 1 - (S.settled || 0) * (1 - hv4);
    VIO = `rgb(${235 - 80 * vk | 0},${233 - 117 * vk | 0},${228 + 27 * vk | 0})`;
    const k1 = 1 - (S.settled || 0); GRAY1 = `rgb(${235 - 80 * k1 | 0},${233 - 117 * k1 | 0},${228 + 27 * k1 | 0})`;
    const r0 = el.getBoundingClientRect(), loc = e => { const r = e.getBoundingClientRect(); return { left: r.left - r0.left, right: r.right - r0.left, top: r.top - r0.top, bottom: r.bottom - r0.top, width: r.width, height: r.height }; };
    const C = { left: 0, top: 0, width: W, height: H }, sx = C.width / 313, sy = C.height / 468, s = Math.min(sx, sy);
    const O = 1, A = 1, cx = PL.x * sx, cy = PL.y * sy;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const put = (d, x, y, sz, a, col = VIO) => {
      if (a < .03) return;
      let k = 1;
      // под надписями цифры не гасим: тёмная плашка выглядела как непрозрачный фон у «Stay close»
      sz *= Math.max(.66, Math.min(1, s)); g.globalAlpha = Math.min(1, a * k); g.fillStyle = col; g.font = `${sz}px "JetBrains Mono", monospace`; g.fillText(d, x, y);
    };
    const tr = window.TR || 1, thick = (window.ORB_W || 1) === 2;
    if (O > .01) {
      // орбиты — только внутри карточки
      const M = 0; g.save(); g.beginPath(); g.rect(C.left - M, C.top - M, C.width + 2 * M, C.height + 2 * M); g.clip();   // рамка обрезки сжимается до карточки после появления орбит
      const GRAY = '#ebe9e4', sp = sm(.1, .8, O);
      for (const st of STARS) { if (Math.random() < .002) st.d = Math.random() * 10 | 0;
        put(st.d, C.left + st.x * C.width, C.top + st.y * C.height, st.s, sp * st.a * (.6 + .4 * Math.sin(ts * 1.3 + st.ph)), GRAY); }
      for (const m of MOONS) { const mx = C.left + m.x * C.width, my = C.top + m.y * C.height;
        for (let rr = 0; rr <= m.r; rr += 6) { const n = rr ? Math.round(TAU * rr / 6.5) : 1;
          for (let i = 0; i < n; i++) { const a = i / n * TAU + rr; put(seq[(i * 11 + rr) % seq.length], mx + Math.cos(a) * rr, my + Math.sin(a) * rr, 7, sp * (.32 - rr * .012), GRAY); } } }
      { // комета: медленно ползёт по диагонали, хвост гаснет
        const k = (ts * .02) % 1, hx = C.left + (.15 + .7 * k) * C.width, hy = C.top + (.86 - .3 * k) * C.height;
        for (let i = 0; i < 9; i++) put(seq[(i * 5 + Math.floor(ts * 3)) % seq.length], hx - i * 9, hy + i * 4, 8 - i * .4, sp * .4 * (1 - i / 9), GRAY); }
      const wave = O * Math.hypot(C.width, C.height) * 1.3;          // радиус волны для варианта 4
      // номер «4» карточки — спутник: орбиты расширены ровно так, чтобы вторая проходила через него
      const nEl = el.querySelector('.n'), nb = nEl && loc(nEl), o2 = ORBS[1];
      const nx = nb ? nb.left + nb.width / 2 : 0, ny = nb ? nb.top + nb.height / 2 : 0, o2x = cx + o2.dx * sx, o2y = cy + o2.dy * sy;
      const F = nb ? Math.hypot((nx - o2x) / (o2.rx * sx), (ny - o2y) / (o2.ry * sy)) || 1 : 1;   // и расширяет, и сужает — на любом экране вторая орбита через «4»
      ORBS.forEach((o, j) => {
        const ox = cx + o.dx * sx, oy = cy + o.dy * sy, rx = o.rx * sx * F, ry = o.ry * sy * F;
        const pj = sm(j * .18, .55 + j * .18, O);                     // своя очередь у каждой орбиты
        const rows = thick ? [-7, 0, 7] : [0], shift = Math.floor(ts * (1.2 - j * .3));
        const t0 = -Math.PI / 2;
        for (let th = t0, i = 0; th < t0 + TAU; i++) {
          const c = Math.cos(th), sn = Math.sin(th), x0 = ox + rx * c, y0 = oy + ry * sn, nx = ry * c, ny = rx * sn, nl = Math.hypot(nx, ny) || 1;
          const f = (th - t0) / TAU, step = 10 / (Math.hypot(rx * sn, ry * c) || 1);
          th += step;
          let a = o.a * (.7 + .3 * Math.sin(i * .9 + ts)), px = x0, py = y0;
          if (tr === 1) a *= sm(0, .5, O) * (.4 + .6 * pj);
          if (tr === 2) { if (f > pj) break; if (f > pj - .04) a *= 1.6; }
          if (tr === 3) { const [ang, dist] = scat[(i * 3 + j * 97) % scat.length]; px = x0 + Math.cos(ang) * dist * (1 - pj); py = y0 + Math.sin(ang) * dist * (1 - pj); a *= .2 + .8 * pj; }
          if (tr === 4) { const d = Math.hypot(x0 - cx, y0 - cy); if (d > wave) continue; a *= 1 + 1.5 * Math.max(0, 1 - (wave - d) / 40) * (1 - O); }
          if (nb && px > nb.left - 6 && px < nb.right + 6 && py > nb.top && py < nb.bottom) continue;   // орбита проходит сквозь «4», не поверх неё
          for (const r of rows) put(seq[(i + shift + (r + 7) * 13) % seq.length], px + nx / nl * r, py + ny / nl * r, thick && r ? 7 : 9, a * (r ? .6 : 1), j === 0 ? GRAY1 : VIO);   // первая орбита: фиолетовая, пока карточки появляются, потом серая и при наведении тоже
        }
      });
      if (tr === 4 && O < 1) {
        // фронт волны — тонкое кольцо цифр
        const n = Math.max(12, Math.round(TAU * wave / 12));
        for (let i = 0; i < n; i++) { const a = i / n * TAU; put(seq[(i * 7) % seq.length], cx + Math.cos(a) * wave, cy + Math.sin(a) * wave * .75, 8, .5 * (1 - O)); }
      }
      // при наведении за «4» тянется лёгкий рой цифр по второй орбите — видно, что это спутник
      hv += ((S.hover || 0) - hv) * .06;
      if (nb && hv > .02)   // и вокруг самой «4» — облачко мелких цифр
        for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + ts * (.6 + (i % 3) * .15), r = 17 + (i % 3) * 5;
          put(seq[(i * 19 + Math.floor(ts * 4)) % seq.length], nx + Math.cos(a) * r, ny + Math.sin(a) * r * .8, 7, hv * (.14 + .08 * Math.sin(ts * 2 + i)), i % 3 ? '#ebe9e4' : VIO); }
      if (nb && hv > .02) {
        const rx = o2.rx * sx * F, ry = o2.ry * sy * F, t0 = Math.atan2((ny - o2y) / ry, (nx - o2x) / rx), step = 9 / Math.hypot(rx, ry) * 1.4;
        for (let i = 1; i <= 14; i++) { const th = t0 - i * step, jit = Math.sin(ts * 3 + i) * 2;
          put(seq[(i * 13 + Math.floor(ts * 6)) % seq.length], o2x + rx * Math.cos(th), o2y + ry * Math.sin(th) + jit, 8, hv * .15 * (1 - i / 15), '#ebe9e4'); }
      }
      g.restore();
    }
    // Земля как на примере: одинаковые цифры по сетке широт и долгот, видны материки, океан почти пустой
    const pr = 52 * s, bright = 1;
    const rot = ts * .012 + .4, STEP = 7.2 * Math.PI / 180;   // к нам — Атлантика с Америками, Европой и Африкой, как на примере
    for (let phi = -Math.PI / 2 + STEP / 2; phi < Math.PI / 2; phi += STEP) {
      const cphi = Math.cos(phi), n = Math.max(1, Math.round(TAU * cphi / STEP));
      for (let i = 0; i < n; i++) {
        const lam = i / n * TAU, la = lam + rot, X = cphi * Math.sin(la), Z = cphi * Math.cos(la), Y = -Math.sin(phi);
        if (Z <= .05 || (Z < .4 && i % 2)) continue;                 // обратная сторона не видна; у края шара через одну — иначе цифры налезают
        const row = Math.min(17, Math.floor((Math.PI / 2 - phi) / Math.PI * 18)), colI = Math.floor(lam / TAU * 36) % 36;
        const land = EARTH[row][(colI + 18) % 36] === '#';          // карта начинается с −180°
        const x = X * pr, y = Y * pr;
        const limb = .45 + .55 * Z;
        put(seq[(i * 7 + Math.round(phi * 40)) & 511], cx + x, cy + y, 7, A * bright * limb * (land ? .9 : .07), land ? VIO : '#ebe9e4');
      }
    }
    { const n = Math.round(TAU * (pr + 6) / 9);
      for (let i = 0; i < n; i++) { const a = i / n * TAU, x = Math.cos(a) * (pr + 6), y = Math.sin(a) * (pr + 6);
        put(seq[(i * 3 + Math.floor(ts)) % seq.length], cx + x, cy + y, 6, A * bright * .22 * (.5 + .5 * Math.max(0, -Math.cos(a - 2.3)))); } }   // атмосфера: бледный ободок, ярче со стороны света
    g.globalAlpha = 1;
  }
  requestAnimationFrame(frame);
})();

}
