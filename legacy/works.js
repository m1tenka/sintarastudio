// Перенесено из ../site/works.js без изменений логики
export default function init() {
/* Работы: слева стоят заголовок и описание, справа листаются карточки и уходят вверх (за правый край выходят).
   Текущий кейс — последняя карточка, чей верх прошёл середину экрана; описание слева меняется под неё. Карточка с кейсом ведёт на его страницу (картинка перелетает — view transition). */
(() => {
  const root = document.getElementById('system'); if (!root) return;
  const cards = [...root.querySelectorAll('.wk-card')], data = [...root.querySelectorAll('.wk-data li')], info = root.querySelector('.wk-info');
  const bars = [...root.querySelectorAll('.wk-bar i')], $ = s => info.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, wide = matchMedia('(min-width: 901px)');
  let cur = -1, swapT = 0;
  // картинки кейсов расшифровываем заранее, за экран до блока — иначе каждая новая карточка въезжает с замиранием 67–83 мс (аудит 26.11)
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { cards.forEach(c => c.querySelector('img').decode?.().catch(() => {})); io.disconnect(); } }, { rootMargin: '100% 0px' }).observe(root);
  const wk = root.querySelector('.wk');   // порядок появления: заголовок → описание → интерфейс (works.css)
  // заголовок светлеет по словам вместе с прокруткой и становится полностью ярким, когда его верх доходит до 38 % экрана (scene.js) — тогда и запускаем описание и интерфейс
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { wk.classList.add('in'); io.disconnect(); } }, { rootMargin: '0px 0px -62% 0px' }).observe(root.querySelector('#sysTitle'));
  function show(i) {
    if (i === cur) return; cur = i; const d = data[i].dataset;
    bars.forEach((b, j) => b.classList.toggle('on', j === i)); info.classList.toggle('last', i === cards.length - 1);   // «All projects» — под последним кейсом
    const put = () => { $('.wk-count b').textContent = i + 1; $('.wk-n').textContent = d.n; $('.wk-meta').textContent = d.meta; $('.wk-a').textContent = d.a; $('.wk-b').textContent = d.b; info.classList.remove('swap'); };
    if (reduce) return put();
    info.classList.add('swap'); clearTimeout(swapT); swapT = setTimeout(put, 220);   // старый текст уходит, новый проявляется
  }
  (function tick() {
    requestAnimationFrame(tick);
    if (!wide.matches) return;
    let a = 0; const mid = innerHeight * .55;   // текущий — последний, чей верх прошёл середину экрана; карточки просто уходят вверх
    cards.forEach((c, i) => { if (c.getBoundingClientRect().top <= mid) a = i; });
    show(a);
  })();
  // кейс: переход на страницу, картинка перелетает
  cards.forEach(c => { if (!c.dataset.case) return;
    const go = () => { c.querySelector('img').style.viewTransitionName = 'crm-shot'; location.href = 'case-' + c.dataset.case + '.html'; };
    c.addEventListener('click', go); c.addEventListener('keydown', e => e.key === 'Enter' && go()); });
  addEventListener('pagereveal', e => {
    let back = ''; try { back = sessionStorage.getItem('case-back') || ''; sessionStorage.removeItem('case-back'); } catch {}
    const img = cards.find(c => c.dataset.case === back)?.querySelector('img'); if (!img) return;   // перелетает картинка того кейса, откуда вернулись
    img.style.viewTransitionName = 'crm-shot'; e.viewTransition?.finished.finally(() => { img.style.viewTransitionName = ''; });
  });
  addEventListener('pageswap', () => setTimeout(() => cards.forEach(c => (c.querySelector('img').style.viewTransitionName = '')), 1000));
})();

}
