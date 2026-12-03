/* Второй экран: полёт камеры из цифр — солнечная система → планета → атмосфера → поверхность.
   window.planet.set(p) задаёт прогресс 0…1 от прокрутки; камера держит Пхукет в центре внимания.
   Города, где мы работаем, светятся фиолетовым и связаны дугами. */
(() => {
  const cv = document.getElementById('planetCanvas'); if (!cv) return;
  const g = cv.getContext('2d'), TAU = Math.PI * 2, ACC = '139,92,255';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let CELL = 11, LAY = 'left', W = 0, H = 0, dpr = 1, cols = 0, rows = 0, seeds, atlas, S = 0, live = false, P = 0;
  const tex = { w: 512, h: 256, d: null };
  // [долгота, широта]
  const CITY = { phuket: [98.4, 7.9], bali: [115.2, -8.6], hcmc: [106.7, 10.8], bangkok: [100.5, 13.8], almaty: [76.9, 43.2], moscow: [37.6, 55.8], dubai: [55.3, 25.2], tbilisi: [44.8, 41.7] };
  const LINKS = [['phuket', 'bali'], ['phuket', 'hcmc'], ['phuket', 'bangkok'], ['bangkok', 'almaty'], ['almaty', 'moscow'], ['moscow', 'tbilisi'], ['tbilisi', 'dubai'], ['dubai', 'phuket']];
  const toL = lon => (lon + 180) / 360 * TAU, rad = d => d * Math.PI / 180;
  const LAT0 = rad(CITY.phuket[1]), L0 = toL(CITY.phuket[0]);
  let rot = L0 - .5;

  const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; });
  const lum = (img, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    x.drawImage(img, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data, o = new Float32Array(w * h);
    for (let i = 0; i < o.length; i++) o[i] = d[i * 4] / 255; return o; };

  function size() {
    dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; cols = Math.ceil(W / CELL); rows = Math.ceil(H / CELL);
    seeds = new Float32Array(cols * rows).map(() => Math.random());
    S = Math.round(CELL * dpr); atlas = document.createElement('canvas'); atlas.width = S * 10; atlas.height = S;
    const a = atlas.getContext('2d'); a.font = `${Math.round(S * 1.05)}px "JetBrains Mono", monospace`; a.textAlign = 'center'; a.textBaseline = 'middle'; a.fillStyle = '#f2f0eb';
    for (let k = 0; k < 10; k++) a.fillText(k, S * k + S / 2, S / 2);
  }

  const sm = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  const lerp = (a, b, t) => a + (b - a) * t;
  // ключевые кадры камеры: радиус Земли (доля высоты) и центр; картинка поднимается снизу вверх
  const KEY = [
    { p: 0, r: .014, x: .3, y: .8 },              // 1 · солнечная система, внизу
    { p: .33, r: .2, x: .24, y: .62 },            // 2 · планета, ниже центра
    { p: .66, r: 1.1, x: .24, y: .56 - 1.1 },     // 3 · планета вверху, её низ чуть ниже центра
    { p: 1, r: 2.4, x: .24, y: .45 }              // 4 · поверхность заполняет кадр, снизу поднимается земля
  ];
  function cam(p) {
    let i = 0; while (i < KEY.length - 2 && p > KEY[i + 1].p) i++;
    const a = KEY[i], b = KEY[i + 1], t = sm((p - a.p) / (b.p - a.p));
    const dx = { left: -.05, center: .26, right: .5 }[LAY];
    return { R: Math.exp(lerp(Math.log(a.r), Math.log(b.r), t)) * H, cx: (lerp(a.x, b.x, t) + dx) * W, cy: lerp(a.y, b.y, t) * H };
  }

  // поворот сферы: долгота rot смотрит на нас, наклон — широта Пхукета
  let ct = Math.cos(LAT0), st = Math.sin(LAT0);
  const project = ([lon, lat], C, alt = 1) => {
    const la = rad(lat), a = toL(lon) - rot, X = Math.cos(la) * Math.sin(a), Y = Math.sin(la), Z = Math.cos(la) * Math.cos(a);
    const Y2 = Y * ct - Z * st, Z2 = Y * st + Z * ct;
    return { x: C.cx + X * C.R * alt, y: C.cy - Y2 * C.R * alt, z: Z2 };
  };
  const slerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];

  function digit(i, j, b, t) {
    if (b < .07) return;
    const s = seeds[j * cols + i], d = (s * 10 + (s > .93 ? t / 260 : 0)) % 10 | 0;
    g.globalAlpha = Math.min(1, b);
    g.drawImage(atlas, d * S, 0, S, S, i * CELL * dpr, j * CELL * dpr, S, S);
  }

  function drawSystem(C, t, fade) {
    if (fade <= 0) return;
    // солнце и орбиты в масштабе камеры: при приближении к Земле уезжают за кадр
    const k = C.R / (KEY[0].r * H), sx = C.cx - .2 * W * k, sy = C.cy - .02 * H * k, flat = .3, orbits = [.06, .11, .2, .29];
    const sunR = Math.max(6, .028 * W * k);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = (i + .5) * CELL, y = (j + .5) * CELL, rr = Math.hypot(x - sx, (y - sy) / flat), ds = Math.hypot(x - sx, y - sy);
      let b = ds < sunR ? 1 - ds / sunR * .5 : 0;
      if (!b) for (const o of orbits) if (Math.abs(rr - o * W * k) < CELL * .55 && seeds[j * cols + i] < .5) { b = .35; break; }
      if (b) digit(i, j, b * fade, t);
    }
    // планеты на орбитах (Землю рисует сфера)
    g.fillStyle = '#f2f0eb';
    [[0, 2.1], [1, 4.4], [3, .9]].forEach(([o, a]) => { const r = orbits[o] * W * k, x = sx + Math.cos(a + t / 40000) * r, y = sy + Math.sin(a + t / 40000) * r * flat;
      g.globalAlpha = .8 * fade; g.beginPath(); g.arc(x * dpr, y * dpr, 2.2 * dpr, 0, TAU); g.fill(); });
    g.globalAlpha = 1;
  }

  function drawEarth(C, t) {
    const { R, cx, cy } = C, L = [.74, .44, .51];
    const xMax = W * (W > 900 && LAY === 'left' ? .42 : 1);
    const i0 = Math.max(0, (cx - R * 1.05) / CELL | 0), i1 = Math.min(cols, Math.ceil(Math.min(cx + R * 1.05, xMax) / CELL));
    const j0 = Math.max(0, (cy - R * 1.05) / CELL | 0), j1 = Math.min(rows, Math.ceil((cy + R) / CELL));
    const atm = Math.max(CELL, R * .025);
    if (R < CELL * 1.2) { g.fillStyle = '#f2f0eb'; g.beginPath(); g.arc(cx * dpr, cy * dpr, 2.6 * dpr, 0, TAU); g.fill(); return; }
    for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
      const dx = ((i + .5) * CELL - cx) / R, dy = ((j + .5) * CELL - cy) / R, d2 = dx * dx + dy * dy;
      if (d2 > 1) { // атмосфера: редкие тусклые цифры над краем
        const h = (Math.sqrt(d2) - 1) * R; if (h < atm && seeds[j * cols + i] < .35) digit(i, j, .32 * (1 - h / atm), t); continue; }
      const nz = Math.sqrt(1 - d2), Y2 = -dy, Y = Y2 * ct + nz * st, Z = -Y2 * st + nz * ct;
      const lon = Math.atan2(dx, Z) + rot, lat = Math.asin(Math.max(-1, Math.min(1, Y)));
      const u = (((lon / TAU) % 1) + 1) % 1, v = .5 - lat / Math.PI;
      const c = tex.d[(Math.min(tex.h - 1, v * tex.h | 0)) * tex.w + (u * tex.w | 0)];
      const day = Math.pow(Math.max(0, dx * L[0] - dy * L[1] + nz * L[2]), 1.6);
      digit(i, j, c * 1.7 * (1 - day * .4) + day * .4 + .1, t);
    }
    if (R < CELL * 3) return;
    // связи и города
    g.globalAlpha = 1; g.lineWidth = dpr; g.strokeStyle = `rgba(${ACC},.55)`;
    const vis = p => p.z > .05 && p.x < xMax && p.y < H + 20;
    for (const [a, b] of LINKS) {
      g.beginPath(); let pen = false;
      for (let k = 0; k <= 32; k++) { const t2 = k / 32, p = project(slerp(CITY[a], CITY[b], t2), C, 1 + Math.sin(t2 * Math.PI) * .1);
        if (!vis(p)) { pen = false; continue; }
        pen ? g.lineTo(p.x * dpr, p.y * dpr) : g.moveTo(p.x * dpr, p.y * dpr); pen = true; }
      g.stroke();
    }
    for (const k in CITY) { const p = project(CITY[k], C); if (!vis(p)) continue;
      const pulse = .75 + .25 * Math.sin(t / 500 + p.x), r = (2 + (k === 'phuket' ? 1 : 0)) * dpr * Math.min(2, 1 + R / H * .15);
      const glow = g.createRadialGradient(p.x * dpr, p.y * dpr, 0, p.x * dpr, p.y * dpr, r * 4);
      glow.addColorStop(0, `rgba(${ACC},${.6 * pulse})`); glow.addColorStop(1, `rgba(${ACC},0)`);
      g.fillStyle = glow; g.beginPath(); g.arc(p.x * dpr, p.y * dpr, r * 4, 0, TAU); g.fill();
      g.fillStyle = `rgba(${ACC},1)`; g.beginPath(); g.arc(p.x * dpr, p.y * dpr, r, 0, TAU); g.fill(); }
  }

  let last = 0;
  function frame(t) {
    if (live && !reduce) requestAnimationFrame(frame);
    if (t - last < 33) return; last = t;
    rot = L0 - .5 + Math.sin(t / 30000) * .25;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    if (!tex.d) return;
    const C = cam(P);
    // наклоняем шар так, чтобы видимая часть диска смотрела на Пхукет
    const dyv = Math.max(-1, Math.min(1, (H * .35 - C.cy) / C.R)), th = LAT0 + Math.asin(Math.max(0, dyv)) * .9;
    ct = Math.cos(th); st = Math.sin(th);
    drawSystem(C, t, 1 - sm((P - .1) / .18));
    drawEarth(C, t);
    g.globalAlpha = 1;
  }

  load('img/planet-tex.webp').then(a => { tex.d = lum(a, tex.w, tex.h); size(); frame(performance.now()); });
  new ResizeObserver(() => { if (!tex.d) return; size(); last = 0; frame(performance.now()); }).observe(cv);
  new IntersectionObserver(([e]) => { const was = live; live = e.isIntersecting; if (live && !was) requestAnimationFrame(frame); }).observe(cv);
  window.planet = {
    set: p => { P = p; if (reduce || !live) { last = 0; frame(performance.now()); } },
    layout: m => { LAY = m || 'left'; last = 0; frame(performance.now()); },
    cell: c => { CELL = c; if (tex.d) { size(); last = 0; frame(performance.now()); } }
  };
})();
