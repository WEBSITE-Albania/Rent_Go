// Rent & Go TIA — small progressive enhancements (vanilla JS)
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // Reliable full-height layout on mobile browsers without `svh` support
  function setAppHeight() {
    if (window.CSS && CSS.supports && CSS.supports('height', '100svh')) return;
    root.style.setProperty('--app-h', window.innerHeight + 'px');
  }
  setAppHeight();
  window.addEventListener('resize', setAppHeight);
  window.addEventListener('orientationchange', setAppHeight);

  // Gentle entrance once fonts and the emblem are ready (with a safety timeout)
  var shown = false;
  function reveal() {
    if (shown) return;
    shown = true;
    requestAnimationFrame(function () {
      root.classList.add('is-ready');
      setTimeout(function () { root.classList.add('is-settled'); }, 1000);
    });
  }

  var waits = [];
  if (document.fonts && document.fonts.ready) waits.push(document.fonts.ready);
  var logo = document.querySelector('.brand__logo');
  if (logo && !logo.complete) {
    waits.push(new Promise(function (res) {
      logo.addEventListener('load', res, { once: true });
      logo.addEventListener('error', res, { once: true });
    }));
  }

  if (window.Promise) {
    Promise.all(waits).then(reveal, reveal);
  } else {
    reveal();
  }
  setTimeout(reveal, 1200);
})();
