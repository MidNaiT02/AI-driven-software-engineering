(() => {
  'use strict';
  const section = document.getElementById('uploaded-evidence');
  if (!section) return;

  // The filters and lightbox cover both evidence galleries (54 screenshots total).
  const cards = [...document.querySelectorAll('.evidence-card')];
  const filters = [...document.querySelectorAll('[data-evidence-filter]')];
  const count = document.querySelector('[data-evidence-count]');
  const dialog = document.querySelector('[data-evidence-lightbox]');
  const image = dialog?.querySelector('[data-lightbox-image]');
  const caption = dialog?.querySelector('[data-lightbox-caption]');
  const closeButton = dialog?.querySelector('[data-lightbox-close]');
  const previousButton = dialog?.querySelector('[data-lightbox-prev]');
  const nextButton = dialog?.querySelector('[data-lightbox-next]');
  let activeCards = cards;
  let activeIndex = 0;
  let activeCard = null;

  function language() {
    const current = document.documentElement.lang || 'en';
    return current.startsWith('kk') ? 'kk' : current.startsWith('ru') ? 'ru' : current.startsWith('zh') ? 'zh' : current.startsWith('ja') ? 'ja' : 'en';
  }

  function updateCount(total) {
    if (!count) return;
    const messages = {
      en: `Showing ${total} evidence ${total === 1 ? 'item' : 'items'}`,
      ru: `Показано материалов: ${total}`,
      kk: `Көрсетілген дәлелдер саны: ${total}`,
      zh: `显示证据数量：${total}`,
      ja: `表示中の証拠：${total}件`
    };
    count.textContent = messages[language()];
  }

  function applyFilter(value) {
    cards.forEach((card) => {
      card.hidden = value !== 'all' && card.dataset.evidenceCategory !== value;
    });
    filters.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.evidenceFilter === value));
    });
    activeCards = cards.filter((card) => !card.hidden);
    updateCount(activeCards.length);
    if (dialog?.open && activeCards.length) {
      const current = activeCards.indexOf(activeCard);
      activeIndex = current >= 0 ? current : Math.min(activeIndex, activeCards.length - 1);
      showImage(activeIndex);
    }
  }

  function showImage(index) {
    if (!activeCards.length || !image || !caption) return;
    activeIndex = (index + activeCards.length) % activeCards.length;
    const card = activeCards[activeIndex];
    activeCard = card;
    const link = card.querySelector('[data-evidence-open]');
    const source = link?.querySelector('img');
    if (!link || !source) return;
    image.src = link.href;
    image.alt = source.alt || 'Evidence screenshot';
    const title = card.querySelector('figcaption strong')?.textContent?.trim() || 'Evidence';
    const time = card.querySelector('.evidence-time')?.textContent?.trim() || '';
    caption.textContent = `${title}${time ? ` · ${time}` : ''} · ${activeIndex + 1}/${activeCards.length}`;
  }

  function openImage(card) {
    activeCards = cards.filter((item) => !item.hidden);
    activeIndex = activeCards.indexOf(card);
    if (activeIndex < 0) return;
    showImage(activeIndex);
    if (typeof dialog?.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else if (dialog) {
      dialog.setAttribute('open', '');
    }
    closeButton?.focus();
  }

  filters.forEach((button) => {
    button.addEventListener('click', () => applyFilter(button.dataset.evidenceFilter || 'all'));
  });

  document.querySelectorAll('.evidence-card [data-evidence-open]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (!dialog || !image) return;
      event.preventDefault();
      const card = link.closest('.evidence-card');
      if (card) openImage(card);
    });
  });

  closeButton?.addEventListener('click', () => {
    if (typeof dialog?.close === 'function') dialog.close();
    else dialog?.removeAttribute('open');
  });
  previousButton?.addEventListener('click', () => showImage(activeIndex - 1));
  nextButton?.addEventListener('click', () => showImage(activeIndex + 1));

  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }
  });
  dialog?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showImage(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showImage(activeIndex + 1);
    }
  });

  document.querySelectorAll('[data-language-select]').forEach((select) => {
    select.addEventListener('change', () => updateCount(activeCards.length));
  });
  updateCount(cards.length);
})();
