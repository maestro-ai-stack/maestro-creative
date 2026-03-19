---
name: Greek Classical
slug: greek
era: ancient
period: "800–31 BCE"
tags: [classical, proportional, marble, column]
formats: [handbook, poster, slides, web]
tone: solemn
mood: timeless
---

# Greek Classical — Harmony through proportion, restraint through reason

> Benchmark: Parthenon frieze; Attic red-figure pottery (Euphronios Krater)

## Design DNA

1. Golden ratio (1:1.618) governs all proportional relationships — column widths, margins, image ratios
2. Bilateral symmetry with subtle optical corrections (entasis) — nothing is mechanically rigid
3. Reductive palette — few colors, precisely placed, never decorative for decoration's sake
4. White space as structural element — the marble ground breathes, not every surface is filled
5. Typographic hierarchy mirrors the classical orders: bold Doric base, refined Ionic detail, ornate Corinthian accent

## Distinction

- vs Egyptian: Greek embraces naturalism, anatomical accuracy, and optical perspective
- vs Roman: Greek is restrained and intellectual; Roman amplifies scale and spectacle

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F7F3ED | Warm marble white |
| `--ink` | #2C2C2C | Near-black for carved inscription feel |
| `--ink-light` | #6B6459 | Weathered stone for secondary text |
| `--accent` | #C1613D | Terracotta red — pottery, architectural trim |
| `--accent-secondary` | #5B6B3E | Olive green — laurel, landscape |
| `--accent-light` | #EDE4D4 | Warm cream for tinted panels |
| `--rule` | #1F3A5F | Aegean navy — meander borders, key patterns |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Cormorant SC | 700 | Titles — small caps evoke lapidary inscription |
| `--font-body` | Cormorant Garamond | 400 | Body — humanist proportions, classical elegance |
| `--font-label` | Josefin Sans | 500 | Labels — clean geometric sans, modern Hellenic |

Google Fonts import: `Cormorant+SC:wght@700&family=Cormorant+Garamond:wght@400;500&family=Josefin+Sans:wght@500`

## Decorative Rules

- Greek key (meander) pattern as section dividers — rendered in CSS border-image or SVG, never as raster
- Column fluting abstracted as fine vertical pinstripes on sidebar elements (1px lines, 4px apart)
- Laurel wreath motifs only at chapter openings, never repeated within body content
- Terracotta accent used exclusively for primary emphasis — never more than one accent per spread
- Bottom-border pediment shape (shallow triangle) on major heading blocks

## CSS Variables

```css
[data-style="greek"] {
  /* Paper & Ink */
  --paper: #F7F3ED;
  --ink: #2C2C2C;
  --ink-light: #6B6459;
  --ink-rgb: 44, 44, 44;

  /* Accent */
  --accent: #C1613D;
  --accent-secondary: #5B6B3E;
  --accent-light: #EDE4D4;
  --accent-rgb: 193, 97, 61;

  /* Rules */
  --rule: #1F3A5F;
  --rule-weight: 1.5px;
  --rule-accent-weight: 3px;

  /* Fonts */
  --font-heading: 'Cormorant SC', serif;
  --font-body: 'Cormorant Garamond', serif;
  --font-label: 'Josefin Sans', sans-serif;

  /* Size Scale */
  --fs-h1: 2.6rem;
  --fs-h2: 1.75rem;
  --fs-h3: 1.2rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.78rem;

  /* Spacing */
  --gap-section: 3.2rem;
  --gap-paragraph: 1.1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Verify with deuteranopia simulation — palette uses both red and green tones

## Anti-Slop

- Never use heavy ornamentation — Greek design is about proportion, not decoration excess
- Never apply gold liberally — Greek polychrome was specific and restrained, not Byzantine gold-flood
- Never use black backgrounds — the marble ground is essential to the aesthetic identity
- Never distort type for decorative effect — letterforms are sacred geometric constructions
- Never use meander pattern as wallpaper fill — it is a border device, always linear
