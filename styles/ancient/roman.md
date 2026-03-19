---
name: Roman Imperial
slug: roman
era: ancient
period: "509 BCE–476 CE"
tags: [monumental, mosaic, arch, imperial]
formats: [handbook, poster, slides, web]
tone: solemn
mood: timeless
---

# Roman Imperial — Power made visible through scale, order, and material splendor

> Benchmark: Trajan's Column inscriptions; Pompeii Fourth Style wall paintings

## Design DNA

1. Monumental scale — headings command attention like triumphal arch inscriptions
2. Grid discipline borrowed from Roman urban planning (cardo/decumanus) — strict column alignment
3. Material richness — surfaces suggest marble, porphyry, and gilded bronze through color and texture
4. Architectural framing — content enclosed in arch and column structures, not floating
5. Imperium hierarchy — clear chain of visual command from emperor (H1) to citizen (caption)

## Distinction

- vs Greek: Roman amplifies to imperial scale; decorative excess is a feature, not a flaw
- vs Byzantine: Roman is terrestrial and civic; Byzantine transcends into heavenly gold abstraction

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FAF6F0 | Carrara marble white |
| `--ink` | #1E1E1E | Iron-dark inscription black |
| `--ink-light` | #5A5249 | Travertine warm gray |
| `--accent` | #7B2D3B | Tyrian purple-crimson — imperial authority |
| `--accent-secondary` | #C9A84C | Gilded bronze — triumph and victory |
| `--accent-light` | #F0E8DA | Pale limestone tint |
| `--rule` | #8C1A11 | Blood red — Mars, legionary standards |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Cinzel | 800 | Titles — Trajan-column monumental capitals |
| `--font-body` | Spectral | 400 | Body — sturdy, high-contrast Roman serif |
| `--font-label` | Cinzel | 500 | Labels, dates, metadata — inscriptional small size |

Google Fonts import: `Cinzel:wght@500;800&family=Spectral:wght@400;600`

## Decorative Rules

- Triple-rule dividers (thin–thick–thin) between major sections, echoing Roman molding profiles
- Arch-shaped header backgrounds using CSS clip-path for chapter openings
- Mosaic-inspired accent blocks: small square tiles pattern at 8% opacity as section backgrounds
- Laurel and oak leaf borders reserved for title pages and chapter starts only
- SPQR-style small-caps letterspacing (0.15em) on all label-class text

## CSS Variables

```css
[data-style="roman"] {
  /* Paper & Ink */
  --paper: #FAF6F0;
  --ink: #1E1E1E;
  --ink-light: #5A5249;
  --ink-rgb: 30, 30, 30;

  /* Accent */
  --accent: #7B2D3B;
  --accent-secondary: #C9A84C;
  --accent-light: #F0E8DA;
  --accent-rgb: 123, 45, 59;

  /* Rules */
  --rule: #8C1A11;
  --rule-weight: 2px;
  --rule-accent-weight: 4px;

  /* Fonts */
  --font-heading: 'Cinzel', serif;
  --font-body: 'Spectral', serif;
  --font-label: 'Cinzel', serif;

  /* Size Scale */
  --fs-h1: 2.8rem;
  --fs-h2: 1.8rem;
  --fs-h3: 1.3rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.78rem;

  /* Spacing */
  --gap-section: 3rem;
  --gap-paragraph: 1.1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Inherently safe — monochrome palette avoids color distinction issues

## Anti-Slop

- Never use thin, delicate fonts — Roman is bold and commanding, never wispy
- Never center everything — Roman layout uses strong left-aligned axes like inscriptions on stone
- Never use pastel colors — the Roman palette is saturated, mineral, and authoritative
- Never add cartoon or playful elements — gravitas is non-negotiable
- Never simulate 3D marble texture with photos — suggest materiality through color, not image overlays
