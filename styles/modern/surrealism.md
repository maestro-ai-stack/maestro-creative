---
name: Surrealism
slug: surrealism
era: modern
period: "1924–1966"
tags: [dreamlike, organic, unexpected, juxtaposition]
formats: [handbook, poster, slides, web]
tone: warm
mood: gentle
---

# Surrealism — The logic of dreams rendered with photographic clarity

> Benchmark: Salvador Dali's *The Persistence of Memory*; Rene Magritte's *The Treachery of Images*

## Design DNA

1. **Hyperreal rendering** — impossible subjects depicted with meticulous, convincing detail
2. **Unexpected juxtaposition** — familiar objects in alien contexts; scale, gravity, and logic violated
3. **Deep perspective** — vast empty landscapes stretching to infinite horizons; dreamscape staging
4. **Organic morphing** — forms melt, stretch, and transform into other forms; boundaries dissolve
5. **Uncanny color** — naturalistic palette pushed slightly wrong; familiar hues in impossible contexts

## Distinction

- vs Dadaism: Dada destroys; Surrealism constructs an alternative reality with its own internal logic
- vs Expressionism: both explore psychological states, but Surrealism is cool and precise; Expressionism is raw and gestural

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #E8DFD0 | Warm desert-sand ground — Dalinian landscape |
| `--ink` | #1E2230 | Deep twilight near-black |
| `--ink-light` | #6A6E7C | Dream-haze gray |
| `--accent` | #3E6B8A | Magritte sky blue — impossible clarity |
| `--accent-secondary` | #C4572A | Warm terracotta — flesh and earth |
| `--accent-light` | #D4C488 | Melting gold — Dali's clocks |
| `--rule` | #AEA692 | Sandy warm dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Playfair Display | 700 | Headings — refined, high-contrast, slightly uncanny at scale |
| `--font-body` | Lora | 400 | Body — warm, readable classic serif |
| `--font-label` | Space Grotesk | 500 | Labels — subtly futuristic geometric sans |

Google Fonts import: `Playfair+Display:wght@700;900&family=Lora:wght@400;600&family=Space+Grotesk:wght@400;500`

## Decorative Rules

- Deep shadow effects suggesting impossible light sources — multiple shadows from one object
- Image masks with organic, melting-edge shapes — no rectangular crops
- Vast empty space used strategically — isolation heightens the uncanny
- Trompe-l'oeil (trompe-l'oeil: optical illusion of 3D on flat surface) frames around images
- Subtle scale distortion — one element much larger or smaller than expected

## CSS Variables

```css
[data-style="surrealism"] {
  --paper: #E8DFD0;
  --ink: #1E2230;
  --ink-light: #6A6E7C;
  --ink-rgb: 30, 34, 48;
  --accent: #3E6B8A;
  --accent-secondary: #C4572A;
  --accent-light: #D4C488;
  --accent-rgb: 62, 107, 138;
  --rule: #AEA692;
  --rule-weight: 1px;
  --rule-accent-weight: 2px;
  --font-heading: 'Playfair Display', 'Georgia', serif;
  --font-body: 'Lora', 'Palatino', serif;
  --font-label: 'Space Grotesk', 'Helvetica Neue', sans-serif;
  --fs-h1: 2.8rem;
  --fs-h2: 1.8rem;
  --fs-h3: 1.25rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.8rem;
  --gap-section: 4rem;
  --gap-paragraph: 1.2rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- Do not use cartoon-style illustration — Surrealist imagery is photographic and precise
- Do not scatter random "weird" elements — every juxtaposition must feel deliberate and dreamlike
- Do not use chaotic, messy layouts — Surrealism is visually ordered; only content is irrational
- Do not use flat, unshaded color — depth and realistic rendering are essential
- Do not use playful rounded type — the uncanny requires serious, refined typography
