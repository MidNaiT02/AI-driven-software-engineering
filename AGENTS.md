# AGENTS.md — Portfolio project instructions

## Scope
Static personal portfolio built with semantic HTML5, Vanilla CSS and Vanilla JavaScript. Main default theme: `mass-effect`. Supported themes: `official`, `mass-effect`, `gta`. Supported locales: `en`, `kk`, `ru`.

## Commands
- Run locally: `py -m http.server 8000` from the project root, then open `http://localhost:8000`.
- JS syntax: `node --check assets/js/site.js` and repeat for every file in `assets/js/`.
- Automated checks: `python -m unittest discover -s tests -v`.

## Conventions
- Use semantic HTML and unique page titles/descriptions.
- Keep theme colors in CSS variables; theme switch uses root `data-theme`.
- Keep theme preference and language preference in localStorage only.
- Do not add private data, passwords, secrets or fake claims.
- Never use `eval`, `Function`, shell commands or arbitrary terminal execution in browser code.
- Ensure all controls have accessible names and keyboard focus.
- Respect `prefers-reduced-motion`.
- Add all new pages to sitemap, navigation/collection links, and automated checks.
- Verify image licences and obtain consent for identifiable third-party people before publishing.

## Acceptance criteria
See `docs/REQUIREMENTS.md` and `docs/TEST_TRACEABILITY.md`. Do not mark a test or deployment as passed without actual evidence.
