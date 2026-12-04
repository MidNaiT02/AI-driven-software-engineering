(() => {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const allowedThemes = new Set(['official', 'mass-effect', 'gta']);
  const T = (key, fallback, vars) => (window.PortfolioI18N ? window.PortfolioI18N.t(key, vars) : (fallback || key).replace(/\{(\w+)\}/g, (m, n) => (vars && vars[n] !== undefined ? vars[n] : m)));
  const themeLabel = (theme) => ({
    official: T('themeOfficial', 'OFFICIAL / 007'),
    'mass-effect': 'MASS EFFECT / N7',
    gta: 'GTA VI / VICE CITY'
  }[theme]);
  const themeColors = {
    official: '#f2f0e9',
    'mass-effect': '#07111d',
    gta: '#180e28'
  };
  const themeButtons = [...document.querySelectorAll('.theme-btn')];
  const siteHeader = document.querySelector('.site-header');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const primaryNav = document.querySelector('.primary-nav');

  function setNavigationOpen(open) {
    if (!siteHeader || !navToggle) return;
    siteHeader.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', T(open ? 'navClose' : 'navOpen', open ? 'Close navigation' : 'Open navigation'));
  }

  navToggle?.addEventListener('click', () => {
    setNavigationOpen(navToggle.getAttribute('aria-expanded') !== 'true');
  });
  primaryNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setNavigationOpen(false));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteHeader?.classList.contains('nav-open')) {
      setNavigationOpen(false);
      navToggle?.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) setNavigationOpen(false);
  }, { passive: true });

  const portraitLabel = document.getElementById('portrait-theme-label');
  const themeStorageKey = 'portfolio-theme-v2';

  let savedTheme = null;
  try { savedTheme = window.localStorage.getItem(themeStorageKey); } catch (error) { /* Storage may be disabled. */ }
  const declaredTheme = allowedThemes.has(root.dataset.theme) ? root.dataset.theme : 'mass-effect';
  const initialTheme = allowedThemes.has(savedTheme) ? savedTheme : declaredTheme;

  function syncThemePortrait(theme) {
    document.querySelectorAll('[data-theme-portrait][data-theme-src]').forEach((image) => {
      if (image.dataset.themePortrait === theme) {
        if (!image.getAttribute('src')) image.setAttribute('src', image.dataset.themeSrc);
      } else {
        image.removeAttribute('src');
      }
    });
  }

  function setTheme(theme) {
    if (!allowedThemes.has(theme)) return;
    root.dataset.theme = theme;
    syncThemePortrait(theme);
    document.querySelectorAll('[data-theme-only], [data-theme-except]').forEach((node) => {
      const only = node.dataset.themeOnly;
      const except = node.dataset.themeExcept;
      node.hidden = only ? only !== theme : except === theme;
    });
    try { window.localStorage.setItem(themeStorageKey, theme); } catch (error) { /* Keep the current-page selection. */ }
    themeButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.themeValue === theme));
    });
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = themeColors[theme];
    if (portraitLabel) portraitLabel.textContent = themeLabel(theme);
    document.dispatchEvent(new CustomEvent('portfolio:themechange', { detail: { theme } }));
  }

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => setTheme(button.dataset.themeValue));
  });
  setTheme(initialTheme);

  // Theme-specific page transitions. The selected theme is persisted across
  // navigation; same-page anchors, external links and modified clicks are untouched.
  const transitionOverlay = document.createElement('div');
  transitionOverlay.className = 'page-transition-overlay';
  transitionOverlay.setAttribute('aria-hidden', 'true');
  body.appendChild(transitionOverlay);

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const exitDelays = { official: 315, 'mass-effect': 385, gta: 445 };
  const enterDelays = { official: 360, 'mass-effect': 430, gta: 490 };
  let arrivalTheme = null;
  try {
    arrivalTheme = window.sessionStorage.getItem('portfolio-page-arrival');
    window.sessionStorage.removeItem('portfolio-page-arrival');
  } catch (error) { /* Session storage is optional. */ }

  if (!motionPreference.matches) {
    if (allowedThemes.has(arrivalTheme)) {
      // A previous internal navigation left a full-screen wipe to release.
      requestAnimationFrame(() => {
        body.classList.add('page-entering');
        window.setTimeout(() => body.classList.remove('page-entering'), enterDelays[root.dataset.theme] || 430);
      });
    }

    document.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a[href]');
      if (!link || link.target === '_blank' || link.hasAttribute('download') || link.hasAttribute('data-no-transition')) return;

      let destination;
      try { destination = new URL(link.href, window.location.href); } catch (error) { return; }
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;

      event.preventDefault();
      const theme = allowedThemes.has(root.dataset.theme) ? root.dataset.theme : 'mass-effect';
      try { window.sessionStorage.setItem('portfolio-page-arrival', theme); } catch (error) { /* Navigation still works without the entry flourish. */ }
      body.classList.remove('page-entering');
      body.classList.add('page-leaving');
      window.setTimeout(() => window.location.assign(destination.href), exitDelays[theme] || 385);
    });
  }

  // Reveal sections as they enter the viewport; content remains visible without IO.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Thin page-reading progress indicator.
  const progressFill = document.getElementById('scroll-progress-fill');
  let scrollFrame = 0;
  function updateProgress() {
    if (!progressFill) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressFill.style.width = `${Math.max(0, Math.min(100, progress))}%`;
    scrollFrame = 0;
  }
  window.addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateProgress);
  }, { passive: true });
  updateProgress();

  // Re-render text that this script builds whenever the visitor switches language.
  document.addEventListener('portfolio:languagechange', () => {
    if (portraitLabel) portraitLabel.textContent = themeLabel(root.dataset.theme);
    if (navToggle) setNavigationOpen(navToggle.getAttribute('aria-expanded') === 'true');
  });

  document.querySelectorAll('[data-current-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
})();
