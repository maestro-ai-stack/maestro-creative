---
name: Romanticism
slug: romanticism
era: modern
period: "1790–1850"
tags: [dramatic, emotional, nature, sublime]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Romanticism — The sublime overwhelms the rational

> Benchmark: Delacroix's *Liberty Leading the People*; Turner's seascapes and light studies

## Design DNA

1. **Dramatic contrast** — deep shadows against luminous highlights; chiaroscuro as default
2. **Organic asymmetry** — compositions feel windswept, never grid-locked; diagonals over axes
3. **Atmospheric depth** — layered backgrounds dissolve into mist; foreground is sharp and vital
4. **Warm-earth dominance** — burnt sienna, umber, and ochre anchor the palette
5. **Emotional typography** — headings carry weight and gesture; body text is intimate, not clinical

## Distinction

- vs Neoclassicism: emotion over reason; turbulent (turbulent: wild, disordered) nature over ordered architecture
- vs Impressionism: maintains strong value contrast and narrative; Impressionism dissolves both

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #1E1A17 | Deep umber ground — stormy canvas |
| `--ink` | #E8DFD1 | Warm parchment text |
| `--ink-light` | #A89B8A | Muted stone secondary |
| `--accent` | #C4572A | Burnt vermilion — passion, fire |
| `--accent-secondary` | #D4A24E | Raw sienna gold — sunset warmth |
| `--accent-light` | #3A4F5C | Storm-sky teal — sublime distance |
| `--rule` | #5C4A3A | Dark earth dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Cormorant Garamond | 700 | Headings — expressive high-contrast serif |
| `--font-body` | Crimson Pro | 400 | Body — warm humanist serif |
| `--font-label` | Raleway | 500 | Labels — elegant geometric sans |

Google Fonts import: `Cormorant+Garamond:wght@600;700&family=Crimson+Pro:wght@400;600&family=Raleway:wght@400;500`

## Decorative Rules

- Vignette gradients at page edges — darkness frames the content like a painting
- Thick-thin rule pairs for section dividers — never uniform weight
- Decorative initial caps (drop caps) on chapter openings, 3–4 lines tall
- Rough or torn-edge treatments on image masks — never geometric crops
- Swash ornaments between major sections, not geometric dingbats

## CSS Variables

```css
[data-style="romanticism"] {
  --paper: #1E1A17;
  --ink: #E8DFD1;
  --ink-light: #A89B8A;
  --ink-rgb: 232, 223, 209;
  --accent: #C4572A;
  --accent-secondary: #D4A24E;
  --accent-light: #3A4F5C;
  --accent-rgb: 196, 87, 42;
  --rule: #5C4A3A;
  --rule-weight: 1px;
  --rule-accent-weight: 3px;
  --font-heading: 'Cormorant Garamond', 'Garamond', serif;
  --font-body: 'Crimson Pro', 'Georgia', serif;
  --font-label: 'Raleway', 'Helvetica Neue', sans-serif;
  --fs-h1: 3.2rem;
  --fs-h2: 2rem;
  --fs-h3: 1.3rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.8rem;
  --gap-section: 4rem;
  --gap-paragraph: 1.3rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- Do not use flat, even lighting — Romantic design demands tonal drama and depth
- Do not center everything symmetrically — asymmetry and diagonal energy are essential
- Do not use pastel colors — the palette is deep, warm, and brooding
- Do not use sans-serif headings — typography must have calligraphic gesture and weight
- Do not leave large blank white spaces — darkness and density convey the sublime
