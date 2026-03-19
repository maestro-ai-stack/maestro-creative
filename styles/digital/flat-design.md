---
name: Flat Design
slug: flat-design
era: digital
period: "2012–present"
tags: [minimal, clean, geometric, colorful]
formats: [handbook, poster, slides, web]
tone: contemplative
mood: serene
---

# Flat Design — Honest pixels with nowhere to hide

> Benchmark: Windows 8 Metro interface, early iOS 7, Swiss Style digital revival

## Design DNA

1. **Zero depth illusion** — no shadows, gradients, bevels, or textures; every surface is perfectly flat
2. **Bold simple color** — limited palette of bright, saturated, distinct hues used as primary identifiers
3. **Geometric iconography** — icons and illustrations built from basic shapes; circles, rectangles, triangles
4. **Generous whitespace** — content breathes; spacing does the work that borders and shadows used to do
5. **Typography as hierarchy** — size, weight, and color of text create structure without decorative aids

## Distinction

- vs Material Design: Flat Design has zero depth; Material Design adds deliberate shadow layers and elevation
- vs Minimalism: Flat Design is colorful and practical; Minimalism is philosophical and often monochrome

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FFFFFF | Pure white — clean digital canvas |
| `--ink` | #2C3E50 | Dark navy — softer than pure black |
| `--ink-light` | #7F8C8D | Cool grey — secondary text |
| `--accent` | #E74C3C | Flat red — action and emphasis |
| `--accent-secondary` | #3498DB | Flat blue — links and interactive |
| `--accent-light` | #ECF0F1 | Silver grey — subtle surface |
| `--rule` | #BDC3C7 | Light grey — minimal dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Montserrat | 700 | Titles — geometric, bold, clean |
| `--font-body` | Open Sans | 400 | Body text — neutral, highly legible |
| `--font-label` | Montserrat | 500 | Labels — same family, medium weight |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700;800&family=Open+Sans:wght@400;600&display=swap');`

## Decorative Rules

- Section dividers are single-color flat bars (full-width, 4px height) or absent entirely
- Icons are solid-fill geometric shapes, never outlined or stroked
- Pull-quotes use oversized colored quotation marks, no boxes or borders
- Image treatments: flat-color overlays or duotone; never natural photography without treatment
- Backgrounds alternate between white and a single flat accent color per section

## CSS Variables

```css
[data-style="flat-design"] {
  --paper: #FFFFFF;
  --ink: #2C3E50;
  --ink-light: #7F8C8D;
  --ink-rgb: 44, 62, 80;
  --accent: #E74C3C;
  --accent-secondary: #3498DB;
  --accent-light: #ECF0F1;
  --accent-rgb: 231, 76, 60;
  --rule: #BDC3C7;
  --rule-weight: 1px;
  --rule-accent-weight: 4px;
  --font-heading: 'Montserrat', sans-serif;
  --font-body: 'Open Sans', sans-serif;
  --font-label: 'Montserrat', sans-serif;
  --fs-h1: 2.8rem;
  --fs-h2: 1.8rem;
  --fs-h3: 1.3rem;
  --fs-body: 1rem;
  --fs-caption: 0.8rem;
  --gap-section: 3rem;
  --gap-paragraph: 1.2rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Verify with deuteranopia simulation — palette uses both red and green tones

## Anti-Slop

- :x: Never use drop shadows, box shadows, or text shadows — flatness is non-negotiable
- :x: Never use gradients — each color area is a single solid value
- :x: Never use rounded photo thumbnails or circular avatar crops with borders — keep shapes simple and borderless
