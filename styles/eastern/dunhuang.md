---
name: Dunhuang
slug: dunhuang
era: eastern
period: "366–1400"
tags: [ornamental, religious, fresco, mineral, cave]
formats: [handbook, poster, slides, web]
tone: poetic
mood: reflective
---

# Dunhuang — Thousand years of devotion pressed into mineral and stone

> Benchmark: Mogao Cave 257 mural cycles; Feitian (flying apsaras) ceiling paintings of Cave 329

## Design DNA

1. **Mineral pigment intensity** — colors are ground stone: malachite green, azurite blue, cinnabar red, orpiment yellow; they are dense, opaque, and earthy
2. **Oxidized patina** — time has shifted the palette; greens have darkened, reds have faded to salmon, blues persist — design should honor the aged state, not the original
3. **Border-within-border framing** — content sits inside nested decorative borders: lotus chains, flame halos, geometric bands — containment is sacred architecture
4. **Floating figure composition** — figures and elements drift against flat backgrounds without ground planes; spatial logic is spiritual, not physical
5. **Repetitive devotional rhythm** — patterns of thousand-Buddha grids, repeating apsaras, and mandala symmetry create meditative visual cadence

## Distinction

- vs Gongbi: gongbi is silk-intimate and botanically precise; Dunhuang is wall-monumental and spiritually symbolic — detail serves devotion, not observation
- vs Byzantine: both are religious and gold-rich, but Dunhuang uses mineral earth tones and flowing apsara movement where Byzantine uses mosaic tesserae and rigid frontal poses

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #E8DCC8 | Cave wall — warm sandstone |
| `--ink` | #3B2E22 | Earth dark — aged fresco outline |
| `--ink-light` | #7A6B58 | Faded earth — secondary text |
| `--accent` | #2E6B5A | Oxidized malachite — aged mineral green |
| `--accent-secondary` | #C46B4A | Faded cinnabar — warm mineral red-orange |
| `--accent-light` | #3A6B94 | Azurite blue — persistent mineral blue |
| `--rule` | #A89878 | Sand-toned divider |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Noto Serif SC | 700 | Headings — weighted classical Chinese serif |
| `--font-body` | Noto Serif SC | 400 | Body text — readable Song-style |
| `--font-label` | Ma Shan Zheng | 400 | Labels — hand-brushed calligraphic for devotional tone |

Google Fonts import: `Noto+Serif+SC:wght@400;700&family=Ma+Shan+Zheng`

## Decorative Rules

- Nested border frames (2–3 levels) around key content areas — outer geometric, inner organic (lotus chain or flame band)
- Halo-circle motifs behind headings or icons — concentric rings in accent colors at low opacity (0.08–0.15)
- Lotus petal dividers between sections — simplified to 5–7 petals, single color, never photorealistic
- Sand-texture background overlay (noise at 4% opacity) on full-bleed sections to simulate cave-wall grain
- Apsara ribbon curves as decorative flourishes at chapter openings — flowing S-curves in accent color, not realistic figures

## CSS Variables

```css
[data-style="dunhuang"] {
  --paper: #E8DCC8;
  --ink: #3B2E22;
  --ink-light: #7A6B58;
  --ink-rgb: 59, 46, 34;
  --accent: #2E6B5A;
  --accent-secondary: #C46B4A;
  --accent-light: #3A6B94;
  --accent-rgb: 46, 107, 90;
  --rule: #A89878;
  --rule-weight: 1.5px;
  --rule-accent-weight: 3px;
  --font-heading: 'Noto Serif SC', 'Songti SC', serif;
  --font-body: 'Noto Serif SC', 'Songti SC', serif;
  --font-label: 'Ma Shan Zheng', 'Kaiti SC', cursive;
  --fs-h1: 2.6rem;
  --fs-h2: 1.7rem;
  --fs-h3: 1.2rem;
  --fs-body: 1.02rem;
  --fs-caption: 0.78rem;
  --gap-section: 3.5rem;
  --gap-paragraph: 1.2rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Verify with deuteranopia simulation — palette uses both red and green tones

## Anti-Slop

- Never use pure bright pigment colors — Dunhuang's palette is aged, oxidized, and earth-shifted; saturated primaries are wrong
- Never use clean white backgrounds — the ground is always sandstone, warm ochre, or cave-wall tinted
- Never use single thin rules as dividers — Dunhuang borders are nested, layered, and ornamental
- Never use sans-serif fonts exclusively — the devotional weight demands serif or calligraphic faces
- Never apply uniform flat color to large areas — surfaces should have subtle texture suggesting mineral pigment on rough plaster
