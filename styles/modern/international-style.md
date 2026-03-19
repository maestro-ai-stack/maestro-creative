---
name: International Typographic Style
slug: international-style
era: modern
period: "1950–1980"
tags: [grid, helvetica, clean, corporate]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# International Typographic Style — The grid as universal communication

> Benchmark: Josef Muller-Brockmann's concert posters; Massimo Vignelli's New York subway map and Knoll identity

## Design DNA

1. **Mathematical grid** — all elements align to a rigorous modular grid; no eyeballed placement
2. **Sans-serif purity** — Helvetica, Univers, or Akzidenz-Grotesk; serif type is structurally excluded
3. **Objective photography** — images are documentary, uncropped, and speak for themselves
4. **Flush-left ragged-right** — text never justified; the ragged edge is honest and functional
5. **White space as element** — emptiness is active, structural, and proportional to the grid

## Distinction

- vs Bauhaus: International Style codifies Bauhaus experiments into a repeatable system; more corporate, less experimental
- vs De Stijl: both grid-based, but International Style uses photography and is typographically driven rather than painterly

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FFFFFF | Clean white ground |
| `--ink` | #1A1A1A | Near-black text |
| `--ink-light` | #6E6E6E | Mid-gray secondary |
| `--accent` | #E03C31 | Signal red — single accent color |
| `--accent-secondary` | #1A1A1A | Black doubles as structural accent |
| `--accent-light` | #E8E8E8 | Light gray — tint blocks |
| `--rule` | #CCCCCC | Neutral grid-line gray |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Inter | 700 | Headings — contemporary Helvetica successor |
| `--font-body` | Inter | 400 | Body — same family for systematic unity |
| `--font-label` | JetBrains Mono | 400 | Labels — technical monospace for data |

Google Fonts import: `Inter:wght@400;500;700&family=JetBrains+Mono:wght@400;500`

## Decorative Rules

- Visible grid lines as structural guides — thin gray lines at column boundaries
- Rule lines in single weight only — no thick-thin variation
- No ornamental elements whatsoever — decoration is a grid violation
- Flush-left alignment for all text blocks — never centered or justified
- Generous, proportional margins — white space is as deliberate as filled space

## CSS Variables

```css
[data-style="international-style"] {
  --paper: #FFFFFF;
  --ink: #1A1A1A;
  --ink-light: #6E6E6E;
  --ink-rgb: 26, 26, 26;
  --accent: #E03C31;
  --accent-secondary: #1A1A1A;
  --accent-light: #E8E8E8;
  --accent-rgb: 224, 60, 49;
  --rule: #CCCCCC;
  --rule-weight: 1px;
  --rule-accent-weight: 2px;
  --font-heading: 'Inter', 'Helvetica Neue', 'Helvetica', sans-serif;
  --font-body: 'Inter', 'Helvetica Neue', 'Helvetica', sans-serif;
  --font-label: 'JetBrains Mono', 'Menlo', monospace;
  --fs-h1: 2.8rem;
  --fs-h2: 1.8rem;
  --fs-h3: 1.25rem;
  --fs-body: 1rem;
  --fs-caption: 0.78rem;
  --gap-section: 3rem;
  --gap-paragraph: 1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Mostly safe — red accent is used against neutral backgrounds, not alongside green

## Anti-Slop

- Do not use serif typefaces — sans-serif is the only permitted category
- Do not center-align text — flush-left ragged-right is the canonical alignment
- Do not add decorative borders, ornaments, or graphic embellishments
- Do not use more than one accent color — restraint defines the style
- Do not break the grid — every element, including images, must snap to column boundaries
