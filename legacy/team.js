// Перенесено из ../site/team.js без изменений логики
export default function init() {
/* Команда: карточка наклоняется за курсором, фон и человек сдвигаются на разную глубину; переворачивается нажатием или рукой и садится на пружине. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const live = document.getElementById('tmLive');
  document.querySelectorAll('.tm-card').forEach((card, n) => {
    const box = card.querySelector('.tm-in'), faces = [...card.querySelectorAll('.tm-face')];
    let a = 0, v = 0, to = 0, tx = 0, ty = 0, rx = 0, ry = 0, drag = null, moved = false, raf = 0, last = 0;
    const dig = card.querySelector('.tm-dig'); dig.textContent = Array.from({ length: 1100 }, () => Math.random() * 10 | 0).join('');
    const draw = () => { box.style.transform = `rotateX(${rx}deg) rotateY(${a + ry}deg)`; card.style.setProperty('--px', ry / 8); card.style.setProperty('--py', -rx / 8); };
    const next = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
    function step(t) {
      raf = 0; const dt = Math.max(.001, Math.min(.032, (t - last) / 1000)); last = t;
      if (reduce && !drag) { a = to; v = 0; }
      else if (!drag) for (let i = 0; i < 2; i++) { v += ((to - a) * 170 - v * 20) * dt / 2; a += v * dt / 2; }
      rx += (tx - rx) * Math.min(1, dt * 12); ry += (ty - ry) * Math.min(1, dt * 12); draw();
      if (Math.abs(to - a) + Math.abs(v) + Math.abs(tx - rx) + Math.abs(ty - ry) > .05) raf = requestAnimationFrame(step);
    }
    function land(angle) {
      to = Math.round(angle / 180) * 180; const back = Math.abs(to / 180) % 2 === 1;
      if (back) live.textContent = faces[1].querySelector('.tm-say').textContent; faces[0].setAttribute('aria-hidden', back); faces[1].setAttribute('aria-hidden', !back); next();
    }
    card.addEventListener('pointerdown', e => { if (e.button) return; drag = { x: e.clientX, a, px: e.timeStamp }; moved = false; v = 0; card.setPointerCapture(e.pointerId); });
    card.addEventListener('pointermove', e => {
      if (drag) {
        const dx = e.clientX - drag.x; if (Math.abs(dx) > 5) moved = true;
        if (!moved) return;
        const n = drag.a + dx / card.clientWidth * 180; v = (n - a) / (Math.max(8, e.timeStamp - drag.px) / 1000); a = n; drag.px = e.timeStamp; tx = ty = 0; next();
      } else if (e.pointerType === 'mouse' && !reduce) {
        const r = card.getBoundingClientRect(); card.style.setProperty('--mx', e.clientX - r.left + 'px'); card.style.setProperty('--my', e.clientY - r.top + 'px'); ty = ((e.clientX - r.left) / r.width - .5) * 16; tx = -((e.clientY - r.top) / r.height - .5) * 16; next();
      }
    });
    const up = () => { if (!drag) return; drag = null; if (moved) { v = Math.max(-900, Math.min(900, v)); land(a + v * .12); } else next(); };
    card.addEventListener('pointerup', up); card.addEventListener('pointercancel', up);
    card.addEventListener('pointerleave', () => { tx = ty = 0; next(); });
    // один раз первая карточка качнётся — видно, что она переворачивается; на телефоне цвет у карточки в середине экрана
    if (!n && !reduce) { const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); setTimeout(() => { v = 420; next(); }, 500); }, { threshold: .7 }); io.observe(card); }
    if (!matchMedia('(hover: hover)').matches) new IntersectionObserver(([e]) => card.classList.toggle('lit', e.isIntersecting), { rootMargin: '-42% 0px -42% 0px' }).observe(card);
    card.addEventListener('click', e => { if (moved && e.detail) { moved = false; return; } land(to + 180); });
  });
})();

}
