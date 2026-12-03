/* Глаз первого экрана стоит на месте, пока поверх него едет второй блок, и бледнеет.
   Совсем он гаснет, когда четвёртая карточка доехала до блика (planet.js считает, насколько она наехала). */
(() => {
  const cv = document.getElementById('eyeDim'), sys = document.getElementById('system'); if (!cv) return;
  const g = cv.getContext('2d'), eye = window.eyeDigits || {};
  let W = 0, H = 0, dpr = 1;
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; };
  size(); addEventListener('resize', size);
  function frame() {
    requestAnimationFrame(frame);
    const A = Math.max(0, Math.min(1, scrollY / (innerHeight * .85))), O = (window.eyeSat && window.eyeSat.O) || 0;
    const dim = O >= 1 ? 1 : Math.min(1, .8 * A + .2 * O);
    eye.off = dim >= 1 || (sys && sys.getBoundingClientRect().top <= 0);   // глаза больше нет — не рисуем
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    if (dim > 0) { g.fillStyle = `rgba(11,11,12,${dim})`; g.fillRect(0, 0, W, H); }
  }
  requestAnimationFrame(frame);
})();
