'use client';
import { useEffect } from 'react';
import makeEye from '@/legacy/eye-digits';
import initLogoMark from '@/legacy/logo-mark';
import initNav from '@/legacy/nav';

/* Скрипты каждой страницы — в том же порядке, что теги <script> в старом HTML.
   Первый экран (глаз, знак, меню) — сразу; gsap/lenis и остальное — отдельными кусками после показа;
   рисунки карточек «Подхода» — когда до них остаётся экран прокрутки. */
const L = {
  works: () => import('@/legacy/works'), magnet: () => import('@/legacy/magnet'), start: () => import('@/legacy/start'),
  contact: () => import('@/legacy/contact'), bridge: () => import('@/legacy/bridge'), steps: () => import('@/legacy/steps'),
  planet: () => import('@/legacy/planet'), portfolio: () => import('@/legacy/portfolio'), team: () => import('@/legacy/team'),
  crmLive: () => import('@/legacy/crm-live'),
  caseRent: () => import('@/legacy/page-case-rent'), caseLogistics: () => import('@/legacy/page-case-logistics'),
  caseSklad: () => import('@/legacy/page-case-sklad'), projects: () => import('@/legacy/page-projects'),
};
const HOME_NEAR = ['planet', 'steps', 'bridge'];
const PAGES = {
  en: { home: true, after: ['works', 'magnet', 'start', 'contact'], near: HOME_NEAR },
  ru: { home: true, after: ['portfolio', 'team', 'start', 'contact'], near: HOME_NEAR },
  'case-rent': { after: ['crmLive', 'magnet', 'caseRent'] },
  'case-logistics': { after: ['magnet', 'caseLogistics'] },
  'case-sklad': { after: ['magnet', 'caseSklad'] },
  projects: { after: ['magnet', 'projects'] },
};

const run = async names => { for (const m of await Promise.all(names.map(n => L[n]()))) m.default(); };

const near = (el, fn) => {
  if (!el) return fn();
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: '100% 0px' });
  io.observe(el);
};

async function boot(page) {
  const cfg = PAGES[page];
  initLogoMark();
  if (!cfg.home) return run(cfg.after);
  window.ORB_W = 1; window.TR = 2;
  window.eyeDigits = makeEye(document.getElementById('eyeCanvas'));
  initNav();
  let lib;
  try {
    const [g, st, l] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]);
    lib = { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger, Lenis: l.default };
  } catch { document.documentElement.classList.remove('js'); return; }   // библиотека не загрузилась — текст всё равно виден
  lib.gsap.registerPlugin(lib.ScrollTrigger);
  window.gsap = lib.gsap; window.ScrollTrigger = lib.ScrollTrigger;   // старые скрипты берут их из window
  const [{ default: initIntro }, { default: initScene }] = await Promise.all([import('@/legacy/intro'), import('@/legacy/scene')]);
  initIntro(lib, page);
  await run(cfg.after);
  initScene(lib.gsap);   // в старом HTML его работа начиналась по load — после всех скриптов
  // в старом HTML всё считалось по load, когда рисунки уже стояли; здесь они приходят позже — пересчитываем точки прокрутки
  const refresh = () => lib.ScrollTrigger.refresh();
  document.fonts.ready.then(refresh);
  near(document.getElementById('podhod'), () => run(cfg.near).then(refresh));
}

// shortcut: страницы статические и между ними полная перезагрузка, поэтому скрипты запускаются один раз и не снимаются
export default function Boot({ page }) {
  useEffect(() => { boot(page); }, [page]);
  return null;
}
