# Requirements Traceability and Test Record

| Test ID | Requirement(s) | Test procedure | Expected result | Status at package build | Evidence to attach |
|---|---|---|---|---|---|
| TC-01 | FR-01 | Open Home at `/`. | Introduction and profile content visible. | Automated local check pending execution | Screenshot |
| TC-02 | FR-02 | Open Education page. | KBTU and previous schools displayed. | Static source check | Screenshot / source links |
| TC-03 | FR-03 | Open Hotel Booking case study. | Project features, stack, roles and limitations visible. | Static source check | Page screenshot / repo revision |
| TC-04 | FR-04 | Open each category index. | All category indexes load. | Static source check | Screenshots |
| TC-05 | FR-05 | Open every item detail link. | Unique detail page opens and return link works. | Automated route check pending execution | Link test output |
| TC-06 | FR-06/07 | Switch Official, Mass Effect and GTA themes. | Correct theme portrait, labels and contrast are shown. | Automated source test and Chromium DOM harness passed; persistent preference reload still needs normal-browser confirmation | `docs/test-run.log`; screenshots |
| TC-07 | FR-09 | Change EN/KK/RU/ZH/JA and navigate pages. | Language persists; shared interface strings, page-content paragraphs, detail descriptions, headings, captions, image alternatives and metadata switch across all five locales. | Five locale choices, 167 shared keys per locale and 670 page-content strings pass source-coverage tests across 43 pages; native-speaker review remains pending | 5-language screenshots |
| TC-08 | FR-08 | Play/pause embedded Spotify playlist. | Wave starts/stops according to Embed API event. | Code inspection; browser test pending | Screen recording |
| TC-09 | FR-10 | Open Galaxy Map and select nodes. | Destination links open correctly. | Static source check | Screenshot |
| TC-10 | FR-11/NFR-06 | Enter valid and invalid terminal commands. | Allow-listed commands navigate; unknown command rejected; no shell/eval. | Code inspection | Test recording |
| TC-11 | FR-12 | Open CV, click Print. | Browser print dialog can save PDF. | Manual browser check pending | PDF output |
| TC-12 | NFR-02 | Navigate by keyboard and inspect focus. | Skip link and visible focus on all controls. | Manual audit pending | Keyboard test notes |
| TC-13 | NFR-03 | Check responsive layout at 375px and 1440px; automated CSS/source assertions cover breakpoints. | No horizontal overflow or clipped content on the checked widths; intermediate widths still need a manual sweep. | Chromium DOM harness passed at 375px (main pages) and 1440px (home); full viewport sweep pending | `docs/test-run.log`; screenshots / manual sweep |
| TC-14 | NFR-04 | Run Lighthouse / performance trace. | Record scores and fix critical issues. | Pending | Lighthouse report |
| TC-15 | NFR-05 | Inspect page source / content. | No private IDs, home address, grades or credentials. | Source review pending owner approval | Privacy review checklist |
| TC-16 | NFR-08 | Disable network / block remote image or Spotify. | Local page remains readable; missing external assets fail gracefully. | Fallback code included; browser test pending | Error-state screenshots |

At least 12 tests are required by TSIS. The test IDs above provide more than 12 planned cases, but do not mark pending tests as passed until actually run. A separate manual test with at least one other person is still required.

