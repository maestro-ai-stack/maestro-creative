# maestro-creative — Project Instructions

## Project
**Purpose**: Unified creative toolkit for Maestro AI. All creative output — handbooks, posters, slides, documents, brand assets — from one CLI.
**Name**: maestro-creative (创意大师)
**Location**: ~/maestro/projects/maestro-creative/

## Architecture
- **CLI**: `cli/creative.js` — unified entry point, routes `creative <format> <cmd>`
- **Core**: `core/` — shared design tokens, themes, primitives, QA, rendering
- **Formats**: `formats/{handbook,poster,slides,document,brand}/` — format-specific adapters
- **Primitives**: `primitives/` — reusable visual building blocks (.njk + .css)
- **Themes**: `themes/` — 6 design themes (CSS variable blocks in .md files)
- **Generators**: `generators/` — Python asset generators (map, illustration, diagram, brand)
- **Reference**: `reference/` — design knowledge base (tokens, paper sizes, use-cases)

## Commands
```bash
node cli/creative.js help
node cli/creative.js handbook init <dir> [options]
node cli/creative.js poster new <dir> [options]
node cli/creative.js slides new <dir> [options]
node cli/creative.js doc new <dir> [options]
node cli/creative.js brand generate <dir> [options]
node cli/creative.js build [--serve]
node cli/creative.js qa
node cli/creative.js pdf [--open]
node cli/creative.js improve
```

## Code Rules
- Zero CLI dependencies (Node 18+ util.parseArgs)
- Scaffolded projects depend on eleventy + puppeteer
- Python generators invoked via child_process.spawn
- All design values via CSS variables, never hardcoded
- Themes override base tokens from reference/design-tokens.md

## Spec
See `~/maestro/travel/docs/superpowers/specs/2026-03-15-maestro-creative-design.md`
