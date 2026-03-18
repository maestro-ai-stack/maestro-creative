---
name: creative-handbook
description: |
  Multi-page print handbook/booklet generation (A4, saddle stitch, PDF). Triggers: 手册, handbook, print booklet, A4 book, 印刷手册, travel guide, 旅行手册.
  Do NOT use for: single-page print → creative-poster, screen presentations → creative-slides.
  Part of maestro-creative toolkit. CLI: creative handbook {command}.
---

# maestro-creative · Handbook

**CLI**: `node ~/maestro/projects/maestro-creative/cli/creative.js handbook {command}`
**Styles**: 6 legacy themes OR 54 art styles via `--style <slug>`. See `_creative-shared/style-system.md`.

## When to Use

- Multi-page printed booklet (4–48 pages, A4, saddle-stitch binding)
- Travel guides, product catalogs, science handbooks, food guides, outdoor manuals
- Bilingual CJK+Latin content with editorial magazine quality
- PDF output via Puppeteer + pagedjs-cli

## When NOT to Use

- Single-page poster or flyer → `creative-poster`
- Screen-only presentation → `creative-slides`
- Data-heavy visualization → `creative-infographic`
- Web-first landing page → `creative-web-landing`

## Quick Reference

```bash
CLI=~/maestro/projects/maestro-creative/cli/creative.js

# Initialize a new handbook project
node $CLI handbook init ./guide --use-case travel --theme editorial-classic \
  --title-zh "云南慢游" --chapters "kunming,dali,tengchong" --wireframe

# Build and preview
node $CLI build --serve

# Export to PDF
node $CLI pdf --open

# Run QA checks
node $CLI qa --profile magazine
```

## Key Options

| Option | Values | Default |
|--------|--------|---------|
| `--use-case` | travel, science, food, product, outdoor | travel |
| `--theme` | editorial-classic, science-clean, natural-luxe, vivid-pop, avant-garde, monochrome-minimal | editorial-classic |
| `--style` | Any of 54 art style slugs (overrides --theme) | — |
| `--chapters` | Comma-separated chapter slugs | — |
| `--wireframe` | Generate placeholder SVGs | false |
| `--title-zh` | Chinese title | — |
| `--title-en` | English title | — |

## Workflow

1. `handbook init` scaffolds: Eleventy config, YAML data files, page templates, CSS
2. Edit YAML in `src/_data/cities/` (one file per chapter)
3. Add images to `src/assets/images/{city}/`
4. `build --serve` for live preview at localhost
5. `qa` checks overflow, contrast, bilingual completeness
6. `pdf` exports via Puppeteer → pagedjs-cli

## Page Primitives (7)

| Primitive | Purpose |
|-----------|---------|
| hero-page | Full-bleed image + title overlay |
| intro-page | City overview, stats sidebar, map |
| card-grid | 3–6 cards (spots, food, activities) |
| deep-block | Long-form essay with pull quotes |
| feature-spread | Thematic two-page spread |
| reference-page | Practical info, contacts, packing list |
| cover | Front/back cover with bleed |

## Chapter Structure (Travel use-case)

5 pages per chapter/city: Hero → Intro → Spots → Food → History.
Extra pages: feature spreads, practical info, itinerary summary.

## Composability

- Feed handbook pages into `creative-motion from-slides` for video walkthrough
- Extract single pages as poster with `creative-poster`
- Brand tokens shared via `core/brand-tokens.js`

## Gotchas

- Print overflow is invisible — content that overflows is LOST. Run `qa` before every PDF export.
- Use 8pt grid (not 4pt) for print spacing. 4pt only for fine card padding.
- Puppeteer needs 5s font-loading wait for CJK fonts. Do not reduce.
- `--wireframe` generates placeholder SVGs — replace before final PDF.
- Page count must be divisible by 4 for saddle-stitch binding.
- Design tokens: use `pt` and `mm` for print, never `rem` or `px`.
