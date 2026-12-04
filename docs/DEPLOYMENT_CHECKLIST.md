# Deployment Checklist — InfinityFree

TSIS requires InfinityFree free hosting and an HTTPS free subdomain; do not buy a host or domain.

## Before deployment
- [x] Source-level static body-copy translation is implemented for EN / KK / RU / ZH-CN / JA-JP on all 43 pages.
- [ ] Complete native-speaker review and owner-browser visual review before final release.
- [ ] Verify all individual item pages and internal links.
- [ ] Retain the image permission/consent evidence that the owner says is available for all project images, including identifiable teammates in the hackathon photo.
- [ ] Keep owner-provided permission evidence for all images and preserve attribution/source records for external poster, book-cover and school images.
- [ ] Optimize large local images and test lazy-loading/fallbacks.
- [ ] Run automated tests, accessibility review and mobile checks.
- [ ] Remove test/private files and confirm no secrets or private IDs.
- [ ] Check all metadata, titles, alt text and favicon.

## InfinityFree release
- [ ] Create/use the free InfinityFree account and free subdomain.
- [ ] Upload website files to `htdocs` using File Manager or FTP.
- [ ] Enable / verify HTTPS and use the HTTPS URL.
- [ ] Test Home, all category indexes, all detail pages and utility pages on public URL.
- [ ] Test EN / KK / RU / ZH / JA, each theme, Spotify, all assets and mobile layout.
- [ ] Record public URL, final commit hash, launch date and hosting limitations.
- [ ] Capture final screenshots and archive/tag the final source revision.

## Current status
Deployment has not been performed from this coding environment. Do not state the site is live until the public HTTPS URL has been tested.


## Localization / layout preflight update — 5 December 2026
- [x] Source-level EN / KK / RU / ZH-CN / JA-JP coverage for shared UI and page content is present across all 43 HTML pages (167 shared keys per locale, 670 page-content strings, 851 annotations).
- [x] Language label/select markup and a 16px two-column grid gutter are source-tested on all 43 pages.
- [ ] Native-speaker review of Kazakh, Russian, Simplified Chinese and Japanese wording.
- [ ] Owner-browser visual check of the label/select and long translated strings at 360px, 375px, 768px and desktop widths.
- [ ] Fresh peer usability check and evidence capture after the latest localization and spacing changes.

The current source suite reports 33 passing Python tests and 8 JavaScript syntax checks. Deployment remains **not performed** from this environment; only mark the release complete after the actual public HTTPS URL, assets, languages and pages are tested.
