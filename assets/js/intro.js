(() => {
  'use strict';
  const T = (key, fallback, vars) => (window.PortfolioI18N ? window.PortfolioI18N.t(key, vars) : (fallback || key).replace(/\{(\w+)\}/g, (m, n) => (vars && vars[n] !== undefined ? vars[n] : m)));
  const progressLabel = (value) => T('introProgress', 'INITIALIZING PORTFOLIO... {n}%', { n: value });
  const intro = document.getElementById('portfolio-intro');
  if (!intro || document.body.dataset.page !== 'index') return;

  const skip = intro.querySelector('[data-intro-skip]');
  const replay = document.querySelector('[data-intro-replay]');
  const progressFill = intro.querySelector('#intro-progress-fill');
  const progressText = intro.querySelector('#intro-progress-text');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // ?intro=1 is a deterministic preview/review override; it does not change normal session behavior.
  const forceReplay = new URLSearchParams(window.location.search).get('intro') === '1';
  const background = () => document.querySelectorAll('.site-header, main, .site-footer');
  let closeTimer = 0;
  let removeTimer = 0;
  let frame = 0;
  let dismissed = false;
  let startTime = 0;
  const duration = 4600;

  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    window.clearTimeout(closeTimer);
    window.cancelAnimationFrame(frame);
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

  function updateProgress(timestamp) {
    if (dismissed) return;
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const ratio = Math.min(elapsed / duration, 1);
    // Smooth, fast-start / gentle-finish progress instead of a fake random loader.
    const eased = 1 - Math.pow(1 - ratio, 1.65);
    const value = Math.round(eased * 100);
    if (progressFill) progressFill.style.width = `${value}%`;
    if (progressText) progressText.textContent = progressLabel(value);
    if (ratio < 1) frame = window.requestAnimationFrame(updateProgress);
    else closeTimer = window.setTimeout(dismiss, 450);
  }

  function play() {
    window.clearTimeout(closeTimer);
    window.clearTimeout(removeTimer);
    window.cancelAnimationFrame(frame);
    dismissed = false;
    startTime = 0;
    intro.hidden = false;
    intro.setAttribute('aria-hidden', 'false');
    intro.classList.remove('is-exiting', 'is-playing', 'intro-static');
    document.body.classList.add('intro-active');
    background().forEach((node) => { node.inert = true; });
    if (progressFill) progressFill.style.width = '0%';
    if (progressText) progressText.textContent = progressLabel(0);
    void intro.offsetWidth;
    if (reducedMotion.matches) {
      intro.classList.add('intro-static');
      closeTimer = window.setTimeout(dismiss, 1200);
    } else {
      intro.classList.add('is-playing');
      frame = window.requestAnimationFrame(updateProgress);
    }
    try { sessionStorage.setItem('portfolio-intro-played', 'true'); } catch (_) {}
    skip?.focus({ preventScroll: true });
  }

  skip?.addEventListener('click', dismiss);
  replay?.addEventListener('click', play);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !dismissed && !intro.hidden) dismiss();
  });

  let alreadyPlayed = false;
  try { alreadyPlayed = sessionStorage.getItem('portfolio-intro-played') === 'true'; } catch (_) {}
  if (alreadyPlayed && !forceReplay) {
    intro.hidden = true;
    intro.setAttribute('aria-hidden', 'true');
    return;
  }
  // Reduced-motion visitors still receive the intro as a static, accessible screen.
  play();
})();
