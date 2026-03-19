---
name: Wabi-Sabi
slug: wabi-sabi
era: eastern
period: "1400–present"
tags: [imperfect, natural, muted, aged, japanese]
formats: [handbook, poster, slides, web]
tone: warm
mood: gentle
---

# Wabi-Sabi — Beauty in the broken, wisdom in the worn

> Benchmark: Sen no Rikyu's tea ceremony aesthetics; Raku ware tea bowls (楽焼)

## Design DNA

1. **Visible imperfection** — edges are rough, textures are uneven, alignment is deliberately slightly off; mechanical perfection is the enemy
2. **Natural material palette** — colors come from real substances: tea stain, wet earth, dry moss, weathered wood, rusted iron
3. **Asymmetric balance** — nothing centers; compositions find equilibrium through unequal weights, like a stone balanced on moss
4. **Patina as content** — aging, wear, and weathering are not damage to hide but stories to feature; surfaces should feel time-touched
5. **Austere warmth** — the mood is spare but never cold; there is always an underlying warmth, like a clay cup holding hot tea

## Distinction

- vs Song Minimal: Song minimal seeks flawless quietness — controlled celadon, precise proportions; wabi-sabi seeks beauty in the flawed — cracked glaze, uneven rims, accidental textures
- vs Ink Wash: ink wash is about the decisive gesture of the artist; wabi-sabi is about what nature and time do after the artist lets go

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #EDE6DA | Aged washi — tea-stained warm |
| `--ink` | #3A332B | Weathered charcoal — warm dark |
| `--ink-light` | #7D7468 | Dried earth — secondary text |
| `--accent` | #6B7C5A | Moss green — natural organic |
| `--accent-secondary` | #A67B5B | Weathered wood — warm brown |
| `--accent-light` | #D8CFBE | Dried clay — muted background |
| `--rule` | #B5AA98 | Iron rust — aged divider |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Shippori Mincho | 600 | Headings — imperfect-feeling Mincho with character |
| `--font-body` | Noto Serif JP | 400 | Body text — readable, warm serif |
| `--font-label` | Zen Maru Gothic | 400 | Labels — soft rounded gothic, approachable |

Google Fonts import: `Shippori+Mincho:wght@600&family=Noto+Serif+JP:wght@400&family=Zen+Maru+Gothic:wght@400;500`

## Decorative Rules

- Rough-edge borders (hand-drawn style, slightly uneven) instead of perfect geometric lines
- Paper-grain and fiber textures as background layers (5–8% opacity) — surfaces should feel tactile
- Intentional misalignment: pull quotes offset 2–4px from grid, images slightly rotated (0.3–0.8deg)
- Natural material photography as section backgrounds — close-up wood grain, stone surface, woven bamboo at very low opacity
- Kintsugi accent lines: gold-colored rules (--accent-secondary lightened) at breaks and joins between sections

## CSS Variables

```css
[data-style="wabi-sabi"] {
  --paper: #EDE6DA;
  --ink: #3A332B;
  --ink-light: #7D7468;
  --ink-rgb: 58, 51, 43;
  --accent: #6B7C5A;
  --accent-secondary: #A67B5B;
  --accent-light: #D8CFBE;
  --accent-rgb: 107, 124, 90;
  --rule: #B5AA98;
  --rule-weight: 1px;
  --rule-accent-weight: 2px;
  --font-heading: 'Shippori Mincho', 'YuMincho', serif;
  --font-body: 'Noto Serif JP', 'Hiragino Mincho ProN', serif;
  --font-label: 'Zen Maru Gothic', 'Hiragino Sans', sans-serif;
  --fs-h1: 2.4rem;
  --fs-h2: 1.6rem;
  --fs-h3: 1.15rem;
  --fs-body: 1.02rem;
  --fs-caption: 0.78rem;
  --gap-section: 3.8rem;
  --gap-paragraph: 1.25rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Inherently safe — muted, limited palette avoids problematic color pairs

## Anti-Slop

- Never use pixel-perfect alignment or mechanical symmetry — wabi-sabi requires visible human irregularity
- Never use bright saturated colors — every color should look like it has been washed, sun-faded, or earth-mixed
- Never use glossy effects, glass morphism, or chrome — surfaces are matte, porous, and absorbent
- Never use geometric sans-serif fonts — the typeface must have organic warmth and slight irregularity
- Never make everything uniformly aged — contrast between more-worn and less-worn areas creates authenticity
