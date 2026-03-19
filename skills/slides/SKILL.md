---
name: creative-slides
description: |
  Self-contained HTML presentation/deck generation (12 presets). Triggers: 演示, slides, deck, pitch, presentation, 幻灯片, PPT.
  Do NOT use for: print booklet → creative-handbook, single print page → creative-poster.
  Part of maestro-creative toolkit. CLI: creative slides {command}.
---

# maestro-creative · Slides

**CLI**: `node ./cli/creative.js slides {command}`
**Styles**: 12 slide presets + 54 art styles via `--style <slug>`. See `_creative-shared/style-system.md`.

## When to Use

- Screen presentations (pitch decks, lectures, meetup talks)
- Self-contained HTML — no PowerPoint/Keynote dependency
- Keyboard navigation, transitions, speaker notes
- Export to PDF or convert to video via motion format

## When NOT to Use

- Printed material → `creative-handbook` or `creative-poster`
- Long-form documents → handbook or doc format
- Data dashboards → `creative-infographic`

## Quick Reference

```bash
CLI=./cli/creative.js

node $CLI slides new ./deck --preset bold-signal --title "Quarterly Review"
node $CLI slides new ./pitch --preset swiss-modern --title-zh "融资路演"
node $CLI build --serve
node $CLI pdf --open
```

## 12 Presets

**Dark**: Bold Signal, Electric Studio, Creative Voltage, Dark Botanical
**Light**: Notebook Tabs, Pastel Geometry, Split Pastel, Vintage Editorial
**Specialty**: Neon Cyber, Terminal Green, Swiss Modern, Paper & Ink

Each preset defines: color scheme, font pairing, animation easing, slide transitions.

## Key Options

| Option | Values | Default |
|--------|--------|---------|
| `--preset` | 12 preset slugs (bold-signal, swiss-modern, etc.) | bold-signal |
| `--style` | Any of 54 art style slugs (overrides preset) | — |
| `--title` | Presentation title | — |
| `--title-zh` | Chinese title | — |

## Workflow

1. `slides new` scaffolds: HTML structure, CSS theme, slide sections
2. Edit slide content in HTML sections
3. `build --serve` for live preview with keyboard navigation
4. `pdf` for static export

## Composability

- Convert deck to video: `creative motion from-slides --dist ./dist --output talk.mp4`
- Share design tokens with poster or handbook via brand-tokens
- Embed generative art sketches as slide backgrounds

## Engines

| Engine | Stack | Best For |
|--------|-------|----------|
| `html` | Single HTML file (current default) | Self-contained, no build step, universal |
| `slidev` | Vue + Markdown | Dev talks, code-heavy presentations, live coding |
| `motion-canvas` | TypeScript | Programmatic animations, math visualizations |

## Export

```bash
node $CLI slides export --format pdf     # Static PDF (default)
node $CLI slides export --format mp4     # Video via Puppeteer + ffmpeg
node $CLI slides export --format pptx    # PowerPoint (lossy conversion)
```

## Gotchas

- Slides are 16:9 aspect ratio. Do not mix with 4:3 content.
- Keep text minimal — max 6 bullet points per slide, max 8 words per bullet.
- Animation easing varies by preset feeling (dramatic, techy, playful, professional).
- Self-contained means fonts are loaded via Google Fonts CDN — needs internet on first load.
- Slidev requires Node 18+, installs ~200MB deps on first run.
- Motion Canvas needs TypeScript — plain JS is not supported.
- PPTX export is lossy — custom CSS, animations, and fonts degrade. Prefer PDF.
