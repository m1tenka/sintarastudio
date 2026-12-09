/* Знак «Орбиты» в шапке: кольца, внутренние сжимаются в петлю по оси S.
   Магнит: рядом с курсором край круга вытягивается к нему, внутренние кольца — слабее. */
export default function initLogoMark() {
  const svg = document.getElementById('logoMark'); if (!svg) return () => {};
  svg.textContent = '';
  const ac = new AbortController(); let dead = false;
  const R = 80, PI = Math.PI, N = 7, STEP = PI / 60, sx = y => 32 * Math.sin(PI * y / R);
  const paths = [...Array(N)].map(() => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); svg.append(p); return p; });
  const m = [0, 0], tm = [0, 0]; let k = 0, tk = 0, run = false;
  const draw = () => paths.forEach((p, i) => {
    const s = i / (N - 1), pull = (1 - s * .7) * 48 * k, pts = [];
    for (let a = 0; a <= 2 * PI + .001; a += STEP) {
      const Y0 = .9 * R * Math.sin(a), lx = sx(Y0) + 5 * Math.cos(a);
      let x = R * Math.cos(a) + (lx - R * Math.cos(a)) * s, y = R * Math.sin(a) + (Y0 - R * Math.sin(a)) * s;
      // притяжение к курсору: сильнее у ближайшего участка края, гаснет к противоположной стороне
      const dx = m[0] - x, dy = m[1] - y, d = Math.hypot(dx, dy) || 1, f = Math.exp(-d * d / 9000);
      x += dx / d * pull * f; y += dy / d * pull * f; pts.push(x.toFixed(1) + ',' + y.toFixed(1));
    }
    p.setAttribute('d', 'M' + pts.join('L') + 'Z');
  });
  const tick = () => { m[0] += (tm[0] - m[0]) * .18; m[1] += (tm[1] - m[1]) * .18; k += (tk - k) * .12; draw();
    if (!dead && (Math.abs(tk - k) > .003 || Math.hypot(tm[0] - m[0], tm[1] - m[1]) > .3)) requestAnimationFrame(tick); else run = false; };
  addEventListener('pointermove', e => {
    const r = svg.getBoundingClientRect(), sc = 200 / r.width, x = (e.clientX - r.left) * sc - 100, y = (e.clientY - r.top) * sc - 100, d = Math.hypot(x, y);
    const near = d < 420;                       // курсор ближе ~60 px к знаку
    tk = near ? Math.min(1, (420 - d) / 260) : 0;
    const c = Math.min(d, 150) / (d || 1); tm[0] = x * c; tm[1] = y * c;   // точку притяжения держим у края, а не далеко
    if (!run) { run = true; requestAnimationFrame(tick); }
  }, { signal: ac.signal });
  draw();
  return () => { dead = true; ac.abort(); };
}
