---
name: creative-poster
description: |
  Single-page print poster/flyer generation (A3/A4/custom, PDF). Triggers: 海报, poster, A3, single page print, 传单, flyer, 单页.
  Do NOT use for: multi-page booklet → creative-handbook, screen slides → creative-slides.
  Part of maestro-creative toolkit. CLI: creative poster {command}.
---

# Poster — Design Intelligence

> Design foundation: [Impeccable](~/.claude/skills/frontend-design/SKILL.md) aesthetic system.
> Style system: 54 art styles via [style-system.md](../_creative-shared/style-system.md).

## Design Philosophy

A poster communicates in **one glance**. Unlike a handbook (sequential reading) or slides (temporal flow), a poster must deliver its entire message simultaneously. These 5 principles separate great posters from generic ones:

1. **Single focal point** — Every poster has ONE dominant element. The viewer's eye must land there first. If two things compete, neither wins. Use size contrast (hero element 3-5× larger than secondary) to force hierarchy.

2. **Negative space is the message** — Print has no animation, no hover states. The empty space around content is what gives the content its power. Target: 30-40% whitespace for text-heavy, 15-25% for image-dominant posters. Ma (間) applies here — emptiness as meaning.

3. **Typography IS the design** — On a single page, type does the heavy lifting. A poster with great typography needs nothing else. Use maximum 2 font families. Hero text: 48-120pt. Body: 14-18pt. The scale jump between them should be dramatic (3× or more).

4. **Print is permanent** — Unlike screens, print has no fallback. Colors shift in CMYK. Bleed errors create white edges. Content overflow means lost content. Every millimeter matters.

5. **Style drives layout, not just color** — An Art Deco poster uses radiating sunburst composition. An Ink Wash poster uses 70% empty space with a single brushstroke. Style determines STRUCTURE, not just palette. Read the style-to-format matrix before designing.

## Format Rules

### Dimensions & Bleed
| Size | Width | Height | Use Case |
|------|-------|--------|----------|
| A3 | 297mm | 420mm | Exhibition, event poster |
| A4 | 210mm | 297mm | Flyer, announcement |
| A5 | 148mm | 210mm | Handbill, menu card |
| Letter | 216mm | 279mm | US standard |
| Custom | WxH mm | — | Specify in CLI |

- **Bleed**: 3mm on all sides (extend background/images past trim line)
- **Safe zone**: 10mm from trim on all sides (no critical content here)
- **Binding**: N/A (single page)

### Typography Scale (Print)
| Role | Size | Weight | Usage |
|------|------|--------|-------|
| Hero title | 48–120pt | Bold/Black | Main message, one line |
| Subtitle | 24–36pt | Medium | Supporting headline |
| Body | 14–18pt | Regular | Description, details |
| Caption | 9–11pt | Regular/Light | Credits, fine print |
| Label | 8–10pt | Medium | Date, venue, metadata |

CJK: hero 36–80pt (hanzi are visually denser). ZH/EN ratio: 0.91.

### Density Targets
| Content Type | Image % | Text % | Whitespace % |
|--------------|---------|--------|-------------|
| Event poster | 40–50 | 25–35 | 20–30 |
| Text-heavy flyer | 10–20 | 45–55 | 30–40 |
| Image-dominant | 60–75 | 10–20 | 15–25 |
| Art/exhibition | 30–40 | 15–25 | 40–50 |

## Composition Principles

### Proportional Systems
- **Golden Ratio (φ=1.618)**: Split A3 at 259mm/161mm vertically, place hero in the larger zone
- **Rule of Thirds**: Place focal point at intersection, NOT center (upper-right for Western reading)
- **Dynamic Symmetry**: A-series paper is √2 rectangle — diagonal armature creates natural harmony zones

### Visual Weight Hierarchy
Force the eye path with these weight factors (strongest → weakest):
1. Size (hero element 3-5× larger)
2. Color saturation (saturated accent on muted background)
3. Value contrast (light on dark or dark on light)
4. Isolation (element with space around it weighs more)
5. Position (bottom-right feels heaviest in Western reading)

### Balance Strategies
- **Asymmetric balance** (editorial, dynamic) — different elements of equal visual weight, offset placement
- **Radial balance** (ceremonial, mandala) — elements radiate from center
- **Symmetrical balance** (formal, corporate) — equal weight both sides, centered axis

For detailed composition theory: read `reference/poster-composition.md`.

## Design-First Workflow

### Phase 1: INSPIRE
```bash
# Get complete creative brief for your style + poster format
bun scripts/inspire.ts --style <slug>

# Or via unified CLI
bun cli/creative.ts inspire --style <slug> --format poster
```
**Read before designing:**
- `_creative-shared/anti-slop.md` — Universal quality gates (ALWAYS)
- `styles/{era}/{slug}.md` — Style's Design DNA, palette, anti-slop rules
- Style-to-format matrix: find the **Poster** column for your style

