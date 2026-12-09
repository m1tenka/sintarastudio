/* Три обычных блока подряд: первый экран, карточки, портфолио. Ничего не закреплено.
   Глаз при прокрутке осыпается от краёв к зрачку; карточки проявляются по очереди слева направо, когда до них дошла прокрутка;
   слова заголовков светлеют по мере прокрутки. Рисунки карточек — steps.js, bridge.js (вода), planet.js. */
export default function initScene(gsap) {
  const ac = new AbortController(), on = { signal: ac.signal };
  window.water1 = { hover: 0, show: 1 };
  window.eyeSat = { hover: 0, settled: 1 };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, eye = window.eyeDigits || {};
  if (reduce) return () => {};
  const exit = () => { eye.exit = 1 - Math.max(0, Math.min(1, scrollY / innerHeight * 1.25 - .15)); };
  exit(); addEventListener('scroll', exit, { passive: true, signal: ac.signal });

  const ready = () => {
    const cards = [...document.querySelectorAll('.sv.on .fc')];
    gsap.set(cards, { opacity: 0 });
    // на узком экране карточки стоят столбиком — каждая проявляется, когда до неё дошла прокрутка
    // карточки проявляются по очереди: каждая начинает, когда предыдущая уже наполовину видна; лёгкий подъём на 24 px, один раз
    const wide = innerWidth > 900;
    cards.forEach((c, i) => gsap.fromTo(c, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.3, ease: 'power3.out', delay: wide ? i * .35 : 0,
      scrollTrigger: { trigger: wide ? c.parentElement : c, start: 'top 88%', once: true } }));

    document.querySelectorAll('.sv.on h2, #sysTitle, .tm-title').forEach(h => {
      const words = [], walk = n => [...n.childNodes].forEach(c => {
        if (c.nodeType === 1) return walk(c);
        if (c.nodeType !== 3) return;
        const f = document.createDocumentFragment();
        c.textContent.split(/([ \n]+)/).forEach(t => { if (!t.trim()) return f.append(t); const w = document.createElement('span'); w.style.color = 'inherit'; w.textContent = t; words.push(w); f.append(w); });
        c.replaceWith(f);
      });
      walk(h);
      gsap.fromTo(words, { opacity: .12 }, { opacity: 1, ease: 'none', stagger: .5, scrollTrigger: { trigger: h, start: 'top 88%', end: 'top 38%', scrub: true } });
    });
  };
  if (document.readyState === 'complete') ready(); else addEventListener('load', ready, { once: true, signal: ac.signal });
  return () => ac.abort();
}
