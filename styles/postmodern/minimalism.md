---
name: Minimalism
slug: minimalism
era: postmodern
period: "1960–1975"
tags: [minimal, monochrome, space, reduction]
formats: [handbook, poster, slides, web]
tone: contemplative
mood: serene
---

# Minimalism — What you remove is the design

> Benchmark: Donald Judd's aluminum boxes, Agnes Martin's pencil grids, Dan Flavin's fluorescent light installations

## Design DNA

1. **Radical reduction** — strip every element to its essential form; if it can be removed, it must be
2. **Whitespace as material** — empty space is not absence but an active compositional element
3. **Serial repetition** — identical or near-identical units arranged in neutral sequence
4. **Industrial finish** — clean edges, mechanical precision, no evidence of the maker's hand
5. **Single gesture per composition** — one idea, one form, one color relationship per spread

## Distinction

- vs Op Art: Minimalism seeks visual quiet and presence; Op Art seeks retinal agitation
- vs Flat Design: Minimalism is philosophical reduction to essence; Flat Design is a practical UI convention

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FAFAFA | Near-white — gallery wall |
| `--ink` | #212121 | Dense charcoal — not pure black |
| `--ink-light` | #9E9E9E | Neutral grey — whisper-level text |
| `--accent` | #424242 | Dark grey — the "color" is tonal shift |
| `--accent-secondary` | #B0BEC5 | Blue-grey — Judd's galvanized steel |
| `--accent-light` | #F5F5F5 | Off-white — subtle surface distinction |
| `--rule` | #E0E0E0 | Pale grey — hairline divisions |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Outfit | 300 | Titles — light, precise, geometric |
| `--font-body` | Outfit | 400 | Body text — same family, quiet continuity |
| `--font-label` | IBM Plex Mono | 300 | Labels — monospaced, light, systematic |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600&family=IBM+Plex+Mono:wght@300;400&display=swap');`

## Decorative Rules

- Section dividers are single 1px hairline rules, never decorative
- Maximum two levels of typographic hierarchy visible at once
- Images placed with generous margins (minimum 20% of container width)
- No decorative elements whatsoever — every pixel must serve structure or content
- Page numbers in small monospaced type, consistent corner placement

## CSS Variables

```css
[data-style="minimalism"] {
  --paper: #FAFAFA;
  --ink: #212121;
  --ink-light: #9E9E9E;
  --ink-rgb: 33, 33, 33;
  --accent: #424242;
  --accent-secondary: #B0BEC5;
  --accent-light: #F5F5F5;
  --accent-rgb: 66, 66, 66;
  --rule: #E0E0E0;
  --rule-weight: 1px;
  --rule-accent-weight: 1px;
  --font-heading: 'Outfit', sans-serif;
  --font-body: 'Outfit', sans-serif;
  --font-label: 'IBM Plex Mono', monospace;
  --fs-h1: 2.8rem;
  --fs-h2: 1.6rem;
  --fs-h3: 1.2rem;
  --fs-body: 1rem;
  --fs-caption: 0.75rem;
  --gap-section: 5rem;
  --gap-paragraph: 1.5rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Inherently safe — monochrome palette avoids color distinction issues

## Anti-Slop

- :x: Never use more than 3 colors on a single page — tonal variation within grey is the palette
- :x: Never use decorative borders, icons, or ornamental dividers — emptiness is the decoration
- :x: Never bold body text — weight variation is minimal; use space and scale instead
