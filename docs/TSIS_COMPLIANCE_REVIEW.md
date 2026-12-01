# TSIS #01 Compliance Review — Website Build

**Review date:** 1 December 2026.  
**Review basis:** `Lesson 14 - Software Engineering - TSIS 01.pdf` (54 pages). The assessment contains eight tasks and requires a documented workflow from requirements through launch. This review distinguishes code that is included from evidence that must come from the student, instructor, peer tester or public host.

## Summary

The website contains 43 HTML pages and the project now includes a requirements baseline, user stories, two planned iterations, privacy/asset register, editable UML source, test traceability, AI workflow log, deployment checklist and a reflection draft. Static local tests are passing. This is a strong development baseline, but it is **not yet a complete TSIS submission** because external evidence, complete human-reviewed translations, peer testing and live deployment are still outstanding.

## Latest correction and evidence update (1 December 2026)

- The first cinematic intro implementation was reported as not working. The intro script was revised to initialize immediately at the end of the home page, restart CSS animations reliably, dismiss after a bounded duration, support Skip and Escape, respect reduced-motion preferences, restore inert page regions, and provide a footer **Replay intro** control. This is a code-level correction; browser verification still must be performed on the student's own browser and deployed URL.
- The user-supplied screenshot archive was added to `evidence.html` as a chronological gallery (27 screenshots, 1 December 2026). Captions identify each image as a planning, prompt, design or preview record. The page explicitly warns that screenshots do not independently prove deployed functionality.
- A TSIS #01 criteria matrix is now displayed on the Evidence page and linked to the project review. The matrix retains **Partial/Pending** statuses where student or instructor evidence is still required; it does not claim submission completion.

## Eight assessed tasks

| TSIS task | Required evidence | Current website / project evidence | Status |
|---|---|---|---|
| T1 Requirements baseline and Agile plan | Audience, scope, risks, at least 8 FR, 6 NFR, 6 user stories with Given/When/Then, prioritized backlog, two iterations, checkpoint changes | `docs/REQUIREMENTS.md` contains 14 FR, 8 NFR and 8 user stories; `docs/AGILE_BACKLOG.md` describes two iterations. Teacher checkpoint feedback has not been recorded. | **Partial — documentation drafted; checkpoints pending** |
| T2 Content, privacy and ethics | Content inventory / sources / owner, public-private classification, consent, privacy and copyright risks | `docs/CONTENT_PRIVACY_ASSET_REGISTER.md` and `privacy.html`; group photo includes identifiable people and requires consent; poster and school image licences remain to be checked. | **Partial — register exists; permissions pending** |
| T3 Software design and UML | Sitemap, desktop/mobile wireframes, editable use-case or sequence diagram and component/class diagram, architecture, at least two trade-offs | `docs/SITE_MAP_AND_WIREFRAMES.md`, `docs/ARCHITECTURE.md`, `docs/uml/*.puml` and `.mmd`. Student should confirm diagrams match final source modules. | **Implemented draft — review against source before submission** |
| T4 Vibe-coded implementation | Exact initial prompt and first usable output, semantic code, repository, README, AGENTS, inspect dependencies/placeholders | 42-page static HTML/CSS/Vanilla JS site; `README.md`, `AGENTS.md`, source repo reference and generated `docs/AI_WORKFLOW_LOG.md`. Exact first prompt/output capture is still required. | **Partial — source exists; original prompt evidence pending** |
| T5 Three-language and accessible experience | Complete Kazakh, Russian and English content, controls, validation, metadata, page language, consistent switching, human translation review | Language selector and preference persistence exist on all pages; navigation and key interface copy are translated; detail summaries have EN/RU/KK text. Some long body copy, utility content and metadata still need full translation and human review. | **Partial — language framework present; translation completion pending** |
| T6 Testing, security and quality | Traceability, at least 12 executed tests, peer test, defects and corrections, security/dependability | `tests/test_site.py` now has 19 local automated checks; all 19 pass in the current build. A real Chromium interaction test was attempted but the execution environment blocked browser navigation (`ERR_BLOCKED_BY_ADMINISTRATOR`), so browser-level and deployed-site verification remain outstanding. A Playwright browser run could not start because the browser was blocked by the environment; peer testing, cross-browser/manual accessibility and live URL checks remain outstanding. | **Partial — 15 local checks pass; manual/peer/browser evidence pending** |
| T7 AI workflow and agentic review | At least 6 exact prompt/response exchanges and evaluation; tool/model names; 3 accepted, 1 corrected, 1 rejected recommendation with proof | `docs/AI_WORKFLOW_LOG.md` and `docs/AI_PROMPT_LOG_TEMPLATE.md` summarise workflow decisions. Exact full chat prompts/responses and evidence must be exported or captured by the student. | **Partial — summary log exists; full evidence pending** |
| T8 Deployment and launch | InfinityFree free subdomain, HTTPS, live tests, release commit, screenshots and 400–600 word reflection | `docs/DEPLOYMENT_CHECKLIST.md`, `04_Demo.txt`, and `docs/REFLECTION_DRAFT.md` prepared. No deployment was performed in this build. | **Not complete — deploy and record real launch evidence** |

