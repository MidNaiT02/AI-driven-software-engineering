(() => {
  'use strict';
  const intro = document.getElementById('portfolio-intro');
  if (!intro || document.body.dataset.page !== 'index') return;

  const skip = intro.querySelector('[data-intro-skip]');
  const replay = document.querySelector('[data-intro-replay]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const background = () => document.querySelectorAll('.site-header, main, .site-footer');
  let closeTimer = 0;
  let removeTimer = 0;
  let dismissed = false;

  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    window.clearTimeout(closeTimer);
    intro.classList.remove('is-playing');
    intro.classList.add('is-exiting');
    intro.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('intro-active');
    background().forEach((node) => { node.inert = false; });
    if (reducedMotion.matches) {
      intro.hidden = true;
      intro.classList.remove('is-exiting');
    } else {
      removeTimer = window.setTimeout(() => {
        intro.hidden = true;
        intro.classList.remove('is-exiting');
      }, 850);
    }
  }

  function play() {
    window.clearTimeout(closeTimer);
    window.clearTimeout(removeTimer);
    dismissed = false;
    intro.hidden = false;
    intro.setAttribute('aria-hidden', 'false');
    intro.classList.remove('is-exiting', 'is-playing', 'intro-static');
    document.body.classList.add('intro-active');
    background().forEach((node) => { node.inert = true; });
    // Force a style boundary so replay reliably restarts CSS animations.
    void intro.offsetWidth;
    if (reducedMotion.matches) {
      intro.classList.add('intro-static');
      closeTimer = window.setTimeout(dismiss, 1500);
    } else {
      intro.classList.add('is-playing');
      closeTimer = window.setTimeout(dismiss, 5200);
    }
    skip?.focus({ preventScroll: true });
  }

  skip?.addEventListener('click', dismiss);
  replay?.addEventListener('click', play);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !dismissed && !intro.hidden) dismiss();
  });
  play();
})();
