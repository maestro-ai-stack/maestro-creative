---
name: Gothic
slug: gothic
era: medieval
period: "1100–1500"
tags: [vertical, dark, ornamental, pointed, stained-glass]
formats: [handbook, poster, slides, web]
tone: edgy
mood: energetic
---

# Gothic — Verticality and light piercing stone darkness

> Benchmark: Chartres Cathedral stained glass; Très Riches Heures du Duc de Berry; Sainte-Chapelle

## Design DNA

1. Extreme verticality — tall narrow columns, pointed arches, upward visual thrust in every element
2. Jewel-tone color through stained-glass logic — saturated hues bounded by dark leading lines
3. Pointed arch as master motif — headers, frames, dividers all reference the ogive
4. Light emerging from darkness — dark grounds with luminous color accents, never flat bright surfaces
5. Intricate tracery ornament — complexity serves devotion, geometric subdivision of larger forms

## Distinction

- vs Byzantine: Gothic aspires upward dynamically; Byzantine is static and frontal
- vs Romanesque: Gothic dissolves the wall into light; Romanesque celebrates the massive, solid wall

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #1E1E24 | Deep stone charcoal — cathedral interior |
| `--ink` | #E8E0D4 | Warm parchment white for text on dark |
| `--ink-light` | #A89E90 | Weathered stone for secondary text |
| `--accent` | #2E5FA1 | Chartres blue — stained glass primary |
| `--accent-secondary` | #B8292F | Ruby red — stained glass counterpoint |
| `--accent-light` | #C8A84E | Gold leaf — manuscript illumination |
| `--rule` | #3A3A42 | Dark lead gray — glass leading lines |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Cinzel Decorative | 700 | Titles — blackletter spirit in refined capitals |
| `--font-body` | EB Garamond | 400 | Body — humanist legibility with medieval warmth |
| `--font-label` | Cinzel | 500 | Labels — small inscriptional capitals |

Google Fonts import: `Cinzel+Decorative:wght@700&family=EB+Garamond:wght@400;600&family=Cinzel:wght@500`

## Decorative Rules

- Pointed arch clip-path on hero images and chapter header backgrounds
- Tracery-inspired border patterns using repeating CSS trefoil/quatrefoil shapes
- Stained-glass panel effect: content cards with 2px dark borders and saturated jewel-tone backgrounds
- Drop caps at chapter openings: oversized illuminated initials (3-line drop, accent color)
- Vertical rule accents (1px, accent-light gold) flanking main text column like stone ribs

## CSS Variables

```css
[data-style="gothic"] {
  /* Paper & Ink */
  --paper: #1E1E24;
  --ink: #E8E0D4;
  --ink-light: #A89E90;
  --ink-rgb: 232, 224, 212;

  /* Accent */
  --accent: #2E5FA1;
  --accent-secondary: #B8292F;
  --accent-light: #C8A84E;
  --accent-rgb: 46, 95, 161;

  /* Rules */
  --rule: #3A3A42;
  --rule-weight: 2px;
  --rule-accent-weight: 1px;

  /* Fonts */
  --font-heading: 'Cinzel Decorative', serif;
  --font-body: 'EB Garamond', serif;
  --font-label: 'Cinzel', serif;

  /* Size Scale */
  --fs-h1: 2.6rem;
  --fs-h2: 1.7rem;
  --fs-h3: 1.2rem;
  --fs-body: 1.0rem;
  --fs-caption: 0.75rem;

  /* Spacing */
  --gap-section: 3.2rem;
  --gap-paragraph: 1.1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Mostly safe — red accent is used against neutral backgrounds, not alongside green

## Anti-Slop

- Never use bright white backgrounds — Gothic lives in shadow, light is colored and earned
- Never use horizontal emphasis over vertical — the upward thrust is the defining gesture
- Never apply soft rounded corners — Gothic geometry is pointed, angular, and precise
- Never use sans-serif for headings — Gothic demands serif weight and historical resonance
- Never flatten the palette to pastels — stained glass is deeply saturated, never washed out
