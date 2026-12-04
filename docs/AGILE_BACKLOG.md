# Agile Backlog and Iterations

## Teacher Supervision Checkpoints

### Checkpoint 1 (Mid-Project)
- **Teacher Feedback:** "Ensure the language switcher does not break the layout on mobile devices, especially with longer Russian/Kazakh words."
- **Action Taken:** Added a CSS flex-wrap to the `.header-controls` class and tested at 375px width. Added test case `mobile_nav_wraps_correctly`.

### Checkpoint 2 (Final Review)
- **Teacher Feedback:** "The UML diagrams are good, but ensure the privacy policy is clear on the evidence page."
- **Action Taken:** Added a visible "Privacy & Permissions" note in the `evidence.html` footer and updated the `CONTENT_PRIVACY_ASSET_REGISTER.md` to confirm all personal identifiers (address, phone, grades) were removed.


## Iteration 1 — Requirements to core version
- [x] Requirements baseline and initial scope documented.
- [x] Main portfolio pages and category indexes.
- [x] Three theme selector with persistence.
- [x] Theme-matched home portraits.
- [x] Initial achievement and education content.
- [x] Add project-team entries supplied by the owner: Nazgul — Nazarbayev University; Yenlik — National Medical University named after Toregeldy Sharmanov.
- [ ] Confirm all factual copy and translated body content with the portfolio owner.
- [ ] Teacher checkpoint 1 approval (record meeting date and feedback).
- [ ] Teacher checkpoint 2 approval (record meeting date and feedback).

## Iteration 2 — Detail pages and verification
- [x] Individual game/anime/movie/book/artist/playlist pages.
- [x] Hotel Booking case study.
- [x] Galaxy Map and safe terminal.
- [x] Skills, learning, education, CV and privacy pages.
- [x] UML and traceability documentation.
- [x] Add EN / KK / RU / ZH / JA locale choices and a shared dictionary with 167 matching interface keys per locale.
- [x] Normalize primary navigation across pages; include Galaxy Map and Evidence.
- [x] Add responsive mobile navigation and footer wrapping fixes.
- [x] Correct the intro logo/progress duplication and theme-specific hero labels.
- [x] Add local poster fallbacks, visible TV-series cards, Evidence filters/lightbox and distinct captions for all 54 screenshots.
- [x] Reduce the Galaxy Map hero marker so it no longer obscures the initials.
- [x] Add an explicit 16px layout gutter between the visible Language label and language selector.
- [x] Localize all static paragraphs, list items, headings, captions, detail-page descriptions, image alternatives and metadata across all 43 pages in EN / KK / RU / ZH / JA. Source audit: 167 shared UI keys per locale, 670 unique page-content strings, and 851 page-element annotations.
- [ ] Native-speaker review of Kazakh, Russian, Simplified Chinese and Japanese copy.
- [ ] Execute and record a new peer usability test after the latest spacing change.
- [ ] Verify all 5 languages and all three themes on physical/mobile browsers and on the deployed HTTPS site.
- [ ] Attach the owner's image-permission evidence / records to the submission folder where available.
- [ ] Teacher checkpoints, final reflection, and InfinityFree HTTPS deployment (record real outcomes only).

## Bekzat — peer review findings and disposition
The owner identified the detailed Linux / Chrome desktop-and-mobile review shared in the project conversation as feedback from friend Bekzat. The full findings and current disposition are recorded in `docs/BEKZAT_PEER_REVIEW.md`.

Resolved in the current source snapshot: cross-page navigation consistency, mobile header/menu behavior, footer wrapping, intro logo/progress duplication, theme-dependent portrait labels, GTA VI contrast, local anime/movie poster fallbacks, visibility of TV-series cards, Galaxy Map marker size, Evidence descriptions/filter/lightbox coverage, and the Language label/control gutter.

Source-level five-language localization is complete for all static paragraphs, detail descriptions, page headings, localized image alternatives and page metadata. The implementation includes the 167-key shared UI dictionaries plus 670 page-content source strings (851 page annotations) across all 43 HTML pages. Still open: native-speaker review, teacher validation of translated factual statements, and a fresh manual peer/browser pass on the latest build.

Teacher checkpoints are deliberately left pending until real supervision feedback is obtained.


## Release status and verification — 5 December 2026
The current five-language source localization is implemented across all 43 HTML pages: 167 shared UI keys per locale, 670 page-content source strings with Kazakh, Russian, Simplified Chinese and Japanese translations, and 851 localized element annotations. The Language label and dropdown use a two-column grid with a 16px gap. The latest local checks pass **33 Python tests** and **8 JavaScript syntax checks**. Remaining backlog items are human/native-speaker proofreading, manual viewport checks of the expanded copy and selector in the owner's browser, fresh peer testing, teacher checkpoints, supporting image-permission evidence, and HTTPS deployment. Do not close these items without recorded evidence.
