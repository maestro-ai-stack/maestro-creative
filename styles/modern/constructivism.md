---
name: Constructivism
slug: constructivism
era: modern
period: "1913–1940"
tags: [geometric, political, red-black, angular]
formats: [handbook, poster, slides, web]
tone: authoritative
mood: dramatic
---

# Constructivism — Art as engineering for social revolution

> Benchmark: Alexander Rodchenko's photomontages; El Lissitzky's *Beat the Whites with the Red Wedge*

## Design DNA

1. **Red-black-white triad** — the absolute core palette; all other color is suspect
2. **Diagonal composition** — dynamic angular thrusts convey revolutionary energy and forward motion
3. **Photomontage** — photography cut and reassembled as political communication tool
4. **Bold geometric forms** — circles, triangles, and bars as primary compositional building blocks
5. **Typography as architecture** — letters are structural elements, not just carriers of meaning; scale varies drastically

## Distinction

- vs Bauhaus: both geometric and functional, but Constructivism is politically charged and propagandistic; Bauhaus is pedagogical
- vs De Stijl: Constructivism uses diagonals and photomontage; De Stijl is strictly orthogonal and painterly

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F2EDE4 | Off-white poster stock |
| `--ink` | #1A1A1A | Pure near-black text and mass |
| `--ink-light` | #5C5C5C | Medium gray secondary |
| `--accent` | #CC1B1B | Soviet red — revolution, urgency |
| `--accent-secondary` | #1A1A1A | Black doubles as secondary accent |
| `--accent-light` | #D4CCBC | Warm gray — subtle third tone |
| `--rule` | #CC1B1B | Red rule lines — always charged |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Oswald | 700 | Headings — condensed bold, poster authority |
| `--font-body` | PT Sans | 400 | Body — Soviet-era workhorse sans-serif |
| `--font-label` | Russo One | 400 | Labels — Cyrillic-inflected display |

Google Fonts import: `Oswald:wght@500;700&family=PT+Sans:wght@400;700&family=Russo+One`

## Decorative Rules

- Large geometric shapes (wedges, circles, bars) as primary compositional elements
- Diagonal red bars slashing across the layout at 30–60 degree angles
- Heavy black borders and masses framing content areas
- Typography at extreme scale contrasts — 6x difference between headline and body
- No ornamental decoration whatsoever — geometry IS the decoration

## CSS Variables

```css
[data-style="constructivism"] {
  --paper: #F2EDE4;
  --ink: #1A1A1A;
  --ink-light: #5C5C5C;
  --ink-rgb: 26, 26, 26;
  --accent: #CC1B1B;
  --accent-secondary: #1A1A1A;
  --accent-light: #D4CCBC;
  --accent-rgb: 204, 27, 27;
  --rule: #CC1B1B;
  --rule-weight: 3px;
  --rule-accent-weight: 6px;
  --font-heading: 'Oswald', 'Impact', sans-serif;
  --font-body: 'PT Sans', 'Helvetica', sans-serif;
  --font-label: 'Russo One', 'Arial Black', sans-serif;
  --fs-h1: 4rem;
  --fs-h2: 2.2rem;
  --fs-h3: 1.4rem;
  --fs-body: 1rem;
  --fs-caption: 0.78rem;
  --gap-section: 2.5rem;
  --gap-paragraph: 1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Mostly safe — red accent is used against neutral backgrounds, not alongside green

## Anti-Slop

- Do not introduce colors beyond red, black, white, and gray — the restricted palette is ideological
- Do not use serifs or decorative type — Constructivism demands industrial sans-serif
- Do not create balanced, centered compositions — dynamic diagonals and asymmetry are required
- Do not add ornamental flourishes — every element must be structurally functional
- Do not use thin delicate lines — all rules and borders are bold and commanding
