---
name: High Renaissance
slug: high-renaissance
era: renaissance
period: "1490–1530"
tags: [classical, harmony, monumental, sfumato]
formats: [handbook, poster, slides, web]
tone: classical
mood: majestic
---

# High Renaissance — Effortless mastery where every element achieves ideal balance

> Benchmark: Leonardo's Last Supper (pyramidal composition); Raphael's School of Athens (spatial harmony)

## Design DNA

1. Pyramidal composition — visual weight resolves to a stable triangular structure on every page
2. Sfumato atmosphere — soft tonal transitions, no harsh edges; elements breathe into each other
3. Sprezzatura — apparent effortlessness concealing precise calculation; nothing looks labored
4. Monumental yet human — large scale that remains intimate; grandeur without intimidation
5. Chromatic balance — warm and cool colors in equilibrium, never dominated by a single temperature

## Distinction

- vs Early Renaissance: High Renaissance conceals its mathematics; Early Renaissance celebrates the construction
- vs Mannerism: High Renaissance resolves tension into harmony; Mannerism deliberately introduces instability

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F8F4EC | Warm vellum — oil painting ground |
| `--ink` | #2A2623 | Soft charcoal — Leonardo's chalk |
| `--ink-light` | #6E665C | Smoky gray-brown — sfumato haze |
| `--accent` | #3B6A8C | Madonna blue — ultramarine, balanced and calm |
| `--accent-secondary` | #A85C38 | Venetian red — warm counterbalance |
| `--accent-light` | #ECE6D8 | Golden varnish wash |
| `--rule` | #8C7E6E | Warm bronze — frame molding |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Playfair Display | 700 | Titles — high-contrast elegance with classical poise |
| `--font-body` | Crimson Pro | 400 | Body — balanced, warm, and impeccably legible |
| `--font-label` | Cormorant SC | 500 | Labels — refined small caps with humanist grace |

Google Fonts import: `Playfair+Display:wght@700&family=Crimson+Pro:wght@400;600&family=Cormorant+SC:wght@500`

## Decorative Rules

- Soft box-shadow (0 2px 12px rgba) on image panels — suggests oil painting's atmospheric depth
- Pyramidal layout: hero image top-center, supporting content widening below in balanced columns
- Thin single-rule dividers (1px, warm bronze) — understated, never competing with content
- Generous white space proportioned by golden section — margins are never arbitrary
- Cartouche-shaped frames (rounded rectangle with scroll ends) for pull quotes and callouts

## CSS Variables

```css
[data-style="high-renaissance"] {
  /* Paper & Ink */
  --paper: #F8F4EC;
  --ink: #2A2623;
  --ink-light: #6E665C;
  --ink-rgb: 42, 38, 35;

  /* Accent */
  --accent: #3B6A8C;
  --accent-secondary: #A85C38;
  --accent-light: #ECE6D8;
  --accent-rgb: 59, 106, 140;

  /* Rules */
  --rule: #8C7E6E;
  --rule-weight: 1px;
  --rule-accent-weight: 2px;

  /* Fonts */
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Crimson Pro', serif;
  --font-label: 'Cormorant SC', serif;

  /* Size Scale */
  --fs-h1: 2.6rem;
  --fs-h2: 1.75rem;
  --fs-h3: 1.2rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.8rem;

  /* Spacing */
  --gap-section: 3.2rem;
  --gap-paragraph: 1.15rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Inherently safe — monochrome palette avoids color distinction issues

## Anti-Slop

- Never use hard-edged flat color blocks — sfumato demands soft transitions and tonal subtlety
- Never create visual tension or deliberate awkwardness — harmony and resolution are mandatory
- Never use asymmetric layouts without counterbalance — every visual weight must be resolved
- Never use harsh pure black — the darkest tone is warm charcoal, never cold #000000
- Never add gratuitous decoration — sprezzatura means every ornament appears inevitable, not added
