---
name: Romanesque
slug: romanesque
era: medieval
period: "1000–1200"
tags: [heavy, arch, monumental, earth]
formats: [handbook, poster, slides, web]
tone: solemn
mood: timeless
---

# Romanesque — Mass, gravity, and the round arch hewn from living stone

> Benchmark: Cluny Abbey; Bayeux Tapestry; Autun Cathedral tympanum (Gislebertus)

## Design DNA

1. Massive solidity — thick walls, heavy borders, and dense blocks convey fortress-like permanence
2. Round arch as structural motif — semicircular arches frame headers, images, and navigation
3. Earth-bound palette — colors of stone, soil, iron, and aged timber; nothing ethereal
4. Rhythmic repetition — arcaded colonnades translated into repeating card/column patterns
5. Carved relief logic — text and image feel incised into surface, not floating above it

## Distinction

- vs Gothic: Romanesque is heavy, horizontal, and earthbound; Gothic dissolves mass into vertical light
- vs Roman: Romanesque is rural, monastic, and austere; Roman is urban, imperial, and opulent

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #EDE5D8 | Warm sandstone |
| `--ink` | #2A2520 | Dark umber — charred oak |
| `--ink-light` | #6D6155 | Warm stone gray |
| `--accent` | #8B4513 | Sienna brown — fired clay, Romanesque capitals |
| `--accent-secondary` | #5C6B3A | Forest moss green — monastic gardens |
| `--accent-light` | #DDD2C0 | Pale ashlar |
| `--rule` | #7A6B5D | Iron gray-brown — door hinges, grilles |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Cinzel | 700 | Titles — square Roman capitals, solid and weighty |
| `--font-body` | Source Serif 4 | 400 | Body — robust, workmanlike serif |
| `--font-label` | Alegreya Sans SC | 500 | Labels — humanist small caps, monastic clarity |

Google Fonts import: `Cinzel:wght@700&family=Source+Serif+4:wght@400;600&family=Alegreya+Sans+SC:wght@500`

## Decorative Rules

- Semicircular arch clip-path or border-radius on image tops (round arch, never pointed)
- Thick borders (3–4px) on content blocks — walls are thick, so are frames
- Arcade rhythm: repeating columns of equal-width cards separated by pillar-like vertical rules
- Chevron (zigzag) pattern borders on section dividers — the signature Romanesque molding
- Minimal color accents — brown and green dominate; gold is rare and reserved for initials only

## CSS Variables

```css
[data-style="romanesque"] {
  /* Paper & Ink */
  --paper: #EDE5D8;
  --ink: #2A2520;
  --ink-light: #6D6155;
  --ink-rgb: 42, 37, 32;

  /* Accent */
  --accent: #8B4513;
  --accent-secondary: #5C6B3A;
  --accent-light: #DDD2C0;
  --accent-rgb: 139, 69, 19;

  /* Rules */
  --rule: #7A6B5D;
  --rule-weight: 3px;
  --rule-accent-weight: 4px;

  /* Fonts */
  --font-heading: 'Cinzel', serif;
  --font-body: 'Source Serif 4', serif;
  --font-label: 'Alegreya Sans SC', sans-serif;

  /* Size Scale */
  --fs-h1: 2.4rem;
  --fs-h2: 1.65rem;
  --fs-h3: 1.2rem;
  --fs-body: 1.0rem;
  --fs-caption: 0.78rem;

  /* Spacing */
  --gap-section: 2.6rem;
  --gap-paragraph: 1.0rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Inherently safe — monochrome palette avoids color distinction issues

## Anti-Slop

- Never use thin, delicate lines — Romanesque is massive; minimum border width is 2px
- Never use pointed arches — the round arch is the defining element; pointed = Gothic
- Never use bright saturated colors — the palette is muted, earthy, and mineral
- Never add transparency or glassmorphism effects — stone is opaque and heavy
- Never use light, airy spacing — density and compression define the Romanesque wall
