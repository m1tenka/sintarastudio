/* Второй экран: планета с кольцом из точек. Своя реализация по мотивам «Saturn» (tomxor / Sakushu),
   их код не используется — у оригинала некоммерческая лицензия.
   Точки ближе к нам крупнее и ярче; часть кольца фиолетовая — «суть», которую видим мы.
   window.planet.set(p) — прогресс прокрутки 0…1: планета чуть приближается, фиолетового становится больше. */
(() => {
  const cv = document.getElementById('planetCanvas'); if (!cv) return;
  const g = cv.getContext('2d'), TAU = Math.PI * 2, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, dpr = 1, P = 0, live = false;
  // шар: равномерные точки по сфере (спираль Фибоначчи)
  const N = 650, sph = [];
  for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    sph.push([Math.cos(a) * r, y, Math.sin(a) * r, Math.random()]); }
  // кольцо: точки в плоском диске между 1.35 и 2.2 радиуса
  const M = 700, ring = [];
  for (let i = 0; i < M; i++) { const rr = 1.35 + Math.pow(Math.random(), .8) * .85, a = Math.random() * TAU;
    ring.push([Math.cos(a) * rr, 0, Math.sin(a) * rr, Math.random()]); }

  // цифры заранее рисуем в атлас: строка светлых и строка фиолетовых, шрифт как у глаза
  const A = 32, atlas = document.createElement('canvas'); atlas.width = A * 10; atlas.height = A * 2;
  const drawAtlas = () => { const a = atlas.getContext('2d'); a.clearRect(0, 0, atlas.width, atlas.height);
    a.font = `${A * .95}px "JetBrains Mono", monospace`; a.textAlign = 'center'; a.textBaseline = 'middle';
    for (let k = 0; k < 10; k++) { a.fillStyle = '#f2f0eb'; a.fillText(k, A * k + A / 2, A / 2); a.fillStyle = 'rgb(139,92,255)'; a.fillText(k, A * k + A / 2, A * 1.5); } };
  drawAtlas(); document.fonts.ready.then(() => { drawAtlas(); frame(performance.now()); });
  function size() { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; }

  const TILT = .42, ROLL = -.32;   // наклон кольца к нам и поворот в кадре
  const ct = Math.cos(TILT), st = Math.sin(TILT), cr = Math.cos(ROLL), sr = Math.sin(ROLL);
  function proj(x, y, z, spin) {
    const cs = Math.cos(spin), ss = Math.sin(spin);
    let X = x * cs + z * ss, Z = -x * ss + z * cs, Y = y;          // вращение вокруг оси
    const Y2 = Y * ct - Z * st, Z2 = Y * st + Z * ct;               // наклон к зрителю
    return [X * cr - Y2 * sr, X * sr + Y2 * cr, Z2];                // поворот в плоскости экрана
  }

  function frame(t) {
    if (live && !reduce) requestAnimationFrame(frame);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const R = Math.min(W, H) * (.14 + .03 * P), cx = W * (W > 900 ? .27 : .5), cy = H * .55;
    const spin = t * .00012, vio = .18 + .5 * P;                     // доля фиолетового растёт с прокруткой
    const pts = [];
    for (const [x, y, z, s] of sph) { const [X, Y, Z] = proj(x, y, z, spin); pts.push([X, Y, Z, s, 0]); }
    for (const [x, y, z, s] of ring) { const [X, Y, Z] = proj(x, y, z, spin * .6); pts.push([X, Y, Z, s, 1]); }
    pts.sort((a, b) => a[2] - b[2]); g.imageSmoothingEnabled = true;
    for (const [X, Y, Z, s, isRing] of pts) {
      if (!isRing && Z < -.05) continue;   // обратная сторона шара не видна
      // задняя часть кольца прячется за шаром
      if (isRing && Z < 0 && X * X + Y * Y < 1) continue;
      const light = isRing ? .55 + .45 * Z / 2.2 : .25 + .75 * Math.max(0, Z * .6 + X * -.5 + Y * -.45);
      const sz = 7 + light * 6;   // размер цифры: ближние крупнее
      const v = isRing ? s < vio : s < vio * .12;
      g.globalAlpha = v ? .55 + .45 * light : .15 + .8 * light;
      g.drawImage(atlas, (s * 10 | 0) * A, v ? A : 0, A, A, cx + X * R - sz / 2, cy + Y * R - sz / 2, sz, sz);
    }
    g.globalAlpha = 1;
  }

  size(); frame(performance.now());
  new ResizeObserver(() => { size(); frame(performance.now()); }).observe(cv);
  new IntersectionObserver(([e]) => { const was = live; live = e.isIntersecting; if (live && !was) requestAnimationFrame(frame); }).observe(cv);
  window.planet = { set: p => { P = p; if (reduce || !live) frame(performance.now()); }, layout() {}, cell() {} };
})();
