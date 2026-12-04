# Language selector spacing fix

## Markup
All 43 HTML pages use the visible `.language-label` followed by `.language-select` inside `.language-control`. The label is not visually hidden.

## Layout correction
`assets/css/tsis-enhancements.css` now renders `.language-control` as a two-column inline grid with `grid-template-columns: max-content max-content` and `column-gap: 16px`. The label and select have zero external margins so the gap is controlled by one structural layout rule rather than an easy-to-override margin.

## Automated verification
The regression test checks the two-column grid rule, the exact 16px column gap, and the label/select markup on all 43 pages. The Python suite passes 33 tests and all eight JavaScript files pass syntax checks.

## Remaining manual verification
A browser screenshot check of the latest CSS could not be performed in this workspace because Chromium navigation was blocked by the execution environment. After extracting the updated project, verify the gap and check for clipping at 360px, 375px, 768px and desktop widths in the owner's browser.


## Current implementation and status — 5 December 2026
The final source uses `.language-control` as an inline two-column grid (`max-content max-content`) with `column-gap: 16px`, `row-gap: 0`, and a visible `.language-label` followed by `.language-select`. Both label and select have zero external margins so the gap is produced by the grid itself. The markup is present across all 43 HTML pages. `test_language_label_and_selector_have_explicit_visible_spacing` verifies the structure and 16px rule. The latest suite passes 33 tests and all 8 JavaScript syntax checks. Real-browser screenshots at 360px, 375px, 768px and desktop widths are still required to confirm the visual result in the owner's environment.
