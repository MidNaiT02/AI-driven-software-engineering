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


## Localization architecture (current implementation)
Shared interface labels, control text and common navigation translations live in `assets/js/i18n.js` (167 matching keys in each of the five locales). Page-specific long-form content is maintained in human-readable JSON fragments under `locales/` and compiled into `assets/js/content-i18n.js`; the page markup references those strings through localization attributes. This covers paragraphs, lists, headings, card/detail descriptions, Evidence captions and explanatory table copy, image alternatives, page titles and description metadata. Language selection updates the document language and metadata and persists the choice in localStorage. The visible Language label/select are a two-column grid with a 16px column gap in `assets/css/tsis-enhancements.css`.

**Current source inventory:** 43 HTML pages, 670 page-content source strings, 851 localized HTML annotations and five locales (`en`, `kk`, `ru`, `zh`, `ja`). Translation completeness is source-tested; human language quality and device/browser layout still require manual review.
