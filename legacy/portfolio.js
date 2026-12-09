// Перенесено из ../site/portfolio.js без изменений логики
export default function init() {
/* Портфолио списком: названия слева, без наведения всё чёрно-белое.
   Цветная полоса всегда ровная и стоит на строке; кинетика — только в движении её верхнего и нижнего края.
   По пути она целиком меняет цвет; слева — что изменилось, справа — кусок интерфейса, который выходит за края полосы. Основа — два края на пружинах (Flowing Menu, reactbits), код свой.
   Движение «вес»: едет тяжело, при остановке упирается в границу строки и чуть проседает.
   Один раз, при появлении блока, сверху будто толкают импульсом: полоса проносится вниз и открывает за собой строки. */
(() => {
  const root = document.getElementById('pf'); if (!root) return;
  const base = [...root.querySelectorAll('.pf-base .pf-row')], band = root.querySelector('.pf-band'), tint = [...band.children];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, hover = matchMedia('(hover: hover)').matches;
  const WAVE = 1100, DRAG = 2, n = base.length, rowH = () => base[0].offsetHeight, H = () => root.clientHeight;
  const E = (p = 0) => ({ p, v: 0, to: p });
  let T = E(), B = E(), C = E(), S = E();   // края, середина, высота
  let cur = -1, dir = 1, held = false, seen = false, raf = 0, last = 0, wave = 0, py = null;
  const css = k => tint.map(r => r.style.getPropertyValue(k)), rgb = h => [1, 3, 5].map(i => parseInt(h.length < 7 ? h[(i + 1) / 2].repeat(2) : h.slice(i, i + 2), 16));
  const bg = css('--bg-c').map(rgb), fg = css('--fg-c');
  const ui = [...root.querySelectorAll('.pf-ui')], big = tint.map(r => r.querySelector('.pf-f b')), word = big.map(b => b.textContent);
  let spin = 0;
  // кусок интерфейса своей строки; надпись слева набирается из цифр, как глаз на первом экране
  function show(i) {
    ui.forEach((u, j) => u.classList.toggle('on', j === i)); clearInterval(spin); big.forEach((b, j) => b.textContent = word[j]);
    if (i < 0 || reduce) return;
    const t0 = performance.now();
    spin = setInterval(() => {
      const k = (performance.now() - t0) / 420; if (k >= 1) clearInterval(spin);
      big[i].textContent = [...word[i]].map((c, j) => c.trim() && j > k * word[i].length ? Math.random() * 10 | 0 : c).join('');
    }, 45);
  }

  function paint() {
    const a = Math.max(0, T.p), b = Math.min(H(), B.p), hidden = b - a < .6; band.style.visibility = hidden ? 'hidden' : 'visible'; if (hidden) return;
    band.style.clipPath = `inset(${a}px 0 ${H() - b}px 0)`;
    // x — положение между серединами строк; smoothstep держит чистый цвет у самой строки
    const x = Math.max(0, Math.min(n - 1, (T.p + B.p) / 2 / rowH() - .5)), i = Math.min(n - 2, Math.floor(x)), f = x - i, k = f * f * (3 - 2 * f);
    band.style.background = `rgb(${bg[i].map((c, j) => Math.round(c + (bg[i + 1][j] - c) * k))})`; band.style.color = fg[k < .5 ? i : i + 1];
  }
  const spring = (e, k, c, dt) => { e.v += ((e.to - e.p) * k - e.v * c) * dt; e.p += e.v * dt; };
  // полоса у границы строки чуть подаётся к курсору — видно, куда потянет
  const lean = h => { if (!held || cur < 0 || py === null) return 0; const q = (py - cur * h) / h; return q > .7 && cur < n - 1 ? (q - .7) / .3 * 8 : q < .3 && cur > 0 ? -(.3 - q) / .3 * 8 : 0; };
  function move(dt) {
    const h = rowH(), half = dt / 2;
    if (reduce) { T.p = T.to; B.p = B.to; return; }
    if (cur < 0) {   // уход с экрана: края сходятся к своей цели
      for (let i = 0; i < 2; i++) { spring(T, 230, 24, half); spring(B, 230, 24, half); }
      C.p = (T.p + B.p) / 2; C.v = (T.v + B.v) / 2; S.p = B.p - T.p; S.v = 0;
      return;
    }
    const goal = cur * h + h / 2; C.to = goal + lean(h) * .5; S.to = h;
    for (let i = 0; i < 2; i++) { spring(C, 95, 13, half); spring(S, 300, 24, half); }
    T.p = C.p - S.p / 2; B.p = C.p + S.p / 2;
    const past = (C.p - goal) * dir; if (past > 0) dir > 0 ? B.p -= past * .9 : T.p += past * .9;   // упёрлась в границу — проседает
    T.v = B.v = C.v; T.to = cur * h; B.to = T.to + h;
  }
  function step(t) {
    raf = 0; const dt = Math.max(.001, Math.min(.032, (t - last) / 1000)); last = t;
    if (wave && t < wave) return next();
    if (wave) {   // толчок сверху, дальше затухает; строки открываются за передним краем полосы
      const k = Math.min(1, (t - wave) / WAVE), D = 1 - Math.exp(-DRAG), h = rowH(), y = -h + (H() + h) * (1 - Math.exp(-DRAG * k)) / D;
      T = E(y); B = E(y + h); open(y + h);
      if (k === 1) { wave = 0; open(); T = E(H()); B = E(H()); if (held && py !== null) go(Math.max(0, Math.min(n - 1, Math.floor(py / rowH()))), py); }
      paint(); return next();
    }
    move(dt);
    if (B.p < T.p) T.p = B.p = (B.p + T.p) / 2;
    const still = [T, B].every(e => Math.abs(e.to - e.p) < .2 && Math.abs(e.v) < 3) && Math.abs(S.v) < 3;
    if (still) { T.p = T.to; B.p = B.to; T.v = B.v = 0; }
    paint();
    if (!still) next();
  }
  const list = root.querySelector('.pf-base'), all = document.getElementById('pfAll'), more = document.getElementById('pfMore');
  // открыть список до y; без аргумента — целиком
  const open = y => { list.style.clipPath = y === undefined ? '' : `inset(0 0 ${Math.max(0, H() - y)}px 0)`; if (y === undefined) all.style.opacity = ''; };
  const next = () => { if (!raf) raf = requestAnimationFrame(step); };
  function go(i, y) {
    const h = rowH(), mid = i * h + h / 2;
    if (B.p - T.p < 1) { const p = y === undefined ? mid : y <= mid ? i * h : (i + 1) * h; T = E(p); B = E(p); C = E(p); S = E(0); S.to = h; dir = y > mid ? -1 : 1; }
    else if (i !== cur) { dir = mid > (T.p + B.p) / 2 ? 1 : -1; }
    if (i !== cur) show(i);
    cur = i; T.to = i * h; B.to = (i + 1) * h; next();
  }
  function leave(y) { cur = -1; show(-1); const m = (T.p + B.p) / 2; T.to = B.to = y === undefined ? m : y <= 0 ? 0 : y >= H() ? H() : m; dir = y >= H() ? 1 : -1; next(); }
  function release(y) { held = false; py = null; if (!wave) leave(y); }
  if (hover) {
    root.addEventListener('pointermove', e => { py = e.clientY - root.getBoundingClientRect().top; held = true; if (!seen || wave) return;
      const i = Math.max(0, Math.min(n - 1, Math.floor(py / rowH()))); i !== cur ? go(i, py) : next(); });
    root.addEventListener('pointerleave', e => release(e.clientY - root.getBoundingClientRect().top));
  }
  base.forEach((r, i) => r.addEventListener('focus', () => { if (hover && root.matches(':hover')) return; held = true; seen = true; wave = 0; open(); go(i); }));
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget) && !(hover && root.matches(':hover'))) release(); });
  if (reduce) seen = true;
  else {
    open(0); all.style.opacity = 0;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); if (seen) return; seen = true; wave = performance.now() + 150; next(); }, { threshold: .35 }); io.observe(root);
  }
  if (matchMedia('(max-width: 900px)').matches) { const mid = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('lit', e.isIntersecting)), { rootMargin: '-50% 0px -49% 0px' }); base.forEach(r => mid.observe(r)); }
  addEventListener('resize', () => { if (cur >= 0) { const h = rowH(); T = E(cur * h); B = E(T.p + h); C = E(T.p + h / 2); S = E(h); } next(); });
  paint();

  all.onclick = () => { const open = more.classList.toggle('open'); more.inert = !open; all.setAttribute('aria-expanded', open); all.textContent = open ? 'Свернуть' : 'Все проекты'; };
  more.addEventListener('transitionend', () => window.ScrollTrigger && ScrollTrigger.refresh());
})();

}
