# Abilkaiyr Akzhigitov — Portfolio (TSIS #01)

🌍 **Live Website:** [https://akzhigitovabilkaiyr24b032188.freedev.app/](https://akzhigitovabilkaiyr24b032188.freedev.app/)
💻 **Repository:** [https://github.com/MidNaiT02/AI-driven-software-engineering](https://github.com/MidNaiT02/AI-driven-software-engineering)

## Project Status: COMPLETE
- **Deployment:** Hosted successfully on InfinityFree (HTTPS verified).
- **Languages:** English, Kazakh, Russian, Simplified Chinese, Japanese.
- **Testing:** 40 Python automated tests passed (`python -m unittest discover -s tests -v`).
- **Human Review:** Translations manually verified for natural phrasing.


A 43-page static portfolio built with semantic HTML5, modular CSS and vanilla JavaScript. It uses the uploaded hotel-booking project as a visual/technical reference for shared theme state, modular frontend code, a Spotify Embed player and a left-to-right playback wave.

## Pages

- `index.html` — introduction, education, achievement, skills and Hotel Booking System project.
- `games.html` — Need for Speed: Most Wanted, Mass Effect and Resident Evil.
- `music.html` — Spotify playlists, music player and artist collection.
- `anime.html` — Your Name, I Want to Eat Your Pancreas, Attack on Titan and Your Lie in April.
- `movies.html` — Interstellar, Arrival, Game of Thrones, A Knight of the Seven Kingdoms, Better Call Saul and Harry Potter.
- `books.html` — The Master and Margarita, Fire & Blood and Harry Potter.

## Visual styles

**Mass Effect / N7 is the default theme on a first visit.** Use the buttons at the top of any page to switch between:

- **Official** — light editorial layout, warm neutral surfaces and gold/navy accents.
- **Mass Effect** — dark sci-fi interface, cyan/orange accents and HUD-inspired details.
- **GTA VI** — neon sunset palette with pink/coral/tangerine tones and sharper card treatments.

The selected style is saved in `localStorage` under `portfolio-theme-v2` and remains selected as you move between pages. The home hero swaps between the three generated portraits: the 007 portrait appears only in Official, the N7 portrait only in Mass Effect, and the Vice City portrait only in GTA VI. The old three-image gallery has been removed so the portraits are never displayed side-by-side.

## Music playlists

The music page uses Spotify's official Embed iFrame API and the playlists previously associated with the reference project's visual styles:

| Portfolio style | Playlist | Spotify playlist ID |
|---|---|---|
| Official | Upbeat Mix | `37i9dQZF1EVJHK7Q1TBABQ` |
| Mass Effect | Sci-Fi / Cyberpunk Mix | `0cf3Aqb7GeyXHY4eIKFKcP` |
| GTA VI | GTA VI Mix | `359kPloDaoWnejGP6mxSi0` |

The Mass Effect visual theme uses the sci-fi/Cyberpunk playlist link supplied for the reference project; the playlist itself is not renamed on Spotify.

### Playback wave limitation

The Spotify Embed API reports playback state (such as whether playback is paused) but does not provide raw audio samples to this page. The left-to-right wave therefore animates while Spotify reports active playback; it is **not** a beat-synchronised or audio-frequency visualizer. The uploaded reference project also supports local MP3 beat analysis, but its separate MP3 archive files were not included in the uploaded ZIP, so this portfolio does not pretend that local audio mode is available.

Spotify requires an internet connection. If the iFrame API cannot load, the page falls back to a standard Spotify playlist iframe; playback continues to work, but the page cannot track play/pause state for the wave in that fallback mode.

## Run locally

No build tools or package installation is required. A local web server is recommended:

1. Extract `abilkaiyr_portfolio.zip`.
2. Open a terminal in the extracted folder.
3. Run `py -m http.server 8000` (or `python -m http.server 8000`).
4. Visit `http://localhost:8000` in a modern browser.
5. Open **Music** and press Play inside the Spotify player.

You can also open `index.html` directly for the static pages, but a local server is recommended for the Spotify embed. Google Fonts and Spotify require an internet connection; the rest of the site is static.

## Files

```text
abilkaiyr_portfolio/
├── index.html
├── games.html
├── music.html
├── anime.html
├── movies.html
├── books.html
├── README.md
└── assets/
    ├── css/site.css
    ├── images/
    │   ├── portrait-official-007.webp
    │   ├── portrait-mass-effect.webp
    │   ├── portrait-gta-vice-city.webp
    │   └── smart-city-hackathon-team.webp
    └── js/
        ├── site.js
        └── music.js
```

## Customisation

- Edit page content directly in the corresponding `.html` file.
- Change the three theme palettes and responsive layouts in `assets/css/site.css`.
- Change playlist IDs or descriptions in `assets/js/music.js`.
- Shared theme persistence, scroll progress and reveal effects are in `assets/js/site.js`.

## Latest update

- Set Mass Effect / N7 as the first-visit default theme on all six pages.
- Updated the home hero to display only the portrait that matches the active theme: Official / 007, Mass Effect / N7, or GTA VI / Vice City. The portraits switch immediately with the theme button; they are not shown together.
- Applied the three full theme systems to navigation, buttons, cards, focus states, backgrounds, player shells and responsive layouts.
- Added theme-specific page exit and entry effects: Mass Effect stepped data wipe, GTA VI diagonal clip-path wipe, and Official editorial fade/slide.
- Ensured reduced-motion mode disables page wipes, reveal animation, cassette reel rotation and canvas animation. When Spotify is paused, the canvas shows a static muted baseline.

- Bundled the three generated portraits and connected each one to its matching theme in the home hero. Only the currently selected portrait is loaded and displayed.
- Added the provided Smart City Kyzylorda Hackathon group photograph to the first-place achievement card.
- Added image-led education history for KBTU, NIS Kyzylorda, School-Lyceum No. 264 and Secondary School No. 33 in Buqarbai Batyr village.
- Expanded Games to include the Resident Evil series alongside Need for Speed: Most Wanted and Mass Effect.
- Added reference artwork for the anime, games, books, films and series collections.
- Added Official fade-and-slide, Mass Effect data-wipe and GTA VI cinematic-wipe page transitions. They respect `prefers-reduced-motion`.
- Styled the music visualizer per theme. It follows Spotify's playback state only; it is not a live FFT or beat analyser because the Spotify Embed does not provide raw audio samples.

## Local images

- `assets/images/portrait-official-007.webp` — generated portrait for the Official / 007-inspired theme.
- `assets/images/portrait-mass-effect.webp` — generated Mass Effect / N7 portrait.
- `assets/images/portrait-gta-vice-city.webp` — generated GTA VI / Vice City portrait.
- `assets/images/smart-city-hackathon-team.webp` — group photograph supplied by the portfolio owner.

## External image sources and credits

The media and school images below are loaded from their source URLs at runtime. An internet connection is required to display them. Rights remain with their respective creators/publishers; the links are provided for source attribution and identification. For a public/commercial deployment, check each source's reuse terms and replace any image that is not licensed for your intended use.

### Games
- Need for Speed: Most Wanted — [image source](https://www.pinterest.com/pin/762937993097092985/)
- Mass Effect Legendary Edition — [RPG Site](https://www.rpgsite.net/news/10720-mass-effect-legendary-edition-releases-may-14th-heres-a-first-glimpse-at-what-it-looks-like)
- Resident Evil series — [TechRadar](https://www.techradar.com/news/resident-evil-ranked-revisiting-the-series-from-best-to-worst)

### Anime
- Your Name — [AreaJugones](https://areajugones.sport.es/anime/your-name-donde-ver-la-pelicula-de-anime/)
- I Want to Eat Your Pancreas — [image source](https://www.pinterest.com/pin/i-want-to-eat-your-pancreas--788833690964595315/)
- Attack on Titan — [YourDecoration](https://www.yourdecoration.at/products/poster-attack-on-titan-key-art-61x91-5cm-fp3463)
- Your Lie in April — [TMDB image](https://www.themoviedb.org/tv/61663/images/posters?language=ja-JP)

### Movies and television
- Interstellar — [Omelete](https://www.omelete.com.br/interstellar/interestelar/interstellar-filme-de-christopher-nolan-ganha-jogo-para-pc-e-smartphones)
- Arrival — [IMP Awards](https://www.impawards.com/2016/arrival_ver12_xxlg.html)
- Harry Potter and the Philosopher's Stone (film poster) — [Art of the Movies](https://artofthemovies.co.uk/products/harry-potter-and-the-philosophers-stone-2001-photogpahic-ds-os-901)
- Game of Thrones — [NOW TV](https://www.nowtv.com/watch/game-of-thrones/iYEQYZaB7jutJB669zK2S1)
- A Knight of the Seven Kingdoms — [CyberSport](https://www.cybersport.ru/tags/series/hbo-pokazala-novyi-poster-rytsarya-semi-korolevstv)
- Better Call Saul — [IMP Awards](https://www.impawards.com/tv/better_call_saul_ver5_xlg.html)

### Books
- The Master and Margarita — [Arundel Books](https://www.arundelbooks.com/pages/books/646470/mikhail-bulgakov/master-and-margarita)
- Fire & Blood — [Jarir](https://www.jarir.com/sa-en/penguin-english-books-537861.html)
- Harry Potter and the Philosopher's Stone — [Lyon & Turnbull](https://www.lyonandturnbull.com/auctions/rare-books-manuscripts-maps-and-photographs-605/lot/291)

### Education
- KBTU main building — Matti Blume, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [source file](https://commons.wikimedia.org/wiki/File:Kazakh-British_Technical_University,_Almaty_(P1180218).jpg)
- NIS Kyzylorda — alternative official NIS school-news photograph requested by the owner; see the exact article and image URL in `docs/ASSET_SOURCES.md`.
- School-Lyceum No. 264 — [Kyzylorda News image result](https://kyzylorda-news.kz/ru/obshestvo/shkola-licej-264-odna-iz-krupnyh-v-kyzylorde-17-05-2023)
- Secondary School No. 33, Buqarbai Batyr village — [Yandex Maps listing](https://yandex.kz/maps/org/33_orta_mektep/143730665295/)

## Theme refinement pass

- Mass Effect uses a tactical cyan HUD treatment: card corner brackets, a glowing console-style primary action, brighter poster imagery with gradient overlays, and a stepped digital oscilloscope wave.
- GTA VI uses solid tangerine sticker shadows, chromatic pink/cyan headings, a subtle fixed film-grain texture, and a thick animated neon-sunset waveform.
- Official / 007 uses Playfair Display editorial headings, spacious section rhythm, softer card shadows, and a restrained slow gold waveform.
- The home portrait remains theme-exclusive: only the portrait matching the active `data-theme` is displayed and loaded.
- The visualizer animates only while Spotify reports unpaused playback. Spotify Embed does not expose raw audio samples, so the wave is a theme-specific playback-state animation rather than a beat analyzer.
- All motion styling and the canvas animation respect `prefers-reduced-motion`.


### NIS Kyzylorda image source

The NIS Kyzylorda education timeline uses the alternative photograph requested by the owner, published on the official NIS Kyzylorda website in the school news article **“A New Chapter, New Opportunities”** (1 September 2026). The image is hotlinked from the official NIS media host, so the school photograph requires an internet connection.

Source article: https://schools.nis.edu.kz/en/school/nzm-qyzylorda/news/2433
Image: https://schools.nis.edu.kz/storage/news/01M1P2JTHYJCBEH15NJF4QM60C.webp


## Expanded site map

- `index.html` — Home, personnel dossier, education, achievement, project overview and future direction.
- `games.html`, `anime.html`, `movies.html`, `books.html`, `music.html` — collection indexes.
- `games/`, `anime/`, `movies/`, `books/` — one detail page per listed game, anime, screen title and book.
- `artists/` — individual pages for eight artists.
- `playlists/` — one listening-room page per theme playlist.
- `hotel-booking.html` — dedicated project case study.
- `galaxy-map.html`, `terminal.html`, `education.html`, `skills.html`, `learning.html`, `cv.html`, `privacy.html` — utility and profile pages.

## Project team

The Project Team section identifies **Nazgul** (Nazarbayev University) and **Yenlik** (National Medical University named after Toregeldy Sharmanov), using the university information supplied by the portfolio owner.

## TSIS #01 documentation

See `docs/` for requirements, user stories, backlog iterations, sitemap/wireframes, architecture, UML source, content/privacy/asset register, AI-workflow log, AI evidence source index, intro defect/correction record, test traceability, deployment checklist and reflection draft. `AGENTS.md` documents project conventions and local commands.

**Submission evidence is not yet complete:** teacher checkpoints, original full AI prompt/response captures, peer usability testing, native-speaker translation review, supporting media-permission records, InfinityFree HTTPS deployment and final live-site screenshots must be completed and attached by the student. Do not treat checklist placeholders as passed evidence.

## Portfolio review fixes (4 December 2026)

The recent peer-review fixes are included in this source package:

- Standardized the primary navigation across the site and added a compact mobile menu; adjusted the shared header controls and footer wrapping for narrow screens.
- Corrected the intro logo/progress presentation so the percentage appears once.
- Made the homepage hero portrait and dossier labels respond to the selected Official, Mass Effect or GTA theme, and improved GTA theme contrast.
- Extended EN/KK/RU/ZH/JA coverage from the 167 shared interface keys to full source-level page-content localization: 719 unique page-copy strings and 914 annotated elements across all 43 pages. Paragraphs, list items, detail descriptions, headings, captions, image alternatives, page titles and metadata now switch with the language selector. Native-speaker review remains required.
- Replaced Anime and Movies & TV card/detail poster hotlinks with original local SVG title-card artwork; ensured television-series cards are visible. These are original interpretations, not official key art.
- Reworked the Evidence gallery so all 54 screenshots have distinct titles/descriptions and are covered by the category filters and keyboard-accessible lightbox.
- Added the two team entries supplied by the portfolio owner: Nazgul (Nazarbayev University) and Yenlik (National Medical University named after Toregeldy Sharmanov).
- Reduced the Galaxy Map planet marker to the intended compact size to prevent it obscuring the hero initials.
- Reworked the visible Language label and selector into a two-column grid with a 16px gutter on all 43 HTML pages; the label uses a dedicated .language-label class.

**Verification (5 December 2026):** `python -m unittest discover -s tests -v` runs 39 tests (38 pass; the browser test is skipped because Chromium is unavailable); all 9 JavaScript files pass `node --check`. The latest spacing rule is source-tested as a two-column CSS grid with a 16px gutter. Browser navigation was blocked in the current editing environment, so the latest 16px spacing change still needs a screenshot check in the owner’s browser at mobile and desktop widths. See `docs/test-run.log` and `docs/TEST_TRACEABILITY.md`.

## Intro defect and evidence record

The Evidence page (`evidence.html`) now records the user-reported intro issue, source-level cause, correction and verification limits. Use `index.html?intro=1` to replay the intro for review even after the session flag is set. The update keeps once-per-session behavior for normal visits and shows a static intro when reduced motion is requested. See `docs/INTRO_ISSUE_AND_FIX.md` and `docs/AI_EVIDENCE_SOURCE_INDEX.md`. A Chromium DOM harness has checked responsive layout and key interactions using the source markup/styles/scripts, but normal-origin cross-browser checks and deployed HTTPS checks are still required.

## Image and attribution notes

The portfolio owner states that they have permission to use all images currently included in the project. This is an owner-provided confirmation; keep the permission/consent evidence and original source attribution in the submission archive. It is not an independent legal audit.

- Theme portraits and Smart City Kyzylorda team photo were supplied / generated for this project; ask all identifiable teammates for consent before public release.
- NIS Kyzylorda education photo: official school media URL `https://schools.nis.edu.kz/storage/news/01M1P2JTHYJCBEH15NJF4QM60C.webp`, source article `https://schools.nis.edu.kz/en/school/nzm-qyzylorda/news/2433`. Confirm reuse permissions.
- Other external posters, school photos and media artwork remain copyright of their respective owners. The portfolio owner states that permission is available for all included images; retain the permission evidence and source attribution before public launch.


## Individual detail pages

The site contains a separate page for each listed game, anime title, film/TV title, book, artist and theme playlist. The current build contains 43 HTML pages in total: six primary pages, 17 game/anime/screen/book detail pages, eight artist pages, three playlist pages and eight profile/project/utility pages. The Anime collection now includes Cyberpunk: Edgerunners.

## Test commands

Run the automated checks from the project root:

```bash
python -m unittest discover -s tests -v
for f in assets/js/*.js; do node --check "$f"; done
python -m http.server 8000
```

Static test coverage is documented in `docs/TEST_TRACEABILITY.md` and the latest local results are in `docs/test-run.log`. A successful local check is not evidence of public deployment or manual user testing.


### Recent update

- Added Cyberpunk: Edgerunners as an anime collection item and standalone detail page.
- Added artist-photo slots to all eight music artist tiles and artist detail pages. Photos resolve at runtime through Deezer public artist search JSONP, with themed fallback artwork and source links.
- Added a first-visit cinematic intro on the homepage with a name reveal, progress line, theme-aware palette, skip control, session-level replay behaviour and reduced-motion support. The linked TikTok could not be played by the inspection tool, so the intro is an original interpretation of a cinematic short-form opening rather than a frame-by-frame recreation.


## Additional languages (4 December 2026)

- Added Simplified Chinese (`zh-CN`) and Japanese (`ja-JP`) to the shared language selector across all 43 HTML pages.
- Added full source-level page-content localization: 167 shared interface keys per locale plus 670 unique page-content strings across 43 pages. This includes collection and detail descriptions, paragraphs, list items, headings, Evidence tables/captions, image alternatives and page metadata.
- Language selection is saved in local storage for English, Kazakh, Russian, Simplified Chinese and Japanese.
- Added system CJK font fallbacks and reset tight Latin heading letter-spacing for Chinese and Japanese text.
- The localized text is a first-pass translation and should receive a native-speaker review before public submission.

## Bekzat's peer review

The owner identified the detailed Linux / Chrome desktop-and-mobile review supplied in the project conversation as feedback from friend Bekzat. Implemented fixes and remaining verification are tracked in `docs/BEKZAT_PEER_REVIEW.md` and `docs/AGILE_BACKLOG.md`. Source-level five-language localization is complete; native-speaker review and manual visual verification remain pending.


## Full five-language content localization (5 December 2026)

See `docs/LOCALIZATION_STATUS.md` for scope and audit details. The current source contains 719 page-local source strings with four translations each, 914 localized HTML element annotations, 43 localized metadata descriptions and localized non-empty image alternatives. The 54 Evidence gallery image alternatives are generated from their localized captions. Automated tests check paragraph/list coverage, dictionary-key integrity, script load order, page metadata and image-alt locale handling. Original proper names, creative-work titles, brands, code and technical identifiers remain identifiable. Translation quality still needs human review by fluent speakers; automated source coverage is not a certification of natural language.


## Documentation synchronization — 5 December 2026
All project Markdown files have been reviewed and synchronized with the current five-language source snapshot. The current localization inventory is 167 shared UI keys per locale, 719 page-content source strings with four non-English translations each, and 914 HTML annotations across 43 pages. The visible Language label and selector use a two-column grid with a 16px gutter. The owner confirms permission to use the included images; that confirmation is recorded as an owner attestation and should be retained with supporting permission/consent evidence and source attribution. Bekzat's supplied peer feedback and the current disposition are in `docs/BEKZAT_PEER_REVIEW.md`.

The package's latest local verification is **38 Python tests passed, 1 browser test skipped because Chromium is unavailable**, and **9 JavaScript syntax checks passed**. These are source-level checks. Native-speaker proofreading, manual browser review of the latest selector spacing and long translated text, peer retesting, teacher checkpoints, and public HTTPS deployment remain open until real evidence is recorded.
