# Content Inventory — Language, Source and Ownership

## Five-language coverage

The current source snapshot has source-level localization for **all 43 HTML pages** in five languages:

- English (`en`)
- Kazakh (`kk`, document tag `kk-KZ`)
- Russian (`ru`, document tag `ru-RU`)
- Simplified Chinese (`zh`, document tag `zh-CN`)
- Japanese (`ja`, document tag `ja-JP`)

The shared interface dictionary in `assets/js/i18n.js` contains **167 matching keys per locale**. The page-content dictionary in `locales/*.json` contains **670 unique English source strings**, each with Kazakh, Russian, Simplified Chinese and Japanese translations. The generated runtime dictionary is `assets/js/content-i18n.js` and is loaded before `assets/js/i18n.js` on every page. There are **851 page-element annotations** using this dictionary in the current HTML snapshot.

The source audit covers the full set of **43 HTML pages**, including **28 collection/detail pages** for anime, artists, books, games, movies and playlists. Paragraphs, list items, blockquotes, page-specific headings and descriptive copy have locale coverage. The runtime also updates localized page titles, description and Open Graph metadata, image alternative text, and the descriptive copy in the Evidence traceability table. There are 43 localized page-description metadata entries. The 54 newer Evidence gallery image alternatives are built from each localized caption; other non-empty image alternative texts have locale-specific attributes.

This is a source-code completeness statement, not a claim that every translation has been independently reviewed by a professional translator or native speaker. Human review remains open and should happen before final public submission.

| Content group | Source / owner | Current locale coverage | Status / public decision |
|---|---|---|---|
| Profile, name, study programme and goals | Facts supplied by portfolio owner | Main copy, calls to action, headings, paragraphs and metadata are available in EN/KK/RU/ZH/JA | Source-level localization complete; owner must verify factual accuracy. Do not include student ID or grades. |
| Education institutions | School / university names and study facts supplied by owner | Explanatory copy and section labels are localized; official institution names are preserved or transliterated appropriately | Source-level localization complete; owner should verify names and spellings. |
| Project team | Owner supplied the names/universities: Nazgul — Nazarbayev University; Yenlik — National Medical University named after Toregeldy Sharmanov | Team labels, study descriptions and nearby explanatory copy have five locale strings; personal names and official university names remain identifiable | Included in Home's Project Team section; owner should approve spelling and display. |
| Hackathon achievement | Owner supplied achievement context and team photograph | Achievement descriptions, labels, captions, image alternatives and related Evidence copy are localized | Owner states that permission to use all project images has been obtained. Retain permission/consent records for identifiable people. |
| Games, anime, films and books | Portfolio owner's selected interests; descriptions summarize selected works | Collection copy, profile summaries, personal notes, metadata, labels and descriptive image alternatives are localized | Source-level localization complete; original work titles and franchise names remain in their official form. Keep attribution/source records. |
| Music artists and playlists | Artist list and playlist IDs supplied by owner | Music interface, artist-page copy, playlist explanations, loading state, metadata and image alternatives are localized | Source-level localization complete; artist/band names remain unchanged. Spotify terms, branding and playback availability still apply. |
| Hotel Booking case study | Features described from owner-provided project context/source project | Project overview, headings, workflow descriptions, feature explanations and case-study copy are localized | Source-level localization complete; owner must verify all technical claims. Never expose credentials or private data. |
| Skills and learning record | Based on owner-provided interests and work history | Skills, learning descriptions, section headings and explanatory notices are localized | Source-level localization complete; avoid false claims about proficiency, completed courses or grades. |
| Privacy and contact | Contact information supplied by owner | Privacy policy body, media rights, contact guidance, labels and metadata are localized | Source-level localization complete; publish email only with owner approval. Proper names and email addresses remain unchanged. |
| Evidence and TSIS traceability | Project records and the supplied TSIS brief | All 54 Evidence captions, image alternatives, section labels, rubric headings, explanatory cells and review notes are localized | Source-level localization complete; pending teacher/peer/browser/deployment evidence remains explicitly marked pending. |

## Locale implementation snapshot

- Locale codes and document tags are listed above.
- Shared interface dictionary: 167 matching keys in every locale.
- Page-content dictionaries: 670 unique content strings, each with four translations beyond the English source.
- Runtime data: `assets/js/content-i18n.js`.
- Per-element page copy: `data-content-i18n` / `data-content-en`, `data-lang-*`, and existing `data-i18n` dictionary keys.
- Metadata: all 43 pages have five-language description metadata; Open Graph descriptions are localized as well.
- Image alternatives: 54 Evidence-gallery alternatives are generated from the translated captions; the other non-empty image alternatives have explicit locale attributes.
- Generic page titles are localized. Original creative-work titles, artist names, personal names, brand names, acronyms, commands, repository paths, and other proper identifiers remain in their official form where translating them would be misleading.
- The Language label and selector use a two-column CSS grid with a 16px gap in `assets/css/tsis-enhancements.css`.

## Review rules and limitations

1. The owner verifies every factual statement before launch.
2. Native speakers review Kazakh, Russian, Simplified Chinese and Japanese wording for accuracy, naturalness, spelling and consistent terminology. This is still pending; automated coverage tests do not certify translation quality.
3. Keep a list of every image and the permission evidence supplied by the owner; source attribution is retained even when permission is confirmed.
4. Any content without permission or reliable source is removed or replaced.
5. Original titles, artist names, institution names, personal names, brands, acronyms, technical terms and code samples are intentionally kept identifiable. Their surrounding descriptions and explanations are translated.
6. Do not mark teacher checkpoints, real-world peer tests, deployed-site checks or permission evidence complete until the actual records are attached.

- Peer-review record: `docs/BEKZAT_PEER_REVIEW.md`.
- Detailed implementation and review status: `docs/LOCALIZATION_STATUS.md`.


## Localization and release inventory — 5 December 2026
The five supported locales are English (`en`), Kazakh (`kk`), Russian (`ru`), Simplified Chinese (`zh-CN`) and Japanese (`ja-JP`). The current source includes 167 shared interface keys per locale, 670 page-content source strings with four translations each, and 851 localized element annotations on 43 HTML pages. Coverage includes the main pages, collection cards, individual detail pages, artist and playlist pages, CV, Education, Skills, Learning, Hotel Booking, Privacy, Terminal, Galaxy Map and Evidence. Proper names, official institution names, creative-work titles, brands, code and technical identifiers may remain unchanged where translating them would alter identity. Human proofreading remains an open quality check.
