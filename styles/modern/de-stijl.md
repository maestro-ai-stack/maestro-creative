---
name: De Stijl
slug: de-stijl
era: modern
period: "1917–1931"
tags: [geometric, primary-colors, grid, abstract]
formats: [handbook, poster, slides, web]
tone: authoritative
mood: dramatic
---

# De Stijl — Absolute abstraction through orthogonal purity

> Benchmark: Piet Mondrian's *Composition with Red, Blue, and Yellow*; Gerrit Rietveld's Red and Blue Chair

## Design DNA

1. **Only orthogonals** — horizontal and vertical lines exclusively; diagonals and curves are forbidden
2. **Only primary colors** — red, blue, yellow, plus black, white, and gray; no other hues permitted
3. **Asymmetric grid** — rectangles of varying proportion create dynamic tension without symmetry
4. **Black line structure** — thick black bars define spatial divisions; they are the skeleton of all composition
5. **Neoplastic harmony** — universal balance achieved through opposition of unequal parts

## Distinction

- vs Bauhaus: De Stijl is stricter — no circles, no triangles, no diagonals; only rectangles and orthogonals
- vs Constructivism: De Stijl is spiritual and utopian (utopian: idealized perfection); Constructivism is materialist and political

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FFFFFF | Pure white — the absolute ground |
| `--ink` | #000000 | Pure black — structural lines and text |
| `--ink-light` | #8C8C8C | Neutral gray — rare secondary |
| `--accent` | #DD0100 | Mondrian red — primary force |
| `--accent-secondary` | #0045AD | Mondrian blue — cool counterbalance |
| `--accent-light` | #FAD201 | Mondrian yellow — luminous accent |
| `--rule` | #000000 | Black structural bars |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Montserrat | 800 | Headings — geometric, bold, architectural |
| `--font-body` | Montserrat | 400 | Body — same family, lighter weight for unity |
| `--font-label` | Roboto Mono | 500 | Labels — precise geometric monospace |

Google Fonts import: `Montserrat:wght@400;600;800&family=Roboto+Mono:wght@400;500`

## Decorative Rules

- Thick black bars (4–8px) as primary structural dividers — the Mondrian grid
- Rectangular color blocks as compositional elements, not decoration
- No ornaments, motifs, or illustrations of any kind
- All elements snap to orthogonal grid — no free-floating placement
- Asymmetric balance: large white area counterweighted by small color block

## CSS Variables

```css
[data-style="de-stijl"] {
  --paper: #FFFFFF;
  --ink: #000000;
  --ink-light: #8C8C8C;
  --ink-rgb: 0, 0, 0;
  --accent: #DD0100;
  --accent-secondary: #0045AD;
  --accent-light: #FAD201;
  --accent-rgb: 221, 1, 0;
  --rule: #000000;
  --rule-weight: 4px;
  --rule-accent-weight: 8px;
  --font-heading: 'Montserrat', 'Helvetica Neue', sans-serif;
  --font-body: 'Montserrat', 'Helvetica Neue', sans-serif;
  --font-label: 'Roboto Mono', 'Courier New', monospace;
  --fs-h1: 3rem;
  --fs-h2: 2rem;
  --fs-h3: 1.35rem;
  --fs-body: 1rem;
  --fs-caption: 0.78rem;
  --gap-section: 3rem;
  --gap-paragraph: 1.1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Mostly safe — red accent is used against neutral backgrounds, not alongside green

## Anti-Slop

- Do not use any diagonal lines, curves, or circles — orthogonal geometry only
- Do not introduce any color outside red, blue, yellow, black, white, and gray
- Do not add rounded corners, shadows, or gradients — pure flat geometry
- Do not use decorative typefaces — geometric sans-serif exclusively
- Do not create symmetrical layouts — De Stijl balance is always asymmetric and dynamic
