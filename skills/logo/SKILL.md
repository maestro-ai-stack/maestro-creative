---
name: creative-logo
description: |
  AI-powered SVG logo generation and vectorization. Triggers: logo, SVG, 标志, icon, 图标, brand mark, vectorize, raster-to-svg, Chat2SVG, OmniSVG, StarVector.
  Do NOT use for: full brand system → creative-brand-system, raster image generation → use Flux/SD directly.
  Part of maestro-creative toolkit. CLI: creative logo {command}.
---

# Logo — Design Intelligence

> Design foundation: [Impeccable](~/.claude/skills/frontend-design/SKILL.md) aesthetic system.
> Style system: 54 art styles via [style-system.md](../_creative-shared/style-system.md).

## Design Philosophy

A logo is the smallest, hardest design problem. It must work at 16px AND 1000px, in color AND monochrome, on screens AND paper. These 5 principles separate memorable marks from generic clipart:

1. **Simplicity scales** — A great logo works at 16x16 favicon AND 1000px hero. If a detail vanishes at small size, it should not exist at large size. Test EVERY logo at 16, 32, 64, 128, 256, 512, and 1024px before approving. The Nike swoosh has ONE curve. The Apple mark has ONE shape. Complexity is the enemy.

2. **Monochrome first** — Design in a single color, then add color. If it works in black on white, it works everywhere. If it only looks good in color, the structure is weak. This is non-negotiable. Every logo variation begins as a monochrome silhouette.

3. **Memorable in 3 seconds** — The viewer should recall the shape after a brief glance. This means: one dominant gesture, no ambiguous forms, and a shape that can be sketched from memory. The "sketch test" — can someone draw a rough version after seeing it for 3 seconds?

4. **SVG is the master format** — Vector is resolution-independent, editable, animatable, and searchable. The SVG file is the canonical source; all raster exports derive from it. Never design in raster and trace later — start vector, stay vector.

5. **Style drives mark language** — Geometric styles (Bauhaus, Art Deco, Swiss Modern) produce geometric marks: circles, triangles, precise curves. Organic styles (Art Nouveau, Ink Wash, Wabi-Sabi) produce flowing marks: natural curves, asymmetry, imperfection. The style-system dictates the formal vocabulary of the mark.

## Format Rules

### SVG Optimization
| Rule | Requirement |
|------|-------------|
| viewBox | Always set. Never use width/height in px on root `<svg>`. |
| Path precision | `d` attribute decimals: 2 max (e.g., `M 12.34 56.78`) |
| Groups | Flatten — no nested `<g>` more than 2 levels deep |
| Hidden elements | Remove `display:none`, empty `<g>`, unreferenced `<defs>` |
| Inline styles | Convert to attributes (`fill="..."` not `style="fill:..."`) |
| IDs | Remove or namespace (AI models generate conflicting IDs) |
| Transforms | Bake into path data — no `transform` attributes on final output |
| File size | Target: < 5KB for simple marks, < 20KB for detailed illustrations |

### Size Export Matrix
| Export | Size | Format | Use Case |
|--------|------|--------|----------|
| Favicon | 16x16, 32x32 | ICO / PNG | Browser tab |
| App icon | 512x512 | PNG | App stores, launcher |
| Social avatar | 400x400 | PNG | Profile pictures |
| Social OG | 1200x630 | PNG | Open Graph cards |
| Print small | 25mm | SVG / PDF | Business card |
| Print large | 100mm+ | SVG / PDF | Letterhead, signage |
| Web inline | any | SVG | Inline in HTML |
| Animation source | any | SVG | Path animation via stroke-dasharray |

Always export the **full matrix** for production logos. For drafts, SVG + 512px PNG is sufficient.

## AI Models

| Model | Quality | Speed | GPU Needed | Best For |
|-------|---------|-------|------------|----------|
| Chat2SVG | Best semantic understanding | Slow (30-60s) | Yes (24GB+) | Logo from text description — understands "minimalist", "bold", "tech" |
| OmniSVG | Versatile | Medium (15-30s) | Yes (16GB+) | Illustrations, complex icons, multi-element marks |
| StarVector | Best tracing fidelity | Slow (30-60s) | Yes (16GB+) | Raster-to-vector — faithful reproduction of existing marks |
| vtracer | Literal pixel tracing | Fast (1-3s) | No (CPU) | Quick vectorization fallback, batch processing |

### Model Selection Guide
- **"I have a text description"** → Chat2SVG (best) or OmniSVG (faster)
- **"I have a sketch/raster logo"** → StarVector (best) or vtracer (fast, lower quality)
- **"No GPU available"** → vtracer only
- **"Need many variations fast"** → OmniSVG (good quality/speed balance)
- **"Production hero mark"** → Chat2SVG + manual refinement

## Design-First Workflow

### Phase 1: INSPIRE
```bash
# Get creative brief for your style + logo format
bun scripts/inspire.ts --style <slug>

# Or via unified CLI
bun cli/creative.ts inspire --style <slug> --format logo
```
**Read before designing:**
- `_creative-shared/anti-slop.md` — Universal quality gates (ALWAYS)
- `styles/{era}/{slug}.md` — Style's Design DNA, palette, mark language
- Style-to-format matrix: find the **Logo** column for your style

