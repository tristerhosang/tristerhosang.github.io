---
name: portfolio-design
description: Design system and conventions for the Trister Hosang portfolio site (Vite + React + TS). Use when changing any visual aspect of this site — layout, colors, typography, project cards, carousels, nav — to keep it consistent with the source portfolio PDF.
---

# Portfolio Design System

This site recreates Trister Hosang's graphic-design portfolio PDF as a one-page
React site (Vite + React 19 + TypeScript, plain CSS — no Tailwind/component lib).
All styles live in `src/App.css` + `src/index.css`; all content lives in typed
data arrays at the top of `src/App.tsx`.

## Design tokens (already defined as CSS vars in `src/index.css`)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#131926` | Page background — dark navy |
| `--panel` | `#1a2333` | Section banners |
| `--card` | `#1c2637` | Project cards, panels, dropdowns |
| `--border` | `#39465c` | All card/banner borders |
| `--accent` | `#f26522` | THE signature orange — pills, badges, arrows, links |
| `--accent-dark` | `#d9561a` | Accent hover state |
| `--pill` | `#303c55` | Inactive nav pills, highlight chips |
| `--media-bg` | `#d4d9e0` | Light box behind logos/images (PDF look) |
| `--text` / `--text-h` | `#b7c0cf` / `#f2f5fa` | Body / headings |

Fonts (Google Fonts `@import` at top of `index.css`):
- `Bebas Neue` (`--display`) — huge condensed all-caps: `h1`, section-banner `h2`,
  the numbered `.section-num` badge. Always uppercase, `line-height ~0.95`.
- `Oswald` (`--sub`) — project titles, sub-heads, brand name. Uppercase,
  letter-spacing ~1px, weight 500–600.
- Segoe UI/system (`--sans`) — body copy ~14–15px.
- `var(--mono)` — hex codes inside swatches, eyebrow labels, missing-file hints.

## Signature elements — reuse, don't reinvent

1. **Dot-grid background** — set on `body` via `radial-gradient` dots at 26px.
2. **Numbered text nav** — `.nav-pills .pill` are plain uppercase Oswald links
   auto-numbered `01–05` (CSS counter, orange) with an orange underline that
   grows in on hover/`.active`. Scroll-spy (`IntersectionObserver`) sets active
   state. No chip/pill backgrounds. On ≤1080px the nav collapses into a
   `.menu-toggle` hamburger → morphs to orange X → `.nav-pills.open` dropdown
   (rows with hairline dividers + orange number, no chip styling).
3. **Numbered section banner** — `.section-header`: title left, orange square
   badge `.section-num` (the PDF's section numbers 1–5) right. `Section`
   component renders it — pass `num` + `title`.
4. **Project cards** — `.project`, full-width rows (NOT a grid). Structure:
   `.project-head` (`.project-copy` with `h3` → description → `.delivered`,
   plus optional `.desc-img` logo panel ~190px right) → `.highlight-list`
   chips → `.media-strip`.
5. **Media blocks** — `.media-strip` stacks two block types in order:
   - `.media-track` — CSS-column masonry (`columns: 240px 4`) for loose
     `media` items; `.media-frame` gets `aspect-ratio` from each image's
     natural size (portrait stays tall, landscape stays wide, `cover` inside).
     `Media` items accept `bg` for a custom frame background colour (PDF uses
     brand colours behind logos: All Fours `#0e1a2b`, WebWorks `#ffc415` /
     white, BarginBuddy `#f9a41c` / `#d3cfc8`).
   - `.media-row` — full-width flex row of `.tile`s mimicking the PDF's
     composite panels (height via `min(Npx, 38vw)`, or `height:0` → `.auto`
     where tiles use `aspect` e.g. 16/9 YouTube iframes). A `Tile` is:
     `img`/`video`/`yt` content (`fit: cover` fills, default contain),
     `bg` colour or `bgImg` backdrop, optional `layers` — absolutely
     positioned `%`-based overlay images (`{src,x,y,w,z}`) with drop-shadow,
     used to composite cards/packaging on backgrounds like the PDF spreads.
   - `.swatch` palette blocks render INSIDE the masonry after the items —
     aspect 5/2 blocks with the hex code at the bottom (auto contrast via
     `inkOn`), matching the PDF where palettes are part of each collage.
   - Missing files → `.missing`/`missing-hint` placeholder with the path —
     keep this behavior.
6. **Row captions/notes** — `row.caption` (centered label under a row, e.g.
   "Backlit Poster Design") and `row.note` (muted helper text).

## Content model

Every project is a `Project` in a section array (`BRANDING`, `PRINT_DIGITAL`,
`SOCIAL`, `THREE_D`, `ART`): `title`, `description`, `delivered?`,
`headImage?` (logo beside the description), `highlights?[]`, `colors?[]` (hex,
rendered as masonry swatches), `media?[]` — either loose items
`{src, caption?, type?:'image'|'video'|'yt', bg?, poster?}` or rows
`{type:'row', tiles: Tile[], caption?, height?, note?}`. Adding a project =
appending one object. `yt` takes a YouTube video id (first external embeds).
Media paths point into `public/assets/<category>/<slug>/<file>` — serve as
`/assets/...`. Filenames contain spaces — URL-encode not needed, keep literal.

## Rules

- Dark theme only — `color-scheme: dark`; do not reintroduce a light variant.
- One accent: orange `#f26522`. Never introduce a second accent colour.
- Full-width stacked project rows; never a 2-column card grid.
- Border-radius scale: 8px chips/swatches, 12px strips/badges, 16px cards/banners.
- Keep copy from the PDF verbatim unless the user asks for a rewrite; fix only
  obvious OCR artifacts (e.g. "ADVERTISMENTS" → "Advertisements").
- No new dependencies — plain CSS + React. Prefer `rem`-free px matching the
  existing scale; keep media queries at the 900px and 640px breakpoints.
- Verify with `npm run build` (tsc + vite). Deploy = push to `main`
  (GitHub Action publishes `dist/` to `gh-pages`).
