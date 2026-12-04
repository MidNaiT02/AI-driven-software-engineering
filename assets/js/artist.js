(() => {
  'use strict';

  const T = (key, fallback, vars) => (window.PortfolioI18N ? window.PortfolioI18N.t(key, vars) : (fallback || key).replace(/\{(\w+)\}/g, (m, n) => (vars && vars[n] !== undefined ? vars[n] : m)));

  // Artist portraits are loaded from Deezer's public artist catalogue using
  // JSONP because the public API does not expose browser CORS headers.
  // The page keeps its themed artwork as a graceful fallback if unavailable.
  const photoNodes = [
    ...document.querySelectorAll('[data-artist-image-query]'),
    ...document.querySelectorAll('.artist-art:not([data-artist-image-query])')
  ];
  const queries = new Map();

  function normalize(value) {
    return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  function loadArtist(query) {
    if (queries.has(query)) return queries.get(query);
    const promise = new Promise((resolve) => {
      const callback = `__deezerArtistPhoto_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      const script = document.createElement('script');
      const timeout = window.setTimeout(() => finish(null), 9000);
      let finished = false;

      function finish(result) {
        if (finished) return;
        finished = true;
        window.clearTimeout(timeout);
        script.remove();
        try { delete window[callback]; } catch (_) { window[callback] = undefined; }
        resolve(result);
      }

      window[callback] = (payload) => {
        const results = Array.isArray(payload?.data) ? payload.data : [];
        const exact = results.find((artist) => normalize(artist.name) === normalize(query));
        const artist = exact || null;
        const image = artist?.picture_xl || artist?.picture_big || artist?.picture_medium;
        finish(image ? { image, link: artist.link || `https://www.deezer.com/search/${encodeURIComponent(query)}` } : null);
      };
      script.onerror = () => finish(null);
      script.src = `https://api.deezer.com/search/artist?q=${encodeURIComponent(query)}&limit=8&output=jsonp&callback=${callback}`;
      script.async = true;
      document.head.appendChild(script);
    });
    queries.set(query, promise);
    return promise;
  }

  function applyPhoto(node, result) {
    if (!result) {
      node.classList.add('artist-photo-unavailable');
      return;
    }
    const isTile = node.classList.contains('artist-tile-photo');
    let image = isTile ? node : node.querySelector('img.artist-photo');
    if (!image) {
      image = document.createElement('img');
      image.className = 'artist-photo';
      image.alt = T('artistPhotoAlt', '{name} artist photograph', { name: node.dataset.artistImageQuery || 'Artist' });
      image.loading = 'lazy';
      node.prepend(image);
    }
    image.src = result.image;
    image.alt = T('artistPhotoAlt', '{name} artist photograph', { name: node.dataset.artistImageQuery || 'Artist' });
    image.addEventListener('error', () => {
      image.hidden = true;
      node.classList.add('artist-photo-unavailable');
    }, { once: true });
    node.classList.add('has-artist-photo');
    const tileCredit = node.querySelector('.artist-photo-credit');
    if (tileCredit) {
      const creditLink = document.createElement('a');
      creditLink.className = 'artist-photo-credit';
      creditLink.href = result.link;
      creditLink.target = '_blank';
      creditLink.rel = 'noopener noreferrer';
      creditLink.textContent = T('artistPhotoCreditShort', 'PHOTO / DEEZER ↗');
      creditLink.setAttribute('data-credit', 'short');
      tileCredit.replaceWith(creditLink);
    }
    if (!isTile) {
      const label = document.createElement('a');
      label.className = 'artist-photo-source';
      label.href = result.link;
      label.target = '_blank';
      label.rel = 'noopener noreferrer';
      label.textContent = T('artistPhotoCredit', 'ARTIST PHOTO / DEEZER ↗');
      node.appendChild(label);
    }
  }

  photoNodes.forEach((node) => {
    const query = node.dataset.artistImageQuery || node.querySelector('strong')?.textContent?.trim();
    if (!query) return;
    loadArtist(query).then((result) => applyPhoto(node, result));
  });

  function mountArtistPlayer() {
    const mount = document.querySelector('#spotify-embed[data-spotify-kind="artist"]');
    if (!mount) return;
    const block = mount.closest('.artist-player-block');
    const id = (mount.dataset.spotifyId || '').trim();
    if (!/^[A-Za-z0-9]{22}$/.test(id)) {
      if (block) block.hidden = true;
      return;
    }
    const heading = document.querySelector('.artist-detail-hero .detail-copy h1');
    const artistName = heading ? heading.textContent.trim() : 'artist';
    const iframe = document.createElement('iframe');
    iframe.title = T('spotifyArtistTitle', 'Spotify — {name}', { name: artistName });
    iframe.setAttribute('data-artist-name', artistName);
    iframe.src = `https://open.spotify.com/embed/artist/${id}?utm_source=generator&theme=0`;
    iframe.width = '100%';
    iframe.height = '352';
    iframe.loading = 'lazy';
    iframe.allow = 'clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    iframe.setAttribute('frameborder', '0');
    iframe.setAttribute('allowfullscreen', '');
    mount.replaceChildren(iframe);
  }

  // Keep dynamically created labels in the active language after a language switch.
  document.addEventListener('portfolio:languagechange', () => {
    document.querySelectorAll('.artist-photo-source').forEach((node) => { node.textContent = T('artistPhotoCredit', 'ARTIST PHOTO / DEEZER ↗'); });
    document.querySelectorAll('.artist-photo-credit[data-credit="short"]').forEach((node) => { node.textContent = T('artistPhotoCreditShort', 'PHOTO / DEEZER ↗'); });
    photoNodes.forEach((node) => {
      const image = node.classList.contains('artist-tile-photo') ? node : node.querySelector('img.artist-photo');
      if (image && image.getAttribute('src')) image.alt = T('artistPhotoAlt', '{name} artist photograph', { name: node.dataset.artistImageQuery || 'Artist' });
    });
    document.querySelectorAll('iframe[data-artist-name]').forEach((frame) => { frame.title = T('spotifyArtistTitle', 'Spotify — {name}', { name: frame.getAttribute('data-artist-name') }); });
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountArtistPlayer, { once: true });
  } else {
    mountArtistPlayer();
  }
})();
