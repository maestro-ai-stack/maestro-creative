---
name: creative-brand-system
description: |
  Orchestrator for the full maestro-creative toolkit. Manages brand identity across all formats, generates logo variants, coordinates multi-format projects. Triggers: 品牌, brand, brand system, 视觉识别, visual identity, 品牌手册, brand guide, logo variants, 统一设计.
  Do NOT use for: single-format tasks → use the specific format skill directly.
  Part of maestro-creative toolkit. CLI: creative brand {command}.
---

# maestro-creative · Brand System (Orchestrator)

**CLI**: `node ~/maestro/projects/maestro-creative/cli/creative.js brand {command}`
**Styles**: 54 art styles via `--style <slug>`. See `_creative-shared/style-system.md`.

## When to Use

- Creating a unified visual identity across multiple formats
- Generating logo variants (50+ sizes) from a source asset
- Coordinating handbook + poster + slides + web in one brand
- Establishing design tokens that flow through all creative outputs
- Brand guidelines documentation

## When NOT to Use

For single-format tasks, go directly to the specific skill:
- Print booklet → `creative-handbook`
- Single-page print → `creative-poster`
- Presentation → `creative-slides`
- Website → `creative-web-landing`
- Generative visuals → `creative-generative-art`
- Data visualization → `creative-infographic`
- Video/GIF → `creative-motion`

## Quick Reference

```bash
CLI=~/maestro/projects/maestro-creative/cli/creative.js

# Generate logo variants from source
node $CLI brand generate ./assets --source logo.png

# Initialize multi-format brand project
node $CLI brand init ./my-brand --style art-nouveau --name "森径" --name-en "SENJING"
```

## The 7 Format Skills

| Skill | Triggers | Output |
|-------|----------|--------|
| `creative-handbook` | 手册, handbook, booklet | Multi-page A4 PDF |
| `creative-poster` | 海报, poster, A3, flyer | Single-page PDF |
| `creative-slides` | 演示, slides, deck, pitch | Self-contained HTML |
| `creative-web-landing` | 着陆页, landing page, 官网 | Vite website |
| `creative-generative-art` | 生成式, generative, p5.js | p5.js canvas |
| `creative-infographic` | 信息图, infographic, 数据可视化 | D3.js data-viz |
| `creative-motion` | 片头, GIF, video, 动画 | MP4/GIF |

## Brand Tokens Flow

```
Art Style (54 options)
  → core/brand-tokens.js
    → brand-tokens.css (unified design system)
      → handbook/  (print tokens: pt, mm, 8pt grid)
      → poster/   (single-page tokens)
      → slides/   (screen tokens: px, rem)
      → web/      (responsive tokens: clamp(), container queries)
      → motion/   (animation tokens: easing, duration)
```

See `_creative-shared/brand-tokens.md` for the token generation API.

## Multi-Format Workflow

1. Choose an art style: `style list`, `style info <slug>`
2. Generate brand tokens: `brand init` with `--style`
3. Create individual format projects, each using the same `--style`
4. brand-tokens.css ensures visual consistency across all formats
5. Run `qa` in each format project to verify consistency

## Shared Infrastructure

| Component | Path | Purpose |
|-----------|------|---------|
| CLI | `cli/creative.js` | Unified entry point for all formats |
| Style Loader | `core/style-loader.js` | Load/query/filter 54 styles |
| Theme Loader | `core/theme-loader.js` | Legacy 6-theme CSS extraction |
| Brand Tokens | `core/brand-tokens.js` | Generate unified CSS from style |
| Renderer | `core/renderer.js` | Shared rendering pipeline |
| QA | `core/qa.js` | Cross-format quality checks |
| Styles | `styles/{era}/{slug}.md` | 54 art style definitions |
| Primitives | `primitives/` | Reusable .njk + .css components |
| Themes | `themes/` | Legacy 6-theme CSS blocks |
| Generators | `generators/` | Python: map, illustration, diagram, brand |

## Skill Hierarchy

```
Impeccable (美学基座)  → ~/.claude/skills/frontend-design/
  ↓ color, spatial, typography, motion, anti-AI-slop
maestro-creative (创意大师) → brand-system orchestrates 7 format skills
  ↓ 54 styles, brand tokens, shared core
Travel-Guide (旅行特化) → ~/.claude/skills/travel-guide/
  ↓ domain-specific travel handbook knowledge
```

## Gotchas

- Do NOT use this skill for single-format tasks. Route to the correct format skill.
- Brand tokens adapt per format (pt for print, rem for screen) — do not manually copy CSS.
- Style consistency: always use the SAME `--style` slug across all formats in a project.
- The `document` (XeLaTeX) format exists in the codebase but has no dedicated skill — use CLI directly.
- Logo generation requires a source PNG — it does not create logos from scratch.
- Anti-slop rules in `_creative-shared/anti-slop.md` apply to ALL formats.
