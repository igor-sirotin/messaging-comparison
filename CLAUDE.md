# messaging-comparison

Static React app that compares messengers. No backend. README.md covers the data format and publishing.

- `npm ci`, `npm test`, `npm run build`. CI runs them on PRs; merging to `main` publishes to https://compare-messengers.igorsirotin.dev/.
- Vite, React, plain CSS. No other runtime dependencies, no third-party requests.
- Tests are `node --test` on `src/data` and `src/lib`, so those files must import in plain Node (no JSX).
- `vite.config.js` adds the Content-Security-Policy. A new host needs a reason and a CSP change.

## Privacy policy

- `privacy/index.html` is the app's privacy policy, linked from the footer. When the app starts to store or send something new, update it and its date in the same change.

## Data

- Every claim needs a source. Prefer the project's own docs and code, then audits, then news. Marketing pages are not proof of a security property: check the code or an audit.
- Answers are pairs of a short form for the table (up to 20 characters) and the whole sentence. The short form must not claim more than the sentence; change them together.
- What cannot be confirmed is `unknown` or says so in the note. Never guess a number.
- When you re-check an app, update `checked` only after going through all of its fields, and update `sources`.
- Rate by what an ordinary user gets by default. `yes` with exceptions needs a note; `partial` when the exception matters to many people.
- `status` is for things a reader must know before choosing the app: shutdowns, maintenance mode, alpha software.
- Write short plain sentences, first person where needed, no marketing words, no exclamation marks.
- Logos are local files in `public/logos/`, drawn so that they show on white and on black. The tests fail on unused files.

## UI

- One page with one table that holds every answer. It scrolls inside its own box with the column labels and names in place, on phones too. No sentences in cells: a dotted underline marks an answer with more behind it, and a click opens the note. Everything about an app, with sources, is in its details window.
- Three labelled filter rows. An inverted messenger chip is always a row in the table, so all start inverted. The types are presets that pick chips, not a second filter. "Must have" keeps "Yes" and "Partly" and shades the other chips without changing what is picked.
- View state (picked apps, must have, open app) is in the URL fragment, see `src/lib/view.js`. Once the site is live, old links must keep working: do not rename app ids or feature ids.
- App details use the native `<dialog>`. No hover-only information: phones and keyboards have to reach everything.

## Design

- Igor Sirotin Design System with its app layer: `--rating-*` colours stand next to a word and only on answers, never on buttons or headings. Properties that are neither good nor bad have `rated: false`. No other colour except the apps' own logos; sentence case.
- New visual rules go into the design system first, then here. Use the tokens; do not hand-edit `tokens.css`.
- UI PRs need light and dark screenshots, hosted on the orphan `pr-screenshots` branch.
