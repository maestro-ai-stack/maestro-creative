---
name: Pop Art
slug: pop-art
era: postmodern
period: "1955–1970"
tags: [bold, colorful, commercial, halftone, ironic]
formats: [handbook, poster, slides, web]
tone: playful
mood: vibrant
---

# Pop Art — Mass culture elevated to high art

> Benchmark: Andy Warhol's *Campbell's Soup Cans*, Roy Lichtenstein's *Whaam!*, Richard Hamilton's collages

## Design DNA

1. **Ben-Day dots and halftone** — mechanical reproduction as aesthetic; the print process becomes visible
2. **Flat, punchy color** — CMYK process colors used boldly; no subtle gradients or tonal blending
3. **Repetition and seriality** — grids of repeated images with color variations (Warhol's Marilyn)
4. **Commercial vernacular** — borrows from advertising, comics, packaging; deliberately lowbrow sources
5. **Bold black outlines** — every form sharply delineated; nothing ambiguous or atmospheric

## Distinction

- vs Abstract Expressionism: Pop Art is cool, ironic, and image-based; AbEx is hot, sincere, and process-based
- vs Memphis: Pop Art references commercial culture literally; Memphis invents its own playful language

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FFFFFF | Clean white — commercial print stock |
| `--ink` | #000000 | Pure black — comic outlines |
| `--ink-light` | #4A4A4A | Halftone grey for secondary text |
| `--accent` | #FF1744 | Process red — Lichtenstein primary |
| `--accent-secondary` | #FFEA00 | Process yellow — bright and flat |
| `--accent-light` | #2979FF | Process blue — CMYK triad |
| `--rule` | #000000 | Heavy black — comic panel borders |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Bangers | 400 | Titles — comic book impact lettering |
| `--font-body` | Work Sans | 400 | Body text — clean commercial sans |
| `--font-label` | Archivo Black | 400 | Labels — bold condensed shout |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Bangers&family=Work+Sans:wght@400;600&family=Archivo+Black&display=swap');`

## Decorative Rules

- Use halftone dot patterns (CSS radial-gradient) as background texture on hero sections
- Section dividers are thick black rules (4–6px), never thin hairlines
- Pull-quotes in speech-bubble shapes with bold black outlines
- Image treatments: high-contrast duotone or posterized to 4–5 flat colors
- Repeating grid layouts (2x2, 3x3) with same image in different color shifts

## CSS Variables

```css
[data-style="pop-art"] {
  --paper: #FFFFFF;
  --ink: #000000;
  --ink-light: #4A4A4A;
  --ink-rgb: 0, 0, 0;
  --accent: #FF1744;
  --accent-secondary: #FFEA00;
  --accent-light: #2979FF;
  --accent-rgb: 255, 23, 68;
  --rule: #000000;
  --rule-weight: 4px;
  --rule-accent-weight: 6px;
  --font-heading: 'Bangers', cursive;
  --font-body: 'Work Sans', sans-serif;
  --font-label: 'Archivo Black', sans-serif;
  --fs-h1: 3.6rem;
  --fs-h2: 2.2rem;
  --fs-h3: 1.5rem;
  --fs-body: 1rem;
  --fs-caption: 0.8rem;
  --gap-section: 3rem;
  --gap-paragraph: 1.2rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Verify with deuteranopia simulation — palette uses both red and green tones

## Anti-Slop

- :x: Never use soft shadows or blur effects — Pop Art is flat and graphic, zero depth illusion
- :x: Never use muted or desaturated colors — every color should be at full commercial intensity
- :x: Never use script or handwritten fonts — Pop Art is mechanically produced, not personal
