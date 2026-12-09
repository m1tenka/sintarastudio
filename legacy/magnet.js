// Перенесено из ../site/magnet.js без изменений логики
export default function init() {
/* Магнит как у знака: фиолетовые линии тянутся к курсору.
   Кнопки: при наведении фиолетовыми загораются рамка и надпись (фон не меняется), край чуть тянется к курсору.
   Пункты меню: линия-струна вырастает из точки, где вошёл курсор, в обе стороны, затухающе дрожит,
   тянется к курсору; при уходе стягивается к точке выхода. */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg', OUT = 18;   // запас вокруг, чтобы вытянутый край не обрезался
  const items = [];
  const LAYERS = [{ a: .22, o: 1 }, { a: .6, o: .7 }, { a: 1, o: .45 }];   // внешний — чуть-чуть, средний — больше, внутренний — сильнее всех
  // низ самого слова (у пунктов меню большие отступы для пальца): линия встаёт под буквами
  const textBottom = el => { const t = [...el.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()); if (!t) return el.offsetHeight; const rg = document.createRange(); rg.selectNodeContents(t); return rg.getBoundingClientRect().bottom - el.getBoundingClientRect().top; };
  function add(el, kind) {
    // три контура, как кольца знака: в покое лежат друг на друге, к курсору тянутся по-разному
    const svg = document.createElementNS(NS, 'svg'), paths = LAYERS.map(() => document.createElementNS(NS, 'path'));
    svg.classList.add('mg', 'mg-' + kind); svg.setAttribute('aria-hidden', 'true'); svg.append(...paths);
    el.classList.add('mg-host'); el.prepend(svg);
    const it = { el, kind, svg, paths, k: 0, tk: 0, f: 0, tf: 0, m: [0, 0], tm: [0, 0], ox: 0, v: 0, ph: 0 };
    const edgeX = () => { const r = el.getBoundingClientRect(); return Math.max(0, Math.min(r.width, mx - r.left)); };
    el.addEventListener('pointerenter', e => { mx = e.clientX; my = e.clientY;
      if (kind === 'link') { it.ty = textBottom(el); if (it.f < .05) it.ox = edgeX(); it.v = reduce ? 0 : 4; it.ph = 0; }   // струну задели: растёт от точки входа
      it.tf = 1; el.classList.add('mg-hot'); wake(); });
    el.addEventListener('pointerleave', e => { mx = e.clientX; my = e.clientY; if (kind === 'link') it.ox = edgeX(); it.tf = 0; el.classList.remove('mg-hot'); wake(); });
    items.push(it);
  }
  document.querySelectorAll('.cta-top, .sg-go, .kt-form button[type="submit"], .case-talk, .wk-all').forEach(el => add(el, 'btn'));
  document.querySelectorAll('#topNav a, .ft-n a, .mm nav a, .pr-tab, .pj-row a').forEach(el => add(el, 'link'));

  let mx = -1e4, my = -1e4, run = false;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; wake(); }, { passive: true });
  function wake() { if (!run) { run = true; requestAnimationFrame(tick); } }

  const pull = (x, y, px, py, amp, sig) => {   // точка контура смещается к курсору, сильнее всего ближайшая
    const dx = px - x, dy = py - y, d = Math.hypot(dx, dy) || 1, f = Math.exp(-d * d / (2 * sig * sig));
    const s = Math.min(amp * f, d * .9);
    return [x + dx / d * s, y + dy / d * s];
  };
  function drawBtn(it, w, h) {
    const st = 4, [px, py] = it.m, op = Math.max(it.f, it.k * .5);
    LAYERS.forEach((L, li) => {
      const amp = reduce ? 0 : 6 * it.k * L.a, pts = [];
      const edge = (x0, y0, x1, y1) => { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / st));
        for (let i = 0; i < n; i++) { const t = i / n; pts.push(pull(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, px, py, amp, 34)); } };
      edge(0, 0, w, 0); edge(w, 0, w, h); edge(w, h, 0, h); edge(0, h, 0, 0);
      const p = it.paths[li]; p.setAttribute('d', 'M' + pts.map(q => (q[0] + OUT).toFixed(1) + ',' + (q[1] + OUT).toFixed(1)).join('L') + 'Z');
      p.style.strokeOpacity = (op * (li ? L.o : 1)).toFixed(3);   // фон не заливается: горят только контуры
    });
  }
  function drawLink(it, w, h) {
    const y0 = (it.ty || h) + 4, [px, py] = it.m;
    const g = reduce ? (it.tf ? 1 : 0) : it.f, a = it.ox * (1 - g), b = it.ox + (w - it.ox) * g;   // видимый отрезок растёт от точки входа
    LAYERS.forEach((L, li) => {
      const p = it.paths[li];
      if (b - a < .5) { p.setAttribute('d', ''); return; }
      const amp = reduce ? 0 : 3.5 * it.k * L.a, pts = [];
      for (let x = a; x <= b + .01; x += 2) {
        const [qx, qy] = pull(x, y0, px, py, amp, 22);
        const wob = it.v * L.a * Math.sin(Math.PI * (x - a) / (b - a || 1)) * Math.cos(it.ph + li * .6);   // затухающая дрожь струны
        pts.push([qx, qy + wob]);
      }
      p.setAttribute('d', 'M' + pts.map(q => (q[0] + OUT).toFixed(1) + ',' + (q[1] + OUT).toFixed(1)).join('L'));
      p.style.strokeOpacity = (Math.min(1, g * 1.6) * (li ? L.o : 1)).toFixed(3);
    });
  }
  function tick() {
    let busy = false;
    const rects = items.map(it => it.el.getBoundingClientRect());   // сначала все чтения, потом записи — иначе пересчёт раскладки на каждый элемент (аудит 26.11)
    items.forEach((it, idx) => {
      const r = rects[idx]; if (!r.width) return;
      const w = r.width, h = r.height;
      // насколько курсор близко к прямоугольнику: 1 внутри, гаснет за 70 px
      const ox = Math.max(r.left - mx, 0, mx - r.right), oy = Math.max(r.top - my, 0, my - r.bottom);
      it.tk = it.kind === 'link' ? it.tf : Math.max(it.tf, Math.max(0, 1 - Math.hypot(ox, oy) / 70) * .6);
      it.tm[0] = mx - r.left; it.tm[1] = my - r.top;
      it.m[0] += (it.tm[0] - it.m[0]) * .25; it.m[1] += (it.tm[1] - it.m[1]) * .25;
      it.k += (it.tk - it.k) * .14; it.f += (it.tf - it.f) * (it.kind === 'link' ? (it.tf ? .1 : .16) : .18);
      if (it.kind === 'link') { it.ph += .55; it.v *= .92; }
      if (it.w !== w || it.h !== h) { it.w = w; it.h = h; it.svg.setAttribute('width', w + OUT * 2); it.svg.setAttribute('height', h + OUT * 2); }   // размер пишем только при изменении
      if (it.k < .002 && it.f < .002) { if (!it.clear) { it.paths.forEach(p => p.setAttribute('d', '')); it.clear = true; } return; }
      it.clear = false;
      (it.kind === 'btn' ? drawBtn : drawLink)(it, w, h);
      if (Math.abs(it.tk - it.k) > .003 || Math.abs(it.tf - it.f) > .003 || it.v > .05 || Math.hypot(it.tm[0] - it.m[0], it.tm[1] - it.m[1]) > .3) busy = true;
    });
    if (busy) requestAnimationFrame(tick); else run = false;
  }
})();

}
