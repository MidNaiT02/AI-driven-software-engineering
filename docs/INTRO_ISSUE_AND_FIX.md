# Intro reliability defect and correction

**Date:** 1 December 2026  
**Source:** User report in the uploaded conversation export: “intro is not working”. This is a user-reported defect, not a browser screenshot of the failure.

## Defect investigation

The homepage intro is designed to run once per browser session. `assets/js/intro.js` stores `portfolio-intro-played` in `sessionStorage`; after the first run, refreshing or reopening the homepage in the same tab/session hides the intro. Without a replay control or a test override, that behavior can look like a broken intro. In addition, the previous startup condition hid the intro when `prefers-reduced-motion: reduce` was active, even though `play()` already supported a static, reduced-motion presentation.

## Correction

- Added a deterministic review override: open `index.html?intro=1` to replay the intro even if the session flag is set.
- Kept normal behavior at one intro per session.
- Removed the reduced-motion early-hide branch. Reduced-motion visitors now receive a static intro with no animated movement and can dismiss it.
- Kept Skip, Escape, and the footer Replay control.
- Added a source-level regression assertion in `tests/test_site.py`.

## Verification

- Before this correction, the portfolio's existing automated suite had **19 passing tests**.
- After the correction, run `python -m unittest discover -s tests -v`; the expected updated count is recorded in `docs/test-run.log` after execution.
- CSS parsing, HTML structure and local asset/link checks are part of the suite.
- A headless Chromium screenshot attempt was blocked/hung in this environment. Therefore **manual browser visual verification and the deployed HTTPS check remain pending**. The screenshot archive does not contain a captured intro playback frame, so no fabricated screenshot is added.

## TSIS #01 mapping

- **T4 — Vibe-coded implementation:** documents a reported defect, inspected source behavior and a corrective implementation.
- **T6 — Testing and quality:** regression assertion plus automated suite; manual browser/peer checks remain pending.
- **T7 — AI workflow and review:** include this record with the exact user report and AI exchange in `03_AI_Evidence.pdf`; this file alone is not a complete prompt/response transcript.
- **T8 — Deployment:** not satisfied by this local correction. Test the public HTTPS URL and record the final commit/release evidence.

## Theme-specific follow-up

The subsequent full-screen intro refinement is documented in `docs/INTRO_THEME_SPECIFIC_UPDATE_EVIDENCE.md` and on `evidence.html#intro-theme-specific-record`. It records the Mass Effect, Official and GTA VI treatments, progress/Skip behavior, and the current static/replay accessibility approach. The same browser/deployment limitation applies: code-level tests do not replace visual verification.


## Current regression status — 5 December 2026
The original intro defect and its historical correction remain described above. The current project-wide regression suite reports 33 passing Python tests, including assertions for one progress indicator, replay/skip behavior, reduced-motion handling and theme-specific intro labels. All 8 JavaScript files also pass syntax checks. The latest suite does not replace recording the intro in the owner's normal browser or on the final HTTPS deployment; those visual checks remain pending.
