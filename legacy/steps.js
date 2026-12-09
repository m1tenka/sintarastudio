// Перенесено из ../site/steps.js без изменений логики
export default function init() {
/* Поле цифр в карточках второго блока. Без наведения все карточки серые на 30 %; живёт та, что под мышью — у неё появляется фиолетовый.
   Номер карточки стоит справа вверху и всегда горит — он часть рисунка.
   1 · Видим     — полотно цифр на всю карточку, из левого верхнего угла идут волны; номер качается на волне;
   2 · Изучаем   — паутина: лучи от двойки, дальше ветвится, на надписи не заходит; узлы тянутся к мышке;
   3 · Развиваем — потоки снизу вверх; пока карточка живая, тройку видно, только когда через неё идёт луч;
   4 · Рядом     — окно в глаз первого экрана: планета со спутником (sat.js), своих цифр в карточке нет.
   Курсор не двигает центр рисунка, только слегка притягивает ближние цифры. Фиолетового больше от первой к четвёртой. */
(() => {
const LIGHT = '#ebe9e4', VIO = '#8b5cff', CELL = 12;
/* Паутина второй карточки — рисунок Мити из Figma (рамка 32:969), перенесён один в один.
   Координаты — для карточки 313×468 от левого верхнего угла поля; под другой размер растягиваем. */
const WEB = {"W":313,"H":468,"num":[285,38],"T":[["2",282,66,11,1,0.82],["9",306,90,11,0,0.79],["8",294,114,11,0,0.77],["6",306,138,11,0,0.74],["2",306,174,11,1,0.71],["6",294,174,11,0,0.69],["6",306,210,11,0,0.67],["1",282,210,11,0,0.65],["9",246,42,11,0,0.81],["9",246,18,11,0,0.79],["5",222,54,11,0,0.79],["5",198,54,11,0,0.76],["5",174,78,11,0,0.73],["0",150,78,11,0,0.71],["2",150,42,11,0,0.67],["2",162,30,11,0,0.66],["0",114,42,11,1,0.64],["7",90,66,11,0,0.61],["4",114,90,11,0,0.58],["3",114,102,11,1,0.56],["4",138,114,11,1,0.54],["3",138,138,11,1,0.52],["3",90,126,11,0,0.53],["1",102,150,11,1,0.51],["3",78,162,11,0,0.48],["5",66,174,11,0,0.46],["0",54,150,11,0,0.46],["6",30,174,11,0,0.45],["7",114,6,11,0,0.61],["1",222,90,11,0,0.75],["4",174,114,11,0,0.7],["9",137.5,174.5,28,0,0.48],["1",78,30,11,0,0.6],["1",66,18,11,1,0.59],["1",54,78,11,0,0.57],["3",234.5,127.5,28,0,0.72],["3",102,198,11,0,0.45],["0",102,210,11,0,0.45],["1",90,234,11,1,0.45],["3",78,246,11,1,0.45],["4",114,246,11,0,0.45],["2",150,246,11,1,0.45],["6",150,234,11,0,0.45],["9",66,306,11,0,0.45],["8",78,306,11,0,0.45],["4",90,294,11,0,0.45],["3",174.5,351.5,11,0,0.45],["3",205.5,405.5,11,0,0.45],["2",30,318,11,1,0.45],["7",54,342,11,0,0.45],["5",78,354,11,0,0.45],["2",6,210,11,0,0.45],["2",174,306,11,0,0.45],["9",185.5,283.5,28,0,0.45],["6",210,294,11,0,0.45],["9",246,294,11,0,0.45],["0",246,330,11,1,0.45],["2",234,330,11,0,0.45],["4",258,366,11,0,0.45],["9",6,354,11,0,0.45],["9",198,234,11,0,0.45],["5",6.5,92.5,28,0,0.52],["8",6,126,11,0,0.49],["1",294,258,11,0,0.62],["0",306,270,11,0,0.61],["2",294,306,11,0,0.57],["9",306,342,11,0,0.54],["6",306,402,11,1,0.45],["2",306,414,11,1,0.45],["0",306,450,11,0,0.45],["6",234,222,11,0,0.6],["2",258,198,11,1,0.55],["0",270,174,11,0,0.5],["0",246,252,11,0,0.45],["7",252,158,11,0,0.6],["0",226,170,11,0,0.5]],"L":[[285,38,282,66,0.48,1],[285,38,318,-9,0.48,0],[282,66,306,90,0.46,1],[306,90,294,114,0.44,0],[294,114,306,138,0.42,0],[306,138,306,174,0.39,1],[306,174,306,210,0.37,1],[306,210,282,210,0.35,0],[285,38,246,42,0.47,0],[246,42,246,18,0.45,0],[246,42,222,54,0.45,0],[222,54,198,54,0.44,0],[198,54,174,78,0.41,0],[174,78,150,78,0.39,0],[150,78,150,42,0.37,0],[150,42,162,30,0.36,0],[150,42,114,42,0.34,1],[114,42,90,66,0.32,1],[90,66,114,90,0.29,0],[114,90,114,102,0.29,1],[114,102,138,114,0.27,1],[138,114,138,138,0.25,1],[114,102,90,126,0.26,1],[90,126,102,150,0.24,1],[78,162,66,174,0.21,0],[78,162,54,150,0.2,0],[54,150,30,174,0.2,0],[114,42,114,6,0.32,1],[222,54,222,90,0.43,0],[174,78,174,114,0.39,0],[138,138,138,174,0.22,1],[114,42,78,30,0.32,1],[78,30,66,18,0.3,1],[90,66,54,78,0.29,0],[222,90,234,126,0.4,0],[78,162,102,198,0.2,0],[102,198,102,210,0.2,0],[90,234,78,246,0.2,1],[90,234,114,246,0.2,1],[114,246,150,246,0.2,1],[66,306,78,306,0.2,0],[78,306,90,294,0.2,0],[90,294,114,306,0.2,1],[114,306,138,330,0.2,1],[66,306,30,318,0.2,1],[30,318,54,342,0.2,1],[54,342,78,354,0.2,0],[30,174,6,210,0.2,0],[138,330,174,306,0.2,0],[174,306,186,282,0.2,0],[186,282,210,294,0.2,0],[210,294,246,294,0.2,0],[246,294,246,330,0.2,1],[246,330,258,366,0.2,1],[30,318,6,354,0.2,1],[186,282,198,234,0.2,0],[54,78,6,90,0.26,0],[6,90,6,126,0.23,0],[306,210,294,258,0.33,0],[294,258,306,270,0.32,0],[306,270,294,306,0.29,0],[294,306,306,342,0.26,0],[198,234,234,126,0.2,0],[258,366,306,402,0.2,1],[306,402,306,414,0.2,1],[306,414,306,450,0.2,1],[282,66,306,90,0.14,0],[306,90,294,114,0.14,0],[294,114,306,138,0.14,0],[306,138,306,174,0.14,0],[306,138,294,174,0.14,0],[306,174,306,210,0.14,0],[294,174,306,210,0.14,0],[294,174,282,210,0.14,0],[282,210,262,229.5,0.14,0],[246,42,246,18,0.14,0],[246,42,222,54,0.14,0],[222,54,198,54,0.14,0],[222,54,222,90,0.14,0],[198,54,174,78,0.14,0],[174,78,150,78,0.14,0],[174,78,174,114,0.14,0],[150,78,150,42,0.14,0],[150,42,162,30,0.14,0],[150,42,114,42,0.14,0],[114,42,90,66,0.14,0],[114,42,114,6,0.14,0],[114,42,78,30,0.14,0],[90,66,114,90,0.14,0],[90,66,78,30,0.14,0],[90,66,54,78,0.14,0],[114,90,114,102,0.14,0],[114,90,138,114,0.14,0],[114,102,138,114,0.14,0],[114,102,90,126,0.14,0],[138,114,138,138,0.14,0],[138,138,102,150,0.14,0],[138,138,138,174,0.14,0],[90,126,102,150,0.14,0],[90,126,78,162,0.14,0],[78,162,66,174,0.14,0],[78,162,54,150,0.14,0],[54,150,30,174,0.14,0],[222,90,234,126,0.14,0],[78,30,66,18,0.14,0],[102,198,102,210,0.14,0],[102,198,90,234,0.14,0],[102,210,114,246,0.14,0],[90,234,78,246,0.14,0],[90,234,114,246,0.14,0],[114,246,150,246,0.14,0],[114,246,150,234,0.14,0],[66,306,78,306,0.14,0],[66,306,30,318,0.14,0],[78,306,90,294,0.14,0],[90,294,114,306,0.14,0],[114,306,138,330,0.14,0],[210.5,295,177,353,0.14,0],[210.5,295,204.5,404,0.14,0],[30,318,54,342,0.14,0],[54,342,78,354,0.14,0],[174,306,186,282,0.14,0],[186,282,210,294,0.14,0],[210,294,246,294,0.14,0],[246,294,246,330,0.14,0],[246,294,234,330,0.14,0],[246,330,258,366,0.14,0],[6,90,6,126,0.14,0],[294,258,306,270,0.14,0],[306,270,294,306,0.14,0],[294,306,306,342,0.14,0],[306,402,306,414,0.14,0],[306,414,306,450,0.14,0],[198,234,234,222,0.25,0],[234,222,258,198,0.22,1],[258,198,270,174,0.2,0],[234,222,246,252,0.2,0],[234,126,252,158,0.3,0],[252,158,226,170,0.25,0]]};
function web(W, H, nx, ny, ok) {
  const sx = W / WEB.W, sy = H / WEB.H, nodes = [], at = (x, y) => nodes.find(n => Math.hypot(n.x0 - x, n.y0 - y) < 6);
  const pt = (x, y, o) => { const n = Object.assign({ x: x * sx, y: y * sy, x0: x, y0: y, len: 1e9, px: 0, py: 0, adj: [] }, o); nodes.push(n); return n; };
  const root = pt(WEB.num[0], WEB.num[1], { root: 1, len: 0 }); root.x = nx; root.y = ny;
  for (const [d, x, y, sz, v, a] of WEB.T) pt(x, y, { d, sz: sz * Math.max(.72, Math.min(1, sx)), v, a, goal: 6 + (Math.random() * 4 | 0) });   // goal — до скольких досчитает конец ветки
  const tree = [];
  for (const [x1, y1, x2, y2, al, v] of WEB.L) {
    const p = at(x1, y1) || pt(x1, y1, { joint: 1 }), q = at(x2, y2) || pt(x2, y2, { joint: 1 });   // конец связи без цифры — невидимая точка
    tree.push([p, q, al, v]); p.adj.push(q); q.adj.push(p); }
  // порядок прорастания — путь по веткам от двойки
  const queue = [root];
  while (queue.length) { const p = queue.shift(); for (const q of p.adj) { const l = p.len + Math.hypot(q.x - p.x, q.y - p.y); if (l < q.len) { q.len = l; queue.push(q); } } }
  const keep = n => n.len < 1e9 && (n.root || ok(n.x, n.y));
  return { nodes: nodes.filter(keep), tree: tree.filter(([p, q]) => keep(p) && keep(q)).map(([p, q, al, v]) => p.len <= q.len ? [p, q, al, v] : [q, p, al, v]) };
}
function alive(card) {
  const cv = card.querySelector('canvas'), g = cv.getContext('2d'), mode = card.dataset.m, vio = +card.dataset.vio, num = card.querySelector('.n');
  let vis = false, W = 0, H = 0, dpr = 1, cells = [], nodes = [], tree = [], zones = [], nr = null, nx = 0, ny = 0;
  let mx = -1e4, my = -1e4, on = 0, want = 0, born = 0, h0 = 0, rt = null;
  const rnd = Math.random;
  // рамки подписей внутри карточки: у первой карточки поле идёт и под ними, у остальных рисунок их обходит
  const near = (x, y) => { let m = 1; for (const r of zones) { const dx = Math.max(r[0] - x, 0, x - r[2]), dy = Math.max(r[1] - y, 0, y - r[3]); m = Math.min(m, Math.hypot(dx, dy) / 30); } return m; };
  const inNum = (x, y) => nr && x > nr[0] && x < nr[2] && y > nr[1] && y < nr[3];
  function size() {
    dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (!W) return; cv.width = W * dpr; cv.height = H * dpr;
    const C = card.getBoundingClientRect(), box = el => { const r = el.getBoundingClientRect(); return [r.left - C.left, r.top - C.top, r.right - C.left, r.bottom - C.top]; };
    // рамка самих букв, а не блока: у заголовка блок во всю ширину карточки, а текст короче
    const ink = el => { const rg = document.createRange(); rg.selectNodeContents(el); const r = rg.getBoundingClientRect(); return [r.left - C.left, r.top - C.top, r.right - C.left, r.bottom - C.top]; };
    zones = mode === 'ripple' ? [] : [...card.children].filter(e => e.tagName !== 'CANVAS' && e !== num).map(ink).map(r => [r[0] - 12, r[1] - 12, r[2] + 12, r[3] + 12]);   // обходим только сам текст: справа от подписи рисунок идёт до низа
    if (num) { nr = box(num); nx = (nr[0] + nr[2]) / 2; ny = (nr[1] + nr[3]) / 2; }
    cells = []; for (let y = CELL / 2; y < H; y += CELL) for (let x = CELL / 2; x < W; x += CELL) {
      if (inNum(x, y) || near(x, y) <= 0) continue;   // цифры стоят вплотную к номеру, но не поверх него
      cells.push({ x, y, d: rnd() * 10 | 0, r: rnd(), v: rnd() < vio }); }
    if (mode === 'links') {
      ({ nodes, tree } = web(W, H, nx, ny, (x, y) => near(x, y) > 0 && !inNum(x, y))); rt = null;
    }
  }
  // фиолетовые цифры видны фиолетовыми только у живой карточки; у остальных всё серое
  const tint = () => `rgb(${235 - 80 * on | 0},${233 - 117 * on | 0},${228 + 27 * on | 0})`;
  const put = (d, x, y, a, isV, sz) => { if (a < .03) return; g.globalAlpha = Math.min(1, a); g.fillStyle = isV ? tint() : LIGHT; g.font = `${sz.toFixed(1)}px "JetBrains Mono", monospace`; g.fillText(d, x, y); };
  // сила рисунка в точке: та же формула для цифр и для номера
  function force(x, y, ts, R) {
    const ox = mode === 'ripple' ? 50 : mode === 'flow' ? W / 2 : W / 2, oy = mode === 'ripple' ? 50 : mode === 'flow' ? H + 20 : H / 2;
    const dx = x - ox, dy = y - oy, r = Math.hypot(dx, dy) || 1; let k = 0, sx = 0, sy = 0;
    if (mode === 'ripple') { const w = Math.sin(r * .07 - ts * 2.2); k = Math.max(0, w) * Math.exp(-r / (R * .7)); sx = dx / r * w * (2 + 3 * on); sy = dy / r * w * (2 + 3 * on); }
    if (mode === 'flow') { const ang = Math.atan2(dy, dx), arm = Math.pow(Math.abs(Math.cos(ang * 3)), 6), p = (Math.sin(r * .06 - ts * 3) + 1) / 2;
      k = arm * (.3 + .7 * p) * Math.exp(-r / (R * .9)); sx = dx / r * p * 2.5; sy = dy / r * p * 2.5; }
    if (mode === 'orbit') { const ry = dy / .62, rr = Math.hypot(dx, ry), ring = (rr / 30) % 1, a = Math.atan2(ry, dx);
      k = Math.pow(1 - Math.abs(ring - .5) * 2, 2) * (.35 + .65 * (Math.sin(a - ts * (1.2 + 26 / (rr + 20))) + 1) / 2) * (rr < R * .48 ? 1 : 0); }
    return [k, sx, sy];
  }
  // третья карточка — друза кристаллов из цифр, как поднимающийся горный массив: от правого края выше, к левому ниже.
  // Фон — неподвижные серые цифры на всю карточку (как вода первой карточки, только без движения). При наведении кристаллы прорастают выше.
  const SH = mode === 'druse' ? Array.from({ length: 34 }, (_, i) => { const xr = Math.random();   // xr: 0 — левый край, 1 — правый
    return { x: xr, h: (.22 + .68 * xr ** 1.15) * (.7 + Math.random() * .45), w: .05 + Math.random() * .08, lean: (Math.random() - .55) * .35, d: (1 - xr) * .4 + Math.random() * .1, tip: .3 + Math.random() * .5 }; }).sort((p, q) => q.h - p.h) : null;
  const mk = mode === 'druse' ? document.createElement('canvas') : null, mkg = mk && mk.getContext('2d', { willReadFrequently: true });
  let dGrow = .3, dDig = null, dBg = null, vCol = -1, vRise = 0, mData = null, mG = -1, dAt = null;
  function druse() {
    dGrow += ((.3 + .7 * on) - dGrow) * .045;   // без наведения массив пониже, при наведении прорастает почти до верха
    const w = Math.ceil(W / 2), h = Math.ceil(H / 2);
    // маску массива пересобираем, только когда он растёт или поменялся размер; холст не пересоздаём каждый кадр (аудит 26.11)
    if (mk.width !== w || mk.height !== h) { mk.width = w; mk.height = h; mData = null; }
    if (!mData || Math.abs(dGrow - mG) > .002) { mG = dGrow; mkg.clearRect(0, 0, w, h);
    for (const c of SH) { const g0 = Math.min(1, Math.max(0, (dGrow - c.d) / .5)), L = h * c.h * (.12 + .88 * g0), bw = w * c.w, bx = c.x * w * 1.05, top = h - L, tx = bx + bw * c.lean * 2;
      // две грани: светлая слева, тёмная справа; вершина чуть смещена — как у осколка
      mkg.fillStyle = 'rgba(255,255,255,.9)'; mkg.beginPath(); mkg.moveTo(bx - bw, h + 2); mkg.lineTo(bx - bw * .7, top + L * .18); mkg.lineTo(tx, top); mkg.lineTo(bx, h + 2); mkg.fill();
      mkg.fillStyle = 'rgba(255,255,255,.22)'; mkg.beginPath(); mkg.moveTo(bx, h + 2); mkg.lineTo(tx, top); mkg.lineTo(bx + bw * .8, top + L * c.tip); mkg.lineTo(bx + bw, h + 2); mkg.fill();
      mkg.strokeStyle = 'rgba(255,255,255,.95)'; mkg.lineWidth = 1; mkg.beginPath(); mkg.moveTo(tx, top); mkg.lineTo(bx, top + L * .7); mkg.stroke(); }
    mData = mkg.getImageData(0, 0, w, h).data; }
    const data = mData, CC = 9, cols = Math.ceil(W / CC), rows = Math.ceil(H / CC);
    if (!dDig || dDig.length !== cols * rows) { dDig = Array.from({ length: cols * rows }, () => Math.random() * 10 | 0); dBg = Array.from({ length: cols * rows }, () => .08 + Math.random() * .1); }
    g.fillStyle = LIGHT; g.font = '9px "JetBrains Mono", monospace';
    // столбик цифр под курсором становится фиолетовым — снизу вверх до верха кристалла
    const col = mx > -1e3 && want ? Math.floor(mx / CC) : -1;
    if (col < 0) vRise = 0; vCol = col; vRise = Math.min(1, vRise + .07);   // поднимается один раз при входе, дальше просто идёт за мышью
    let vTop = H; if (col >= 0) { const cx = Math.min(w - 1, (col * CC + CC / 2) / 2 | 0); for (let yy = 0; yy < h; yy++) if (data[(yy * w + cx) * 4 + 3] > 90) { vTop = yy * 2; break; } }
    const vFrom = H - (H - vTop) * (1 - (1 - vRise) ** 3);
    // готовые картинки цифр: 12 уровней яркости + фиолетовый ряд — в кадре только копирование, без fillText с прозрачностью (аудит 26.11)
    const q = Math.ceil(CC * dpr);
    if (!dAt || dAt.q !== q) { dAt = document.createElement('canvas'); dAt.q = q; dAt.width = q * 10; dAt.height = q * 13;
      const ac = dAt.getContext('2d'); ac.font = `${9 * dpr}px "JetBrains Mono", monospace`; ac.textAlign = 'center'; ac.textBaseline = 'middle';
      for (let l = 0; l < 13; l++) { ac.fillStyle = l === 12 ? VIO : LIGHT; ac.globalAlpha = l === 12 ? 1 : (l + 1) / 12; for (let d = 0; d < 10; d++) ac.fillText(d, d * q + q / 2, l * q + q / 2); } }
    g.globalAlpha = 1;
    let i = 0;
    for (let y = CC / 2; y < H; y += CC) for (let x = CC / 2; x < W; x += CC, i++) {
      if (inNum(x, y)) continue;
      const a = data[(Math.min(h - 1, y / 2 | 0) * w + Math.min(w - 1, x / 2 | 0)) * 4 + 3] / 255;
      const lv = col >= 0 && (x - CC / 2) / CC === col && y >= vFrom && vTop < H ? 12 : Math.min(11, Math.max(0, Math.round(Math.min(1, dBg[i] + a * .5) * 12) - 1));   // 12 — фиолетовый столбик под курсором
      g.drawImage(dAt, dDig[i] * q, lv * q, q, q, x - CC / 2, y - CC / 2, CC, CC); }   // цифры фона неподвижны, кристалл — те же цифры, только ярче
  }
  let lastF = 0;
  function frame(t) {
    requestAnimationFrame(frame); if (!W || !vis || t - lastF < 30) return; lastF = t;   // 30 кадров в секунду
    on += (want - on) * .06;
    const ts = t * .001, R = Math.hypot(W, H);
    if (want && !born) born = ts; if (!want && on < .02) born = 0;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle';
    if (num) {
      const [k, sx, sy] = force(nx, ny, ts, R);
      if (mode === 'ripple') num.style.transform = `translate(${(sx * on).toFixed(1)}px,${(sy * on).toFixed(1)}px)`;
    }
    if (mode === 'eye' || mode === 'water') {}   // четвёртая: планета и орбиты рисует planet.js поверх страницы
    else if (mode === 'druse') druse();
    else if (mode !== 'links') for (const c of cells) {
      let [k, sx, sy] = force(c.x, c.y, ts, R);
      const mdx = mx - c.x, mdy = my - c.y, md = Math.hypot(mdx, mdy), pull = md < 120 ? (1 - md / 120) ** 2 * 10 : 0;
      if (pull) { sx += mdx / md * pull; sy += mdy / md * pull; k = Math.max(k, (1 - md / 120) * .5); }
      if (c.r > .992) c.d = (c.d + 1) % 10;
      const f = near(c.x, c.y), a = mode === 'ripple' ? .1 + .88 * k * (.3 + .7 * on) : .9 * k * f * (.3 + .7 * on);   // рисунок есть всегда: у неактивной карточки — на 30 % и серый
      put(c.d, c.x + sx, c.y + sy, a, c.v && k > .25, 9 + k * 3);
    } else {
      // паутина: цифры всегда белые, связи тонкие серые; при наведении по веткам от двойки бежит фиолетовая энергия,
      // а цифры на концах веток пересчитываются с 0 до 6–9
      if (want && !h0) h0 = ts; if (!want) h0 = 0;
      for (const n of nodes) { if (n.root) continue; const free = Math.min(1, n.len / 260), ddx = mx - n.x, ddy = my - n.y, dd = Math.hypot(ddx, ddy) || 1;
        const pl = dd < 170 ? (1 - dd / 170) ** 2 * 22 * free : 0; n.px += (ddx / dd * pl - n.px) * .12; n.py += (ddy / dd * pl - n.py) * .12; }
      // при наведении по паутине бежит один поток — от двойки до цифры под курсором; дошёл, погас и побежал снова
      const HOLD = .3, FADE = .5;
      // путь до цели: каждый раз свой — веса связей случайно утяжеляются, и где есть обходные связи, поток идёт по-разному
      const route = (target, speed) => {
        const w = new Map(), dist = new Map([[nodes[0], 0]]), prev = new Map(), todo = new Set(nodes.filter(n => n.len < 1e9));
        while (todo.size) { let u = null; for (const n of todo) if (dist.has(n) && (!u || dist.get(n) < dist.get(u))) u = n; if (!u) break; todo.delete(u); if (u === target) break;
          for (const v of u.adj) { const k = u.x0 + ',' + v.x0 + ',' + u.y0; if (!w.has(k)) w.set(k, 1 + Math.random() * 1.6);
            const l = dist.get(u) + Math.hypot(v.x - u.x, v.y - u.y) * w.get(k); if (l < (dist.has(v) ? dist.get(v) : 1e9)) { dist.set(v, l); prev.set(v, u); } } }
        const along = new Map(); let u = target, chain = [u]; while (prev.has(u)) { u = prev.get(u); chain.push(u); }
        chain.reverse(); let acc = 0; chain.forEach((n, i) => { if (i) acc += Math.hypot(n.x - chain[i - 1].x, n.y - chain[i - 1].y); along.set(n, acc); });
        return { target, along, total: acc, start: ts, speed };
      };
      let target = null;
      if (on > .01 && mx > -1e3) { let bd = 1e9; for (const n of nodes) { if (n.root || n.joint || n.len >= 1e9) continue; const d = Math.hypot(n.x + n.px - mx, n.y + n.py - my); if (d < bd) { bd = d; target = n; } } }
      const life = R => R.total / R.speed + HOLD + FADE;
      let amp = on; const hoverT = target;
      // цифра под курсором светится фиолетовым, вместе с ней — пара связей от неё и соседние цифры (тише, чем дальше)
      const glow = new Map(); if (hoverT) { glow.set(hoverT, 1); for (const a of hoverT.adj) { if (!glow.has(a)) glow.set(a, .75); for (const b of a.adj) if (!glow.has(b)) glow.set(b, .4); } }
      if (target) {   // при наведении — от двойки до цифры под курсором, на 30 % быстрее
        if (!rt || rt.target !== target || rt.idle || ts - rt.start > life(rt)) rt = route(target, 340);
      } else {        // без наведения — изредка (пауза ~5 с) к случайному концу ветки
        if (!rt || !rt.idle || ts - rt.start > life(rt) + 5) { const ends = nodes.filter(n => !n.root && !n.joint && n.adj.length === 1 && n.len < 1e9); rt = route(ends[Math.random() * ends.length | 0], 260); rt.idle = 1; }
        amp = (1 - on) * (ts - rt.start < life(rt) ? 1 : 0);
      }
      const age = ts - rt.start, front = age * rt.speed, end = rt.total / rt.speed + HOLD, fadeK = age > end ? Math.max(0, 1 - (age - end) / FADE) : 1;
      const pulse = n => { const d = rt.along.get(n); if (d === undefined) return 0; const g = Math.exp(-(((d - front) / 40) ** 2)); return (d <= front ? .6 + .6 * g : g) * fadeK; };
      g.lineWidth = 1;
      for (const [p, q, al] of tree) {
        const x1 = p.x + p.px, y1 = p.y + p.py, x2 = q.x + q.px, y2 = q.y + q.py;
        g.globalAlpha = al * .55; g.strokeStyle = LIGHT; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
        if (on > .01 && glow.has(p) && glow.has(q)) { g.globalAlpha = on * Math.min(glow.get(p), glow.get(q)); g.strokeStyle = VIO; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
        if (amp > .01) { const e = Math.min(pulse(p), pulse(q)) > .02 ? (pulse(p) + pulse(q)) / 2 : 0; if (e > .02) { g.globalAlpha = Math.min(1, .9 * e * amp); g.strokeStyle = VIO; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); } }   // тонко и неярко, как раньше
      }
      for (const n of nodes) if (!n.root && !n.joint) {
        const leaf = n.adj.length === 1, d = leaf ? (h0 ? Math.min(n.goal, Math.floor((ts - h0) * 9 * (.7 + n.goal / 30))) : 0) : n.d;
        put(d, n.x + n.px, n.y + n.py, Math.max(n.a, .55), false, n.sz);
        if (glow.has(n) && on > .01) { g.globalAlpha = on * glow.get(n); g.fillStyle = VIO; g.font = `${n.sz}px "JetBrains Mono", monospace`; g.fillText(d, n.x + n.px, n.y + n.py); }
        if (amp > .01) { const e = pulse(n); if (e > .05) { g.globalAlpha = Math.min(1, e * 1.2 * amp); g.fillStyle = VIO; g.font = `${n.sz}px "JetBrains Mono", monospace`; g.fillText(d, n.x + n.px, n.y + n.py); } }   // фиолетовый блок, когда через узел проходит энергия
      }
    }
    g.globalAlpha = 1;
  }
  card.addEventListener('pointermove', e => { const r = card.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  card.addEventListener('pointerleave', () => { mx = my = -1e4; });
  size(); addEventListener('resize', size); document.fonts.ready.then(size); requestAnimationFrame(frame);
  new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(card);   // за экраном не рисуем
  return { show: v => { want = v ? 1 : 0; if (!v && num) { num.style.transform = ''; } if (mode === 'eye' && window.eyeSat) window.eyeSat.hover = want; if (mode === 'water') (window.water1 = window.water1 || {}).hover = want; } };   // четвёртая: окно в глаз, спутник ускоряется
}
document.querySelectorAll('.sv .row').forEach(row => {   // карточки проявляются по очереди один раз (works.css)
  const cards = [...row.querySelectorAll('.fc')], f = cards.map(alive);
  const act = i => { f.forEach((x, j) => x.show(j === i)); cards.forEach((c, j) => c.classList.toggle('act', j === i)); };
  cards.forEach((c, i) => c.addEventListener('pointerenter', () => act(i)));
  row.addEventListener('pointerleave', () => act(-1)); act(-1);   // без наведения все карточки серые и тихие
});
})();

}
