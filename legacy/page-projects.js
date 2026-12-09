// Встроенный скрипт из ../site/projects.html
export default function init() {
(() => {
  const nav = document.getElementById('topNav'); nav.classList.add('on'); nav.style.left = '0'; nav.style.transform = 'translate(calc(var(--pad) + 88px),22px)';
  const menu = document.getElementById('menu');
  document.getElementById('menuBtn').onclick = () => menu.showModal(); document.getElementById('menuClose').onclick = () => menu.close();
})();
}
