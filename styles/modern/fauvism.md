---
name: Fauvism
slug: fauvism
era: modern
period: "1904–1910"
tags: [wild-color, flat, bold, liberated]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Fauvism — Color unchained from description, pure visual joy

> Benchmark: Henri Matisse's *Woman with a Hat*; Andre Derain's *Charing Cross Bridge*

## Design DNA

1. **Pure unmixed color** — hues straight from the tube; no muddy blending or tonal modeling
2. **Arbitrary color mapping** — green faces, red trees, yellow skies; color serves emotion, not depiction
3. **Flat planes** — minimal depth or perspective; areas of solid color sit on the surface
4. **Bold simplification** — forms reduced to essentials; detail stripped to amplify chromatic impact
5. **Joyful energy** — despite the "wild beast" (fauve) label, the spirit is celebratory and liberated

## Distinction

- vs Expressionism: both use non-naturalistic color, but Fauvism is joyful and decorative; Expressionism is anguished
- vs Post-Impressionism: Fauvism pushes color freedom further, abandoning all representational logic

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FFF8E7 | Bright warm cream — sunlit canvas |
| `--ink` | #1A2744 | Deep indigo-navy text |
| `--ink-light` | #5A6478 | Cool blue-gray secondary |
| `--accent` | #E5352B | Vermilion red — pure pigment energy |
| `--accent-secondary` | #F5A623 | Cadmium orange — solar warmth |
| `--accent-light` | #2E8B57 | Viridian green — complementary punch |
| `--rule` | #3C7BC7 | Cobalt blue dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Poppins | 800 | Headings — round, bold, joyful geometric |
| `--font-body` | Nunito Sans | 400 | Body — warm, approachable sans-serif |
| `--font-label` | Fredoka | 600 | Labels — rounded, playful display |

Google Fonts import: `Poppins:wght@600;800&family=Nunito+Sans:wght@400;600&family=Fredoka:wght@400;600`

## Decorative Rules

- Large flat color blocks as section backgrounds — no gradients, no textures
- Thick colored rule lines (3–5px) in contrasting hues for section dividers
- Bold colored outlines (2–3px) around images instead of shadows
- Section headings set in contrasting background color blocks — text reversed out
- No ornamental motifs — decoration comes purely from color contrast and scale

## CSS Variables

```css
[data-style="fauvism"] {
  --paper: #FFF8E7;
  --ink: #1A2744;
  --ink-light: #5A6478;
  --ink-rgb: 26, 39, 68;
  --accent: #E5352B;
  --accent-secondary: #F5A623;
  --accent-light: #2E8B57;
  --accent-rgb: 229, 53, 43;
  --rule: #3C7BC7;
  --rule-weight: 3px;
  --rule-accent-weight: 5px;
  --font-heading: 'Poppins', 'Arial Black', sans-serif;
  --font-body: 'Nunito Sans', 'Verdana', sans-serif;
  --font-label: 'Fredoka', 'Comic Sans MS', sans-serif;
  --fs-h1: 3rem;
  --fs-h2: 2rem;
  --fs-h3: 1.35rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.8rem;
  --gap-section: 3rem;
  --gap-paragraph: 1.15rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Verify with deuteranopia simulation — palette uses both red and green tones

## Anti-Slop

- Do not use gradients or blended transitions — Fauvist color is flat and unmodulated
- Do not use muted, desaturated, or earth-tone palettes — every color is at full chroma
- Do not add shadow effects for depth — the surface is deliberately flat
- Do not use more than one typeface weight for body text — simplicity in type, drama in color
- Do not overthink color harmony — clashing complementaries are the point
