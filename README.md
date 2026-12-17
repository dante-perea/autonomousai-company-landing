# The Autonomous AI Company Landing

The public home of [autonomousai.company](https://autonomousai.company).

The root page is a concise introduction to the company. The complete founder thesis is published as a whitepaper at `/thesis/`.

Since December 2026 the site uses the same visual system as crealo.tech and wit.bio (see `DESIGN.md`): bordeaux palette, white page on a 48px hairline grid, self-hosted Geist and Geist Mono, mono uppercase eyebrows, split-word headline reveals, magnetic glow CTAs and numbered feature rows. Light is the default theme; dark is opt-in through the nav toggle (`html[data-theme]`, persisted in `localStorage`).

## Development

```bash
npm install
npm run dev
```

- `public/index.html`: landing page
- `public/thesis/index.html`: whitepaper
- `public/taic.css`: the design system and every component
- `public/site.js`: motion layer (theme, split words, IntersectionObserver reveals, counters, magnetic CTAs, grid shimmer). No animation libraries.

## Verification

```bash
npm run verify
```

Static contract tests, the `dist/` build, and Playwright + Axe checks in light and dark.

## Deployment

Cloudflare Workers Static Assets, worker `autonomousai-company` (custom domains `autonomousai.company` and `www.autonomousai.company`, see `wrangler.jsonc`):

```bash
npm run build
npx wrangler deploy
```
