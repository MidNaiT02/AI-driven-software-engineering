# ARCHITECTURE.md — Abilkaiyr Akzhigitov Portfolio

> Live site: https://akzhigitovabilkaiyr24b032188.freedev.app/
> Repository: https://github.com/MidNaiT02/AI-driven-software-engineering
> Task #03 — Software design and UML models

## 1. System summary

The project is a **static, multi-page personal portfolio** (≈41 HTML pages) built with
**HTML5 + vanilla CSS + vanilla JavaScript** (no framework, no build step, no backend).
It was produced with AI assistance ("vibe coding") and then hardened with a 40-test
Python `unittest` suite.

Key capabilities:

| Capability | Implementation |
|---|---|
| 5 languages (EN, KK, RU, ZH, JA) | `assets/js/i18n.js` + `data-lang-*` / `data-i18n` attributes |
| 3 visual themes (Official, Mass Effect, GTA VI) | `data-theme` on `<html>`, CSS custom properties, persisted in `localStorage` (`portfolio-theme-v2`) |
| Responsive layout (360 / 768 / 1024 / 1440 px) | CSS grid/flex + `clamp()` type scale |
| Hobby collections (games, anime, movies, books, music) | 5 collection pages → detail pages |
| Music player (canvas waveform + Spotify embed) | `assets/js/music.js`, `assets/js/artist.js` |
| Cinematic intro (skippable, reduced-motion aware) | `assets/js/site.js` |
| Interactive terminal (allow-list only) | `assets/js/terminal.js` |
| Evidence page (54 screenshots, filters, lightbox) | `evidence.html` + `docs/` assets |
| Documentation and editable diagrams | `docs/`, `docs/uml/` |

There is **no authentication and no server-side code**. The "contact" use case is
implemented with outbound links (`mailto:` / GitHub / LinkedIn-style links), not a form
posting to a server.

## 2. Architectural pattern

**Static Hosting / Jamstack-style, client-side-only architecture** (a "Client + CDN-like static
host" variant of Client–Server):

- **Server role:** a static file host (the deployed domain `*.freedev.app`; the original brief
  mentioned InfinityFree — the architecture is identical on either). It only answers
  `GET` requests for files. No application logic runs server-side.
- **Client role:** the browser does *all* behaviour: routing (plain hyperlinks), localization,
  theming, animation, audio visualization.
- **Third-party services** are consumed directly by the browser: Google Fonts (CSS + font
  files) and Spotify (iframe embed).

Layered view of the front end:

| Layer | Responsibility | Files |
|---|---|---|
| Presentation (markup) | Semantic HTML, skip link, `<main>`, localized text hooks | `*.html`, `games/`, `anime/`, `movies/`, `books/`, `artists/`, `playlists/` |
| Presentation (style) | Theme tokens, layout, motion rules | `assets/css/site.css`, `assets/css/tsis-enhancements.css` |
| Behaviour | Shell (theme, nav, intro, transitions) | `assets/js/site.js` |
| Behaviour | Localization engine | `assets/js/i18n.js` (+ `ui_extra` dictionary loaded **before** `site.js`) |
| Behaviour | Feature modules | `music.js`, `artist.js`, `terminal.js` |
| Content | Localized strings, content manifest | dictionaries in JS, `docs/content_manifest.json` |
| Quality gate | 40 automated checks | `tests/test_site.py`, `tests/test_runtime_i18n.py` |

## 3. Component diagram

Source files: `docs/uml/01_component.mmd` / `.puml`.

```mermaid
flowchart LR
  subgraph Browser["Client — Browser"]
    HTML["HTML pages (41)"]
    CSS["CSS: site.css + tsis-enhancements.css"]
    SITE["site.js (theme, nav, intro)"]
    I18N["i18n.js + ui_extra dictionary"]
    MUSIC["music.js (canvas wave)"]
    ARTIST["artist.js (Spotify embed)"]
    TERM["terminal.js (allow-list)"]
    LS[("localStorage: theme, language")]
  end
  subgraph Host["Static Host (freedev.app)"]
    FILES["Static files: HTML, CSS, JS, images"]
  end
  FONTS["Google Fonts"]
  SPOTIFY["Spotify embed"]
  HTML --> CSS
  HTML --> SITE
  HTML --> I18N
  HTML --> MUSIC
  HTML --> ARTIST
  HTML --> TERM
  SITE <--> LS
  I18N <--> LS
  Host -- "HTTPS GET" --> Browser
  Browser -- "CSS + fonts" --> FONTS
  ARTIST -- "iframe" --> SPOTIFY
```

## 4. Data flow

### 4.1 Page load
1. Browser requests `GET /games.html` over HTTPS; the host returns the file (`200`).
2. The browser parses HTML, then requests CSS, JS, images and Google Fonts.
3. Script order matters (enforced by test `every_page_loads_ui_extra_before_site_script`):
   `ui_extra` → `i18n.js` → `site.js` → page modules (`music.js` / `artist.js` / `terminal.js`).
4. `site.js` reads `portfolio-theme-v2` from `localStorage` (default: `mass-effect`) and sets
   `data-theme` on `<html>`. `i18n.js` reads the saved language (default: `en`).
5. The intro plays once (skippable with a button or `Esc`; static under reduced motion).

### 4.2 Language switching
The browser **never asks the server for a language**. All five dictionaries ship with the
page, so switching is an in-memory DOM update:

1. User picks "Русский" in the language selector → `change` event.
2. `i18n.js` validates the code against the five supported locales.
3. It saves the code to `localStorage`, sets `<html lang>`, then walks every element carrying
   `data-i18n` or `data-lang-<code>` and replaces its text (arrays are read **by position**).
4. Brand, game, artist and hackathon names stay in the original language (tested).
5. No page reload, no network request. The choice is restored on the next page.

### 4.3 Static assets
Images (portraits, posters), CSS and JS are plain files served with ordinary HTTP caching.
Posters and theme portraits are **local** (tested), so there is no hot-linking. Only fonts and
the Spotify iframe are external.

### 4.4 Spotify
On an artist page `artist.js` reads `#spotify-embed[data-spotify-id]`. If the ID is non-empty
it injects a lazy-loaded `<iframe title="Spotify — …">` (no autoplay); if empty it leaves the
"Search on Spotify" fallback link.

## 5. Navigation structure (summary)
See `SITE_MAP_AND_WIREFRAMES.md`. Shared primary navigation is uniform on every page
(test `shared_primary_navigation_is_uniform_and_mobile_ready`).

## 6. Assumptions to verify before submission
The live site blocks automated crawlers, so this document was derived from your repository
prompt, screenshots and passing-test names. Please double-check these and adjust names:

- Exact file names of the Galaxy Map, Evidence and Edgerunners pages.
- Exact dictionary/file names for translations (`ui_extra` is the name seen in test output).
- Hosting provider name (live URL is `freedev.app`; brief said InfinityFree).
- Whether the contact section uses `mailto:` or only social links.
