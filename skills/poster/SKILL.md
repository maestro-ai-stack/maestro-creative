---
name: creative-poster
description: |
  Single-page print poster/flyer generation (A3/A4/custom, PDF). Triggers: 海报, poster, A3, single page print, 传单, flyer, 单页.
  Do NOT use for: multi-page booklet → creative-handbook, screen slides → creative-slides.
  Part of maestro-creative toolkit. CLI: creative poster {command}.
---

# maestro-creative · Poster

**CLI**: `node ~/maestro/projects/maestro-creative/cli/creative.js poster {command}`
**Styles**: 6 legacy themes OR 54 art styles via `--style <slug>`. See `_creative-shared/style-system.md`.

## When to Use

- Single-page printed output (poster, flyer, announcement, menu)
- Sizes: A3 (297x420mm), A4 (210x297mm), A5, Letter, or custom WxH mm
- Map-to-poster conversion from SVG/GADM data
- High-impact visual with minimal text

## When NOT to Use

- Multi-page booklet → `creative-handbook`
- Data-heavy visualization → `creative-infographic`
- Animated/video output → `creative-motion`

## Quick Reference

```bash
CLI=~/maestro/projects/maestro-creative/cli/creative.js

node $CLI poster new ./poster --size A3 --theme vivid-pop --title-zh "海报标题"
node $CLI poster new ./flyer --size A4 --style art-deco --title-zh "活动"

# Map poster (from SVG shapefile)
node $CLI poster map ./map-poster --source region.svg --style ink-wash

# Build and export
node $CLI build --serve
node $CLI pdf --open
```

## Key Options

| Option | Values | Default |
|--------|--------|---------|
| `--size` | A3, A4, A5, Letter, WxH (mm) | A3 |
| `--theme` | 6 legacy themes | vivid-pop |
| `--style` | Any of 54 art style slugs | — |
| `--title-zh` | Chinese title | — |
| `--title-en` | English title | — |

## Workflow

1. `poster new` scaffolds single-page HTML + CSS
2. Edit content directly in the HTML template
3. `build --serve` for live preview
4. `pdf` exports at correct paper size

## Composability

- Convert poster to animated video: `creative motion from-poster --dist ./dist`
- Extract design tokens for use in handbook or slides
- Combine multiple posters into a handbook spread

## Gotchas

- Single page — ALL content must fit. No overflow, no scrolling.
- Bleed: add 3mm on all sides for professional print.
- For text-heavy content, switch to handbook format instead.
- Map subcommand requires SVG input from GADM shapefiles or similar.
