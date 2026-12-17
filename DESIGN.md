# Design System

autonomousai.company shares one visual system with crealo.tech and wit.bio. Copy their tokens and components; do not invent new ones.

## Tokens

- Bordeaux primary `#7A0019`, deep `#5C0A14`, oxblood `#8B0000`, red on dark `#B3122E`, pink text on dark `#E06A7C`
- Ink `#0B0B0B`, ink-2 `#2A2A2A`, grey `#6b6b6b`, grey-mid `#9a9a9a`
- Page: white with the `#F3F3F3` 48px hairline grid. Hairlines `#E2E2E2` / `#ECECEC`. Never a beige or off-white page background.
- Type: Geist + Geist Mono, self-hosted variable woff2
- Layout: `--gutter: clamp(16px,3vw,40px)`, `--sp` (section-y) `clamp(88px,10vw,150px)`, 1440px container
- Easing: `--ease` (.2,.7,.2,1), `--ease-out` (.16,1,.3,1), `--ease-wipe` (.7,0,.2,1), `--spring` (.2,1.6,.3,1)

## Theming

`html[data-theme]`, light by default. Dark is opt-in from the nav toggle and persisted. Bands (`.band-ink`, `.band-red`) recolor their section in either theme.

## Components

- Floating top nav caps (logo with square glyph, links, theme toggle, primary CTA). No left sidebar menu.
- Mono uppercase eyebrows with a rule
- Split-word headlines (blur + rise, 70ms stagger)
- Square-glyph bullets
- Buttons with a fill wipe, magnetic follow and bordeaux glow
- Feature rows: numbered mono index, title, arrow, red wipe on hover
- Cards with hover lift and a hairline highlight
- Ink stats band with counters (only real numbers from the copy)
- Footer with giant shining wordmark

## Motion

CSS transitions plus IntersectionObserver; no animation libraries. Load: hero headline split reveal. Scroll: staggered reveals, mode bars, loop rule draw, counters. Ambient: grid drift, pointer shimmer, grain, loop figure runner. Theme switches cross-fade. `prefers-reduced-motion` shows everything statically.
