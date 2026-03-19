---
name: Op Art
slug: op-art
era: postmodern
period: "1960–1970"
tags: [geometric, optical, high-contrast, kinetic]
formats: [handbook, poster, slides, web]
tone: authoritative
mood: dramatic
---

# Op Art — Perception as the medium itself

> Benchmark: Bridget Riley's *Movement in Squares*, Victor Vasarely's *Zebra*, Jesús Rafael Soto's kinetic installations

## Design DNA

1. **Optical vibration** — patterns engineered to create afterimages, moiré, and apparent motion on a static surface
2. **Black and white dominance** — maximum contrast drives the perceptual effect; color is secondary
3. **Mathematical precision** — grids, concentric forms, and progressive distortion follow strict geometric logic
4. **No pictorial content** — pure abstraction; the viewer's retina is the subject
5. **Single accent discipline** — when color appears, it is one hue modulated through value and scale

## Distinction

- vs Minimalism: Op Art is visually hyperactive and perceptually aggressive; Minimalism seeks stillness
- vs Psychedelic: Op Art is calculated and geometric; Psychedelic is organic and free-flowing

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FFFFFF | Pure white — maximum contrast ground |
| `--ink` | #000000 | Pure black — optical pattern figure |
| `--ink-light` | #757575 | Mid grey — secondary text only |
| `--accent` | #6200EA | Deep violet — Riley's rare color accent |
| `--accent-secondary` | #00BFA5 | Teal — complementary vibration |
| `--accent-light` | #E8EAF6 | Pale lavender — subtle tint for surfaces |
| `--rule` | #000000 | Black — geometric precision |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Inter | 800 | Titles — geometric and optically even |
| `--font-body` | Inter | 400 | Body text — clean and precise |
| `--font-label` | JetBrains Mono | 400 | Labels — technical precision |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;800&family=JetBrains+Mono&display=swap');`

## Decorative Rules

- Section dividers use progressive-width stripe patterns (thin→thick→thin)
- Hero sections feature CSS-generated moiré or concentric circle patterns
- Pull-quotes placed inside circular or warped grid frames
- Page backgrounds may use subtle radial line patterns at very low opacity (0.03–0.06)
- Chapter numbers rendered oversized in a grid-distortion treatment

## CSS Variables

```css
[data-style="op-art"] {
  --paper: #FFFFFF;
  --ink: #000000;
  --ink-light: #757575;
  --ink-rgb: 0, 0, 0;
  --accent: #6200EA;
  --accent-secondary: #00BFA5;
  --accent-light: #E8EAF6;
  --accent-rgb: 98, 0, 234;
  --rule: #000000;
  --rule-weight: 2px;
  --rule-accent-weight: 4px;
  --font-heading: 'Inter', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-label: 'JetBrains Mono', monospace;
  --fs-h1: 3rem;
  --fs-h2: 1.8rem;
  --fs-h3: 1.3rem;
  --fs-body: 1rem;
  --fs-caption: 0.78rem;
  --gap-section: 3.5rem;
  --gap-paragraph: 1.2rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- :x: Never use organic or irregular shapes — every element must be geometrically precise
- :x: Never use more than one accent color per spread — Op Art discipline demands restraint
- :x: Never add drop shadows or depth effects — the power is in flat high-contrast pattern
