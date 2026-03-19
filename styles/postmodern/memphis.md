---
name: Memphis
slug: memphis
era: postmodern
period: "1981–1988"
tags: [maximal, colorful, geometric, playful, pattern]
formats: [handbook, poster, slides, web]
tone: authoritative
mood: dramatic
---

# Memphis — Serious fun that refuses good taste

> Benchmark: Ettore Sottsass's *Carlton* bookcase, Memphis Group's 1981 Milan collection, Nathalie du Pasquier's textiles

## Design DNA

1. **Clashing color combinations** — pastels collide with primaries; "harmonious" palettes are deliberately rejected
2. **Geometric primitivism** — triangles, circles, squiggles, and zigzags used as autonomous decorative elements
3. **Terrazzo and laminate patterns** — speckled surfaces and bold material patterns as signature texture
4. **Anti-functionalism** — decoration is the function; ornament is celebrated, not a crime
5. **Asymmetric composition** — elements scattered at dynamic angles, defying grid alignment

## Distinction

- vs Pop Art: Memphis invents its own visual language; Pop Art appropriates existing commercial imagery
- vs Postmodernism (broad): Memphis is a specific design movement with identifiable motifs; Postmodernism is the umbrella attitude

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FFF8E1 | Warm cream — laminate surface |
| `--ink` | #212121 | Near-black — grounding element |
| `--ink-light` | #6D4C41 | Warm brown — secondary text |
| `--accent` | #F50057 | Hot pink — Sottsass signature |
| `--accent-secondary` | #00BCD4 | Cyan — clashing complement |
| `--accent-light` | #FFEB3B | Bright yellow — tertiary pop |
| `--rule` | #7C4DFF | Electric violet — playful dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Fredoka | 600 | Titles — rounded, bubbly, playful |
| `--font-body` | DM Sans | 400 | Body text — clean geometric sans |
| `--font-label` | Space Grotesk | 500 | Labels — quirky but legible |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&family=DM+Sans:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap');`

## Decorative Rules

- Section dividers use zigzag, squiggle, or triangle-strip patterns in alternating colors
- Background surfaces feature CSS-generated terrazzo speckle patterns
- Pull-quotes placed inside geometric shapes (circles, triangles) with contrasting fill
- At least 3 colors visible on every spread — monochrome is forbidden
- Scattered geometric confetti (small triangles, circles, crosses) as ambient decoration

## CSS Variables

```css
[data-style="memphis"] {
  --paper: #FFF8E1;
  --ink: #212121;
  --ink-light: #6D4C41;
  --ink-rgb: 33, 33, 33;
  --accent: #F50057;
  --accent-secondary: #00BCD4;
  --accent-light: #FFEB3B;
  --accent-rgb: 245, 0, 87;
  --rule: #7C4DFF;
  --rule-weight: 3px;
  --rule-accent-weight: 5px;
  --font-heading: 'Fredoka', sans-serif;
  --font-body: 'DM Sans', sans-serif;
  --font-label: 'Space Grotesk', sans-serif;
  --fs-h1: 3.2rem;
  --fs-h2: 2rem;
  --fs-h3: 1.4rem;
  --fs-body: 1rem;
  --fs-caption: 0.8rem;
  --gap-section: 2.5rem;
  --gap-paragraph: 1.2rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- :x: Never use a single-color palette or monochrome — Memphis demands chromatic collision
- :x: Never align all elements to a strict grid — scatter, rotate, and offset deliberately
- :x: Never use realistic textures or photographs as backgrounds — use flat pattern and geometric fills