## Required website content check

| Requirement | Location | Status |
|---|---|---|
| Home and language selector | `index.html` | Present; content translation review pending |
| KBTU, major and previous high schools | Home and `education.html` | Present; verify wording/dates with student |
| Completed subjects or selected learning portfolio | `learning.html` | Selected learning areas present; exact completed subjects should be confirmed against actual coursework |
| Hobbies, achievements and extracurriculars | Category indexes and individual pages; Smart City Kyzylorda Hackathon | Present; obtain group-photo consent |
| Projects / evidence of skills | `hotel-booking.html`, `skills.html`, `evidence.html` | Portfolio screenshots and AI-assisted design snapshots are now included in `evidence.html`; add real hotel-app screenshots from the running application |
| Future plans | Home | Present as future goal, not current employment claim |
| Contact and privacy | Footer, `privacy.html` | Present; confirm public email is desired |
| Accessible navigation / titles / alt / responsive layout | All pages | Structural checks pass; manual WCAG / device checks pending |

## Site content inventory

- 3 game detail pages: Need for Speed: Most Wanted, Mass Effect, Resident Evil.
- 4 anime detail pages: Your Name, I Want to Eat Your Pancreas, Attack on Titan, Your Lie in April.
- 6 film / television detail pages: Interstellar, Arrival, Harry Potter (Films), Game of Thrones, A Knight of the Seven Kingdoms, Better Call Saul.
- 3 book detail pages: The Master and Margarita, Fire & Blood, Harry Potter (Books).
- 8 artist detail pages and 3 theme-specific Spotify playlist pages.
- 8 additional pages: Hotel Booking case study, Galaxy Map, Terminal, Education, Skills, Learning, CV and Privacy.

## Definition of done / release blockers

1. Complete and human-review EN / KK / RU content on every essential page. Verify declared `lang` values and Cyrillic/Kazakh characters on the deployed site.
2. Obtain permission for the group photo and verify media/school image reuse terms. A public image URL is not a licence.
3. Perform manual testing with at least one other person and record feedback, defects and corrections.
4. Test keyboard access, screen-reader labels, colour contrast and reduced-motion behaviour on actual desktop and mobile browsers.
5. Deploy to an InfinityFree free subdomain using HTTPS; test the public URL and record final commit hash, date and screenshots.
6. Attach the complete exact AI chat evidence and the 400–600 word final reflection.
7. Prepare the five exact submission items: `01_Report.pdf`, `02_Source` / repository link, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx`. The templates in this ZIP do not replace the evidence PDFs or final presentation.

**TSIS deadline shown in the brief:** December 6, 2026, 23:59:59. Confirm no later course announcement has changed this date.


## Intro and evidence update (December 1, 2026)

- The homepage intro previously used a session-storage flag, so once dismissed it would not appear again in that tab. It also removed itself immediately when `prefers-reduced-motion: reduce` was enabled. The updated `assets/js/intro.js` shows the intro on homepage load, provides a Skip button and Escape key, and displays a static, accessible version for reduced-motion users.
- `evidence.html` contains the 27 screenshots supplied in `portfolio screenshots.rar`, converted to optimized WebP images. It groups visual/theme previews and development/prompt snapshots and links to the underlying image files.
- These screenshots are supplementary process evidence. They are not claimed as proof of a live deployment, completed peer test, or the full exact AI prompt/response transcript required by T7/T8.
- Static review against the TSIS PDF: the intro contributes to the required home-page introduction and the evidence archive contributes to project/process documentation. Remaining release blockers are still full exact AI exchanges, peer/manual test records, fully reviewed translations, permissions, and a verified InfinityFree HTTPS launch.
