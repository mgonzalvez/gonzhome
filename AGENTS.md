# Gonzhome Maintenance Notes

## Stack

Static GitHub Pages site served at the **root** of `gonzhome.us` (no subpath).
Vanilla HTML/CSS/JS, no build step.

## Key files

| File | Role |
|---|---|
| `index.html` | Landing page (intro + apps list + About) |
| `app.js` | Theme toggle + `theme-color` meta sync, year stamp |
| `styles.css` | Gonzhome PnP Design Standard adoption (denim tokens, family header frame) |
| `assets/`, `favicon.svg` | Imagery |
| `.nojekyll` | Required — keeps GitHub Pages from choking on underscore folders |

## Critical rules

1. This site is the hub: the Related Sites dropdown here must match every other
   site in the family.
2. Theme is persisted in the `pnptools-theme`-style key and applied by an inline
   script before CSS loads. Never remove that script.

## Design standard (adopted 2026-12-11)

- GonzHome adopts the Gonzhome PnP Design Standard (portfolio root
  `DESIGN-STANDARD.md`; reference implementation `card_extractor/`) while
  keeping its gateway identity: curated directory, community spaces, and the
  workbench hero illustration.
- Canonical denim-blue token block verbatim (light + dark); the warm
  paper/coral palette, webfonts (DM Sans/Fraunces), tinted tile backgrounds,
  offset shadows, and hover-lift are gone. Dead CSS from earlier design
  iterations (trust-strip, closing band, CSS-art card mockups) was deleted —
  `styles.css` is now a single layer (~1450 lines, was ~2700).
- The hero craft scene keeps its structure but is re-tuned to token colors
  (denim mat, accent tools, dashed accent cut lines). **Every SVG shape
  carries light-theme presentation attributes** — keep them when editing, so a
  stale-CSS load never renders default-black geometry.
- Community icon chips keep platform brand hues; all other surfaces are
  uniform `--surface-solid`.
- No decorative eyebrow kickers: the hero byline eyebrow was removed
  (2026-12-11b). The directory `.section-number` labels stay — they are
  functional navigation for the long directory, the standard's exception.
- Accessibility: skip link → `#main-content`, sticky translucent header
  (blur reserved for it), forced-colors focus fallback, `touch-action:
  manipulation`, safe-area footer, 44px theme toggle, `theme-color` meta
  synced in `app.js`.
- Stylesheet link is versioned (`styles.css?v=YYYYMMDD`) — bump it whenever
  tokens or markup structure change together.

## Registry & provenance rule (portfolio-wide)

Personal project — completely separate from Apple work.

- No npm dependencies today. If any are ever added, commit an `.npmrc` pinning
  `registry=https://registry.npmjs.org` before the first lockfile is generated.
  a private corporate mirror
  is unreachable from GitHub Actions and causes `ENOTFOUND` CI failures.
- Audit before pushing: `../scripts/check-registry.sh` (add `--fix` to normalize).
- No work credentials, internal hostnames, proprietary assets, or confidential
  material in this repo.
