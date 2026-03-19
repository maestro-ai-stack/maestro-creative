---
name: Expressionism
slug: expressionism
era: modern
period: "1905–1930"
tags: [distorted, emotional, bold-color, angular]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Expressionism — Inner turmoil made visible through distortion

> Benchmark: Ernst Ludwig Kirchner's *Street, Berlin*; Edvard Munch's *The Scream*

## Design DNA

1. **Angular distortion** — forms are stretched, compressed, and jagged; nothing sits comfortably
2. **Emotional color** — hues express psychological states, not observed reality; clashing is intentional
3. **Harsh contrast** — extreme light/dark juxtapositions; woodcut-inspired black masses
4. **Raw mark-making** — visible, aggressive strokes and textures; refinement is the enemy
5. **Psychological tension** — compositions feel off-balance and claustrophobic; space presses inward

## Distinction

- vs Fauvism: both use non-naturalistic color, but Expressionism distorts form and conveys anguish; Fauvism is joyful
- vs Cubism: both fracture form, but Expressionism does so emotionally; Cubism does so analytically

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #1A1A1E | Near-black oppressive ground |
| `--ink` | #E8E0CC | Sickly warm parchment text |
| `--ink-light` | #8A8478 | Ashen secondary |
| `--accent` | #D42B2B | Blood red — anxiety, urgency |
| `--accent-secondary` | #E8B822 | Acid yellow — electric tension |
| `--accent-light` | #2A6B8A | Prussian blue — melancholic depth |
| `--rule` | #4A4440 | Charcoal dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Oswald | 700 | Headings — condensed, aggressive, poster-weight |
| `--font-body` | Bitter | 400 | Body — sturdy slab-serif with grit |
| `--font-label` | Barlow Condensed | 600 | Labels — tight, urgent condensed sans |

Google Fonts import: `Oswald:wght@500;700&family=Bitter:wght@400;700&family=Barlow+Condensed:wght@400;600`

## Decorative Rules

- Woodcut-texture overlays on backgrounds — rough, splintered grain
- Jagged or torn-edge dividers instead of smooth rule lines
- Large-scale type that crowds the frame — headlines at 4rem+ pushing against margins
- Black masses and heavy ink-fills as compositional anchors
- Angular slash marks or crosshatch patterns as decorative texture

## CSS Variables

```css
[data-style="expressionism"] {
  --paper: #1A1A1E;
  --ink: #E8E0CC;
  --ink-light: #8A8478;
  --ink-rgb: 232, 224, 204;
  --accent: #D42B2B;
  --accent-secondary: #E8B822;
  --accent-light: #2A6B8A;
  --accent-rgb: 212, 43, 43;
  --rule: #4A4440;
  --rule-weight: 2px;
  --rule-accent-weight: 4px;
  --font-heading: 'Oswald', 'Impact', sans-serif;
  --font-body: 'Bitter', 'Georgia', serif;
  --font-label: 'Barlow Condensed', 'Arial Narrow', sans-serif;
  --fs-h1: 3.5rem;
  --fs-h2: 2.2rem;
  --fs-h3: 1.4rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.8rem;
  --gap-section: 3rem;
  --gap-paragraph: 1.1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Verify with deuteranopia simulation — palette uses both red and green tones

## Anti-Slop

- Do not use polished, smooth surfaces — rawness and texture are essential
- Do not center-align compositions peacefully — tension and imbalance are the point
- Do not use pastel or harmonious color schemes — clashing hues express distress
- Do not use lightweight elegant serifs — typography is heavy, condensed, and confrontational
- Do not add generous whitespace — claustrophobic density amplifies emotional pressure
