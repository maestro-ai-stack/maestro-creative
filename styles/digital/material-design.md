---
name: Material Design
slug: material-design
era: digital
period: "2014–present"
tags: [layered, shadow, grid, systematic]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Material Design — Digital paper with physics and purpose

> Benchmark: Google Material Design specification (2014/2018/2021), Android Lollipop, Google Workspace apps

## Design DNA

1. **Material metaphor** — surfaces behave like physical paper: they stack, cast shadows, and have edges
2. **Elevation system** — z-axis depth communicates hierarchy; higher elements are more important
3. **8dp grid** — all spacing, sizing, and component dimensions snap to an 8-density-pixel baseline grid
4. **Intentional motion** — transitions follow physical laws; elements accelerate and decelerate naturally
5. **Bold color with system** — one primary + one secondary color; surfaces, errors, and states all defined

## Distinction

- vs Flat Design: Material adds deliberate shadow layers and depth; Flat Design is strictly zero-depth
- vs Skeuomorphism: Material's depth is abstract and systematic; Skeuomorphism mimics specific real-world textures

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FAFAFA | Surface — default canvas elevation 0 |
| `--ink` | #212121 | On-surface — high-emphasis text |
| `--ink-light` | #757575 | On-surface — medium-emphasis text |
| `--accent` | #6200EE | Primary — Material purple default |
| `--accent-secondary` | #03DAC6 | Secondary — teal complement |
| `--accent-light` | #F3E5F5 | Primary container — light variant |
| `--rule` | #E0E0E0 | Outline — subtle component borders |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Roboto | 500 | Titles — Material's native typeface |
| `--font-body` | Roboto | 400 | Body text — consistent system face |
| `--font-label` | Roboto Mono | 400 | Labels — monospaced for data/code |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Roboto+Mono:wght@400;500&display=swap');`

## Decorative Rules

- Section dividers are full-width 1px rules or elevation changes (shadow step-up)
- Cards with 1dp–4dp elevation shadows as primary content containers
- Floating action accents use circular shape with highest elevation (6dp–8dp shadow)
- Pull-quotes on elevated card surfaces with left-border accent (4px primary color)
- Color surfaces use the primary color at reduced opacity (8–12%) as container fills

## CSS Variables

```css
[data-style="material-design"] {
  --paper: #FAFAFA;
  --ink: #212121;
  --ink-light: #757575;
  --ink-rgb: 33, 33, 33;
  --accent: #6200EE;
  --accent-secondary: #03DAC6;
  --accent-light: #F3E5F5;
  --accent-rgb: 98, 0, 238;
  --rule: #E0E0E0;
  --rule-weight: 1px;
  --rule-accent-weight: 4px;
  --font-heading: 'Roboto', sans-serif;
  --font-body: 'Roboto', sans-serif;
  --font-label: 'Roboto Mono', monospace;
  --fs-h1: 2.8rem;
  --fs-h2: 1.75rem;
  --fs-h3: 1.25rem;
  --fs-body: 1rem;
  --fs-caption: 0.75rem;
  --gap-section: 3rem;
  --gap-paragraph: 1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- :x: Never use arbitrary spacing — all dimensions must align to the 8px (or 4px half-step) grid
- :x: Never mix shadow styles — elevation shadows must be consistent (same light source, same blur ratios)
- :x: Never use more than one primary + one secondary color — the system restricts palette strictly