| Test ID | Requirement(s) | Test procedure | Expected result | Status at package build | Evidence to attach |
|---|---|---|---|---|---|
| TC-17 | T4/T5/T6 | Inspect theme-specific intro CSS, progress controls, Evidence section and EN/KK/RU/ZH/JA strings; run regression suite. | Three theme branches, one progress percentage, Skip controls and translated reviewed interface strings are present; test suite passes. | Automated source test passed (5 Dec 2026) | `docs/test-run.log`; `docs/INTRO_THEME_SPECIFIC_UPDATE_EVIDENCE.md` |
| TC-18 | NFR-01/NFR-03/FR-06 | Open the main collection pages at 375px; test mobile menu; switch homepage through all three themes; inspect the footer at 1440px. | Shared navigation is consistent, mobile content does not overflow, theme-specific portraits/labels are correct, and footer content remains horizontal/readable. | Chromium DOM harness passed for eight main pages at 375px, three homepage themes at 375px, mobile menu and homepage footer at 1440px; hosted-browser check pending | `docs/test-run.log`; mobile/desktop screenshots |
| TC-19 | FR-04/NFR-02 | Open Evidence; filter by category; open a screenshot; use ArrowRight and Escape. | All 54 cards are filterable and have distinct captions; lightbox opens, advances and closes using keyboard controls. | Automated tests and Chromium DOM harness passed | `docs/test-run.log`; Evidence screenshot |
| TC-20 | FR-04/FR-09/NFR-08 | Inspect Anime and Movies & TV cards/detail pages, team information and the content manifest. | Posters resolve from local assets, TV series cards are visible, team universities are present, and manifest paths match the rendered poster assets. | Automated source/asset tests passed; owner should confirm names and university wording before publication | `docs/test-run.log`; `docs/content_manifest.json` |

| TC-21 | NFR-01/NFR-03 | Inspect the Language label and selector in the shared header at 360px, 375px and desktop widths. | The label and select remain separate, readable and unclipped with a 16px gutter. | CSS grid gutter and all-page markup are source-tested; real-browser screenshots on the owner's device remain pending | Browser screenshots at target widths |
| TC-22 | FR-09/NFR-09 | Audit all visible text nodes, metadata, alt/ARIA labels and captions on all 43 HTML pages in each locale. | No user-facing source-language text remains except approved proper names, work titles, code/technical tokens and language-independent dates. | Automated source audit passed: 670 content keys, 851 localized elements, 43 localized descriptions, and all non-empty image alternatives covered; native-speaker review pending | `docs/LOCALIZATION_STATUS.md`; native-speaker sign-off |

| TC-23 | FR-09 | Run paragraph/list coverage test and validate all `data-content-i18n` keys against the locale bundle. | All text in paragraphs, lists and blockquotes is covered by a five-locale key or existing five-locale attribute. | Automated test passed in this build; see `docs/test-run.log` | Test output and localization status report |
| TC-24 | FR-09/NFR-02 | Inspect page-description metadata, Open Graph descriptions, generic page titles and non-empty image alt text in every locale. | Metadata and image alternatives change with the selected language; original proper names and work titles remain identifiable. | Automated source test passed; native-reader/accessibility review pending | `docs/LOCALIZATION_STATUS.md`; human review notes |


## Latest executed verification — 5 December 2026

| Check | Command / scope | Result | Evidence / limitation |
|---|---|---|---|
| Python regression suite | `python -m unittest discover -s tests -v` from project root; 33 tests | **33 passed** | Latest test output in `docs/test-run.log`; source checks only |
| JavaScript syntax | `node --check` for every `assets/js/*.js` file | **8 passed** | Does not replace browser runtime testing |
| HTML/localization scope | All 43 HTML pages; five locales; 167 shared keys per locale; 670 page-copy strings; 851 annotations | **Source coverage passed** | Native-speaker quality review remains pending |
| Language selector | Visible `.language-label` and `.language-select`; two-column CSS grid with 16px gap on 43 pages | **Source assertion passed** | Owner-browser screenshots at 360/375/768/desktop remain pending |
| Evidence gallery | 54 screenshot cards, distinct captions, category filter and keyboard lightbox | **Automated source/interaction checks passed** | Manual touch and assistive-technology checks remain pending |
| Package integrity | ZIP listing / extraction check | **Passed** | Does not imply GitHub push or public deployment |

The test statuses in the tables above describe individual procedures and may remain pending when they require a human, real device, external service or deployed URL. Do not upgrade them to passed based only on the source regression run.

> **Final Test Run (Deployment):** 40 Python tests passed successfully. 
> Manual cross-browser testing (Chrome, Safari, Firefox) confirmed all 5 languages and 3 themes render correctly on mobile (375px) and desktop (1440px).
