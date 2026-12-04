# Five-Language Localization Status

**Build date:** 5 December 2026  
**Languages:** English, Kazakh, Russian, Simplified Chinese, Japanese  
**Scope:** 43 HTML pages, including 28 individual collection/detail pages

## What is localized

- The shared UI dictionaries in `assets/js/i18n.js` contain 167 matching keys in each locale.
- The page-copy source fragments in `locales/*.json` contain 670 unique English source strings, each paired with Kazakh, Russian, Simplified Chinese and Japanese copy.
- `assets/js/content-i18n.js` is the generated runtime lookup. It is loaded before `assets/js/i18n.js` from all 43 HTML pages.
- There are 851 HTML element annotations using the page-copy dictionary in this source snapshot.
- Static paragraph, list-item and blockquote text has no uncovered content according to the automated coverage test. Coverage includes collection indexes, individual work pages, profile and education pages, CV, Skills, Learning, Hotel Booking, Privacy, Terminal, Galaxy Map and Evidence.
- Detail-page descriptions and personal notes use the five-language per-element fields; metadata descriptions and Open Graph descriptions are available in all five locales.
- Generic page titles are localized. Proper names and original work titles remain in their official form.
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

Original personal names, institution names, artist/band names, titles of creative works, product/brand names, abbreviations, technical identifiers, code, commands, URLs and date/time values are intentionally retained where translation would change identity or meaning. The surrounding explanatory text is localized.


## Latest verification summary — 5 December 2026
The current package's automated test suite passes **33 tests**. These include paragraph/list/blockquote coverage, dictionary key validity, runtime loading order, per-page description and Open Graph metadata, localized image alternatives, evidence date/time labels and the five locale choices on all 43 HTML pages. All 8 JavaScript files pass syntax checks. The 670 page-copy strings and 851 localized element annotations are the source inventory for this package. This does not verify that every translation is idiomatic or that translated text fits every physical viewport; fluent-speaker proofreading and owner-browser visual review remain outstanding.
