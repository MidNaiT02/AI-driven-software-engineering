# TSIS #01 — Requirements Baseline

## Product summary
An original, responsive personal website that presents Abilkaiyr Akzhigitov’s education, selected learning areas, project evidence, achievements, interests, future direction and safe contact method. The visual system has three selectable themes: Mass Effect (default), GTA VI / Vice City and Official / 007.

## Audience and goals
- Primary audience: course instructor and reviewers evaluating the TSIS #01 portfolio.
- Secondary audience: recruiters, peers and collaborators.
- Visitor goals: understand the student’s profile, inspect real project evidence, browse interests, change language/theme, and find a safe contact method.

## Scope
Static, multi-page HTML/CSS/Vanilla JavaScript portfolio with category indexes, individual detail pages, theme persistence, EN/KK/RU/ZH/JA interface support, Spotify embeds, a command allow-list terminal, Galaxy Map, case study and printable CV.

## Constraints and exclusions
- No paid hosting or domain purchase; TSIS specifies InfinityFree free hosting/subdomain.
- No private student identifier, home address, phone number, grades, transcript or passwords.
- The Spotify Embed API does not expose raw audio samples; visualizer is playback-state animation, not true beat analysis.
- No real payment processing or authentication in the portfolio. The Hotel Booking case study must be described as a prototype; payments in that project are simulated.
- External media art requires rights/permission review before public launch.

## Functional requirements
| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | Home profile | Home introduces the student, study programme, achievement, interests and future direction. |
| FR-02 | Education record | Show KBTU and previous education (NIS Kyzylorda, School 264, School 33) without grades or private identifiers. |
| FR-03 | Project case study | Hotel Booking System has a dedicated page describing supported roles, workflows, stack and limitations. |
| FR-04 | Category indexes | Games, music, anime, movies/TV and books each have a collection page. |
| FR-05 | Individual content pages | Every listed game/anime/screen title/book/artist/playlist has its own page and working return link. |
| FR-06 | Theme selection | Visitor can select Official, Mass Effect or GTA VI; choice persists between pages/reloads. |
| FR-07 | Theme-specific assets | Home loads only the portrait corresponding to the selected theme. |
| FR-08 | Music playback | Music pages embed the user-supplied Spotify playlists and respond to playback state when API allows. |
| FR-09 | Language switching | Visitor can choose English, Kazakh, Russian, Simplified Chinese or Japanese on every page; language preference persists. |
| FR-10 | Galaxy Map | A visual navigation page links to primary sections and tools. |
| FR-11 | Safe terminal | Terminal accepts only an explicit allow-list of navigation commands; no eval or shell execution. |
| FR-12 | CV / contact / privacy | Visitor can print the CV, use a public email link and review privacy/asset notes. |
| FR-13 | Responsive layout | Layout adapts to phone, tablet and desktop widths. |
| FR-14 | Accessible interaction | Skip link, semantic landmarks, alt text, visible focus states and reduced-motion support are present. |

## Non-functional requirements
| ID | Requirement | Acceptance criteria |
|---|---|---|
| NFR-01 | Usability | Main nav is consistent; detail pages have clear return links; controls have labels. |
| NFR-02 | Accessibility | Keyboard focus visible, semantic structure, useful alt text, reduced-motion handling. Manual WCAG AA audit still required. |
| NFR-03 | Responsiveness | No horizontal overflow at 360px, 768px, 1024px and 1440px in browser testing. |
| NFR-04 | Performance | Local assets preferred; lazy-loading for below-the-fold artwork; image optimisation target under 300 KB where practical. |
| NFR-05 | Privacy | No sensitive IDs/address/phone/grades/passwords are published. |
| NFR-06 | Security | No secrets embedded; no eval or dynamic code execution; safe external link rel attributes. |
| NFR-07 | Maintainability | Shared styles/scripts; consistent naming; docs and editable diagrams. |
| NFR-08 | Reliability | Local media fallbacks; graceful Spotify failure; all internal routes resolve. |
| NFR-09 | Localization | English, Kazakh, Russian, Simplified Chinese and Japanese. Every user-facing page paragraph, heading, caption, control label, accessible name and metadata field must have a reviewed translation; proper names and product titles may remain unchanged. |

## User stories and Given / When / Then acceptance criteria
- US-01 (visitor profile): Given I open Home, when the page loads, then I can identify the student, programme, achievement and project links. **AC-01:** The home page contains an introduction, KBTU/major reference, achievement and project entry point.
- US-02 (theme): Given I select GTA VI, when I navigate to another page or reload, then GTA VI remains selected and its portrait/style is shown where applicable. **AC-02:** `data-theme` and the matching portrait survive internal navigation and reload.
- US-03 (language): Given I choose Kazakh, when I move between main pages, then the language preference remains selected and translated interface labels are visible. **AC-03:** The language select shows KK after navigation and `html lang` becomes `kk-KZ`.
- US-04 (interests): Given I open a collection, when I select any listed title, then a dedicated detail page opens with a return link. **AC-04:** All 27 individual interest/artist/playlist pages are reachable and each contains a return path.
- US-05 (project evidence): Given I open Projects, when I choose Hotel Booking System, then I can inspect the overview, supported features, roles, architecture and prototype limitations. **AC-05:** The case study documents stack, roles, supported modules and simulated payment limitation.
- US-06 (accessibility): Given I use only the keyboard, when I navigate the site, then the skip link, controls and links are focusable with visible focus indicators. **AC-06:** All interactive controls can be tabbed to and have a theme-visible focus outline; manual screen-reader testing is still required.
- US-07 (terminal): Given I enter a listed command, when I submit it, then only the corresponding allow-listed page opens; unknown commands are rejected. **AC-07:** Commands are matched against a fixed object allow-list; arbitrary input never executes.
- US-08 (music): Given Spotify playback is paused or unpaused, when the embed reports its state, then the decorative wave stops or animates unless reduced motion is enabled. **AC-08:** A reported paused state freezes the line; a reported playing state starts requestAnimationFrame unless reduced motion is requested.

## Prioritised backlog and iterations
### Iteration 1 — Baseline and core portfolio
1. [HIGH] Requirements, privacy boundary and sitemap.
2. [HIGH] Home, education, achievement, project and hobby indexes.
3. [HIGH] Three theme system and matching portraits.
4. [HIGH] EN/KK/RU/ZH/JA language selector and common translations.
5. [HIGH] Responsive navigation and accessibility basics.
### Iteration 2 — Evidence and polish
1. [HIGH] Individual interest detail pages and music playlists.
2. [HIGH] Hotel Booking case study; [MEDIUM] Galaxy Map, terminal, skills, learning and CV pages.
3. [HIGH] Test suite, traceability, asset inventory and deploy checklist.
4. [HIGH] Browser manual review, peer feedback, corrections, deployment and reflection.

Teacher checkpoint changes must be added by the student after each actual supervision meeting; no checkpoint approval is assumed in this document.


## Five-language acceptance clarification — 5 December 2026
FR-09 and NFR-09 apply to the complete user-facing site, not only the header or shared controls. The current source inventory contains 167 shared UI keys per locale, 670 page-content source strings with Kazakh, Russian, Simplified Chinese and Japanese translations, and 851 localized HTML annotations across 43 pages. Acceptance includes paragraph/list/blockquote copy, section labels, collection and detail descriptions, Evidence text, non-empty image alternatives, page titles, standard descriptions and Open Graph descriptions. Approved original names, titles, brands, URLs and technical identifiers may remain unchanged. Automated source coverage is implemented; a fluent-speaker quality review and viewport visual review are separate acceptance activities and remain pending.
