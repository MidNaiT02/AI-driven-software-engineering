# AI Workflow Evidence Log — TSIS #01

Known tools in this iteration: ChatGPT (model shown as GPT-6) for planning/code review; ChatGPT ImageGen for the three theme portraits; Python, Node.js, BeautifulSoup, tinycss2 and Playwright tooling for code generation / static validation. Work in this conversation occurred on 28–29 November 2026. This is a structured log of meaningful AI-assisted work in this project. TSIS requires at least six meaningful exchanges and exact prompts / complete responses with evaluation. The entries below summarise known exchanges; attach the original chat export or screenshots in `03_AI_Evidence.pdf` rather than treating these summaries as the complete transcript.

| # | Activity | Prompt / context summary | Output used | Problems found / student verification still required |
|---|---|---|---|---|
| 1 | Planning | Create a personal website using supplied education, achievement and interests. | Initial HTML/CSS/JS portfolio structure. | Confirm all biographical text and source details. |
| 2 | Extension | Make the portfolio more complex and add richer interactions. | Additional skills, animation and page structure ideas. | Verify actual functionality, not visual claims. |
| 3 | Theme design | Reuse hotel project architecture as a reference and provide Official, Mass Effect and GTA VI visual styles. | Theme system, local theme persistence and transition concepts. | Confirm theme switching across all pages and reduced motion. |
| 4 | Media & interests | Add Spotify playlists and individual interest areas; use separate theme player styles. | Playlist IDs and theme-specific canvas wave approach. | Spotify API does not provide raw audio; wave is not beat analysis. |
| 5 | Portraits & school/hackathon imagery | Generate matching portraits for the three themes and use the supplied hackathon photo; replace NIS photo with a different source. | Theme-specific portraits, group photograph, NIS school photo source. | Third-party consent, image copyright and NIS reuse terms require confirmation. |
| 6 | Refinement | Improve card treatments, wave styles, per-theme CSS and visual hierarchy. | Theme refinement stylesheet and visualizer logic. | Browser and real-device visual checks required. |
| 7 | TSIS compliance | Add individual pages and assess against TSIS #01 criteria. | Individual interest pages and documentation framework. | Complete all pending evidence tasks in the TSIS checklist. |

## Agentic review records to complete
- Accepted suggestion 1: add dedicated Hotel Booking case study. Add code diff / screenshot reference after verifying.
- Accepted suggestion 2: add asset/privacy register. Add code diff / evidence reference after verifying.
- Accepted suggestion 3: add language selector and persistent preferences. Verify full translation completeness and document.
- Corrected suggestion: initial plan said NIS image unavailable; owner requested a different photo. The current project uses an image URL sourced from NIS Kyzylorda news. Confirm the correct file visually and source permission.
- Rejected suggestion: do not add invented credentials, fabricated proficiency metrics or a fake login. Keep claims verifiable and privacy-safe.

## Required evidence still to attach
Original exact prompts and full AI responses, model/tool names when visible, timestamps, code diffs, screenshots of checks and the student's evaluation.


## Exchange 8 — Intro defect report and evidence update (1 December 2026)

- **User report:** “intro is not working, include into evidence, then check again with TSIS 01”. The report is retained in the uploaded conversation export / current conversation.
- **Inspection:** reviewed `assets/js/intro.js`, the home page intro markup and the reduced-motion CSS. The `sessionStorage` once-per-session behavior could make a repeat visit look like the intro was broken; the reduced-motion startup branch hid the intro instead of displaying its static version.
- **Output used:** added `?intro=1` as a repeatable review override, retained once-per-session behavior for normal visitors, and let reduced-motion users see a static intro. Added an Evidence-page defect record and `docs/INTRO_ISSUE_AND_FIX.md`.
- **Verification:** added source-level regression checks for the override, reduced-motion behavior, evidence link and EN/RU/KK copy. Automated test count increased from 19 to 21; results are in `docs/test-run.log`.
- **Limitations:** headless Chromium screenshot capture could not be completed in this environment. The source archive has no genuine screenshot of the intro running. Do not mark browser visual testing or live deployment as passed until the student tests `index.html?intro=1` locally and on the HTTPS deployment.
- **Student evaluation:** the change addresses a reproducible code-path concern and improves reviewability. It is not proof that the intro works on every browser or that the public site is deployed.


## Exchange 9 — Theme-specific intro and evidence review (1 December 2026)

- **Source prompt:** DeepSeek export `Awaiting task (Part 3 of 3).pdf` (timestamped 16:52:17): request for a full-screen intro unique to each of the three themes while preserving the TikTok-reference dynamics. The source specifies Mass Effect terminal/RGB glitch, Official cinematic/editorial, GTA VI/Vice City synthwave, progress, Skip and reduced-motion handling.
- **Output used:** theme-specific intro styles and controls in the portfolio source; evidence entry at `evidence.html#intro-theme-specific-record`; detailed implementation mapping in `docs/INTRO_THEME_SPECIFIC_UPDATE_EVIDENCE.md`.
- **Evaluation:** the three visual branches are implemented and the new source-level test checks the theme branches, progress controls, evidence link and EN/RU/KK strings. The intro remains once per session, has a `?intro=1` review override and static reduced-motion mode.
- **Verification:** 22 automated tests pass after this evidence update. Live browser screenshots, peer test and deployed HTTPS behavior remain unverified.
- **Evidence handling:** include the original full DeepSeek prompt/response pages from Part 3 in the private `03_AI_Evidence.pdf`; this summary does not count as a complete exchange by itself.


## Exchange 10 — Five-language content localization and documentation synchronization (5 December 2026)

- **Owner request:** localize the remaining static paragraphs and detail-page descriptions in all five project languages and ensure the project information is reflected throughout the documentation.
- **Output used:** page-content locale fragments under `locales/`, generated runtime lookup `assets/js/content-i18n.js`, per-page localized annotations and metadata, and the synchronized Markdown records. The source inventory is 167 shared UI keys per locale, 670 page-content source strings with four non-English translations each, and 851 HTML annotations across 43 pages.
- **Related correction:** the visible Language label and select are laid out in a two-column grid with a 16px gutter; the markup and spacing assertion cover all 43 pages.
- **Verification:** `python -m unittest discover -s tests -v` reports 33 passing tests; all 8 JavaScript files pass `node --check`.
- **Limitations:** these are automated source checks. They do not certify native-language quality, text fit on physical devices, cross-browser behavior, peer approval or live deployment. Human review and owner-browser screenshots remain open.
- **Evidence note:** this is a summary for workflow tracking, not a verbatim transcript. Add the exact chat prompt and complete response to the AI evidence PDF if required by the assignment.
