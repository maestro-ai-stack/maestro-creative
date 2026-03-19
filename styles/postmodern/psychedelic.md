---
name: Psychedelic
slug: psychedelic
era: postmodern
period: "1965–1975"
tags: [colorful, swirl, maximal, trippy]
formats: [handbook, poster, slides, web]
tone: playful
mood: vibrant
---

# Psychedelic — Consciousness expanded through visual overload

> Benchmark: Wes Wilson's Fillmore posters, Peter Max's cosmic landscapes, Victor Moscoso's vibrating color

## Design DNA

1. **Vibrating color juxtapositions** — complementary hues at equal value placed adjacent to create optical buzz
2. **Fluid organic letterforms** — text melts, warps, and flows into illustration; legibility is secondary to experience
3. **Horror vacui** — every surface filled; swirls, paisleys, and organic forms consume all negative space
4. **Symmetrical mandala structures** — radial compositions suggest altered perception and mystical order
5. **Art Nouveau revival** — Mucha's flowing lines reinterpreted through a lysergic lens

## Distinction

- vs Op Art: Psychedelic uses organic flowing forms and full spectrum color; Op Art uses geometric precision and monochrome
- vs Vaporwave: Psychedelic is hand-drawn and countercultural; Vaporwave is digital and nostalgically ironic

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #1A0533 | Deep purple-black — blacklight backdrop |
| `--ink` | #FFFFFF | White — reversed for dark ground |
| `--ink-light` | #CE93D8 | Pale orchid — secondary text |
| `--accent` | #FF6D00 | Electric orange — Day-Glo primary |
| `--accent-secondary` | #00E676 | Acid green — hallucinatory vibration |
| `--accent-light` | #E040FB | Hot magenta — neon glow |
| `--rule` | #FFEA00 | Yellow — high-vis divider against dark |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Righteous | 400 | Titles — rounded, flowing, 60s revival |
| `--font-body` | Quicksand | 400 | Body text — soft geometric, readable |
| `--font-label` | Quicksand | 700 | Labels — same family, bold for contrast |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Righteous&family=Quicksand:wght@400;600;700&display=swap');`

## Decorative Rules

- Section dividers use wavy or spiraling line patterns, never straight rules
- Hero sections feature radial gradient backgrounds with 3+ color stops
- Pull-quotes enclosed in organic blob shapes with vibrating color borders
- Background textures use subtle swirl or paisley patterns at low opacity
- Chapter openings use mandala-structured layouts radiating from center

## CSS Variables

```css
[data-style="psychedelic"] {
  --paper: #1A0533;
  --ink: #FFFFFF;
  --ink-light: #CE93D8;
  --ink-rgb: 255, 255, 255;
  --accent: #FF6D00;
  --accent-secondary: #00E676;
  --accent-light: #E040FB;
  --accent-rgb: 255, 109, 0;
  --rule: #FFEA00;
  --rule-weight: 3px;
  --rule-accent-weight: 5px;
  --font-heading: 'Righteous', cursive;
  --font-body: 'Quicksand', sans-serif;
  --font-label: 'Quicksand', sans-serif;
  --fs-h1: 3.5rem;
  --fs-h2: 2rem;
  --fs-h3: 1.4rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.8rem;
  --gap-section: 3rem;
  --gap-paragraph: 1.3rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- :x: Never use clean geometric shapes or sharp corners — every form should flow and undulate
- :x: Never use a single flat background color — always layer gradients, textures, or patterns
- :x: Never use conventional grid layouts — psychedelic design breaks the grid with organic placement
