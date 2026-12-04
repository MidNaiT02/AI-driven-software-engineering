# Five-Language Localization Status

**Build date:** 5 December 2026  
**Languages:** English, Kazakh, Russian, Simplified Chinese, Japanese  
**Scope:** 43 HTML pages, including 28 individual collection/detail pages

## What is localized

- The shared UI dictionaries in `assets/js/i18n.js` contain 167 matching keys in each locale.
- The page-copy source fragments in `locales/*.json` contain 748 unique English source strings, each paired with Kazakh, Russian, Simplified Chinese and Japanese copy.
- `assets/js/content-i18n.js` is the generated runtime lookup. It is loaded before `assets/js/i18n.js` from all 43 HTML pages.
- There are 1,017 HTML element annotations using the page-copy dictionary in this source snapshot.
- Static paragraph, list-item and blockquote text has no uncovered content according to the automated coverage test. Coverage includes collection indexes, individual work pages, profile and education pages, CV, Skills, Learning, Hotel Booking, Privacy, Terminal, Galaxy Map and Evidence.
- Detail-page descriptions and personal notes use the five-language per-element fields; metadata descriptions and Open Graph descriptions are available in all five locales.
- Page titles, education labels, playlist descriptions and theme labels are localized in all five language versions. Official game titles, brand names, artist/band names, institution acronyms and the Smart City Kyzylorda Hackathon event name remain in their original form. Original personal names, source URLs, code identifiers and technical standards remain unchanged where they identify the owner, source or technology.
- Non-empty image alternatives are localized: 54 Evidence-gallery alternatives are composed from the currently localized figure title and time; all 54 Evidence date/time labels also have per-locale values. The remaining image alternatives have explicit per-locale attributes.
- Evidence rubric headings, explanatory table text and the peer-review notes are localized. File paths, repository names, code tokens and acronyms are retained as technical identifiers.
- The language selector label and control use a two-column grid with a 16px gap.

## Source layout

| File / location | Responsibility |
|---|---|
| `assets/js/i18n.js` | Shared interface dictionary, language persistence, page language and metadata switching |
| `locales/*.json` | Human-readable source strings and their four translations |
| `assets/js/content-i18n.js` | Generated page-copy translation lookup used by HTML annotations |
| `data-lang-*` attributes | Existing localized long-form detail descriptions and notes |
| `data-alt-*` attributes | Localized alternative text for non-Evidence images |
| `.evidence-card` captions | Source for dynamically localized Evidence image alternatives |
| `assets/css/tsis-enhancements.css` | Responsive Language label / select grid with 16px gutter |

## Automated checks

The test suite checks the completeness and shape of the locale fragments, that every page-content key resolves, that paragraphs/lists/blockquote text is covered by a locale-aware element, that all 43 pages load the runtime in the correct order, that descriptions and Open Graph descriptions have five locale values, and that all non-empty image alternatives have a locale implementation or the Evidence-gallery dynamic template.

Latest test output is recorded in `docs/test-run.log`. Run from the project root:

```powershell
python -m unittest discover -s tests -v
for f in assets/js/*.js; do node --check "$f"; done
```

## What is not certified yet

This is **source-level translation coverage**, not proof of perfect human translation. Kazakh, Russian, Simplified Chinese and Japanese still need review by fluent speakers for natural phrasing, terminology, punctuation and factual nuance. The portfolio owner must verify all factual content. A human reviewer should also inspect the five language layouts for text expansion, wrapping and readability at narrow and desktop widths. The latest source-only tests do not replace the user's actual Chrome/browser check, peer test, teacher checkpoint or deployed HTTPS validation.

The owner’s personal name, repository identifiers, source URLs, code, commands, official game titles, brands, artist/band names, institution acronyms and named events remain unchanged as identifiers or proper names. Surrounding headings, labels and descriptions are localized into Kazakh, Russian, Simplified Chinese and Japanese.


## Latest verification summary — 5 December 2026
The current package's automated test suite passes **39 tests, with 1 browser test skipped** because Chromium is unavailable. These include paragraph/list/blockquote coverage, dictionary key validity, runtime loading order, per-page description and Open Graph metadata, localized image alternatives, evidence date/time labels and the five locale choices on all 43 HTML pages. All 9 JavaScript files pass syntax checks. The 748 page-copy strings and 1,017 localized element annotations are the source inventory for this package. This does not verify that every translation is idiomatic or that translated text fits every physical viewport; fluent-speaker proofreading and owner-browser visual review remain outstanding.


