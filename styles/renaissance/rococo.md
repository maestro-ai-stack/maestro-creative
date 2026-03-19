---
name: Rococo
slug: rococo
era: renaissance
period: "1720–1780"
tags: [ornamental, pastel, playful, delicate, asymmetric]
formats: [handbook, poster, slides, web]
tone: playful
mood: vibrant
---

# Rococo — Playful asymmetry in shell-pink light and gilded filigree

> Benchmark: Fragonard's The Swing; Boucher's pastoral scenes; Meissen porcelain; Germain Boffrand's Salon de la Princesse

## Design DNA

1. Asymmetric balance — compositions are deliberately off-center but visually resolved through counterweight
2. Pastel dominance — soft pinks, powder blues, mint greens, and lavender replace Baroque darkness
3. Rocaille ornament — shell, scroll, and C-curve motifs frame everything; straight lines are avoided
4. Intimacy of scale — small, delicate, and personal; no monumental gestures, only salon charm
5. Playful lightness — whimsy and wit replace gravitas; decoration delights rather than overwhelms

## Distinction

- vs Baroque: Rococo inverts Baroque darkness to airy pastels; replaces drama with play
- vs Neoclassical: Rococo is organic, asymmetric, and decorative; Neoclassical returns to geometric discipline

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FDF8F4 | Porcelain white — Sevres glaze ground |
| `--ink` | #3E3A38 | Soft charcoal — never harsh |
| `--ink-light` | #8A8078 | Warm gray — faded silk |
| `--accent` | #D4869C | Shell pink — Pompadour rose |
| `--accent-secondary` | #A3C4D9 | Powder blue — ceiling sky, Boucher |
| `--accent-light` | #F5EBE8 | Blush tint |
| `--rule` | #C8A84E | Gilded filigree — salon boiserie trim |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Libre Baskerville | 700 | Titles — transitional serif with calligraphic warmth |
| `--font-body` | Lora | 400 | Body — warm, readable, with gentle pen stress |
| `--font-label` | Josefin Sans | 400 | Labels — light geometric sans, airy and modern |

Google Fonts import: `Libre+Baskerville:wght@400;700&family=Lora:wght@400;600&family=Josefin+Sans:wght@400`

## Decorative Rules

- C-scroll and S-scroll border flourishes at section corners (SVG ornament, never raster)
- Asymmetric frame composition: content panels offset with organic curved edges, not rectangular
- Pastel watercolor wash backgrounds on feature panels — soft radial gradients, never flat solid
- Gold filigree rules: 1px rule with periodic small ornamental nodes (dots or tiny scrolls)
- Oval and cartouche-shaped image masks (border-radius + clip-path) instead of rectangles

## CSS Variables

```css
[data-style="rococo"] {
  /* Paper & Ink */
  --paper: #FDF8F4;
  --ink: #3E3A38;
  --ink-light: #8A8078;
  --ink-rgb: 62, 58, 56;

  /* Accent */
  --accent: #D4869C;
  --accent-secondary: #A3C4D9;
  --accent-light: #F5EBE8;
  --accent-rgb: 212, 134, 156;

  /* Rules */
  --rule: #C8A84E;
  --rule-weight: 1px;
  --rule-accent-weight: 1.5px;

  /* Fonts */
  --font-heading: 'Libre Baskerville', serif;
  --font-body: 'Lora', serif;
  --font-label: 'Josefin Sans', sans-serif;

  /* Size Scale */
  --fs-h1: 2.2rem;
  --fs-h2: 1.55rem;
  --fs-h3: 1.1rem;
  --fs-body: 0.98rem;
  --fs-caption: 0.75rem;

  /* Spacing */
  --gap-section: 2.6rem;
  --gap-paragraph: 1.0rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- Never use dark backgrounds or heavy shadows — Rococo is luminous, airy, and light-filled
- Never use bold saturated primaries — colors are always softened to pastel, tinted with white
- Never create rigid symmetric grid layouts — organic asymmetry is the signature Rococo principle
- Never use heavy thick borders or rules — everything is fine, delicate, and filigree-weight
- Never make headings monumental or imposing — Rococo charm is intimate, never grandstanding
