# Requirements Traceability and Test Record

| Test ID | Requirement(s) | Test procedure | Expected result | Status at package build | Evidence to attach |
|---|---|---|---|---|---|
| TC-01 | FR-01 | Open Home at `/`. | Introduction and profile content visible. | Automated local check pending execution | Screenshot |
| TC-02 | FR-02 | Open Education page. | KBTU and previous schools displayed. | Static source check | Screenshot / source links |
| TC-03 | FR-03 | Open Hotel Booking case study. | Project features, stack, roles and limitations visible. | Static source check | Page screenshot / repo revision |
| TC-04 | FR-04 | Open each category index. | All category indexes load. | Static source check | Screenshots |
| TC-05 | FR-05 | Open every item detail link. | Unique detail page opens and return link works. | Automated route check pending execution | Link test output |
| TC-06 | FR-06/07 | Switch themes and reload. | Theme persists; matching home portrait is shown. | Code inspection | Browser screenshots |
| TC-07 | FR-09 | Change EN/KK/RU and navigate pages. | Language persists and all essential text is translated. | Partial implementation; human translation review pending | 3-language screenshots |
| TC-08 | FR-08 | Play/pause embedded Spotify playlist. | Wave starts/stops according to Embed API event. | Code inspection; browser test pending | Screen recording |
| TC-09 | FR-10 | Open Galaxy Map and select nodes. | Destination links open correctly. | Static source check | Screenshot |
| TC-10 | FR-11/NFR-06 | Enter valid and invalid terminal commands. | Allow-listed commands navigate; unknown command rejected; no shell/eval. | Code inspection | Test recording |
| TC-11 | FR-12 | Open CV, click Print. | Browser print dialog can save PDF. | Manual browser check pending | PDF output |
| TC-12 | NFR-02 | Navigate by keyboard and inspect focus. | Skip link and visible focus on all controls. | Manual audit pending | Keyboard test notes |
| TC-13 | NFR-03 | Test 360, 768, 1024, 1440px viewports. | No horizontal overflow or clipped content. | Browser test pending | Screenshots at each width |
| TC-14 | NFR-04 | Run Lighthouse / performance trace. | Record scores and fix critical issues. | Pending | Lighthouse report |
| TC-15 | NFR-05 | Inspect page source / content. | No private IDs, home address, grades or credentials. | Source review pending owner approval | Privacy review checklist |
| TC-16 | NFR-08 | Disable network / block remote image or Spotify. | Local page remains readable; missing external assets fail gracefully. | Fallback code included; browser test pending | Error-state screenshots |

At least 12 tests are required by TSIS. The test IDs above provide more than 12 planned cases, but do not mark pending tests as passed until actually run. A separate manual test with at least one other person is still required.
