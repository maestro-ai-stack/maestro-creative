---
name: creative-handbook
description: |
  Multi-page print handbook/booklet generation (A4, saddle stitch, PDF). Triggers: 手册, handbook, print booklet, A4 book, 印刷手册, travel guide, 旅行手册.
  Do NOT use for: single-page print → creative-poster, screen presentations → creative-slides.
  Part of maestro-creative toolkit. CLI: creative handbook {command}.
---

# Handbook — Design Intelligence

> Design foundation: [Impeccable](~/.claude/skills/frontend-design/SKILL.md) aesthetic system.
> Style system: 54 art styles via [style-system.md](../_creative-shared/style-system.md).
> **Parent skill**: [`handbook`](~/maestro/maestro-skills/skills/handbook/SKILL.md) — 485 lines of deep design intelligence. **READ IT FIRST.**

## Design Philosophy

A handbook is **sequential reading** — designed for page turns, not glances.

1. **Each page is a composition, each spread is a canvas** — The reader sees two pages at once. Left and right must balance visually.
2. **Layout-first, content-second** — Decide page primitives and density before writing content. Content that doesn't fit should be cut, not crammed.
3. **The parent skill is the source of truth** — This skill adds style system connection and CLI scaffolding. The deep intelligence (7 primitives, 6 themes, 5 use-cases, CJK rules, overflow prevention) lives in the parent. ALWAYS read it first.
4. **Print is unforgiving** — Overflow = lost content. Bleed errors = white edges. Font failures = fallback rendering.

## Parent Skill Contents

| Component | Content |
|-----------|---------|
| **7 Page Primitives** | hero-page, intro-page, card-grid, deep-block, feature-spread, reference-page, cover |
| **6 Themes** | editorial-classic, science-clean, natural-luxe, vivid-pop, avant-garde, monochrome-minimal |
| **5 Use-Cases** | travel, science, food, product, outdoor — with YAML schemas |
| **CJK Typography** | 5 bilingual rules: size ratio, color contrast, alignment, adjacency, font pairing |
| **Overflow Prevention** | 4-tier: prevent → elastic → truncate → expand |
| **Density Targets** | Magazine: 50-60% image, 25-35% text, 10-20% whitespace |

**Do NOT duplicate.** Read the parent, then return here for the knowledge pipeline.

## What This Skill Adds

1. **Style → Theme mapping** — How 54 art styles override the 6 legacy themes
2. **Knowledge pipeline** — Which files to read and when
3. **CLI scaffolding** — `creative handbook init` with `--style`
4. **Cross-format integration** — Handbook tokens connecting to other formats

## Design-First Workflow

### Phase 1: INSPIRE
```bash
bun scripts/inspire.ts --style <slug>
```
**Read in order:**
1. `~/maestro/maestro-skills/skills/handbook/SKILL.md` — Parent skill
2. `_creative-shared/anti-slop.md` — Universal quality gates
3. `styles/{era}/{slug}.md` — Design DNA + palette
4. `knowledge/workflows/style-to-format-matrix.md` — Handbook column

### Phase 2: DESIGN
1. **Use-case** — travel / science / food / product / outdoor
2. **Theme or style** — Legacy theme (6) OR art style slug (54, overrides theme)
3. **Page sequence** — Which primitives per chapter, how many chapters
4. **Content density** — Magazine (image-heavy) vs reference (text-heavy)
5. **Language split** — Chinese-primary? English-primary? 50/50?

### Phase 3: BUILD
```bash
bun scripts/scaffold.ts ./guide --use-case travel --style editorial-classic \
  --title-zh "云南慢游" --chapters "kunming,dali,tengchong"
```
After scaffolding: edit YAML in `src/_data/cities/`, add images, `build --serve`.

### Phase 4: QA
```bash
bun scripts/qa.ts ./guide
```
- [ ] No overflow (scrollHeight ≤ clientHeight on every `.page`)
- [ ] Page count ÷ 4 (saddle-stitch)
- [ ] Every `zh` block has matching `en`
- [ ] Fonts rendered (not fallback — check after 5s delay)

## Required Reading

| When | File | Extract |
|------|------|---------|
| **Always (first)** | `~/maestro/maestro-skills/skills/handbook/SKILL.md` | Primitives, themes, overflow, CJK |
| Always | `_creative-shared/anti-slop.md` | All rules |
| Style specified | `styles/{era}/{slug}.md` | Design DNA, palette |
| Style specified | `knowledge/workflows/style-to-format-matrix.md` | Handbook column |
| Typography | `knowledge/principles/typography.md` | Type scale, CJK body |
| Grid | `knowledge/principles/grid-systems.md` | A4 grids, bleed, columns |
| Print | `knowledge/principles/print-rules.md` | @page, Puppeteer, dual-mode CSS |

## Gotchas

1. **Print overflow is LOST content** — `overflow: hidden` on `.page`. Run `qa` before every export.
2. **8pt grid** — Use 8pt increments. 4pt only for fine card padding.
3. **CJK font loading: 5s** — Puppeteer wait after `networkidle0`. Noto Serif SC ~5MB.
4. **Page count ÷ 4** — Saddle-stitch. Add blank pages if needed.
5. **pt/mm only** — Never `rem`/`px` for print. `clamp()` meaningless in PDF.
6. **`print-color-adjust: exact`** — Both `-webkit-` prefix AND unprefixed.
7. **Parent skill has 10+ more gotchas** — Read it for the complete list.

## CLI Quick Reference

```bash
CLI=cli/creative.ts

bun $CLI handbook init ./guide --use-case travel --theme editorial-classic \
  --title-zh "标题" --chapters "ch1,ch2,ch3" --wireframe
bun $CLI build --serve
bun $CLI pdf --open
bun $CLI qa --profile magazine
bun $CLI inspire --style art-deco --format handbook
```

| Option | Values | Default |
|--------|--------|---------|
| `--use-case` | travel, science, food, product, outdoor | travel |
| `--theme` | 6 legacy themes | editorial-classic |
| `--style` | 54 art style slugs (overrides theme) | — |
| `--chapters` | Comma-separated slugs | — |
| `--wireframe` | Generate placeholder SVGs | false |
