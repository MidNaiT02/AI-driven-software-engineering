# Language selector spacing fix

The Language label is intentionally visible and uses the `.language-label` class.
All 43 HTML pages place it immediately before `.language-select`.

`assets/css/tsis-enhancements.css` applies an explicit `margin-right: 14px` to
`.language-label`, rather than relying only on flex `gap`. Both the label and
select are non-shrinking flex items so the label cannot collapse into the control.

The regression test checks the dedicated markup in every HTML page and verifies
the explicit CSS margin.
