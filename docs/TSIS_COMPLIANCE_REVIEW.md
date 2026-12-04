# TSIS #01 Compliance Review — Portfolio Update

**Review date:** 4 December 2026
**Source checklist:** `Lesson 14 - Software Engineering - TSIS 01 (1)(1).pdf` (54 pages). This review is based on the uploaded assignment, current portfolio ZIP, screenshot archive and supplied conversation-export archive. It separates source/static verification from student, peer, instructor and deployed-site evidence.

## Summary

The portfolio source currently contains **43 HTML pages**, three themes (Official, Mass Effect, GTA VI), and EN/KK/RU language controls. The Evidence page now presents **54 screenshots** across its two galleries, with distinct captions, category filters and a keyboard-accessible lightbox. The homepage includes team entries for Nazgul (Nazarbayev University) and Yenlik (National Medical University named after Toregeldy Sharmanov). The intro defect/correction and theme-specific iteration records remain available.

**Current automated result (4 December 2026):** 27 Python tests passed; all 7 JavaScript files passed `node --check`. A Chromium DOM harness also checked the main pages at 375px, the homepage at 1440px, the three homepage themes, the mobile menu, a Kazakh language change, Evidence filtering/lightbox interactions and the Galaxy Map marker. The harness used the project's markup, styles and scripts in an embedded DOM context rather than a normal hosted origin. This is not a complete TSIS pass: normal-origin/cross-browser testing, peer testing, instructor checkpoints, InfinityFree HTTPS deployment and final submission files remain outstanding.

## Eight assessed tasks

| TSIS task | Requirement (brief pages 17–35) | Current evidence | Status |
|---|---|---|---|
| T1 Requirements baseline and Agile plan | Audience, scope, risks/exclusions, ≥8 FR, ≥6 NFR, ≥6 Given/When/Then stories, prioritized backlog, ≥2 iterations, checkpoint changes | `docs/REQUIREMENTS.md` has 14 FR, 8 NFR and 8 stories; `docs/AGILE_BACKLOG.md` has two iterations. Teacher checkpoint feedback is not recorded. | **Partial** — baseline documented; checkpoint records pending |
| T2 Content, privacy and ethics | Three-language content inventory, source/owner for assets, public/private/omitted classification, consent and risk assessment, safe contact | `docs/CONTENT_INVENTORY.md`, `docs/CONTENT_PRIVACY_ASSET_REGISTER.md`, `privacy.html`; photo and external-media permission checks remain. | **Partial** — documentation present; consent/licensing confirmation pending |
| T3 Software design and UML | Sitemap, desktop/mobile wireframes, editable use-case/sequence and component/class diagram, architecture and trade-offs | `docs/SITE_MAP_AND_WIREFRAMES.md`, `docs/ARCHITECTURE.md`, editable `.mmd`/`.puml` in `docs/uml/`. Must be reconciled with final source. | **Draft present** — student design review pending |
| T4 Vibe-coded implementation | Exact initial prompt/output, semantic code, meaningful repository commits, README, AGENTS, dependency/placeholder/secret review | 43-page static HTML/CSS/JS site; `README.md`, `AGENTS.md`, AI workflow notes. Peer-feedback fixes cover the shared responsive navigation/footer, intro progress display, theme-specific portraits and labels, poster assets, Evidence filters/lightbox and team details. Intro defect and correction are documented in `docs/INTRO_ISSUE_AND_FIX.md` and `docs/INTRO_THEME_SPECIFIC_UPDATE_EVIDENCE.md`. | **Partial** — intro source is documented and regression-tested; exact initial prompt/output and final repo review pending |
| T5 Five-language/accessibility | Complete EN/KK/RU/ZH/JA essential content, metadata and validation, language switch from every page, UTF-8, human review | Language controls and shared interface/detail copy are implemented in EN/KK/RU/ZH/JA; automated coverage checks pass. Native-speaker review, content completeness for static metadata, and manual keyboard/contrast review are not certified. | **Partial** — framework present; complete human review pending |
| T6 Testing/security/quality | Traceability, ≥12 executed tests, peer test, defects/corrections, HTTPS, validation, graceful failure | `tests/test_site.py`: 27 automated checks passed; all 7 JavaScript files passed syntax checks; `docs/TEST_TRACEABILITY.md` includes responsive/theme and 54-card Evidence checks. Chromium DOM harness passed the selected 375px/1440px and interaction checks; it is not a normal-origin or cross-browser validation. Peer testing, full viewport sweep, Lighthouse, deployment and hosted checks remain pending. | **Partial** — automated local checks passed; manual/deployed evidence pending |
| T7 AI workflow & agentic review | ≥6 complete prompt/response exchanges with evaluation; tool/model names; 3 accepted, 1 corrected, 1 rejected review suggestion | `docs/AI_WORKFLOW_LOG.md`, `docs/AI_EVIDENCE_SOURCE_INDEX.md`, uploaded conversation PDFs, including the full-screen three-theme intro prompt in `Awaiting task (Part 3 of 3).pdf`. The logs summarize; they do not replace exact full exchanges. Review decisions need linked evidence and student evaluation. | **Partial** — source material available; final curated `03_AI_Evidence.pdf` pending |
| T8 Deployment and launch | InfinityFree free subdomain + HTTPS, live checks, final commit/release, screenshots, 400–600 word reflection | `docs/DEPLOYMENT_CHECKLIST.md`, `docs/04_Demo_TEMPLATE.txt`, `docs/REFLECTION_DRAFT.md`. No deployment was performed in this update. | **Not complete** — deploy and capture real launch evidence |

