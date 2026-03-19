---
name: Impressionism
slug: impressionism
era: modern
period: "1860–1890"
tags: [light, broken-color, atmospheric, soft]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Impressionism — Light dissolved into color, moment captured in a glance

> Benchmark: Monet's *Water Lilies* series; Renoir's *Dance at Le Moulin de la Galette*

## Design DNA

1. **Dissolved edges** — no hard borders; elements blend into their background through soft transitions
2. **Broken color** — adjacent hues placed side by side rather than blended; optical mixing over flat fills
3. **Blue-violet shadows** — shadows are never gray or black; they shimmer with complementary color
4. **High-key palette** — overall luminosity (luminosity: brightness quality) stays high; even darks are chromatic
5. **Ephemeral hierarchy** — nothing dominates aggressively; the eye wanders like sunlight on water

## Distinction

- vs Post-Impressionism: Impressionism dissolves form; Post-Impressionism rebuilds it with bold structure
- vs Romanticism: replaces narrative drama with observed atmosphere; no storytelling, only sensation

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F7F3ED | Warm linen ground — sun-bleached canvas |
| `--ink` | #3D4A5C | Blue-gray text — never pure black |
| `--ink-light` | #8E96A3 | Lavender-gray secondary |
| `--accent` | #6A8EC1 | Cerulean blue — open sky |
| `--accent-secondary` | #D4A06A | Warm ochre — afternoon light |
| `--accent-light` | #C3B8D4 | Violet-mauve shadow tone |
| `--rule` | #D1C8BB | Soft warm dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Libre Baskerville | 700 | Headings — refined, slightly soft serif |
| `--font-body` | Source Serif 4 | 400 | Body — clear and warm |
| `--font-label` | Nunito | 400 | Labels — rounded, gentle sans |

Google Fonts import: `Libre+Baskerville:wght@400;700&family=Source+Serif+4:wght@400;600&family=Nunito:wght@400;600`

## Decorative Rules

- Soft gradient overlays on images — simulate atmospheric haze, never sharp masks
- Thin watercolor-style rule lines, slightly irregular weight if possible
- Generous whitespace between elements — air and light need room
- Image borders: none, or a barely-visible 1px tinted line matching shadow tones
- Pull quotes set in italic with extra letter-spacing, floating in margin space

## CSS Variables

```css
[data-style="impressionism"] {
  --paper: #F7F3ED;
  --ink: #3D4A5C;
  --ink-light: #8E96A3;
  --ink-rgb: 61, 74, 92;
  --accent: #6A8EC1;
  --accent-secondary: #D4A06A;
  --accent-light: #C3B8D4;
  --accent-rgb: 106, 142, 193;
  --rule: #D1C8BB;
  --rule-weight: 0.5px;
  --rule-accent-weight: 1px;
  --font-heading: 'Libre Baskerville', 'Georgia', serif;
  --font-body: 'Source Serif 4', 'Palatino', serif;
  --font-label: 'Nunito', 'Verdana', sans-serif;
  --fs-h1: 2.6rem;
  --fs-h2: 1.7rem;
  --fs-h3: 1.2rem;
  --fs-body: 1rem;
  --fs-caption: 0.78rem;
  --gap-section: 3.5rem;
  --gap-paragraph: 1.15rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- Do not use pure black (#000) anywhere — all darks must carry chromatic temperature
- Do not use hard box shadows or solid borders — everything dissolves at edges
- Do not use saturated neon colors — Impressionist color is luminous but never electric
- Do not create rigid grid layouts — allow elements to breathe and overlap softly
- Do not use bold sans-serif type — typography should feel handwritten and light
