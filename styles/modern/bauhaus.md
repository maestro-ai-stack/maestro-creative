---
name: Bauhaus
slug: bauhaus
era: modern
period: "1919–1933"
tags: [geometric, minimal, functional, primary-colors]
formats: [handbook, poster, slides, web]
tone: contemplative
mood: serene
---

# Bauhaus — Form follows function, geometry is the universal language

> Benchmark: Wassily Kandinsky's geometric compositions; Laszlo Moholy-Nagy's photographic and typographic experiments

## Design DNA

1. **Primary color + black/white** — red, blue, yellow are the chromatic vocabulary; all else is derived
2. **Geometric primitives** — circle, triangle, square as fundamental building blocks for all composition
3. **Asymmetric balance** — dynamic equilibrium through weight distribution, not mirror symmetry
4. **Functional clarity** — every element serves a purpose; ornament is eliminated, not hidden
5. **Universal grid** — underlying modular grid governs all spacing and alignment decisions

## Distinction

- vs De Stijl: Bauhaus allows circles, triangles, and diagonal axes; De Stijl restricts to rectangles and orthogonals
- vs Art Deco: both geometric, but Bauhaus strips away luxury and ornament; function over glamour
- vs Constructivism: shares geometric rigor but Bauhaus is pedagogical, not propagandistic

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F5F3EE | Clean warm white ground |
| `--ink` | #1A1A1A | Pure functional black |
| `--ink-light` | #6E6E6E | Neutral mid-gray |
| `--accent` | #D42A2A | Bauhaus red — Kandinsky's square |
| `--accent-secondary` | #1E5FAA | Bauhaus blue — Kandinsky's circle |
| `--accent-light` | #F0C808 | Bauhaus yellow — Kandinsky's triangle |
| `--rule` | #1A1A1A | Black structural rules |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | DM Sans | 700 | Headings — clean geometric sans |
| `--font-body` | Inter | 400 | Body — neutral, highly readable sans |
| `--font-label` | Space Mono | 400 | Labels — geometric monospace |

Google Fonts import: `DM+Sans:wght@500;700&family=Inter:wght@400;600&family=Space+Mono:wght@400;700`

## Decorative Rules

- Primary-colored geometric shapes (circle, triangle, square) as compositional accents
- Black rule lines of varying weight to create visual hierarchy
- Large-scale numerals and letters as graphic elements, not just text
- Asymmetric layouts on a visible modular grid — column widths vary by golden ratio
- No ornamental motifs — color-filled geometry is the only decoration

## CSS Variables

```css
[data-style="bauhaus"] {
  --paper: #F5F3EE;
  --ink: #1A1A1A;
  --ink-light: #6E6E6E;
  --ink-rgb: 26, 26, 26;
  --accent: #D42A2A;
  --accent-secondary: #1E5FAA;
  --accent-light: #F0C808;
  --accent-rgb: 212, 42, 42;
  --rule: #1A1A1A;
  --rule-weight: 2px;
  --rule-accent-weight: 4px;
  --font-heading: 'DM Sans', 'Helvetica Neue', sans-serif;
  --font-body: 'Inter', 'Arial', sans-serif;
  --font-label: 'Space Mono', 'Courier New', monospace;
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

- Do not use serifs or decorative typefaces — Bauhaus demands geometric sans-serif exclusively
- Do not introduce colors beyond primary red/blue/yellow + black/white/gray
- Do not add ornamental borders, flourishes, or decorative motifs
- Do not create symmetrical, centered layouts — Bauhaus balance is asymmetric and dynamic
- Do not use gradients — color is flat and solid, filling geometric shapes
