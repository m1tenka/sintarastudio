/* Плавная прокрутка и появление первого экрана — перенос встроенного скрипта страницы как есть */
export default function initIntro({ gsap, ScrollTrigger, Lenis }, lang) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis, raf;
  if (!reduce) {
    lenis = window.lenis = new Lenis({ lerp: .09 });
    lenis.on('scroll', ScrollTrigger.update);
    raf = t => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
  }

  /* Текст: строки выезжают из-под маски, как на lenis.dev */
  const EASE = 'expo.out';
  const lines = el => el.querySelectorAll('.ln > span');
  if (reduce) {
    document.documentElement.classList.remove('js');
  } else {
    const ru = lang === 'ru';
    if (ru) gsap.set('#dot', { display: 'inline-block', scale: 0, transformOrigin: '50% 80%' });
    const tl = gsap.timeline({ delay: .15 })
      .to(window.eyeDigits || {}, { alpha: 1, duration: .6, ease: 'none' }, 0)
      .to(window.eyeDigits || {}, { reveal: 1, duration: 2.6, ease: 'power2.inOut' }, 0)
      .from('#logoMark', { scale: .4, opacity: 0, duration: 1.4, ease: 'expo.out' }, .2)
      .from('#logoWordIn', { x: -12, opacity: 0, duration: 1, ease: EASE }, .5)
      .to(lines(document.querySelector('.slogan')), { y: 0, duration: 1.3, ease: EASE, stagger: .1 }, .25);
    if (ru) tl.to('#dot', { scale: 1, duration: .6, ease: 'back.out(3)' }, 1.05)
      .fromTo('#dot', { filter: 'brightness(2.2)' }, { filter: 'brightness(1)', duration: .8, ease: 'power2.out' }, 1.1);
    tl.to({}, { duration: 0 }, 1.0)
      .to('.hero .fade', { opacity: 1, y: 0, duration: 1, ease: EASE, stagger: .12 }, 1.0)
      .from('.cta-top', { opacity: 0, y: -10, duration: 1, ease: EASE }, .8);

    // слово Sintara уходит вверх вместе с надписями, знак остаётся
    gsap.fromTo('#logoWord', { y: 0, opacity: 1 }, { y: -90, opacity: 0, ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: '#hero', start: 'top top', end: '38% top', scrub: true } });

    document.querySelectorAll('.reveal').forEach(h => gsap.to(lines(h), { y: 0, duration: 1.3, ease: EASE, stagger: .1,
      scrollTrigger: { trigger: h, start: 'top 82%' } }));
  }
  return () => { if (raf) gsap.ticker.remove(raf); lenis?.destroy(); if (window.lenis === lenis) window.lenis = undefined; };
}
