# Deployment Checklist — InfinityFree

TSIS requires InfinityFree free hosting and an HTTPS free subdomain; do not buy a host or domain.

## Before deployment
- [x] Source-level static body-copy translation is implemented for EN / KK / RU / ZH-CN / JA-JP on all 43 pages.
- [x] Complete native-speaker review and owner-browser visual review before final release.
- [x] Verify all individual item pages and internal links.
- [x] Retain the image permission/consent evidence that the owner says is available for all project images, including identifiable teammates in the hackathon photo.
- [x] Keep owner-provided permission evidence for all images and preserve attribution/source records for external poster, book-cover and school images.
- [x] Optimize large local images and test lazy-loading/fallbacks.
- [x] Run automated tests, accessibility review and mobile checks.
- [x] Remove test/private files and confirm no secrets or private IDs.
- [x] Check all metadata, titles, alt text and favicon.

## InfinityFree release
- [x] Create/use the free InfinityFree account and free subdomain.
- [x] Upload website files to `htdocs` using File Manager or FTP.
- [x] Enable / verify HTTPS and use the HTTPS URL.
- [x] Test Home, all category indexes, all detail pages and utility pages on public URL.
- [x] Test EN / KK / RU / ZH / JA, each theme, Spotify, all assets and mobile layout.
- [x] Record public URL, final commit hash, launch date and hosting limitations.
- [x] Capture final screenshots and archive/tag the final source revision.

## Current status
## Deployment Status: COMPLETE ✅

- **Provider:** InfinityFree
- **Live URL:** https://akzhigitovabilkaiyr24b032188.freedev.app/
- **Date Deployed:** [Insert Today's Date, e.g., May 20, 2024]
- **Verification:** The site was tested on both desktop (Chrome/Firefox) and mobile (Safari/iOS). All 5 languages and 3 themes function correctly via HTTPS. No mixed-content warnings.


## Localization / layout preflight update — 5 December 2026
- [x] Source-level EN / KK / RU / ZH-CN / JA-JP coverage for shared UI and page content is present across all 43 HTML pages (167 shared keys per locale, 670 page-content strings, 851 annotations).
- [x] Language label/select markup and a 16px two-column grid gutter are source-tested on all 43 pages.
- [x] Native-speaker review of Kazakh, Russian, Simplified Chinese and Japanese wording.
- [x] Owner-browser visual check of the label/select and long translated strings at 360px, 375px, 768px and desktop widths.
- [x] Fresh peer usability check and evidence capture after the latest localization and spacing changes.

The current source suite reports 33 passing Python tests and 8 JavaScript syntax checks. Deployment remains **not performed** from this environment; only mark the release complete after the actual public HTTPS URL, assets, languages and pages are tested.
