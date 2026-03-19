---
name: Mannerism
slug: mannerism
era: renaissance
period: "1520–1600"
tags: [elongated, dramatic, anti-classical, vivid]
formats: [handbook, poster, slides, web]
tone: classical
mood: majestic
---

# Mannerism — Elegant distortion that bends classical rules with knowing sophistication

> Benchmark: Pontormo's Deposition (acid palette); Parmigianino's Madonna with Long Neck; Cellini's Perseus

## Design DNA

1. Deliberate distortion — elongated proportions, compressed spaces, and off-center compositions
2. Acid and unexpected color — combinations that classical harmony would reject: pink + green, orange + violet
3. Figura serpentinata — S-curve and spiral movement threading through the layout, never static
4. Spatial ambiguity — foreground and background collapse; elements crowd or float without rational depth
5. Virtuosic complexity — difficulty is the point; layouts display technical mastery over easy legibility

## Distinction

- vs High Renaissance: Mannerism destabilizes what High Renaissance resolved; tension replaces harmony
- vs Baroque: Mannerism is intellectual and cool; Baroque is emotional and theatrical

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F0ECE2 | Warm off-white — slightly yellowed panel |
| `--ink` | #2E2A28 | Warm near-black |
| `--ink-light` | #78706A | Cool-warm gray |
| `--accent` | #7AB648 | Acid green — Pontormo's signature shock |
| `--accent-secondary` | #D1637E | Rose pink — cangiante drapery |
| `--accent-light` | #E6F2D8 | Pale acid wash |
| `--rule` | #9B7EC8 | Violet — the anti-classical accent |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | DM Serif Display | 400 | Titles — high contrast with dramatic flair |
| `--font-body` | Lora | 400 | Body — serif with slight italic tendency, bookish elegance |
| `--font-label` | Raleway | 500 | Labels — geometric modern, tension with serif body |

Google Fonts import: `DM+Serif+Display&family=Lora:wght@400;600&family=Raleway:wght@500`

## Decorative Rules

- Serpentine S-curve dividers: wavy rule lines (SVG path) instead of straight horizontal rules
- Off-center asymmetric image placement — images shift 10-15% from expected center
- Elongated vertical panels: cards and images use tall aspect ratios (2:3 minimum, 1:2 preferred)
- Color clash accent pairs — accent and accent-secondary used adjacent, intentionally discordant
- Italic pull quotes at unexpected angles (CSS transform: rotate(-2deg)) for controlled instability

## CSS Variables

```css
[data-style="mannerism"] {
  /* Paper & Ink */
  --paper: #F0ECE2;
  --ink: #2E2A28;
  --ink-light: #78706A;
  --ink-rgb: 46, 42, 40;

  /* Accent */
  --accent: #7AB648;
  --accent-secondary: #D1637E;
  --accent-light: #E6F2D8;
  --accent-rgb: 122, 182, 72;

  /* Rules */
  --rule: #9B7EC8;
  --rule-weight: 1.5px;
  --rule-accent-weight: 2.5px;

  /* Fonts */
  --font-heading: 'DM Serif Display', serif;
  --font-body: 'Lora', serif;
  --font-label: 'Raleway', sans-serif;

  /* Size Scale */
  --fs-h1: 2.8rem;
  --fs-h2: 1.7rem;
  --fs-h3: 1.15rem;
  --fs-body: 1.0rem;
  --fs-caption: 0.75rem;

  /* Spacing */
  --gap-section: 2.6rem;
  --gap-paragraph: 1.0rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- Never resolve all visual tensions — Mannerism requires at least one deliberate discomfort per spread
- Never use balanced symmetric layouts — asymmetry and off-center gravity are defining traits
- Never stick to safe, harmonious color pairs — the palette must include at least one unexpected combination
- Never make everything legible at first glance — some visual complexity rewards slower reading
- Never use uniform element sizes — scale contrast (very large + very small) creates Mannerist drama