## Required content and technical checks

- Home introduction and language selector: present.
- Education, selected learning, achievements, hobbies, project and future direction: present; verify all personal claims and wording.
- Contact and privacy: present; confirm that the public email is intended to be published.
- Accessibility: skip links, semantic landmarks, alt text and reduced-motion styles are present; manual WCAG and keyboard/screen-reader review is still required.
- Content inventory: 3 games, 5 anime, 6 movie/TV items, 3 books, 8 artist pages and 3 playlist pages. The 5 Anime and 6 Movies & TV poster cards now use local original SVG artwork; external artwork elsewhere may still require network access. All local HTML links and assets are checked by the test suite.
- Evidence gallery: 54 screenshots across both groups, all with distinct titles/descriptions and shared category filtering/lightbox behavior.
- Intro correction and theme update: `index.html?intro=1` bypasses the once-per-session flag for repeatable review. Normal visitors still see it once per session. Reduced-motion visitors receive a static intro. Mass Effect uses a cyan terminal/grid and RGB glitch; Official uses editorial serif/gold; GTA uses Vice City neon/synthwave. The inline Chromium harness checked theme portraits and responsive layout, but a normal-origin screenshot/video of the full intro animation is still needed.

## Submission package required by TSIS (brief pages 43–45)

| Required item | Current project artifact | Remaining action |
|---|---|---|
| `01_Report.pdf` | Draft source documents in `docs/` | Assemble final report with requirements, backlog, ethics, design, traceability, test/launch evidence and reflection |
| `02_Source` / repository link | Source ZIP and Git repository | Confirm exact repository URL, branch and final commit; include README, AGENTS, diagram source and licenses |
| `03_AI_Evidence.pdf` | Original conversation exports in user-supplied `Downloads.rar`; `docs/AI_WORKFLOW_LOG.md`; `docs/AI_EVIDENCE_SOURCE_INDEX.md` | Create a curated PDF containing ≥6 complete exact exchanges, evaluation and the required agent-review decisions |
| `04_Demo.txt` | `docs/04_Demo_TEMPLATE.txt` | Fill with real HTTPS URL, final commit, any demo credentials only if needed, and known limitations; do not include personal account passwords |
| `05_presentation.pptx` | `docs/05_PRESENTATION_OUTLINE.md` | Create and open-check actual PPTX; cover history, features, challenges and report summary |

## Release blockers / next verification

1. Test the intro in a normal browser using `index.html?intro=1`; check Skip, Escape, Replay, session behavior and reduced-motion.
2. Run the site at desktop and mobile widths and perform manual testing with at least one other person. Record tester, date, defects and corrections.
3. Complete human review of all essential EN/KK/RU copy and page metadata.
4. Confirm consent and licenses for group photos, school images and external artwork.
5. Deploy to a free InfinityFree subdomain over HTTPS; test the actual public URL and assets.
6. Record final commit identifier, release date, deployment screenshots and limitations.
7. Complete the 400–600 word reflection and assemble all five submission items.

**TSIS deadline shown in the uploaded brief:** December 6, 2026, 23:59:59. Verify whether the instructor has announced any change.
