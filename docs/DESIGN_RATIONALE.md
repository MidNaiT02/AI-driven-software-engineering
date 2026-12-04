# DESIGN_RATIONALE.md

## 1. Why these models were chosen

The product is a **client-side-only static site** with no database, no login and no server logic.
Enterprise-heavy UML (ER diagrams, state machines for back-end services) would add noise, so
the model set was chosen to describe what actually exists.

| Diagram | Why it was chosen |
|---|---|
| Component | Shows the separation between HTML, CSS, JS modules, storage and external services — the core of a no-framework architecture. |
| Use case | Defines scope and actors (Visitor, Reviewer, Maintainer) and makes explicit that there is no admin/login. |
| Class | Models the content domain (Item → Game/Anime/Book/…) and the JS modules as responsibilities, even though JS here is mostly functions/modules. |
| Sequence (language switch) | Shows the *temporal* flow of a client-side DOM update with no network request — the key design decision of the i18n system. |
| Sequence (contact) | Documents honestly that contact is via outbound links; no form data touches the site. |
| Activity | Shows the visitor journey including branches (saved preferences, skip intro, hobby detour). |
| Deployment | Shows where each artifact physically lives: browser, static host, Google Fonts, Spotify, developer machine. |

## 2. Non-functional requirements

| NFR | How the design meets it | Evidence |
|---|---|---|
| **Performance** | No framework/build, static files, lazy-loaded Spotify iframe, local posters and portraits, no blurred large elements, language switch with zero network calls. | Component + deployment diagrams; test `local_assets_resolve...` |
| **Maintainability** | One CSS variable set per theme (`:root[data-theme]`), one shared nav on every page, content-driven localization, content manifest, small single-purpose JS modules. | Class diagram; test `shared_primary_navigation_is_uniform...` |
| **Accessibility** | Skip link, `<main>`, alt text on images, visible `:focus-visible`, no hover-only states, `prefers-reduced-motion` respected (static intro, wave stops), iframe `title`, no autoplay, contrast targets 4.5:1 / 3:1. | Tests `html_pages_have_title_main_and_skip_link`, `theme_default_and_motion_accessibility`, `intro_has_replay_and_reduced_motion_handling` |
| **Localization** | Five locales, no mixed-script leftovers, original brand/artist names preserved, array entries by position. | Tests `all_static_paragraphs_are_localized_in_all_five_languages`, `no_mixed_script_words_in_translations`, `switching_language_changes_visible_text_in_browser` |
| **Responsiveness** | Fluid `clamp()` type scale; breakpoints 360/768/1024/1440; QA fix list covers 375 px nav clipping and longer Kazakh/Russian labels. | Wireframes §3 |
| **Security / privacy** | No backend, no secrets, no cookies; only `localStorage` for theme/language; terminal is an **allow-list** (no arbitrary evaluation); media-rights mentions are tested. | Tests `terminal_is_allow_list_only`, `asset_register_mentions_group_consent_and_media_rights` |
| **Reliability / testability** | 40 automated checks (links resolve, CSS parses, page counts, return navigation). | `python -m unittest discover -s tests -v` → 40 OK |
| **Portability** | Runs on any static host; the deployment diagram is valid for freedev.app or InfinityFree. | Deployment diagram |

## 3. Key trade-offs
- **Dictionaries shipped with every page** (instead of fetching a language file on demand):
  slightly more bytes, but instant switching and offline-friendly behaviour.
- **Outbound contact links instead of a form**: removes the need for a backend and spam/security
  handling, at the cost of in-page confirmation UX.
- **Three themes through CSS variables** (instead of three stylesheets): one markup, small diff
  per theme, but requires discipline (no hard-coded hex in components).
- **Plain iframe for Spotify**: lightweight and test-safe; artist IDs left empty fall back to a
  search link rather than a broken embed.

## 4. AI-assisted workflow note (supports Task #07)
Prompts used to generate the code, themes, QA review and this documentation should be stored in
`docs/ai-prompts/` next to the screenshots in `portfolio screenshots/`, and each AI output should be
reviewed against the 40-test suite before commit.
