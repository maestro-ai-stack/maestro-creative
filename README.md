<p align="center"><img src=".github/maestro-logo.png" alt="Maestro" width="120" /></p>
<h1 align="center">maestro-creative</h1>
<p align="center"><strong>创意大师 — Unified creative toolkit for AI agents and designers. Handbooks, posters, slides, documents, and brand assets from one CLI.</strong></p>
<p align="center"><a href="https://maestro.onl"><img src="https://img.shields.io/badge/maestro.onl-website-blue" alt="maestro.onl" /></a></p>

---

## Quick Start

```bash
# Handbook — multi-page A4 print handbook
creative handbook init ./my-guide --use-case travel --theme editorial-classic \
  --title-zh "旅行手册" --chapters "tokyo,kyoto" --wireframe
cd ./my-guide && npm install && npx @11ty/eleventy --serve

# Poster — single-page A4/A3 poster
creative poster new ./event --size A3 --theme vivid-pop --title-zh "音乐节"

# Slides — HTML presentation
creative slides new ./pitch --preset bold-signal --title "Q4 Review"

# Document — XeLaTeX business document
creative doc new ./proposal --template proposal --title "Data Services"

# Brand — logo variant generation
creative brand generate ./assets --source logo.png --variants all
```

## Shared Commands

Run from any creative project directory:

```bash
creative build [--serve]     # Build project (Eleventy)
creative qa                  # Overflow + density QA checks
creative pdf [--open]        # Export PDF via Puppeteer
creative improve             # AI-native fix suggestions → markdown report
```

## Formats

| Format | Output | Engine | Theme Support |
|--------|--------|--------|---------------|
| **handbook** | A4 multi-page PDF (saddle stitch) | Eleventy + Puppeteer | 6 themes |
| **poster** | A3/A4/custom single-page PDF | Eleventy + Puppeteer | 6 themes |
| **slides** | Self-contained HTML | Vanilla JS | 12 presets |
| **document** | XeLaTeX PDF | xelatex + Makefile | Company templates |
| **brand** | PNG variants (50+ sizes) | Python + Pillow | Source logo |

## Design System

- **6 Themes**: Editorial Classic, Science Clean, Natural Luxe, Vivid Pop, Avant-Garde, Monochrome Minimal
- **7+ Page Primitives**: Hero, Intro, Card Grid, Deep Block, Feature Spread, Reference, Cover, Poster Hero
- **Design Tokens**: CSS variables for color, spacing, typography (8pt grid for print)
- **CJK + Latin**: Bilingual support with proper type hierarchy
- **QA Tools**: Overflow detection, density analysis, AI-native improvement suggestions

## For AI Agents

maestro-creative works as a Claude Code skill. The unified CLI auto-detects project format and runs the appropriate toolchain.

```bash
# Claude Code integration
# Register as a Claude Code skill by symlinking skills/ into your ~/.claude/skills/
```

## Architecture

```
maestro-creative/
├── cli/           # Unified CLI entry point
├── core/          # Shared: tokens, themes, QA, rendering
├── formats/       # Format adapters: handbook, poster, slides, document, brand
├── primitives/    # Reusable visual building blocks (.njk + .css)
├── themes/        # 6 design themes (CSS variable blocks)
├── generators/    # Python asset generators (map, illustration, diagram, brand)
└── reference/     # Design knowledge base
```

## Requirements

- Node.js >= 18
- Python 3.11+ (for generators)
- xelatex (for document format)
- Puppeteer (installed per-project for PDF export)

## License

MIT — Maestro AI Pte. Ltd.

<p align="center">Built by <a href="https://maestro.onl">Maestro</a> — Singapore AI product studio.</p>
