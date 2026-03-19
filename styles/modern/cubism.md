---
name: Cubism
slug: cubism
era: modern
period: "1907–1925"
tags: [geometric, fragmented, multi-perspective, angular]
formats: [handbook, poster, slides, web]
tone: authoritative
mood: dramatic
---

# Cubism — Multiple viewpoints collapsed onto a single plane

> Benchmark: Picasso's *Les Demoiselles d'Avignon*; Braque's *Violin and Candlestick*

## Design DNA

1. **Fragmented planes** — content broken into angular facets that overlap and interpenetrate
2. **Multi-perspective** — elements viewed simultaneously from different angles; no single vanishing point
3. **Muted earth palette** (analytical phase) — ochre, gray, brown, olive dominate; color is structural
4. **Collage integration** — mixed media: type, texture, pattern coexist as equal compositional elements
5. **Shallow depth** — space is compressed; figure and ground merge into a faceted surface

## Distinction

- vs Futurism: both fragment form, but Cubism is still and analytical; Futurism adds speed and motion
- vs Constructivism: Cubism fragments observed reality; Constructivism builds abstract geometric compositions from scratch

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #E8E0D0 | Warm newsprint-toned ground |
| `--ink` | #2A2622 | Deep warm charcoal text |
| `--ink-light` | #7A7368 | Warm gray secondary |
| `--accent` | #8B7B5E | Raw umber — analytical Cubism core |
| `--accent-secondary` | #5C6B50 | Olive green — muted chromatic note |
| `--accent-light` | #C4A872 | Ochre gold — warm facet highlight |
| `--rule` | #9E9486 | Stone-gray dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Archivo Black | 400 | Headings — bold angular grotesque |
| `--font-body` | Source Serif 4 | 400 | Body — grounded serif for readability |
| `--font-label` | Space Mono | 400 | Labels — monospace collage-newspaper feel |

Google Fonts import: `Archivo+Black&family=Source+Serif+4:wght@400;600&family=Space+Mono:wght@400;700`

## Decorative Rules

- Overlapping angular shapes as background composition — transparent faceted planes
- Collage-style mixed typography: different sizes, weights, even orientations in decorative elements
- Diagonal rule lines cutting across the grid at 15–45 degree angles
- Newspaper-texture or stipple-pattern fills inside geometric shapes
- Visible grid lines as structural element, not hidden infrastructure

## CSS Variables

```css
[data-style="cubism"] {
  --paper: #E8E0D0;
  --ink: #2A2622;
  --ink-light: #7A7368;
  --ink-rgb: 42, 38, 34;
  --accent: #8B7B5E;
  --accent-secondary: #5C6B50;
  --accent-light: #C4A872;
  --accent-rgb: 139, 123, 94;
  --rule: #9E9486;
  --rule-weight: 1.5px;
  --rule-accent-weight: 3px;
  --font-heading: 'Archivo Black', 'Impact', sans-serif;
  --font-body: 'Source Serif 4', 'Georgia', serif;
  --font-label: 'Space Mono', 'Courier New', monospace;
  --fs-h1: 2.8rem;
  --fs-h2: 1.85rem;
  --fs-h3: 1.3rem;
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
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- Do not use smooth curves or rounded shapes — all geometry is angular and faceted
- Do not use bright saturated colors for analytical Cubism — the palette is muted and earthy
- Do not maintain a clean, orderly grid — overlapping planes and broken alignment are essential
- Do not use one consistent type size/style throughout — collage variety is part of the language
- Do not add perspective depth or vanishing points — space must remain shallow and compressed
