---
name: Postmodernism
slug: postmodernism
era: postmodern
period: "1975–2000"
tags: [eclectic, ironic, historical-reference, hybrid]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Postmodernism — Everything is a quote, and the quote knows it

> Benchmark: Robert Venturi's *Learning from Las Vegas*, Michael Graves's Portland Building, Charles Jencks's theoretical writings

## Design DNA

1. **Historical pastiche** — classical columns, pediments, and ornament reappear, but knowingly and ironically
2. **Double coding** — works communicate on two levels: popular accessibility and intellectual commentary simultaneously
3. **Eclecticism as principle** — mixing eras, styles, and registers is the method, not the accident
4. **Color as communication** — palette choices reference specific historical or cultural contexts
5. **Ornament rehabilitated** — decoration returns after Modernism's prohibition, but with self-awareness

## Distinction

- vs Deconstructivism: Postmodernism remixes history playfully; Deconstructivism fractures structure aggressively
- vs Memphis: Memphis is one specific postmodern movement with identifiable motifs; Postmodernism is the broader cultural condition

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FFF3E0 | Warm parchment — historical warmth |
| `--ink` | #3E2723 | Deep brown — old-book gravitas |
| `--ink-light` | #8D6E63 | Medium brown — secondary text |
| `--accent` | #E65100 | Terracotta orange — Graves's Portland |
| `--accent-secondary` | #00695C | Verdigris teal — classical patina |
| `--accent-light` | #FFF9C4 | Pale yellow — highlight wash |
| `--rule` | #BCAAA4 | Warm taupe — decorative dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Playfair Display | 700 | Titles — classical serif with contemporary flair |
| `--font-body` | Lora | 400 | Body text — warm, readable transitional serif |
| `--font-label` | Josefin Sans | 400 | Labels — geometric sans, Art Deco echo |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Lora:wght@400;600&family=Josefin+Sans:wght@400;600&display=swap');`

## Decorative Rules

- Section dividers use classical ornament motifs (egg-and-dart, dentil) rendered in flat vector
- Column layouts reference classical proportions but break them deliberately in one dimension
- Pull-quotes framed with exaggerated quotation marks or decorative cartouches
- Headers may use faux-classical pediment shapes or keystones as decorative crowns
- Color blocks reference specific historical palettes (Pompeii red, Georgian green)

## CSS Variables

```css
[data-style="postmodernism"] {
  --paper: #FFF3E0;
  --ink: #3E2723;
  --ink-light: #8D6E63;
  --ink-rgb: 62, 39, 35;
  --accent: #E65100;
  --accent-secondary: #00695C;
  --accent-light: #FFF9C4;
  --accent-rgb: 230, 81, 0;
  --rule: #BCAAA4;
  --rule-weight: 2px;
  --rule-accent-weight: 4px;
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Lora', serif;
  --font-label: 'Josefin Sans', sans-serif;
  --fs-h1: 3rem;
  --fs-h2: 1.9rem;
  --fs-h3: 1.35rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.8rem;
  --gap-section: 3.5rem;
  --gap-paragraph: 1.3rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- :x: Never use a single consistent style throughout — postmodernism demands eclecticism and mixing
- :x: Never use historical elements sincerely without ironic distance — the quotation marks must be visible
- :x: Never use Modernist Swiss-grid purity — the grid should be broken, subverted, or doubled
