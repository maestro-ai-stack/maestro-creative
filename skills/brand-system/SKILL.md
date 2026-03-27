---
name: creative-brand-system
description: |
  Orchestrator for the full maestro-creative toolkit. Manages brand identity across all formats, generates logo variants, coordinates multi-format projects. Triggers: 品牌, brand, brand system, 视觉识别, visual identity, 品牌手册, brand guide, logo variants, 统一设计.
  Do NOT use for: single-format tasks → use the specific format skill directly.
  Part of maestro-creative toolkit. CLI: creative brand {command}.
---

# maestro-creative · Brand System (Orchestrator)

**CLI**: `bun cli/creative.ts brand {command}`
**Styles**: 54 art styles via `--style <slug>`. See `_creative-shared/style-system.md`.

---

## Design Philosophy

A brand is a SYSTEM, not a collection of individual assets. The orchestrator's
job is to guarantee that every format — handbook, poster, slides, web, motion —
speaks the same visual language without looking like copies of each other.

Five principles govern every decision this skill makes:

1. **Style drives everything.** One art-style slug generates a coherent visual
   language across 10+ formats. The slug is the seed; the system is the tree.

2. **Discovery before generation.** NEVER create without understanding the
   brand vision. The 18-question discovery protocol exists because bad inputs
   produce beautiful garbage.

3. **Brand tokens as single source of truth.** All formats read from the same
   CSS variables emitted by `core/brand-tokens.js`. No format invents its own
   colors, type scale, or spacing. Tokens adapt units per medium (pt for print,
   rem for screen, frames for motion) but the VALUES are shared.

4. **Cross-format consistency test.** Can you remove the logo and still
   recognize the brand? If yes, the system works. If no, the tokens are
   decoration, not identity.

5. **Formats diverge in layout, converge in DNA.** A poster is not a squished
   web page. Each format exploits its medium's strengths — but the color
   temperature, typographic voice, decorative intensity, and texture depth
   remain constant.

---

## 6 Creative Direction Decisions

Before generating ANY material, make six binding decisions. These propagate
to EVERY format. Write them down as comments in the first generated file.

| # | Decision | Question | Examples by style |
|---|----------|----------|-------------------|
| 1 | **Visual density** | How much decoration fills the space? | Egyptian = dense (horror vacui), Minimalism = near-empty, Islamic = dense geometric |
| 2 | **Color temperature** | Warm / cool / neutral? | Egyptian = warm gold, Cyberpunk = cool neon, Bauhaus = neutral primary, Ink Wash = cool gray |
| 3 | **Typography scale** | How oversized is the hero text? | Brutalism = 12vw+, Swiss International = 6vw, Song Minimal = 4vw, Art Deco = 10vw |
| 4 | **Decorative intensity** | How many SVG ornaments? | Art Nouveau = many (whiplash curves), Swiss = zero, Gothic = moderate (tracery) |
| 5 | **Animation style** | What moves, and how? | Cyberpunk = glitch/scanline, Ink Wash = nothing, Vaporwave = slow float, Bauhaus = precise slide |
| 6 | **Texture depth** | How tactile does the surface feel? | Gothic = very (stone grain), Bento = flat, Wabi-sabi = paper grain, Rococo = silk sheen |

A Gothic brand suite must feel Gothic in the poster AND the business card AND
the social cards. If any format breaks character, the system has failed.

---

## Design-First Workflow

Six phases. Never skip a phase. Never start generating in Phase 1.

### Phase 1: DISCOVER — Capture the brand vision

Run the Brand Discovery Questions (below). Use AskUserQuestion. Group into
rounds — never dump all 18 at once. Skip questions already answered.

**Exit gate**: You can articulate the brand in one sentence + three adjectives.

### Phase 2: STYLE — Select the art style

```bash
creative style recommend "<adjectives from Phase 1>"
creative style info <slug>        # read Design DNA, anti-slop, distinction
```

Read the full style definition. Read the Distinction section — know the
neighboring styles and how this one differs. Read `_creative-shared/anti-slop.md`.

**Exit gate**: You know what this style MUST and MUST NOT look like.

### Phase 3: DECIDE — Make the 6 creative direction decisions

Fill in the table above with specific values for this brand × style combination.
Write them as structured comments. These are BINDING for all formats.

**Exit gate**: All 6 decisions documented. Each traces to the style's Design DNA.

### Phase 4: TOKEN — Generate brand tokens

```bash
creative brand-tokens <slug> --name "品牌名" --name-en "BRAND NAME"
```

This emits `brand-tokens.css` — the single source of truth consumed by every
format skill. Inspect it. Override any token that contradicts your 6 decisions.

**Exit gate**: `brand-tokens.css` exists and reflects your decisions.

### Phase 5: GENERATE — Create materials in generation order

See Generation Order below. Earlier materials establish visual precedent that
later materials inherit. Do not parallelize — each format informs the next.

**Exit gate**: All requested formats exist and compile/render.

### Phase 6: QA — Cross-format consistency check

```bash
creative qa <dir>                 # automated checks
```

Then manual visual check: open all formats side by side. Apply the logo-removal
test. If any format breaks character, fix it before shipping.

**Exit gate**: QA passes. All formats recognizably belong to the same brand.

---

## Generation Order

Earlier materials establish decisions that later ones inherit. Respect the
sequence — do not jump to slides before the brand guide exists.

| Order | Format | Why this position |
|-------|--------|-------------------|
| 1 | **Brand Identity Guide** | Establishes the system. Color swatches, type specimens, do's/don'ts. This IS the law. |
| 2 | **Web Landing Page** | Tests the system at screen scale. Scroll, interaction, responsive. |
| 3 | **Poster** | Tests the system at print scale. Maximum visual impact, minimum text. |
| 4 | **Presentation Slides** | Tests the system at presentation scale. Constrained viewport, keyboard nav. |
| 5 | **Remaining formats** | Social cards, business card, packaging, motion — inherit all prior decisions. |

