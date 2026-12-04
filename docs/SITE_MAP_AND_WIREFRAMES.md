# SITE_MAP_AND_WIREFRAMES.md

> Page names follow the repository structure seen in the project prompts and tests.
> Adjust file names if yours differ.

## 1. Site map

```text
Home (index.html)  ── intro animation, hero, sections 01–08, "Let's connect"
│
├── About Me ........ biography, KBTU, team, university details
├── Education ....... KBTU — Information Systems
├── Achievements .... 1st place, Smart City Kyzylorda Hackathon (2022)
├── Skills .......... programming languages, technologies, tools
├── Projects ........ Hotel Booking System and others
├── Hobbies (hub)
│   ├── Games  (games.html)   → games/*.html   (3 detail pages)
│   ├── Anime  (anime.html)   → anime/*.html   (4 detail pages)
│   ├── Movies & TV (movies.html) → movies/*.html (6 detail pages)
│   ├── Books  (books.html)   → books/*.html   (3 detail pages)
│   └── Music  (music.html)
│       ├── Artists   → artists/*.html    (8 detail pages, Spotify embed)
│       └── Playlists → playlists/*.html  (3 detail pages, themed player)
├── Galaxy Map ...... visual navigation to all destinations
├── Evidence ........ 54 screenshots + TSIS matrix, filters, lightbox
├── Edgerunners ..... themed fan page + intro
├── Documents ....... docs/, editable diagrams (this folder)
└── Contact ......... GitHub, email, professional links

Global on every page: Skip link · Primary nav · Theme switcher (3) · Language selector (5) · Footer (Replay intro)
```

Detail pages always end with a `.detail-footer-nav` link back to their collection.

## 2. Wireframes (desktop ≥1024 px)

### 2.1 Homepage
```text
+----------------------------------------------------------------------------+
| [Skip to content]                                                          |
| AA.  Home About Edu Skills Projects Hobbies Map Evidence | Theme:[O|M|G] Lang:[EN v] |
+----------------------------------------------------------------------------+
| WELCOME TO                                       +------------------------+ |
| ABILKAIYR                                        |                        | |
| AKZHIGITOV                                       |   THEME PORTRAIT       | |
| Building things. Collecting stories.             |   (per theme, local)   | |
| Information Systems student at KBTU...           |                        | |
| [ EXPLORE MY PROFILE ->]  Let's connect ↗        +------------------------+ |
+----------------------------------------------------------------------------+
| 01 About | 02 Education | 03 Achievements | 04 Skills                        |
| [card]     [card]         [card]            [card]                         |
| 05 Projects | 06 Hobbies | 07 Next objectives | 08 Process & proof         |
+----------------------------------------------------------------------------+
| Footer: tagline · Replay intro · links                                     |
+----------------------------------------------------------------------------+
```

### 2.2 About / Education page
```text
+----------------------------------------------------------------------------+
| Header (nav + theme switcher + language selector)                          |
+----------------------------------------------------------------------------+
| EYEBROW: EDUCATION                                                         |
| H1  KBTU — Information Systems                                             |
| Lede: one-two sentence summary                                             |
+-------------------------------+--------------------------------------------+
| Timeline / dossier panel      | Facts card                                 |
|  2022  Hackathon 1st place    |  University: KBTU                          |
|  ...   Current study          |  Team / project details                    |
+-------------------------------+--------------------------------------------+
| Achievements cards  [Smart City Kyzylorda 2022]                            |
+----------------------------------------------------------------------------+
| Footer                                                                     |
+----------------------------------------------------------------------------+
```

### 2.3 Contact (homepage section 08 / footer)
```text
+----------------------------------------------------------------------------+
| LET'S CONNECT                                                              |
|  [ GitHub ↗ ]   [ Email ↗ ]   [ Professional profile ↗ ]                  |
|  (outbound links; no server-side form)                                     |
+----------------------------------------------------------------------------+
```

### 2.4 Collection page (e.g. Music)
```text
+----------------------------------------------------------------------------+
| Header                                                                     |
| H1 Music            [Themed waveform canvas ~~~~~~~~~~~~~~~~~~]  ▶ ■       |
| Artists:  [tile][tile][tile][tile]  [tile][tile][tile][tile]               |
| Playlists: [Official Mix] [Mass Effect Mix] [GTA VI Mix]                   |
+----------------------------------------------------------------------------+
```

### 2.5 Artist detail page
```text
| H1 Artist · meta: genre / years        Hero lede                           |
| +--------------------------- SPOTIFY EMBED (player-shell) ---------------+ |
| |  iframe (title="Spotify — Artist"), fallback: [Search on Spotify ↗]    | |
| +------------------------------------------------------------------------+ |
| Listening Note (short information block)                                   |
| <- Back to Music  (.detail-footer-nav)                                     |
```

## 3. Mobile (360–768 px)
```text
+--------------------------+
| AA.            [☰ menu]  |
| Theme:[O|M|G] Lang:[EN v]|   <- controls wrap to a second row, never clipped
+--------------------------+
| WELCOME TO               |
| ABILKAIYR                |
| AKZHIGITOV               |
| [portrait]               |
| [Explore my profile]     |
+--------------------------+
| cards stack in 1 column  |
+--------------------------+
```
Acceptance checks from your QA review: no clipped nav/controls at 375 px, undistorted footer,
longer Kazakh/Russian nav labels must not push the language selector off-screen.

## 4. Where the global controls live

| Control | Location | Behaviour |
|---|---|---|
| Skip link | first focusable element | jumps to `<main>` |
| Primary nav | header, same links on all pages | collapses on mobile |
| Theme switcher | header, `button.theme-btn[data-theme-value]` | sets `data-theme`, saved in `localStorage` |
| Language selector | header, beside theme switcher | 5 locales, no reload |
| Replay intro | footer | replays skippable intro |
