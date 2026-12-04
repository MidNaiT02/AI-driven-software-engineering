# AGENTS.md — Portfolio project instructions

## Scope
Static personal portfolio built with semantic HTML5, Vanilla CSS and Vanilla JavaScript. Main default theme: `mass-effect`. Supported themes: `official`, `mass-effect`, `gta`. Supported locales: `en` (English), `kk` (Kazakh), `ru` (Russian), `zh` (Simplified Chinese), and `ja` (Japanese). The document language tags are `en`, `kk-KZ`, `ru-RU`, `zh-CN`, and `ja-JP` respectively.

## Commands
- Run locally: `py -m http.server 8000` from the project root, then open `http://localhost:8000`.
- JS syntax: `node --check assets/js/site.js` and repeat for every file in `assets/js/`.
- Automated checks: `python -m unittest discover -s tests -v`.

## Conventions
- Keep locale dictionaries in `assets/js/i18n.js` synchronized: every locale must contain the same keys. Translate page-specific body copy, accessible names and metadata too; do not treat translated navigation alone as full-page localization.
- Keep `.language-control` as a two-column grid with a visible 16px gap between `.language-label` and `.language-select`; check translated labels at 360px and 375px widths.
- Use semantic HTML and unique page titles/descriptions.
- Keep theme colors in CSS variables; theme switch uses root `data-theme`.
- Keep theme preference and language preference in localStorage only.
- Do not add private data, passwords, secrets or fake claims.
- Never use `eval`, `Function`, shell commands or arbitrary terminal execution in browser code.
- Ensure all controls have accessible names and keyboard focus.
- Respect `prefers-reduced-motion`.
- Add all new pages to sitemap, navigation/collection links, and automated checks.
- Retain owner-provided permission evidence and source attribution for all images; preserve consent records for identifiable people before publishing.

## Acceptance criteria
See `docs/REQUIREMENTS.md` and `docs/TEST_TRACEABILITY.md`. Do not mark a test or deployment as passed without actual evidence.

- Maintain the five-language content bundles in `locales/*.json`; every page-local string needs four non-English translations. `assets/js/content-i18n.js` is generated from these fragments. Keep all page paragraphs, list copy, detail descriptions, metadata and non-empty image alternatives covered. Run the locale coverage tests after editing copy.


## Documentation baseline — 5 December 2026
The current package contains 43 HTML pages and five locales (`en`, `kk`, `ru`, `zh`, `ja`). The shared UI dictionaries contain 167 keys per locale; page-copy bundles contain 670 source strings with four translations each, applied through 851 localized HTML annotations. Keep this count synchronized with `docs/LOCALIZATION_STATUS.md` when content changes. All Markdown documentation is maintained as part of the release; update the relevant design, content, privacy, test, peer-review and deployment records together. Automated source checks do not replace native-speaker, real-browser, peer or deployed-site evidence.
