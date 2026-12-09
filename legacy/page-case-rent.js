// Встроенный скрипт из ../site/case-sintara-rent.html
export default function init() {
(() => {
  // шапка как на главной в прокрученном состоянии: меню сразу на месте
  const nav = document.getElementById('topNav'); nav.classList.add('on'); nav.style.left = '0'; nav.style.transform = 'translate(calc(var(--pad) + 88px),22px)';
  const menu = document.getElementById('menu');
  document.getElementById('menuBtn').onclick = () => menu.showModal(); document.getElementById('menuClose').onclick = () => menu.close();
  const back = document.querySelector('.case-back');
  document.querySelectorAll('.case-back').forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem('case-back', 'sintara-rent'); } catch {} }));
  addEventListener('keydown', e => e.key === 'Escape' && !menu.open && back.click());
  // экран того же масштаба, что в превью; живой — без повторной анимации, кнопки CRM не срабатывают
  const shot = document.getElementById('caseShot');
  const f = crmLive.make(true, () => back.click()); shot.append(f);
  const fit = () => { const cs = getComputedStyle(shot.parentElement), w = Math.min(shot.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), (innerHeight - (innerHeight <= 500 && innerWidth > innerHeight ? 72 : 128)) * crmLive.W / crmLive.H); shot.style.width = w + 'px'; shot.style.height = w * crmLive.H / crmLive.W + 'px'; f.style.transform = `scale(${w / crmLive.W})`; };
  fit(); addEventListener('resize', fit);
  const film = document.querySelector('.cs-film video'), play = document.querySelector('.cs-play');
  play.onclick = () => { film.controls = true; film.play(); play.remove(); };
})();
}