## Update — 5 December 2026: runtime fix and gap-fill

**Root cause found.** `assets/js/content-i18n.js` stores every page-copy translation as an array `[kk, ru, zh, ja]`, but `assets/js/i18n.js` looked entries up as `item[lang]`. Because arrays have no `kk`/`ru`/`zh`/`ja` properties, none of the page-copy strings were applied in the browser (only the shared UI dictionary was), so most body copy stayed in English. The earlier automated tests only checked that translations *existed*, not that they were *applied*. `i18n.js` now reads the array by position.

**Other fixes in this pass**

- `assets/js/evidence.js` only knew en/ru/kk; the evidence counter now also supports Chinese and Japanese.
- New `assets/js/ui-extra.js` (49 keys x 5 languages) plus a tiny `window.PortfolioI18N` helper. It localizes text that scripts build at runtime: terminal output, music-player titles/descriptions/status labels, artist photo credits, intro progress text, navigation-toggle label and the theme label. Those scripts re-render on the new `portfolio:languagechange` event, so switching language no longer needs a reload.
- `locales/16-final-gap-fill.json` adds 49 page-copy strings that were still English (mood tag lines, skill tags, hero stamps, button labels, playlist call-to-action). Page-copy source strings are now 744; 914 elements carry `data-content-i18n`.
- 67 aria-label attributes are localized through `data-i18n-attrs`.
- Script-mixing defects corrected (stray Cyrillic letters inside Chinese/Japanese text, a Latin `q` inside a Russian word, `Akzhigitovтің` -> `Akzhigitov-тің`) and a missing space between Latin names and Kazakh/Russian words in 22 pages' image `alt` texts.
- New regression tests in `tests/test_runtime_i18n.py` (6 tests; the browser test is skipped when Playwright/Chromium is unavailable).

**Still intentionally unchanged:** personal and institution names, titles of games/films/books/anime/bands, tech terms (HTML, SQL, Python...), file paths, the architecture code diagram, e-mail address and date/time stamps.

**Still not certified:** this is coverage and runtime verification, not proof of idiomatic translation. Fluent-speaker proofreading, a real-device layout check (CJK and Cyrillic text length) and the deployed-site check remain the owner's tasks. Project documentation under `docs/`, `README.md` and `AGENTS.md` is English-only by design (course deliverables, not site UI).


## Update — 5 December 2026: visible name and title localization

The education timeline, game library, music page, playlist archive, shared homepage copy, dynamic player labels, long-form descriptions, SEO copy and relevant image alternatives translate their surrounding text. Official game titles and theme-related franchise names, brand/platform names, artist/band names, institution acronyms and the Smart City Kyzylorda Hackathon event name remain unchanged. The language selector remains English, Kazakh, Russian, Simplified Chinese and Japanese. The runtime content dictionary is regenerated from the locale files so the surrounding text changes with the selected language.


## Latest update — expanded name and title translation

The current build contains 748 page-copy source strings and 1,017 annotated HTML elements across 43 pages. The education timeline, homepage, game library, artist list, playlist archive, player status labels, long descriptions, image alternatives and metadata localize the prose into Kazakh, Russian, Simplified Chinese and Japanese. Official names such as game titles, brands, artist/band names, KBTU/NIS acronyms and Smart City Kyzylorda Hackathon remain in their original form. English remains the source-language option.

Verification: 39 automated tests passed; 1 browser-based language-switch test was skipped because Chromium is unavailable. All 9 JavaScript files passed `node --check`.


## Naming convention — proper names retained

Official game titles (for example Need for Speed: Most Wanted, Mass Effect, Resident Evil and GTA VI), brand/platform names (for example Spotify), artist/band names, KBTU/NIS acronyms and the event name Smart City Kyzylorda Hackathon remain in their original form in every language. The surrounding headings, labels, descriptions, award wording and accessibility text are translated.


## Update — 5 December 2026: proper-name retention

Game and franchise titles, brand/platform names, artist and band names, KBTU/NIS acronyms and the official event name Smart City Kyzylorda Hackathon are no longer translated. The ranking phrase, headings, explanatory paragraphs, playlist descriptors, evidence captions and surrounding accessibility copy remain localized. Added a regression test to guard these rules.

Verification for this update: 40 tests ran; 39 passed and 1 browser language-switch test was skipped because Chromium is unavailable. All JavaScript files passed `node --check`.
