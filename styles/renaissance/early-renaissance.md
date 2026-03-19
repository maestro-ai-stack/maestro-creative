---
name: Early Renaissance
slug: early-renaissance
era: renaissance
period: "1400–1490"
tags: [proportional, perspective, humanist, fresco]
formats: [handbook, poster, slides, web]
tone: classical
mood: majestic
---

# Early Renaissance — Humanist clarity where mathematics meets fresco light

> Benchmark: Masaccio's Trinity (linear perspective); Piero della Francesca's Flagellation; Alberti's De Pictura

## Design DNA

1. Linear perspective — vanishing-point composition creates rational, measurable space
2. Fresco palette — chalky, mineral pigments on wet plaster: muted earth tones and soft blues
3. Humanist proportion — Vitruvian man logic; layouts based on simple integer ratios (1:2, 2:3, 3:5)
4. Architectural framing — content structured within arches, pilasters, and entablatures from Brunelleschi
5. Clarity over decoration — every element serves legibility; ornament is restrained and structural

## Distinction

- vs High Renaissance: Early Renaissance is experimental and mathematical; High Renaissance achieves effortless mastery
- vs Gothic: Early Renaissance rejects verticality for balanced horizontal-vertical harmony

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F5F0E4 | Warm plaster white — intonaco ground |
| `--ink` | #2B2822 | Umber-black — sinopia drawing |
| `--ink-light` | #7A7062 | Warm gray-brown — aged fresco tone |
| `--accent` | #6B8FA3 | Fresco blue — Fra Angelico's azurite |
| `--accent-secondary` | #B06B4A | Terra di Siena — warm earth red |
| `--accent-light` | #E8E2D2 | Pale lime plaster |
| `--rule` | #9B8E7A | Sandy ochre — architectural molding |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Cormorant Garamond | 700 | Titles — humanist serif, classical inscription feel |
| `--font-body` | Crimson Pro | 400 | Body — Renaissance book type with humanist axis |
| `--font-label` | Alegreya Sans | 500 | Labels — clean humanist sans |

Google Fonts import: `Cormorant+Garamond:wght@400;700&family=Crimson+Pro:wght@400;600&family=Alegreya+Sans:wght@500`

## Decorative Rules

- Architectural pilaster frames on sidebar elements — thin vertical rules with a simple capital shape at top
- Egg-and-dart border pattern on section dividers (abstracted to alternating ovals and points in CSS)
- Generous margins reflecting Albertian picture-plane logic — content is a window, frame is essential
- Drop caps in accent color at chapter openings, 2-line height, serif font matching headings
- Subtle perspective grid lines at 3% opacity as section backgrounds for feature spreads

## CSS Variables

```css
[data-style="early-renaissance"] {
  /* Paper & Ink */
  --paper: #F5F0E4;
  --ink: #2B2822;
  --ink-light: #7A7062;
  --ink-rgb: 43, 40, 34;

  /* Accent */
  --accent: #6B8FA3;
  --accent-secondary: #B06B4A;
  --accent-light: #E8E2D2;
  --accent-rgb: 107, 143, 163;

  /* Rules */
  --rule: #9B8E7A;
  --rule-weight: 1px;
  --rule-accent-weight: 2px;

  /* Fonts */
  --font-heading: 'Cormorant Garamond', serif;
  --font-body: 'Crimson Pro', serif;
  --font-label: 'Alegreya Sans', sans-serif;

  /* Size Scale */
  --fs-h1: 2.4rem;
  --fs-h2: 1.65rem;
  --fs-h3: 1.15rem;
  --fs-body: 1.0rem;
  --fs-caption: 0.78rem;

  /* Spacing */
  --gap-section: 3.0rem;
  --gap-paragraph: 1.1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Mostly safe — red accent is used against neutral backgrounds, not alongside green

## Anti-Slop

- Never use heavy ornamentation — Early Renaissance values mathematical clarity over decorative excess
- Never use saturated pure hues — fresco pigments are chalky, muted by the lime plaster ground
- Never break the grid with arbitrary asymmetry — proportion is the intellectual foundation
- Never use dark backgrounds — fresco works on light plaster; the ground is always luminous
- Never mix typefaces excessively — humanist consistency mirrors the singular authorial voice
