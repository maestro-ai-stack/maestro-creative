---
name: creative-logo
description: |
  AI-powered SVG logo generation and vectorization. Triggers: logo, SVG, 标志, icon, 图标, brand mark, vectorize, raster-to-svg, Chat2SVG, OmniSVG, StarVector.
  Do NOT use for: full brand system → creative-brand-system, raster image generation → use Flux/SD directly.
  Part of maestro-creative toolkit. CLI: creative logo {command}.
---

# maestro-creative · Logo

**CLI**: `node ./cli/creative.js logo {command}`
**Styles**: 54 art styles via `--style <slug>`. See `_creative-shared/style-system.md`.

## When to Use

- Text-to-SVG logo generation from description prompts
- Image-to-SVG vectorization (raster logo to clean SVG paths)
- SVG refinement (simplify paths, optimize, apply style tokens)
- Icon and brand mark creation

## When NOT to Use

- Full brand identity system (colors, typography, guidelines) → `creative-brand-system`
- Raster image generation (photos, illustrations) → use Flux/SD directly
- Complex multi-page design → `creative-poster` or `creative-handbook`

## Quick Reference

```bash
CLI=./cli/creative.js

# Generate SVG logo from text prompt
node $CLI logo gen --prompt "minimalist mountain peak" --style swiss-modern --output logo.svg

# Vectorize raster image to SVG
node $CLI logo from-image ./sketch.png --model starVector --output logo.svg

# Refine existing SVG (simplify paths, apply style)
node $CLI logo refine ./rough.svg --style wabi-sabi --simplify --output final.svg
```

## 3 Subcommands

| Subcommand | Input | Output | Purpose |
|------------|-------|--------|---------|
| `gen` | Text prompt | SVG | AI text-to-SVG logo generation |
| `from-image` | PNG/JPG file | SVG | Vectorize raster image to SVG |
| `refine` | SVG file | SVG | Simplify, optimize, apply style |

## Key Options

| Option | Values | Default |
|--------|--------|---------|
| `--style` | Any of 54 art style slugs | -- |
| `--model` | chat2svg, omnisvg, starVector, vtracer | chat2svg |
| `--output` | Output SVG file path | logo.svg |
| `--simplify` | Boolean flag, reduce path complexity | false |
| `--monochrome` | Single-color output | false |
| `--size` | Target viewport (e.g., 512x512) | 256x256 |

## AI Models

| Model | Type | GPU | Quality | Notes |
|-------|------|-----|---------|-------|
| Chat2SVG | text-to-SVG | Required | Best for logos | Understands logo semantics, clean paths |
| OmniSVG | text-to-SVG | Required | Versatile | Handles complex illustrations too |
| StarVector | image-to-SVG | Required | Best vectorizer | Academic model, faithful tracing |
| vtracer | image-to-SVG | No (CPU) | Good fallback | Rust-based, fast, no GPU needed |

## Workflow

1. `logo gen` produces initial SVG from text description + style
2. Review in browser — check path count, viewBox, colors
3. `logo refine --simplify` to reduce path complexity for production
4. Manual cleanup: remove hidden layers, set proper viewBox, inline styles
5. Export multiple sizes: favicon (32x32), app icon (512x512), print (vector)

## Composability

- Generated logos feed into `creative-brand-system` as source mark
- Embed in poster, handbook, slides, or web-landing as inline SVG
- Animate logo paths via `creative-motion` (stroke-dasharray reveal)
- Use as Remotion component in `creative-video`

## Gotchas

- **GPU required** for Chat2SVG, OmniSVG, and StarVector. Only vtracer runs on CPU.
- **Models need separate install** — not bundled. Run `creative logo setup` first.
- **Output SVG needs manual cleanup** for production — AI models produce verbose paths.
- **vtracer** is fast but literal — it traces pixels, does not understand logo semantics.
- **Chat2SVG** produces the cleanest paths but is slowest (30-60s per generation).
- **Monochrome logos** are more reliable — multi-color outputs often need color correction.
- **viewBox matters** — always verify the output viewBox matches intended dimensions.
- **Font in SVG**: AI models cannot embed fonts. Text must be converted to paths.
