/* меню первого экрана: уезжает вверх вместе с надписями и, дойдя до шапки, остаётся там */
export default function initNav() {
  const hero = document.getElementById('heroNav'), top = document.getElementById('topNav'); if (!hero || !top) return () => {};
  const ac = new AbortController(), on = { signal: ac.signal }; let dead = false;
  // ряд всегда один и лежит поверх затемнения шапки: едет вместе с первым экраном и упирается в верх
  const tick = () => { if (dead) return; requestAnimationFrame(tick); const r = hero.getBoundingClientRect(), y = Math.max(22, r.top); top.style.transform = `translate(${r.left}px,${y}px)`; document.documentElement.classList.toggle('nav-on', y === 22); };
  tick(); top.classList.add('on');
  // переходы по разделам: плавно, с адресом и фокусом
  const menu = document.getElementById('menu'), close = () => { menu.close(); window.lenis?.start(); };
  document.getElementById('menuBtn').onclick = () => { menu.showModal(); window.lenis?.stop(); };
  document.getElementById('menuClose').onclick = close; menu.addEventListener('close', () => window.lenis?.start(), on);
  const goTo = (id, push) => { const el = id && document.getElementById(id); if (push) history.pushState(null, '', id ? '#' + id : location.pathname + location.search);
    const done = () => { if (el) { el.tabIndex = -1; el.focus({ preventScroll: true }); } };
    if (window.lenis) window.lenis.scrollTo(el || 0, { duration: 1.4, onComplete: done }); else { el ? el.scrollIntoView() : scrollTo(0, 0); done(); } };
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); if (menu.open) close(); goTo(a.hash.slice(1), true); }, on);
  addEventListener('popstate', () => goTo(location.hash.slice(1)), on);
  return () => { dead = true; ac.abort(); };
}
