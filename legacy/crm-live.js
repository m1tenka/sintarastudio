// Перенесено из ../site/crm-live.js без изменений логики
export default function init() {
/* Живая главная Sintara Rent внутри сайта: общий размер и «укрощение» кнопок (en.html и страница кейса). */
window.crmLive = (() => {
  const W = 1678, H = 1162;
  // высота рамки как у большого превью: clamp(380px, 43vw, 620px)
  const frameH = () => Math.max(380, Math.min(620, innerWidth * .43));
  // разрешены только показательные действия: день, неделя, галочки, «Выполнено», листание машин
  const OK = /^(Прошлая неделя|Следующая неделя|Вернуть|Выполнено|Предыдущие машины|Следующие машины)$/;
  function tame(doc, onEsc) {
    if (!doc) return;
    const allowed = b => b.matches('[aria-pressed]') || OK.test(b.getAttribute('aria-label') || '') || /^(Выполнено|К сегодня)/.test(b.textContent.trim());
    doc.addEventListener('click', e => { const b = e.target.closest('button,a,[role="button"],input,label'); if (b && !allowed(b)) { e.preventDefault(); e.stopPropagation(); } }, true);
    doc.addEventListener('keydown', e => { if (e.key === 'Escape') onEsc?.(); if (e.key !== 'Tab') { e.preventDefault(); e.stopPropagation(); } }, true);
    doc.addEventListener('submit', e => e.preventDefault(), true);
  }
  // still — без повторной анимации появления (экран уже видели)
  function make(still, onEsc) {
    const f = document.createElement('iframe');
    f.title = 'Sintara Rent CRM, live main screen'; f.tabIndex = -1;
    f.src = 'case/rent/index.html' + (still ? '?still' : '');
    f.addEventListener('load', () => { tame(f.contentDocument, onEsc); setTimeout(() => f.classList.add('ready'), 900); });   // пока CRM показывает пустые карточки загрузки — виден снимок
    return f;
  }
  const seen = () => { try { return !!sessionStorage.getItem('crm-seen'); } catch { return false; } };
  const markSeen = () => { try { sessionStorage.setItem('crm-seen', '1'); } catch {} };
  return { W, H, frameH, make, seen, markSeen };
})();

}
