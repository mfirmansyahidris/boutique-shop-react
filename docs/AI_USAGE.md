# AI Usage

This project was built with **Claude Code** (desktop app, model Claude Opus 5.5) as a coding
assistant. This document records what was asked, how the work was split up, what the AI did,
and how the result was checked.

## Prompts used

Prompts were written in Indonesian. They are quoted as sent, with an English summary.

| # | Prompt | Summary |
|---|---|---|
| 1 | "pada direktori ini terdapat html file, remapping struktur UI yang ada di file tersebut menggunakan react. terapkan vite, clean code. atur git dan commit perubahan secara bertahap. setelah proses migrasi html ke react project tadi, lanjut terapkan fitur perubahan bahasa. setidaknya sediakan opsi bahasa english." | Migrate the HTML page to React + Vite with clean code and incremental git commits, then add a language switcher (at least English). |
| 2 | "paralel lanjut config remote repository di github menggunakan chrome" | In parallel, create the GitHub remote via the browser. |
| 3 | "untuk data yang ditampilkan disimpan dimana?" | Where is the displayed data stored? (explanation only) |
| 4 | "jika cart 0, tidak perlu menampilkan badge angka" | Hide the cart badge when the count is 0. |
| 5 | "coba cek kebutuhan ini dan beri analisa yang mana yang sudah terpenuhi" + evaluation criteria | Gap analysis against the evaluation criteria. |
| 6 | "coba perbaiki yang 2,3,4" | Fix the gaps: state management tool, AI usage documentation, mobile/error-state checks. |
| 7 | The five-feature list (dialogs, notifications, total quantity, search, quantity by multiples) | Implement the required features. |

### Prompting approach

- **Constraints up front**: framework, build tool, "clean code" and "commit incrementally" were
  stated in the first prompt, so structure and history were shaped from the start rather than
  cleaned up afterwards.
- **Sequenced scope**: migration first, then i18n, then features. Each step built on a working,
  committed state.
- **Ask for analysis before changes** (prompt 5): the AI mapped the code against the criteria
  first, and only the gaps chosen by the developer were then fixed (prompt 6).
- **Small, specific follow-ups** (prompt 4) instead of re-describing the whole app.

## What the AI did

- Read `legacy/index.html` and mapped its 16 annotated `問題` issues to fixes (see README).
- Scaffolded Vite + React + TypeScript (strict) + ESLint, and split the page into components,
  hooks, stores and services.
- Built the i18n layer with type-checked dictionaries and added the features from prompt 7.
- Created the private GitHub repository through the browser and pushed commits.
- Wrote one commit per logical step (see `git log`).

## How the result was verified

Each step was type-checked (`tsc -b`), linted (`eslint`) and built (`vite build`). It was also
tested by hand in a browser:

- Adding 3 units by typing and 2 via the stepper → badge 5. Cart totals checked by hand
  (3 × 2,999 + 2 × 8,999 = 26,995).
- Typing 10 directly in a cart row, decreasing to 0 → remove dialog; Escape cancels only
  the dialog (the cart stays open); Confirm removes the item.
- Checkout dialog → success (cart cleared) and, with `?mockFail=checkout`, failure
  (error notification, cart kept).
- `?mockFail=products` → error message with Retry.
- Search: debounce measured (list unchanged 50ms after typing, filtered by 450ms),
  case-insensitive, works in 繁中, shows an empty-result message.
- Language switch, persistence after reload (language and cart).
- Mobile viewport (375px): single column, wrapping header, full-width cart, no horizontal scroll.

### Issues found during review and corrected

- Pressing Escape in the confirm dialog also closed the cart drawer behind it → the drawer now
  ignores Escape while a dialog is open.
- Notifications kept the language they were created in → they now store a render function and
  re-render in the current language.
- The checkout read the cart before the confirm dialog opened, so changes made while the dialog
  was open could be missed → the cart is read again after confirmation.

## Known limitations

- No automated tests; verification was manual (above).
- Product images do not exist in the original either; placeholders are shown.
- The cart persists product snapshots (including price) in `localStorage`. With a real API, the
  cart should store product IDs and re-fetch prices.

## Developer review notes

<!-- TODO (developer): add your own notes here, for example which parts you reviewed or
     changed yourself and why you accepted or rejected AI suggestions. -->