### Phase 2: DESIGN
Make these 5 decisions before generating:
1. **Mark type** — Wordmark, lettermark, symbol, combination, or emblem?
2. **Shape language** — Geometric (circles, triangles) or organic (curves, natural forms)? Driven by style.
3. **Monochrome test** — Describe the mark in one color. Does it hold?
4. **Scale test plan** — How will it look at favicon (16px) vs hero (1000px)?
5. **Style alignment** — Does the mark vocabulary match the style? (e.g., Art Deco = chevrons, radiating lines; NOT soft blobs)

### Phase 3: BUILD
```bash
# Generate SVG from description
bun scripts/scaffold.ts --prompt "minimalist mountain peak" --style swiss-modern --model chat2svg

# Or vectorize existing raster
bun cli/creative.ts logo from-image ./sketch.png --model starVector --output logo.svg

# Refine and simplify
bun cli/creative.ts logo refine ./raw.svg --simplify --monochrome --output final.svg
```
After generation, ALWAYS:
1. Open SVG in browser — check viewBox, colors, path count
2. Test at 16px, 64px, 256px, 512px — does it hold?
3. Convert to monochrome — does the shape carry the mark?
4. Run `logo refine --simplify` to reduce path complexity
5. Manual cleanup: remove AI-generated noise, set proper viewBox

### Phase 4: QA
```bash
bun scripts/qa.ts ./logo.svg
# Checks: path complexity, viewBox, hidden elements, file size
```
Manual checklist:
- [ ] Monochrome version works (shape carries the mark without color)
- [ ] Favicon test — recognizable at 16x16
- [ ] Path count < 50 for simple marks, < 200 for detailed
- [ ] No inline `style` attributes (converted to fill/stroke attributes)
- [ ] viewBox is correct and tight (no extra padding)
- [ ] File size within target (< 5KB simple, < 20KB detailed)
- [ ] No hidden `<g>` or unreferenced `<defs>`

## Required Reading

| When | File | What to Extract |
|------|------|-----------------|
| Always | `_creative-shared/anti-slop.md` | All rules — never violate |
| Style specified | `styles/{era}/{slug}.md` | Design DNA → mark language |
| Style specified | `knowledge/workflows/style-to-format-matrix.md` | **Logo** column for your style |
| Typography | `knowledge/principles/typography.md` | Wordmark type choices |
| Color | `knowledge/principles/color-theory.md` | Monochrome-first, then palette |
| SVG techniques | `knowledge/techniques/svg-elements.md` | Path construction, optimization |

## Gotchas

1. **SVG path cleanup is mandatory** — AI models produce verbose paths with excessive decimal precision, redundant points, and nested transforms. Always run `logo refine --simplify` and then manually inspect. Reduce `d` attribute decimals to 2.

2. **Monochrome testing catches structural weakness** — If the logo only works in color, the form is weak. ALWAYS test: `logo refine --monochrome ./logo.svg` before approving any design.

3. **Size matrix is not optional** — Export every logo at the full size matrix (favicon through print). A mark that fails at 16px needs redesign, not a "small version". The mark must be ONE design that scales.

4. **GPU required for 3 of 4 models** — Only vtracer runs on CPU. Chat2SVG needs 24GB+ VRAM. Check `nvidia-smi` before attempting generation. If no GPU: use vtracer for tracing, or describe the logo and build SVG manually.

5. **AI-generated IDs conflict** — Models produce `id="path1"`, `id="group1"` etc. When embedding multiple AI-generated SVGs in one page, IDs will collide. Namespace or remove all IDs.

6. **Font in SVG is impossible** — AI models cannot embed fonts. All text MUST be converted to paths (`<text>` → `<path>`). For wordmarks, design the lettering as paths from the start.

7. **viewBox drift** — AI models often output incorrect viewBox that clips content or adds excessive padding. Always verify: the viewBox should tightly wrap the visible content with 0-5% padding.

8. **Models need separate install** — Not bundled with maestro-creative. Run `creative logo setup` first to download model weights.

## Composability

- Generated logos feed into `creative-brand-system` as the source mark
- Embed in poster, handbook, slides, or web-landing as inline SVG
- Animate logo paths via `creative-motion` (stroke-dasharray reveal)
- Use as Remotion component in `creative-video`
- Export frames for social avatars and OG images

## CLI Quick Reference

```bash
CLI=cli/creative.ts

# Generate SVG logo from text prompt
bun $CLI logo gen --prompt "minimalist mountain peak" --style swiss-modern --output logo.svg

# Vectorize raster image to SVG
bun $CLI logo from-image ./sketch.png --model starVector --output logo.svg

# Refine existing SVG (simplify paths, apply style)
bun $CLI logo refine ./rough.svg --style wabi-sabi --simplify --output final.svg

# Knowledge commands (use before designing)
bun $CLI inspire --style art-deco --format logo
bun $CLI palette --style art-deco
bun $CLI anti-slop --style art-deco
```

| Option | Values | Default |
|--------|--------|---------|
| `--style` | Any of 54 art style slugs | — |
| `--model` | chat2svg, omnisvg, starVector, vtracer | chat2svg |
| `--output` | Output SVG file path | logo.svg |
| `--simplify` | Boolean flag, reduce path complexity | false |
| `--monochrome` | Single-color output | false |
| `--size` | Target viewport (e.g., 512x512) | 256x256 |
| `--prompt` | Text description for gen command | — |
