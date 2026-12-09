// Перенесено из ../site/start.js без изменений логики
export default function init() {
/* «С чего начать»: вкладки объёма, цена набирается из цифр, предложение проявляется вместе с объёмом. */
(() => {
  const root = document.getElementById('start'); if (!root) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = s => root.querySelector(s);
  const tabs = [...root.querySelectorAll('.pr-tab')], panes = [...root.querySelectorAll('.pr-pane')], parts = [...root.querySelectorAll('.pr-say > span')], price = $('.pr-price b'), keep = $('#prKeep');
  let cur = 0, spin = 0;
  function roll(to) {
    clearInterval(spin); if (reduce) { price.textContent = to; return; }
    const t0 = performance.now();
    spin = setInterval(() => {
      const k = (performance.now() - t0) / 450; if (k >= 1) clearInterval(spin);
      price.textContent = [...to].map((c, j) => /\d/.test(c) && j > k * to.length ? Math.random() * 10 | 0 : c).join('');
    }, 45);
  }
  // поддержка (data-keep) — своя у каждого объёма
  function pick(i, focus) {
    cur = i; tabs.forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; }); if (focus) tabs[i].focus();
    panes.forEach((p, j) => p.classList.toggle('on', j % tabs.length === i)); parts.forEach((p, j) => p.classList.toggle('lit', j <= i));
    $('.pr-term').textContent = tabs[i].dataset.term; if (tabs[i].dataset.keep) $('.pr-sw em').textContent = `+ ${tabs[i].dataset.keep} per month`; { const n = tabs[i].textContent; $('.sg-go span').textContent = n === n.toUpperCase() ? n : n.toLowerCase(); } roll(tabs[i].dataset.price);
  }
  tabs.forEach((b, i) => { b.onclick = () => pick(i); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick((i + d + tabs.length) % tabs.length, true); } }; });
  root.choice = () => tabs[cur].textContent + (keep.checked ? (document.documentElement.lang === 'en' ? ' and support' : ' и сопровождение') : '');   // что выбрано — для заявки
  pick(0);
})();

/* Подвал: буква под курсором перебирает цифры и возвращается. */
document.querySelectorAll('.ft-word span').forEach(l => {
  const own = l.textContent; let id = 0;
  l.addEventListener('pointerenter', () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    clearInterval(id); let n = 0; l.classList.add('num');
    id = setInterval(() => { l.textContent = Math.random() * 10 | 0; if (++n > 11) { clearInterval(id); l.textContent = own; l.classList.remove('num'); } }, 55);
  });
});

}
