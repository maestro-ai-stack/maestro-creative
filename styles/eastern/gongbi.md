---
name: Gongbi
slug: gongbi
era: eastern
period: "400–present"
tags: [detailed, ornamental, precise, layered, silk]
formats: [handbook, poster, slides, web]
tone: poetic
mood: reflective
---

# Gongbi — Meticulous beauty built stroke by patient stroke

> Benchmark: Zhang Xuan's *Court Ladies Preparing Newly Woven Silk*; Emperor Huizong's bird-and-flower paintings

## Design DNA

1. **Iron-wire outline** — every element is bounded by a continuous, even-width contour line; no fading, no sketchy edges
2. **Layered mineral color** — pigments are applied in translucent washes built up over many layers; richness comes from depth, not saturation
3. **Silk-ground warmth** — the substrate is warm ivory or pale gold, never cool white; everything sits on an implied textile surface
4. **Botanical precision** — details are observed and rendered exactly; abstraction is forbidden, stylization is subtle
5. **Gold as architecture** — gold leaf and gold ink define borders, halos, and structural lines; gold is structural, not decorative sparkle

## Distinction

- vs Ink Wash: gongbi fills the surface with patient detail; ink wash empties it — gongbi is accumulation, ink wash is subtraction
- vs Dunhuang: Dunhuang pigments are fresco-thick and wall-scale; gongbi pigments are silk-thin and intimate, with finer linework

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F0E6D3 | Warm silk ground — aged ivory |
| `--ink` | #2B2520 | Dark umber ink — softer than pure black |
| `--ink-light` | #6E6355 | Warm gray-brown — secondary text |
| `--accent` | #2D6E4F | Malachite green — mineral pigment primary |
| `--accent-secondary` | #C4443A | Cinnabar red — warm mineral accent |
| `--accent-light` | #D4A84B | Gold leaf — structural highlight |
| `--rule` | #B8A68E | Silk-thread divider — warm neutral |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Noto Serif SC | 900 | Headings — heavy weight echoes carved seal script |
| `--font-body` | Noto Serif SC | 400 | Body text — classical readability |
| `--font-label` | ZCOOL XiaoWei | 400 | Labels — decorative yet legible Song-style |

Google Fonts import: `Noto+Serif+SC:wght@400;900&family=ZCOOL+XiaoWei`

## Decorative Rules

- Thin continuous outline borders (1px solid) around image containers — simulating iron-wire contour technique
- Corner ornaments using simplified floral motifs (peony, lotus) at section boundaries — never more than two per page
- Gold-toned accent bars (2px, `--accent-light`) for pull quotes and callout borders
- Layered background washes: pale tinted rectangles (opacity 0.06–0.12) stacked to create depth without flatness
- Textile-texture overlay (subtle linen pattern at 3% opacity) on full-bleed sections only

## CSS Variables

```css
[data-style="gongbi"] {
  --paper: #F0E6D3;
  --ink: #2B2520;
  --ink-light: #6E6355;
  --ink-rgb: 43, 37, 32;
  --accent: #2D6E4F;
  --accent-secondary: #C4443A;
  --accent-light: #D4A84B;
  --accent-rgb: 45, 110, 79;
  --rule: #B8A68E;
  --rule-weight: 1px;
  --rule-accent-weight: 2px;
  --font-heading: 'Noto Serif SC', 'Songti SC', serif;
  --font-body: 'Noto Serif SC', 'Songti SC', serif;
  --font-label: 'ZCOOL XiaoWei', 'Kaiti SC', serif;
  --fs-h1: 2.5rem;
  --fs-h2: 1.65rem;
  --fs-h3: 1.2rem;
  --fs-body: 1rem;
  --fs-caption: 0.78rem;
  --gap-section: 3.2rem;
  --gap-paragraph: 1.15rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Verify with deuteranopia simulation — palette uses both red and green tones

## Anti-Slop

- Never use fuzzy or blurred edges — gongbi is defined by crisp, unbroken contour lines
- Never use flat color fills without layered transparency — richness comes from translucent buildup, not opaque blocks
- Never use cool blue-white backgrounds — the substrate is always warm ivory, silk, or gold-tinted
- Never omit outline borders on images or cards — containment through line is the core visual grammar
- Never use sans-serif headings — the style demands serif or calligraphic faces that echo brush-drawn characters
