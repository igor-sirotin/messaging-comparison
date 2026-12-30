# Compare messengers

Messengers compared on encryption, sign-up, openness and everyday use: https://compare-messengers.igorsirotin.dev/

![The filters and the first rows of the table](docs/screenshot.png)

- One table with all answers. Those with a dotted underline open the full sentence.
- Pick messengers one by one or by type, and say what they must have: those that lack it are shaded and leave the table. The choice is kept in the address, so it can be shared.
- Details of each app, with its sources and the date they were checked.

## Develop

```sh
npm ci
npm run dev      # http://localhost:5173
npm test         # data and logic
npm run build    # static site in dist/
```

React and Vite, plain CSS, no other runtime dependencies. No analytics, cookies or third-party requests.

## Data

- `src/data/apps.js` has one entry per app, `src/data/features.js` the questions they answer.
- An answer is `yes`, `partial`, `planned`, `no`, `unknown` or `na`. All but `yes` and `no` need a note that explains them.
- Other answers are a short form for the table and the whole sentence: `['US', 'United States']`.
- "No" for an audit means that I found none published.
- To correct something, open an issue or a pull request with a link to a source.

## Publishing

Merging to `main` runs `.github/workflows/ci.yml`, which tests, builds and deploys `dist/` to GitHub Pages.

Set up once:

1. Settings, Pages: Source "GitHub Actions", custom domain `compare-messengers.igorsirotin.dev`. Do this before the first merge, or the deploy fails.
2. DNS: CNAME `compare-messengers` to `igor-sirotin.github.io`.
3. Turn on "Enforce HTTPS" when the certificate is ready.

`vercel.json` redirects the old address, messaging-comparison.vercel.app, to the new one. Vercel previews of pull requests are not redirected, so keep the Vercel project.

## License and credits

The code and the comparison data are under the [Apache License 2.0](LICENSE).

App names and logos belong to their owners and are shown to identify the apps. I'm a Core Contributor to Logos and Status, which make some of the apps compared here. Fonts: Instrument Serif, Geist and Geist Mono, under the SIL Open Font License (`public/licenses/`).
