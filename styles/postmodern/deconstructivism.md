---
name: Deconstructivism
slug: deconstructivism
era: postmodern
period: "1980–2000"
tags: [fragmented, angular, chaotic, layered]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Deconstructivism — Structure made visible through its own fracture

> Benchmark: Frank Gehry's Guggenheim Bilbao, Zaha Hadid's early paintings, David Carson's *Ray Gun* magazine

## Design DNA

1. **Fragmentation over unity** — compositions shatter into overlapping, colliding planes
2. **Layered transparency** — text and image stack with visible overlap; nothing sits cleanly on one plane
3. **Angular distortion** — forms skewed, rotated, and warped; orthogonal alignment is the enemy
4. **Visible tension** — elements appear to push against each other; structural stress is the aesthetic
5. **Anti-legibility as statement** — in graphic applications (Carson), readability is sacrificed for expressive form

## Distinction

- vs Postmodernism (broad): Deconstructivism explodes structure aggressively; Postmodernism playfully remixes historical styles
- vs Brutalism (web): Deconstructivism is sophisticated and layered; Web Brutalism is deliberately crude and raw

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F5F5F5 | Cool neutral grey — concrete surface |
| `--ink` | #1B1B1B | Near-black — dense primary text |
| `--ink-light` | #78909C | Blue-grey — secondary/layered text |
| `--accent` | #D50000 | Aggressive red — warning, disruption |
| `--accent-secondary` | #263238 | Dark blue-grey — structural depth |
| `--accent-light` | #ECEFF1 | Pale grey — ghost layer behind fragments |
| `--rule` | #455A64 | Steel grey — fractured dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Bebas Neue | 400 | Titles — condensed, angular, architectural |
| `--font-body` | Barlow | 400 | Body text — industrial, clean under chaos |
| `--font-label` | Fira Code | 400 | Labels — monospaced, technical precision |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@400;600;700&family=Fira+Code:wght@400;500&display=swap');`

## Decorative Rules

- Section dividers are fractured — multiple short lines at different angles, not continuous
- Text blocks rotated 2–5 degrees from horizontal to create visual tension
- Overlapping semi-transparent panels (opacity 0.6–0.85) create depth layers
- Pull-quotes break out of their containers, crossing column boundaries
- Page numbers placed at unconventional positions (mid-margin, rotated vertical)

## CSS Variables

```css
[data-style="deconstructivism"] {
  --paper: #F5F5F5;
  --ink: #1B1B1B;
  --ink-light: #78909C;
  --ink-rgb: 27, 27, 27;
  --accent: #D50000;
  --accent-secondary: #263238;
  --accent-light: #ECEFF1;
  --accent-rgb: 213, 0, 0;
  --rule: #455A64;
  --rule-weight: 2px;
  --rule-accent-weight: 4px;
  --font-heading: 'Bebas Neue', sans-serif;
  --font-body: 'Barlow', sans-serif;
  --font-label: 'Fira Code', monospace;
  --fs-h1: 3.8rem;
  --fs-h2: 2.2rem;
  --fs-h3: 1.4rem;
  --fs-body: 1rem;
  --fs-caption: 0.78rem;
  --gap-section: 3rem;
  --gap-paragraph: 1.2rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Mostly safe — red accent is used against neutral backgrounds, not alongside green

## Anti-Slop

- :x: Never center-align or symmetrically compose — deconstructivism is fundamentally asymmetric
- :x: Never use rounded corners or soft shapes — all forms should be angular and sharp
- :x: Never place text neatly inside containers — text should overlap, escape, and collide with boundaries
