---
name: Neumorphism
slug: neumorphism
era: digital
period: "2019–2021"
tags: [soft, shadow, minimal, extruded]
formats: [handbook, poster, slides, web]
tone: contemplative
mood: serene
---

# Neumorphism — Soft extrusion from a monochrome skin

> Benchmark: Alexander Plyuto's 2019 Dribbble explorations, Skeuomorphism 2.0 trend, soft UI movement

## Design DNA

1. **Dual shadow extrusion** — every element has both a light shadow (upper-left) and dark shadow (lower-right) creating a pillowed effect
2. **Monochrome surface** — background and foreground share the same hue; depth comes only from shadows
3. **Soft, diffused edges** — no hard borders; elements emerge from the surface like bas-relief
4. **Inset and outset states** — pressed (concave) and raised (convex) are the two interaction states
5. **Extreme restraint** — minimal color; the shadow play is the entire visual language

## Distinction

- vs Glassmorphism: Neumorphism is opaque and extruded from a solid surface; Glassmorphism is translucent and layered
- vs Skeuomorphism: Neumorphism is abstract and monochrome; Skeuomorphism mimics specific real textures

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #E0E5EC | Neutral blue-grey — the universal surface |
| `--ink` | #2D3436 | Dark charcoal — readable on pale surface |
| `--ink-light` | #9BA4B0 | Mid grey — secondary labels |
| `--accent` | #6C5CE7 | Soft purple — sparingly for active states |
| `--accent-secondary` | #00B894 | Muted teal — secondary interactive |
| `--accent-light` | #DFE6E9 | Near-surface grey — subtle container |
| `--rule` | #D1D9E6 | Shadow-light — the lighter dual shadow |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Nunito | 700 | Titles — soft, rounded, matching the pillowed aesthetic |
| `--font-body` | Nunito | 400 | Body text — same family for visual unity |
| `--font-label` | Nunito | 600 | Labels — semi-bold for soft emphasis |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap');`

## Decorative Rules

- All containers use dual box-shadow: `8px 8px 16px #b8bec7, -8px -8px 16px #ffffff`
- Inset elements (inputs, pressed buttons) use `inset` shadows with same values
- Section dividers are raised bars extruded from the surface, not flat lines
- Pull-quotes on raised neumorphic panels with slightly stronger shadow spread
- No visible borders — depth separation comes exclusively from shadow pairs

## CSS Variables

```css
[data-style="neumorphism"] {
  --paper: #E0E5EC;
  --ink: #2D3436;
  --ink-light: #9BA4B0;
  --ink-rgb: 45, 52, 54;
  --accent: #6C5CE7;
  --accent-secondary: #00B894;
  --accent-light: #DFE6E9;
  --accent-rgb: 108, 92, 231;
  --rule: #D1D9E6;
  --rule-weight: 0px;
  --rule-accent-weight: 0px;
  --font-heading: 'Nunito', sans-serif;
  --font-body: 'Nunito', sans-serif;
  --font-label: 'Nunito', sans-serif;
  --fs-h1: 2.6rem;
  --fs-h2: 1.7rem;
  --fs-h3: 1.25rem;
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
- Color-blind safe: Inherently safe — muted, limited palette avoids problematic color pairs

## Anti-Slop

- :x: Never use flat colored backgrounds that differ from the surface — all elements share the same base hue
- :x: Never use visible borders or outlines — depth comes exclusively from dual shadow pairs
- :x: Never use high-contrast accent colors on large surfaces — color is a whisper, not a shout
