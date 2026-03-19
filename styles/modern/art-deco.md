---
name: Art Deco
slug: art-deco
era: modern
period: "1920–1940"
tags: [geometric, luxe, metallic, ornamental]
formats: [handbook, poster, slides, web]
tone: authoritative
mood: dramatic
---

# Art Deco — Glamour crystallized into geometry

> Benchmark: Chrysler Building facade; Erte's fashion illustrations and Harper's Bazaar covers

## Design DNA

1. **Geometric opulence** — chevrons, sunbursts, ziggurats, and stepped forms replace organic curves
2. **Metallic luxe** — gold, chrome, and silver as essential tonal elements, not optional garnish
3. **Symmetrical grandeur** — compositions center on strong vertical axes with radiating symmetry
4. **High contrast** — black against gold, emerald against chrome; drama through opposition
5. **Streamlined elegance** — machine-age sleekness informs every proportion; nothing clumsy or rustic

## Distinction

- vs Art Nouveau: geometric precision replaces organic curves; machine replaces nature
- vs Bauhaus: both geometric, but Deco is ornamental and luxurious; Bauhaus is functional and stripped

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #0D0D0D | Jet black ground — theatrical depth |
| `--ink` | #F0E6D0 | Warm champagne text |
| `--ink-light` | #A69E8E | Muted gold-gray secondary |
| `--accent` | #C9A84C | Polished gold — defining Deco luxe |
| `--accent-secondary` | #1B6B5A | Deep emerald — jewel-tone richness |
| `--accent-light` | #C0C0C0 | Chrome silver — machine-age sheen |
| `--rule` | #C9A84C | Gold dividers matching accent |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Poiret One | 400 | Headings — geometric Deco letterforms |
| `--font-body` | Libre Baskerville | 400 | Body — elegant transitional serif |
| `--font-label` | Josefin Sans | 600 | Labels — geometric, high-waisted sans |

Google Fonts import: `Poiret+One&family=Libre+Baskerville:wght@400;700&family=Josefin+Sans:wght@400;600`

## Decorative Rules

- Sunburst / fan motifs as section openers — radiating lines from a central point
- Stepped or ziggurat-shaped borders for callout boxes
- Thin gold rule lines — single, double, or triple — as primary dividers
- Geometric corner ornaments (chevrons, diamonds) at card or page corners
- Vertical pinstripe patterns as subtle background texture

## CSS Variables

```css
[data-style="art-deco"] {
  --paper: #0D0D0D;
  --ink: #F0E6D0;
  --ink-light: #A69E8E;
  --ink-rgb: 240, 230, 208;
  --accent: #C9A84C;
  --accent-secondary: #1B6B5A;
  --accent-light: #C0C0C0;
  --accent-rgb: 201, 168, 76;
  --rule: #C9A84C;
  --rule-weight: 1px;
  --rule-accent-weight: 2px;
  --font-heading: 'Poiret One', 'Futura', sans-serif;
  --font-body: 'Libre Baskerville', 'Georgia', serif;
  --font-label: 'Josefin Sans', 'Futura', sans-serif;
  --fs-h1: 3rem;
  --fs-h2: 1.9rem;
  --fs-h3: 1.25rem;
  --fs-body: 1rem;
  --fs-caption: 0.78rem;
  --gap-section: 3.5rem;
  --gap-paragraph: 1.2rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- Do not use organic curves or botanical motifs — Deco is geometric and machine-age
- Do not use matte, unsaturated colors — the palette demands metallic sheen and jewel tones
- Do not scatter ornaments asymmetrically — Deco symmetry is axial and deliberate
- Do not use rounded-corner cards — all shapes are angular, stepped, or faceted
- Do not use lightweight thin type — Deco headings are bold and display-scaled
