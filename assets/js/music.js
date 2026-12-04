(() => {
  'use strict';

  const T = (key, fallback, vars) => (window.PortfolioI18N ? window.PortfolioI18N.t(key, vars) : (fallback || key).replace(/\{(\w+)\}/g, (m, n) => (vars && vars[n] !== undefined ? vars[n] : m)));

  const STATUS = {
    'PAUSED / WAITING': 'musicPausedWaiting',
    'MOTION REDUCED BY SYSTEM': 'musicMotionReduced',
    'PLAYING IN SPOTIFY': 'musicPlaying',
    'PLAYBACK STATE UNAVAILABLE': 'musicUnavailable',
    'WAITING FOR PLAYBACK': 'musicWaiting',
    'BUFFERING IN SPOTIFY': 'musicBuffering',
    'PAUSED IN SPOTIFY': 'musicPausedSpotify',
    'READY · PRESS PLAY': 'musicReady'
  };
  let statusCode = '';
  const PLAYLISTS = {
    official: {
      id: '37i9dQZF1EVJHK7Q1TBABQ',
      title: 'Upbeat Mix', titleKey: 'plOfficialTitle',
      description: 'The original Official-style playlist from the reference project.', descriptionKey: 'plOfficialDesc',
      label: 'OFFICIAL / UPBEAT', labelKey: 'plOfficialLabel'
    },
    'mass-effect': {
      id: '0cf3Aqb7GeyXHY4eIKFKcP',
      title: 'Sci-Fi / Cyberpunk Mix', titleKey: 'plMassTitle',
      description: 'The sci-fi playlist previously supplied for the futuristic style, paired here with the Mass Effect visual theme.', descriptionKey: 'plMassDesc',
      label: 'MASS EFFECT / SCI-FI', labelKey: 'plMassLabel'
    },
    gta: {
      id: '359kPloDaoWnejGP6mxSi0',
      title: 'GTA VI Mix', titleKey: 'plGtaTitle',
      description: 'The GTA VI / Vice City playlist from the reference project.', descriptionKey: 'plGtaDesc',
      label: 'GTA VI / VICE CITY', labelKey: 'plGtaLabel'
    }
  };

  const root = document.documentElement;
  const embedMount = document.getElementById('spotify-embed');
  const canvas = document.getElementById('playback-wave');
  const title = document.getElementById('playlist-title');
  const description = document.getElementById('playlist-description');
  const styleLabel = document.getElementById('player-style-label');
  const statusLabel = document.getElementById('wave-status');
  const choices = [...document.querySelectorAll('[data-playlist]')];
  if (!embedMount || !canvas) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let selectedKey = PLAYLISTS[root.dataset.playlistDefault] ? root.dataset.playlistDefault : (PLAYLISTS[root.dataset.theme] ? root.dataset.theme : 'mass-effect');
  let spotifyApi = null;
  let controller = null;
  let apiFailed = false;
  let apiFallbackTimer = 0;
  let isPlaying = false;
  let phase = 0;
  let animationFrame = 0;
  let resizeObserver = null;

  function embedUrl(key) {
    return `https://open.spotify.com/embed/playlist/${PLAYLISTS[key].id}?utm_source=generator&theme=0`;
  }

  function updatePanel(key) {
    const playlist = PLAYLISTS[key];
    title.textContent = T(playlist.titleKey, playlist.title);
    description.textContent = T(playlist.descriptionKey, playlist.description);
    styleLabel.textContent = T(playlist.labelKey, playlist.label);
    choices.forEach((button) => {
      const selected = button.dataset.playlist === key;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }

  function setStatus(code) {
    statusCode = code;
    statusLabel.textContent = T(STATUS[code], code);
  }

  function drawIdleWave() {
    const context = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    if (!context || !rect.width || !rect.height || reducedMotion.matches) {
      if (context) context.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    const width = rect.width;
    const center = rect.height / 2;
    const styles = getComputedStyle(root);
    const muted = styles.getPropertyValue('--muted').trim() || '#93aabd';
    context.clearRect(0, 0, width, rect.height);
    context.save();
    context.beginPath();
    context.moveTo(0, center);
    context.lineTo(width, center);
    context.strokeStyle = muted;
    context.globalAlpha = 0.65;
    context.lineWidth = 1;
    context.shadowBlur = 0;
    context.stroke();
    context.restore();
  }

  function stopWave(message = 'PAUSED / WAITING') {
    isPlaying = false;
    root.dataset.audioPlaying = 'false';
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    drawIdleWave();
    setStatus(message);
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const context = canvas.getContext('2d');
    if (context) context.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!isPlaying) drawIdleWave();
  }

  function drawWave() {
    if (!isPlaying || reducedMotion.matches) {
      stopWave(reducedMotion.matches ? 'MOTION REDUCED BY SYSTEM' : 'PAUSED / WAITING');
      return;
    }

    const context = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    if (!context || !rect.width || !rect.height) {
      animationFrame = requestAnimationFrame(drawWave);
      return;
    }

    const width = rect.width;
    const height = rect.height;
    const center = height / 2;
    const theme = root.dataset.theme || 'official';
    const styles = getComputedStyle(root);
    const primary = styles.getPropertyValue('--accent').trim() || '#b28b42';
    const secondary = styles.getPropertyValue('--accent-2').trim() || '#20364b';
    context.clearRect(0, 0, width, height);

    if (theme === 'mass-effect') {
      // Tactical N7 oscilloscope: quantised segments and deterministic signal spikes.
      // The changing hash produces a digital signal texture, not an audio FFT.
      const step = 5;
      const frameSeed = Math.floor(phase * 5.2);
      context.save();
      context.beginPath();
      context.setLineDash([4, 6]);
      context.lineWidth = 1;
      context.strokeStyle = primary;
      context.globalAlpha = .16;
      context.shadowBlur = 0;
      context.moveTo(0, center - height * .28);
      context.lineTo(width, center - height * .28);
      context.moveTo(0, center + height * .28);
      context.lineTo(width, center + height * .28);
      context.stroke();
      context.restore();
      context.setLineDash([]);
      context.lineJoin = 'miter';
      context.lineCap = 'square';

      // Warm tactical trace underneath the primary cyan signal.
      for (let layer = 0; layer < 2; layer += 1) {
        context.beginPath();
        context.lineWidth = layer === 0 ? 2.8 : 1.25;
        context.globalAlpha = layer === 0 ? .96 : .68;
        context.strokeStyle = layer === 0 ? '#67d7ee' : '#f2a45a';
        context.shadowColor = layer === 0 ? '#67d7ee' : '#f2a45a';
        context.shadowBlur = layer === 0 ? 11 : 5;
        let first = true;
        for (let x = 0; x <= width; x += step) {
          const t = x / width;
          const segment = Math.floor(x / step);
          const hashValue = Math.sin(segment * 127.1 + frameSeed * 311.7 + layer * 74.7) * 43758.5453;
          const noise = hashValue - Math.floor(hashValue);
          const spike = noise > .91
            ? (noise - .91) * 145 * (segment % 2 ? -1 : 1)
            : 0;
          const carrier = Math.sin(t * Math.PI * 17 - phase * 1.35 + layer * .4) * 13;
          const highFrequency = Math.sin(t * Math.PI * 43 - phase * 2.1 + layer) * 5.5;
          const pulse = Math.pow(Math.max(0, Math.sin(t * Math.PI * 6 - phase * .62)), 5) * 13;
          const rawSignal = carrier + highFrequency + pulse + spike;
          const y = center + Math.round(rawSignal / 3.2) * 3.2;
          if (first) { context.moveTo(x, y); first = false; }
          else context.lineTo(x, y);
        }
        context.stroke();
      }
      context.shadowBlur = 0;
      context.lineJoin = 'round';
      context.lineCap = 'round';
    } else if (theme === 'gta') {
      // Vice City synthwave: broad, smooth neon ribbons with sunset colour travel.
      const neon = context.createLinearGradient(0, 0, width, 0);
      neon.addColorStop(0, '#ff4f9a');
      neon.addColorStop(.52, '#ff72b4');
      neon.addColorStop(1, '#ffad62');
      const amplitude = Math.min(24, height * .31);

      // Soft tangerine underglow, offset like a reflected sunset on water.
      context.beginPath();
      context.lineWidth = 6;
      context.globalAlpha = .34;
      context.strokeStyle = '#ffad62';
      context.shadowColor = '#ffad62';
      context.shadowBlur = 18;
      for (let x = 0; x <= width; x += 2) {
        const t = x / width;
        const y = center + Math.sin(t * Math.PI * 8.5 - phase * .92) * amplitude * .78
          + Math.sin(t * Math.PI * 17 - phase * 1.15) * 4.5 + 4;
        if (x === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();

      // Primary smooth pink horizon wave.
      context.beginPath();
      context.lineWidth = 4.4;
      context.globalAlpha = .98;
      context.strokeStyle = neon;
      context.shadowColor = '#ff7caa';
      context.shadowBlur = 15;
      for (let x = 0; x <= width; x += 1.5) {
        const t = x / width;
        const swell = Math.sin(t * Math.PI * 9 - phase * .9) * amplitude;
        const ripple = Math.sin(t * Math.PI * 21 - phase * 1.12) * 3.2;
        const y = center + swell + ripple;
        if (x === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();

      // Mirrored water reflection: same curve, flipped below the centre line.
      context.beginPath();
      context.lineWidth = 2.2;
      context.globalAlpha = .25;
      context.strokeStyle = '#ffad62';
      context.shadowColor = '#ffad62';
      context.shadowBlur = 7;
      for (let x = 0; x <= width; x += 1.5) {
        const t = x / width;
        const swell = Math.sin(t * Math.PI * 9 - phase * .9) * amplitude;
        const ripple = Math.sin(t * Math.PI * 21 - phase * 1.12) * 3.2;
        const primaryY = center + swell + ripple;
        const reflectedY = center + (center - primaryY) + 3;
        if (x === 0) context.moveTo(x, reflectedY);
        else context.lineTo(x, reflectedY);
      }
      context.stroke();
      context.shadowBlur = 0;
    } else {
      // Official / 007: a restrained, thin gold signal with slow, measured drift.
      // Cache the subtle dot grid off-canvas so it is generated once per canvas size.
      const pixelWidth = canvas.width;
      const pixelHeight = canvas.height;
      const cachedGrid = canvas.__officialDotGrid;
      if (!cachedGrid || cachedGrid.width !== pixelWidth || cachedGrid.height !== pixelHeight) {
        const gridCanvas = document.createElement('canvas');
        gridCanvas.width = pixelWidth;
        gridCanvas.height = pixelHeight;
        const gridContext = gridCanvas.getContext('2d');
        if (gridContext) {
          const ratio = pixelWidth / Math.max(width, 1);
          const spacing = 14 * ratio;
          gridContext.fillStyle = primary;
          gridContext.globalAlpha = .04;
          for (let x = spacing / 2; x < pixelWidth; x += spacing) {
            for (let y = spacing / 2; y < pixelHeight; y += spacing) {
              gridContext.beginPath();
              gridContext.arc(x, y, Math.max(0.6, ratio * .55), 0, Math.PI * 2);
              gridContext.fill();
            }
          }
        }
        canvas.__officialDotGrid = gridCanvas;
      }
      if (canvas.__officialDotGrid) context.drawImage(canvas.__officialDotGrid, 0, 0, width, height);
      context.beginPath();
      context.lineWidth = 1.45;
      context.globalAlpha = .62;
      context.strokeStyle = '#b28b42';
      context.shadowColor = '#b28b42';
      context.shadowBlur = 2;
      for (let x = 0; x <= width; x += 2) {
        const t = x / width;
        const longWave = Math.sin(t * Math.PI * 8 - phase * .55) * 10;
        const fineWave = Math.sin(t * Math.PI * 17 - phase * .72) * 1.4;
        const y = center + longWave + fineWave;
        if (x === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();
      context.shadowBlur = 0;
    }

    context.globalAlpha = 1;
    phase += theme === 'mass-effect' ? .092 : (theme === 'gta' ? .068 : .022);
    animationFrame = requestAnimationFrame(drawWave);
  }

  function startWave() {
    if (reducedMotion.matches) {
      stopWave('MOTION REDUCED BY SYSTEM');
      return;
    }
    isPlaying = true;
    root.dataset.audioPlaying = 'true';
    setStatus('PLAYING IN SPOTIFY');
    if (!animationFrame) animationFrame = requestAnimationFrame(drawWave);
  }

  function useFallbackEmbed() {
    if (controller || apiFailed) return;
    apiFailed = true;
    window.clearTimeout(apiFallbackTimer);
    stopWave('PLAYBACK STATE UNAVAILABLE');
    embedMount.innerHTML = `<iframe title="${T('spotifyPlaylistTitle', 'Spotify playlist')}" src="${embedUrl(selectedKey)}" width="100%" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
  }

  function choosePlaylist(key) {
    if (!PLAYLISTS[key]) return;
    selectedKey = key;
    updatePanel(key);
    stopWave('WAITING FOR PLAYBACK');
    if (controller) {
      try {
        controller.loadEntity(`spotify:playlist:${PLAYLISTS[key].id}`);
      } catch (error) {
        console.warn('Spotify could not switch playlist:', error);
      }
    } else if (apiFailed) {
      embedMount.innerHTML = `<iframe title="${T('spotifyPlaylistTitle', 'Spotify playlist')}" src="${embedUrl(key)}" width="100%" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
    }
  }

  choices.forEach((button) => {
    button.addEventListener('click', () => choosePlaylist(button.dataset.playlist));
  });

  document.addEventListener('portfolio:themechange', (event) => {
    const nextTheme = event.detail && event.detail.theme;
    if (PLAYLISTS[nextTheme]) choosePlaylist(nextTheme);
  });

  function handlePlaybackUpdate(event) {
    const data = event && event.data ? event.data : {};
    if (data.isPaused === false && data.isBuffering !== true) startWave();
    else stopWave(data.isBuffering ? 'BUFFERING IN SPOTIFY' : 'PAUSED IN SPOTIFY');
  }

  // Spotify's official Embed iFrame API reports playback_started and playback_update.
  // It does not expose PCM/audio samples from the embedded Spotify player.
  window.onSpotifyIframeApiReady = (api) => {
    spotifyApi = api;
    window.clearTimeout(apiFallbackTimer);
    const selected = PLAYLISTS[selectedKey];
    try {
      api.createController(embedMount, {
        width: '100%',
        height: 352,
        uri: `spotify:playlist:${selected.id}`
      }, (embedController) => {
        controller = embedController;
        embedController.addListener('ready', () => {
          setStatus('READY · PRESS PLAY');
        });
        embedController.addListener('playback_update', handlePlaybackUpdate);
      });
    } catch (error) {
      console.error('Spotify Embed API could not initialise:', error);
      useFallbackEmbed();
    }
  };

  document.addEventListener('portfolio:languagechange', () => {
    updatePanel(selectedKey);
    if (statusCode) setStatus(statusCode);
    const frame = embedMount.querySelector('iframe');
    if (frame) frame.title = T('spotifyPlaylistTitle', 'Spotify playlist');
  });

  updatePanel(selectedKey);
  resizeCanvas();
  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);
  } else {
    window.addEventListener('resize', resizeCanvas, { passive: true });
  }
  reducedMotion.addEventListener?.('change', () => {
    if (reducedMotion.matches) stopWave('MOTION REDUCED BY SYSTEM');
  });

  apiFallbackTimer = window.setTimeout(useFallbackEmbed, 10000);
  const apiScript = document.createElement('script');
  apiScript.src = 'https://open.spotify.com/embed/iframe-api/v1';
  apiScript.async = true;
  apiScript.onerror = useFallbackEmbed;
  document.body.appendChild(apiScript);
})();
