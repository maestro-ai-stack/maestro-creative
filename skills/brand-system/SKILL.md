---
name: creative-brand-system
description: |
  Orchestrator for the full maestro-creative toolkit. Manages brand identity across all formats, generates logo variants, coordinates multi-format projects. Triggers: 品牌, brand, brand system, 视觉识别, visual identity, 品牌手册, brand guide, logo variants, 统一设计.
  Do NOT use for: single-format tasks → use the specific format skill directly.
  Part of maestro-creative toolkit. CLI: creative brand {command}.
---

# maestro-creative · Brand System (Orchestrator)

**CLI**: `node ./cli/creative.js brand {command}`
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
CLI=./cli/creative.js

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
Impeccable (美学基座)  → frontend-design skill
  ↓ color, spatial, typography, motion, anti-AI-slop
maestro-creative (创意大师) → brand-system orchestrates 7 format skills
  ↓ 54 styles, brand tokens, shared core
Travel-Guide (旅行特化) → travel-guide skill
  ↓ domain-specific travel handbook knowledge
```

## Brand Discovery Questions (MANDATORY)

Before generating ANY brand deliverables, ask the user these questions to capture their vision. Use AskUserQuestion. Skip questions already answered in the conversation. Group into rounds — don't ask all at once.

### Round 1: Identity Core
1. **品牌名称** — Chinese name + English name + any subtitle/tagline ideas?
2. **核心理念** — What is the brand about in ONE sentence? What problem does it solve or what emotion does it evoke?
3. **目标受众** — Who is this for? Age, profession, cultural background, aesthetic preferences?
4. **情感基调** — What 3 adjectives describe how the brand should FEEL? (e.g., 宏大而忧伤, futuristic yet warm, minimal but bold)
5. **参考灵感** — Any existing brands, films, music, art, or websites that capture the desired feeling?

### Round 2: Visual Direction
6. **色彩倾向** — Dark or light? Warm or cool? Any colors that MUST or MUST NOT appear?
7. **风格偏好** — Browse `creative style list` — any era/tag resonates? Or describe: geometric vs organic, dense vs sparse, traditional vs futuristic?
8. **字体气质** — Serif (classic, literary) or sans-serif (modern, clean)? Display font personality?
9. **视觉密度** — Minimalist (大量留白) or information-rich (杂志风)?
10. **禁区** — Any aesthetic they explicitly dislike? (e.g., "不要太科技感", "不要可爱")

### Round 3: Deliverables Scope
11. **输出清单** — Which formats needed? (Dashboard, web, slides, poster, business card, music, video, generative art, infographic, brand guidelines, social media kit, stationery?)
12. **内容语言** — Chinese-primary? English-primary? Bilingual 50/50?
13. **使用场景** — Digital only? Print? Both? What print specs (A4/A3/custom)?
14. **特殊需求** — Any unique requirements? (e.g., "need to work as screen saver", "poster for exhibition", "pitch deck for investor")

### Round 4: Content & Narrative
15. **品牌故事** — Any narrative or story arc? What journey does the audience go through?
16. **核心数据** — Any key numbers, facts, or data points to feature? (important for infographic/poster)
17. **视觉素材** — Any existing logos, photos, illustrations to incorporate?
18. **音乐方向** — If music is needed: instrumental only or vocal? What mood? Any reference tracks?

### How to Use Answers
- Map adjectives to `creative style recommend "<adjectives>"` for style suggestions
- Map color preferences to token overrides
- Map visual density to layout presets (minimal vs magazine vs data-dense)
- Map reference brands to our closest art styles
- Use the answers to select from `reference/*-advanced.md` techniques

## Gotchas

- Do NOT use this skill for single-format tasks. Route to the correct format skill.
- Brand tokens adapt per format (pt for print, rem for screen) — do not manually copy CSS.
- Style consistency: always use the SAME `--style` slug across all formats in a project.
- The `document` (XeLaTeX) format exists in the codebase but has no dedicated skill — use CLI directly.
- Logo generation requires a source PNG — it does not create logos from scratch.
- Anti-slop rules in `_creative-shared/anti-slop.md` apply to ALL formats.
