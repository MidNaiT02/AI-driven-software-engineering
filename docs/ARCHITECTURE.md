# Software Architecture and Design Decisions

## Architecture summary
- Static multi-page front end: semantic HTML5 pages for Home, category indexes, individual content, project case study and utility pages.
- Shared presentation: `assets/css/site.css` plus `assets/css/tsis-enhancements.css`; CSS custom properties are switched by `data-theme` on `<html>`.
- Shared behaviour: `assets/js/site.js` handles theme persistence, portrait selection, navigation transitions and scroll progress. `assets/js/i18n.js` manages language preference and UI translations. `assets/js/music.js` manages Spotify Embed API state and three decorative canvas waveforms. `assets/js/terminal.js` implements the safe command allow-list.
- Storage: `localStorage` stores theme and language preferences; no personal account data is stored by the portfolio.
- External services: Google Fonts and Spotify iframe embed; some public image sources are remote and have fallback behaviour.

## Main flow
Visitor -> HTML page -> shared CSS / JS -> browser localStorage for preferences -> Spotify iframe for playlist playback state.

## Design decision 1: Static multi-page rather than SPA
Benefit: simple deployment on static hosting, direct URLs, browser navigation and no build system required. Trade-off: shared shell and content are repeated across pages; consistent templates and checks reduce drift.

## Design decision 2: Theme-specific styles use CSS variables
Benefit: one semantic page structure can support three intentionally distinct visual systems. Trade-off: a theme stylesheet can become too generic; theme-specific overrides and screenshots are required to verify global consistency.

## Design decision 3: Spotify embed rather than direct audio extraction
Benefit: uses supported Spotify embed playback without handling audio files. Trade-off: Embed API does not expose raw PCM or FFT; visual wave is only playback-state driven.

## UML sources
See `docs/uml/` for editable Mermaid use-case/sequence and component diagrams.