### Phase 2: DESIGN
Make these 6 decisions before writing any HTML:
1. **Composition** — Which proportional system? (golden ratio / thirds / radial / dynamic symmetry)
2. **Focal point** — What is the ONE dominant element? Where does it sit?
3. **Type hierarchy** — What are the exact sizes for hero / subtitle / body?
4. **Color strategy** — Dominant (60%) + secondary (30%) + accent (10%) from style palette
5. **Decorative elements** — What style-specific ornaments? (sunburst, vine, brushstroke, grid lines…)
6. **Negative space** — Where is the breathing room? How much?

### Phase 3: BUILD
```bash
# Scaffold project with style
bun scripts/scaffold.ts ./poster --style art-deco --size A3 --title-zh "海报标题"

# Or manually create HTML + CSS
# Read: reference/poster-composition.md for CSS patterns
```
After scaffolding, REPLACE all placeholder content with real design. The scaffold is structure, not finished work.

### Phase 4: QA
```bash
bun scripts/qa.ts ./poster
# Checks: overflow detection, density analysis, bleed verification
```
Manual checklist:
- [ ] Single focal point — squint test (blur your eyes, ONE thing should dominate)
- [ ] No content in bleed zone (3mm) or safe zone risk (10mm)
- [ ] Typography scale has dramatic contrast (hero ≥ 3× body)
- [ ] Color passes 4.5:1 contrast ratio for text
- [ ] All content fits — NO overflow (scroll = content loss in print)

## Required Reading

| When | File | What to Extract |
|------|------|-----------------|
| Always | `_creative-shared/anti-slop.md` | All rules — never violate |
| Always | `reference/poster-composition.md` | CSS patterns, designer signatures, print effects |
| Style specified | `styles/{era}/{slug}.md` | Design DNA → composition strategy |
| Style specified | `knowledge/workflows/style-to-format-matrix.md` | **Poster** column for your style |
| Composition | `knowledge/theory/composition.md` | Golden ratio, rule of thirds, gestalt |
| Color | `knowledge/principles/color-theory.md` | 60-30-10 rule, palette construction |
| Typography | `knowledge/principles/typography.md` | Type scale, CJK rules |
| Print | `knowledge/principles/print-rules.md` | @page, bleed, Puppeteer gotchas |
| CSS effects | `knowledge/techniques/css-effects.md` | Textures, patterns, visual effects |
| SVG decorations | `knowledge/techniques/svg-elements.md` | Style-specific ornamental SVG |

## Gotchas

1. **Content overflow = lost content** — Print has no scrollbar. ALWAYS set `overflow: hidden` on `.page`. Test with `qa.ts` before PDF export.
2. **Bleed math is tricky** — The page is 297×420mm but the PDF canvas must be 303×426mm (297+6, 420+6) if you want 3mm bleed on all sides. Or use `@page { size: A3; margin: 0 }` and extend backgrounds with negative margins.
3. **No `clamp()` in print** — Fluid typography resolves to viewport width. In Puppeteer headless, viewport = page width. Use fixed `pt` sizes for print.
4. **CJK font loading delay** — Noto Serif SC is ~5MB. Wait 3-5s after `networkidle0` before PDF capture. Without this, fallback fonts render.
5. **`print-color-adjust: exact`** — Required for Chromium to render backgrounds in print. Need BOTH `-webkit-` prefix AND unprefixed.
6. **Single page means no second chances** — If content doesn't fit, the answer is NOT smaller font. It's less content OR switch to handbook format.
7. **Map posters need SVG input** — The `map` subcommand converts GADM shapefiles to styled poster. Source must be `.svg`, not raster.
8. **Dark backgrounds in print** — Use `print-color-adjust: exact` AND test with actual print (screen dark ≠ print dark; ink coverage > 300% total causes bleeding on paper).

## Composability

- Poster → animated video: `creative motion from-poster --dist ./dist`
- Poster → social cards: crop and resize for platform dimensions
- Poster design tokens → reuse in handbook or slides
- Multiple posters → handbook spread

## CLI Quick Reference

```bash
CLI=cli/creative.ts

# Scaffold poster
bun $CLI poster new ./poster --size A3 --style art-deco --title-zh "海报标题"

# Map poster (from SVG shapefile)
bun $CLI poster map ./map-poster --source region.svg --style ink-wash

# Build and preview
bun $CLI build --serve

# Export PDF
bun $CLI pdf --open

# Knowledge commands (use before designing)
bun $CLI inspire --style art-deco --format poster
bun $CLI palette --style art-deco
bun $CLI anti-slop --style art-deco
bun $CLI techniques --style art-deco --format poster
```

| Option | Values | Default |
|--------|--------|---------|
| `--size` | A3, A4, A5, Letter, WxH (mm) | A3 |
| `--style` | Any of 54 art style slugs | — |
| `--theme` | 6 legacy themes | vivid-pop |
| `--title-zh` | Chinese title | — |
| `--title-en` | English title | — |
