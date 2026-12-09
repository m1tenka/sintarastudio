// Встроенный скрипт из ../site/case-logistics.html
export default function init() {
(() => {
  // шапка как на главной в прокрученном состоянии: меню сразу на месте
  const nav = document.getElementById('topNav'); nav.classList.add('on'); nav.style.left = '0'; nav.style.transform = 'translate(calc(var(--pad) + 88px),22px)';
  const menu = document.getElementById('menu');
  document.getElementById('menuBtn').onclick = () => menu.showModal(); document.getElementById('menuClose').onclick = () => menu.close();
  const back = document.querySelector('.case-back');
  document.querySelectorAll('.case-back').forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem('case-back', 'logistics'); } catch {} }));
  addEventListener('keydown', e => e.key === 'Escape' && !menu.open && back.click());

  // на узком экране снимок решения листается вбок: открываем его на той части, о которой текст
  document.querySelectorAll('.cs-sol-img[data-focus]').forEach(el => { el.scrollLeft = (el.scrollWidth - el.clientWidth) * +el.dataset.focus; });  // экран сам подгоняет масштаб под окно (zoom внутри прототипа); на вертикальном телефоне — только живая синяя карточка (?card)
  const f = document.querySelector('#caseShot iframe'), mq = matchMedia('(max-width:767px) and (orientation:portrait)');
  const load = () => { const card = mq.matches; if (card && shot.classList.contains('has-phone')) return; f.classList.remove('ready'); shot.classList.toggle('sk-card', card); f.src = f.dataset.src + (card ? '?card' : ''); };
  const shot = document.getElementById('caseShot');
  f.addEventListener('load', () => setTimeout(() => f.classList.add('ready'), 300));
  load(); mq.addEventListener('change', load);
})();
}
