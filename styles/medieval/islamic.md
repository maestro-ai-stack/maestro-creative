---
name: Islamic Geometric
slug: islamic
era: medieval
period: "700–present"
tags: [geometric, ornamental, arabesque, calligraphic]
formats: [handbook, poster, slides, web]
tone: authoritative
mood: dramatic
---

# Islamic Geometric — Infinite pattern as meditation on the divine order

> Benchmark: Alhambra tile work; Topkapi Scroll geometric constructions; Quran pages of Ibn al-Bawwab

## Design DNA

1. Infinite tessellation — patterns extend beyond the frame, implying boundless divine order
2. Geometric construction from circle and line — all ornament derives from compass-and-straightedge
3. No figurative imagery — decoration is abstract: geometry, arabesque (vegetal scroll), and calligraphy
4. Tripartite ornamental system: geometric interlace + biomorphic arabesque + calligraphic inscription
5. Horror vacui with mathematical precision — every surface is filled, but nothing is random

## Distinction

- vs Byzantine: Islamic geometry is mathematically generative; Byzantine mosaic is pictorial and figural
- vs Gothic: Islamic ornament is planar and infinite; Gothic ornament is vertical and finite (pointing to God)

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FAF8F2 | Ivory white — plaster ground, paper |
| `--ink` | #1C2833 | Deep indigo-black — iron gall ink |
| `--ink-light` | #566573 | Blue-gray for secondary text |
| `--accent` | #1A8F7D | Turquoise — Timurid tilework, paradise gardens |
| `--accent-secondary` | #C8A84E | Gold — Quranic illumination, royal commissions |
| `--accent-light` | #E8F4F0 | Pale turquoise wash |
| `--rule` | #1B4F72 | Deep cobalt blue — Iznik, Persian tile |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Playfair Display SC | 700 | Titles — structured small caps with calligraphic spirit |
| `--font-body` | Lora | 400 | Body — warm serif with pen-stroke character |
| `--font-label` | Josefin Sans | 500 | Labels — clean geometric sans echoing tile geometry |

Google Fonts import: `Playfair+Display+SC:wght@700&family=Lora:wght@400;600&family=Josefin+Sans:wght@500`

## Decorative Rules

- Star-and-polygon tessellation borders: 8-point star repeat rendered as SVG or CSS background-image
- Arabesque vine scroll as section dividers — sinuous S-curves with branching half-palmettes
- Frame-within-frame composition: content panels nested inside geometric border frames (double border)
- Calligraphic bismillah-style flourish as chapter opener ornament (decorative only, abstracted)
- Mihrab (pointed horseshoe arch) clip-path on feature images

## CSS Variables

```css
[data-style="islamic"] {
  /* Paper & Ink */
  --paper: #FAF8F2;
  --ink: #1C2833;
  --ink-light: #566573;
  --ink-rgb: 28, 40, 51;

  /* Accent */
  --accent: #1A8F7D;
  --accent-secondary: #C8A84E;
  --accent-light: #E8F4F0;
  --accent-rgb: 26, 143, 125;

  /* Rules */
  --rule: #1B4F72;
  --rule-weight: 1.5px;
  --rule-accent-weight: 3px;

  /* Fonts */
  --font-heading: 'Playfair Display SC', serif;
  --font-body: 'Lora', serif;
  --font-label: 'Josefin Sans', sans-serif;

  /* Size Scale */
  --fs-h1: 2.2rem;
  --fs-h2: 1.6rem;
  --fs-h3: 1.15rem;
  --fs-body: 1.0rem;
  --fs-caption: 0.78rem;

  /* Spacing */
  --gap-section: 2.8rem;
  --gap-paragraph: 1.1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- Never include figurative illustrations — human or animal depiction violates the core aniconism principle
- Never use random scattered ornament — every decorative element must derive from geometric construction
- Never break pattern symmetry casually — asymmetry must be intentional and mathematically motivated
- Never use heavy drop shadows — Islamic surface decoration is flat, planar, and light-filled
- Never combine more than two geometric pattern scales on one page — complexity has hierarchy
