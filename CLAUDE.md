# messaging-comparison

Static React app that compares messengers. No backend. README.md covers the data format and publishing.

- `npm ci`, `npm test`, `npm run build`. CI runs them on PRs; merging to `main` publishes to https://messaging-comparison.igorsirotin.dev/.
- Vite, React, plain CSS. No other runtime dependencies, no third-party requests.
- Tests are `node --test` on `src/data` and `src/lib`, so those files must import in plain Node (no JSX).
- `vite.config.js` adds the Content-Security-Policy. A new host needs a reason and a CSP change.

## Data

- Every claim needs a source. Prefer the project's own docs and code, then audits, then news. Marketing pages are not proof of a security property: check the code or an audit.
- What cannot be confirmed is `unknown` or says so in the note. Never guess a number.
- When you re-check an app, update `checked` only after going through all of its fields, and update `sources`.
- Rate by what an ordinary user gets by default. `yes` with exceptions needs a note; `partial` when the exception matters to many people.
- `status` is for things a reader must know before choosing the app: shutdowns, maintenance mode, alpha software.
- Write short plain sentences, first person where needed, no marketing words, no exclamation marks.
- Logos are local files in `public/logos/`, drawn so that they show on white and on black. The tests fail on unused files.

## UI

- Two tabs, "All apps" and "Compare", show one at a time. The page is as wide as the window: from 1440px the overview shows every column, below that one group at a time, and up to 860px tables become blocks.
- View state (tab, filters, columns, compared apps, open app) is in the URL fragment, see `src/lib/view.js`. Old links must keep working: do not rename app ids or feature ids.
- App details use the native `<dialog>`. No hover-only information: phones and keyboards have to reach everything.

## Design

- Igor Sirotin Design System with its app layer: `--rating-*` colours stand next to a word and only on answers, never on buttons or headings. Properties that are neither good nor bad have `rated: false`. No other colour except the apps' own logos; sentence case.
- New visual rules go into the design system first, then here. Use the tokens; do not hand-edit `tokens.css`.
- UI PRs need light and dark screenshots, hosted on the orphan `pr-screenshots` branch.