Each format skill reads `brand-tokens.css` and the style definition independently.
Pass `--style <slug>` to every `creative <format> generate` call.

---

## Brand Discovery Questions (MANDATORY)

Before generating ANY brand deliverables, ask the user these questions to
capture their vision. Use AskUserQuestion. Skip questions already answered
in the conversation. Group into rounds — don't ask all at once.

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
- Map adjectives → `creative style recommend "<adjectives>"` for style suggestions
- Map color preferences → token overrides in `brand-tokens.css`
- Map visual density → layout presets (minimal vs magazine vs data-dense)
- Map reference brands → our closest art styles via `creative style info`
- Use answers to select from `reference/*-advanced.md` techniques

---

## Required Reading

Before generating for any brand, load these files in order:

| Priority | File | What you extract |
|----------|------|------------------|
| 1 | `styles/{era}/{slug}.md` | Design DNA (5 principles), Color Palette (7 tokens), Font Stack, Anti-slop rules, Distinction |
| 2 | `_creative-shared/anti-slop.md` | Universal quality gates — violations = reject |
| 3 | `_creative-shared/brand-tokens.md` | Token generation API, override syntax |
| 4 | `knowledge/techniques/svg-filters.md` | Available SVG filter effects for texture |
| 5 | `knowledge/techniques/svg-elements.md` | Decorative SVG components by style |
| 6 | `knowledge/workflows/brand-suite-workflow.md` | Full material specs (sections, dimensions, print rules) |
| 7 | The format-specific SKILL.md | Before generating each format, read its skill |

---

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

---

## Brand Tokens Flow

```
Art Style (54 options)
  → core/brand-tokens.js
    → brand-tokens.css (single source of truth)
      → handbook/  (print tokens: pt, mm, 8pt grid)
      → poster/   (single-page tokens: mm, bleed marks)
      → slides/   (screen tokens: px, rem, vw/vh)
      → web/      (responsive tokens: clamp(), container queries)
      → motion/   (animation tokens: easing, duration, keyframes)
```

---

## Skill Hierarchy

```
Impeccable (美学基座)  → frontend-design skill
  ↓ color, spatial, typography, motion, anti-AI-slop
maestro-creative (创意大师) → brand-system orchestrates 7 format skills
  ↓ 54 styles, brand tokens, shared core
Travel-Guide (旅行特化) → travel-guide skill
  ↓ domain-specific travel handbook knowledge
```

---

## Gotchas

1. **Single-format routing.** Do NOT use this skill for single-format tasks.
   Route to the correct format skill directly. This skill is the orchestrator.

2. **Token adaptation.** Brand tokens adapt per format (pt for print, rem for
   screen). Do NOT manually copy CSS between formats — let the token system
   handle unit conversion.

3. **Style slug consistency.** Always use the SAME `--style` slug across all
   formats in a project. Mixing slugs produces visual schizophrenia.

4. **Discovery is not optional.** Skipping the 18-question protocol produces
   "beautiful garbage" — technically competent but strategically wrong output.

5. **Generation order matters.** The brand guide establishes the law. If you
   generate a poster first, you will retroactively contradict it when the guide
   is created later. Follow the sequence.

6. **Anti-slop is law.** Every style has anti-slop rules in its `.md` file.
   Plus `_creative-shared/anti-slop.md` has universal rules. A single violation
   means the output is rejected. Check BEFORE declaring done.

7. **Logo generation requires a source.** `brand generate` creates size variants
   from a source PNG — it does not create logos from scratch. For logo creation,
   use `creative-logo` skill.

8. **The `document` format** (XeLaTeX) exists in the codebase but has no
   dedicated skill — use CLI directly.

9. **Cross-format QA is manual.** `creative qa` catches structural issues
   (missing tokens, broken fonts, anti-slop violations). But the logo-removal
   test — "can you recognize the brand without the logo?" — requires human eyes.

10. **Neighboring style confusion.** Read the Distinction section of your chosen
    style. If your Egyptian output could pass for Greek, you have failed. Each
    style has neighbors — know the boundaries.

---

## CLI Quick Reference

```bash
CLI="bun cli/creative.ts"

# Discovery & style selection
$CLI style list                          # browse 54 styles
$CLI style list --era modern             # filter by era
$CLI style recommend "warm bold organic" # AI-matched suggestions
$CLI style info art-nouveau              # full style definition

# Brand initialization
$CLI brand init ./my-brand --style art-nouveau --name "森径" --name-en "SENJING"
$CLI brand-tokens art-nouveau --name "森径" --name-en "SENJING"

# Logo variants from source
$CLI brand generate ./assets --source logo.png

# Inspiration board
$CLI inspire --style art-nouveau         # curated visual references

# Per-format generation (after brand init)
$CLI handbook generate ./my-brand/handbook --style art-nouveau
$CLI poster generate ./my-brand/poster --style art-nouveau
$CLI slides generate ./my-brand/slides --style art-nouveau
$CLI web generate ./my-brand/web --style art-nouveau

# Quality assurance
$CLI qa ./my-brand                       # cross-format consistency
$CLI qa ./my-brand/poster                # single-format check
```

---

## Helper Scripts

| Script | Purpose | Delegates to |
|--------|---------|--------------|
| `scripts/inspire.ts` | Visual inspiration for a style | `creative inspire --style <slug>` |
| `scripts/scaffold.ts` | Initialize brand project directory | `creative brand init <dir> [flags]` |
| `scripts/qa.ts` | Run cross-format quality assurance | `creative qa <dir>` |
