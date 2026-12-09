// Перенесено из ../site/contact.js без изменений логики
export default function init() {
/* Связь: звуковая волна из цифр, которая оживает от набора: над горизонтом пики, под ним отражение пунктиром. */
(() => {
  const root = document.getElementById('contact'); if (!root) return;
  const SEND_URL = '';   // shortcut: адреса приёма заявок ещё нет — на localhost показываем успех, на рабочем сайте ошибку; вписать адрес до запуска
  const EN = document.documentElement.lang === 'en', L = (ru, en) => EN ? en : ru;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const form = root.querySelector('form'), text = form.elements.text, who = form.elements.who, note = form.querySelector('.kt-note'), btn = form.querySelector('button'), label = btn.textContent.trim();
  const say = v => { [...btn.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()).textContent = v; };   // только надпись: рамку-магнит внутри кнопки не трогаем

  const cv = document.querySelector('.kt-cv'), g = cv.getContext('2d'), LT = '#ebe9e4', VIO = '#8b5cff';
  let W, H, dpr, hot = 0, live = false, last = 0, C = 11, FS = 12, atlas;   // клетка и шрифт цифр — как в глазу первого экрана (11/12, на телефоне 6)
  function size() {
    dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (!W) return;
    cv.width = W * dpr; cv.height = H * dpr; C = innerWidth < 900 ? 6 : 11; FS = innerWidth < 900 ? 6 : 12;
    // готовые картинки цифр: 10 цифр × 10 уровней яркости + фиолетовый ряд — в кадре только копирование (аудит 26.11: fillText с прозрачностью дорогой)
    const q = Math.ceil(C * dpr); atlas = document.createElement('canvas'); atlas.width = q * 10; atlas.height = q * 11;
    const a = atlas.getContext('2d'); a.font = `${FS * dpr}px "JetBrains Mono",monospace`; a.textAlign = 'center'; a.textBaseline = 'middle';
    for (let l = 0; l < 11; l++) { a.fillStyle = l === 10 ? VIO : LT; a.globalAlpha = l === 10 ? 1 : (l + 1) / 10; for (let d = 0; d < 10; d++) a.fillText(d, d * q + q / 2, l * q + q / 2); }
  }
  // мышь: чем быстрее движется над блоком, тем быстрее бежит волна и выше всплеск под курсором; каждая буква — новая волна от формы
  let stir = 0, mu = -1, mvx = -1e4, mvy = -1e4, ph = 0;
  const pulses = [];
  root.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(), nu = (e.clientX - r.left) / r.width; if (mu >= 0) stir = Math.min(1, stir + Math.abs(nu - mu) * 5); mu = nu; mvx = e.clientX - r.left; mvy = e.clientY - r.top; });
  root.addEventListener('pointerleave', () => { mu = -1; mvx = mvy = -1e4; });
  // общая громкость голоса в точке u (0 — левый край экрана, 1 — у формы): слоги, зерно, всплеск под курсором, волны от букв
  function amp(u, s, smooth) {   // smooth — без зерна, для струн
    const v = u * 9 - ph, syl = .5 + .5 * Math.sin(v * 1.3) * Math.sin(v * .47 + 1.7), grain = smooth ? 1 : .6 + .4 * Math.abs(Math.sin(u * 170 + s * 4) * Math.sin(u * 31 - s * 2.3));
    let add = mu < 0 ? 0 : stir * .55 * Math.exp(-((u - mu) ** 2) / .006);
    for (const at of pulses) { const d = s - at, cx = 1 - d * .55; add += .4 * Math.exp(-d * .9) * Math.exp(-((u - cx) ** 2) / .0025); }   // волна от буквы бежит от формы (справа) влево
    return Math.min(1, (1 - u) / .3) ** 1.5 * (.03 + (.8 + hot * .15) * syl ** 1.4 * grain) + add * grain;
  }
  const hash = (x, y) => (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453 % 1 + 1) % 1;
  const dig = (d, x, y, a, v) => { if (a < .05) return; const q = atlas.width / 10, l = v ? 10 : Math.min(9, a * 10 | 0); g.drawImage(atlas, d * q, l * q, q, q, x - C / 2, y - C / 2, C, C); };
  let vx = -1;   // столбик под курсором (как в «Evolve the system»): фиолетовый над горизонтом, в отражении — короче
  function peaks(s) {
    const y0 = H * .56, col = mvx >= 0 && mvx < W ? Math.floor(mvx / C) : -1;
    vx = col < 0 ? -1 : vx < 0 ? col * C + C / 2 : vx + (col * C + C / 2 - vx) * .35;   // идёт за мышью с лёгкой инерцией
    const vc = vx < 0 ? -1 : Math.round((vx - C / 2) / C);
    for (let x = C / 2, i = 0; x < W; x += C, i++) {
      const u = x / W, h = Math.min(1, amp(u, s)) * (y0 - 12), v = i === vc, f = Math.min(1, (1 - u) / .3) ** 1.5;   // f — к тексту гаснет и основание
      g.globalAlpha = 1;   // отражение ниже оставляет свою прозрачность
      for (let yy = 0; yy < h; yy += C) dig(hash(x, yy + (yy % 3 ? 0 : s * .7 | 0)) * 10 | 0, x, y0 - yy, (v ? 1 : .95 * (1 - yy / h) ** .7) * f, v);   // цифры вразнобой, изредка меняются
      g.fillStyle = v ? VIO : LT;
      for (let r = 1; r * C < h * (v ? .45 : .7); r++) { g.globalAlpha = (v ? .9 : .7) * (1 - r * C / (h * (v ? .45 : .7))) * f; g.fillRect(x - C * .35, y0 + r * C, C * .7, 1.2); }   // отражение — пунктир той же клетки; у фиолетового короче
    }
  }
  function frame(t) {
    if (!reduce) requestAnimationFrame(frame);
    if (!live || t - last < 33 || !W) return; last = t; hot *= .94; stir *= .93;
    const s = t / 1000; ph += .035 * (1 + stir * 4);
    while (pulses.length && s - pulses[0] > 3) pulses.shift();
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.globalAlpha = 1;
    peaks(s); g.globalAlpha = 1;
  }
  const still = () => { if (reduce && live) { last = 0; frame(1e6); } };
  new IntersectionObserver(([e]) => { live = e.isIntersecting; still(); }).observe(cv);
  size(); addEventListener('resize', () => { size(); still(); }); document.fonts.ready.then(() => { size(); still(); }); if (!reduce) requestAnimationFrame(frame);

  [text, who].forEach(f => f.addEventListener('input', () => { hot = Math.min(1, hot + .15); if (pulses.length < 24) pulses.push(performance.now() / 1000); still(); }));
  [text, who].forEach(f => f.addEventListener('input', () => { f.removeAttribute('aria-invalid'); note.textContent = ''; }));
  const okWho = v => /^\S+@\S+\.\S+$/.test(v) || /^@?\w{5,}$/.test(v) || /^(https?:\/\/)?t\.me\/\w{5,}$/.test(v) || v.replace(/\D/g, '').length >= 7;

  // переход из «С чего начать» подставляет выбранный объём
  let preset = '';
  document.querySelector('.sg-go')?.addEventListener('click', () => {
    const next = document.getElementById('start').choice() + ': ';
    text.value = next + (text.value.startsWith(preset) ? text.value.slice(preset.length) : text.value); preset = next; form.classList.remove('sent');
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = !(text.value.startsWith(preset) ? text.value.slice(preset.length) : text.value).trim() ? [text, L('Напишите хотя бы пару слов.', 'Write at least a few words.')] : !okWho(who.value.trim()) ? [who, L('Оставьте ник, почту или телефон, чтобы мы ответили.', 'Leave a handle, email or phone so we can reply.')] : null;
    if (bad) { bad[0].setAttribute('aria-invalid', 'true'); note.textContent = bad[1]; bad[0].focus(); return; }
    btn.disabled = true; say(L('Передаём…', 'Sending…')); hot = 1; let ok = false;
    try {
      if (SEND_URL) ok = (await fetch(SEND_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: text.value, who: who.value }) })).ok;
      else { await new Promise(r => setTimeout(r, 1100)); ok = location.hostname === 'localhost'; }
    } catch { ok = false; }
    btn.disabled = false; say(label);
    if (ok) { form.classList.add('sent'); form.reset(); preset = ''; still(); form.querySelector('.kt-done').focus(); }
    else note.textContent = L('Не отправилось. Текст на месте, попробуйте ещё раз.', 'Didn’t send. Your text is still here, please try again.');
  });
})();

}
