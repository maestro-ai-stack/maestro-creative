---
name: creative-generative-art
description: |
  p5.js generative art sketch creation (6 algorithms, 54 styles). Triggers: 生成式, generative, p5.js, flow field, 生成艺术, creative coding, algorithmic art, 粒子, particle.
  Do NOT use for: data visualization → creative-infographic, video encoding → creative-motion.
  Part of maestro-creative toolkit. CLI: creative generative {command}.
---

# maestro-creative · Generative Art

**CLI**: `node ./cli/creative.js generative {command}`
**Styles**: 54 art styles via `--style <slug>`. See `_creative-shared/style-system.md`.

## When to Use

- Algorithmic visual art (backgrounds, hero images, abstract pieces)
- Interactive p5.js canvas sketches
- Style-driven generative visuals (e.g., ink-wash flow field, bauhaus grid)
- Decorative assets for other formats (handbook covers, slide backgrounds)

## When NOT to Use

- Data-driven charts/graphs → `creative-infographic`
- Video/animation encoding → `creative-motion`
- Static poster layout → `creative-poster`

## Quick Reference

```bash
CLI=./cli/creative.js

node $CLI generative new ./art --algorithm flow-field --style ink-wash
node $CLI generative new ./bg --algorithm voronoi --style bauhaus --title "Composition"
node $CLI build --serve
```

## 6 Algorithms

| Algorithm | Visual | Best For |
|-----------|--------|----------|
| flow-field | Organic flowing lines | Backgrounds, meditative art |
| particle-system | Dynamic particle clouds | Hero images, energy visuals |
| voronoi | Cell-like tessellation | Abstract patterns, maps |
| cellular-automata | Evolving grid patterns | Texture, organic growth |
| fractal | Self-similar structures | Decorative borders, complexity |
| wave | Oscillating wave patterns | Water, sound visualization |

## Key Options

| Option | Values | Default |
|--------|--------|---------|
| `--algorithm` | flow-field, particle-system, voronoi, cellular-automata, fractal, wave | flow-field |
| `--style` | Any of 54 art style slugs | — |
| `--title` | Sketch title | — |

## Workflow

1. `generative new` scaffolds: p5.js sketch, style CSS, HTML wrapper
2. Tweak algorithm parameters in the sketch file
3. `build --serve` for live interactive preview
4. Screenshot or export as PNG for use in other formats

## Composability

- Use as handbook cover or section background
- Feed into `creative-motion gif` for animated export
- Combine with infographic data overlays

## Gotchas

- p5.js sketches are interactive by default — click/mouse affects output.
- Style colors are injected as p5 color variables — use them, do not hardcode.
- Canvas size defaults to viewport — set explicit dimensions for print use.
- Randomness: use `randomSeed()` for reproducible output in print workflows.
- **NEVER use `loadFont()` with remote URLs in `preload()`** — p5.js hangs forever if fetch fails (black screen). Load fonts via CSS `@import`, then `textFont('Family Name')` string.
- `pixelDensity(2)` for Retina — but doubles memory/CPU. Cap with `pixelDensity(min(displayDensity(), 2))`.
