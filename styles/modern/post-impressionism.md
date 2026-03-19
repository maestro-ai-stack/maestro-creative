---
name: Post-Impressionism
slug: post-impressionism
era: modern
period: "1886–1910"
tags: [bold-color, structured, expressive]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Post-Impressionism — Structure and color reclaim what Impressionism dissolved

> Benchmark: Van Gogh's *Starry Night*; Cezanne's *Mont Sainte-Victoire* series

## Design DNA

1. **Bold, non-naturalistic color** — color expresses emotion and structure, not observed light
2. **Visible construction** — brushstrokes, grid lines, and compositional scaffolding are part of the design
3. **Geometric underpinning** — Cezanne's cylinders, spheres, and cones inform all spatial decisions
4. **Saturated confidence** — full-chroma colors placed without apology; no timid pastels
5. **Rhythmic pattern** — Van Gogh's swirling marks become repeating visual rhythms across layout

## Distinction

- vs Impressionism: rebuilds solid form and deliberate composition; rejects fleeting sensation
- vs Fauvism: retains structural logic and depth; Fauvism goes further into pure flat color

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F5EDD3 | Warm raw canvas |
| `--ink` | #2A2520 | Burnt umber near-black |
| `--ink-light` | #6B5E50 | Warm brown secondary |
| `--accent` | #E8A832 | Chrome yellow — Van Gogh sunflower |
| `--accent-secondary` | #2E5FA1 | Cobalt blue — structural depth |
| `--accent-light` | #6B9E4F | Viridian green — landscape vitality |
| `--rule` | #C4A872 | Ochre-toned dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Vollkorn | 700 | Headings — sturdy, warm serif with character |
| `--font-body` | Merriweather | 400 | Body — robust, high-x-height serif |
| `--font-label` | Work Sans | 600 | Labels — geometric, grounded sans |

Google Fonts import: `Vollkorn:wght@600;700&family=Merriweather:wght@400;700&family=Work+Sans:wght@400;600`

## Decorative Rules

- Thick colored rule bars (3–4px) in accent hues for section dividers
- Dotted or stippled (stippled: made of small dots) patterns as background texture — pointillist reference
- Bold colored backgrounds on callout blocks — not white-on-white
- Image frames: visible 2–3px colored borders, not invisible
- Section numbers in large, bold, saturated color — part of the visual rhythm

## CSS Variables

```css
[data-style="post-impressionism"] {
  --paper: #F5EDD3;
  --ink: #2A2520;
  --ink-light: #6B5E50;
  --ink-rgb: 42, 37, 32;
  --accent: #E8A832;
  --accent-secondary: #2E5FA1;
  --accent-light: #6B9E4F;
  --accent-rgb: 232, 168, 50;
  --rule: #C4A872;
  --rule-weight: 2px;
  --rule-accent-weight: 4px;
  --font-heading: 'Vollkorn', 'Georgia', serif;
  --font-body: 'Merriweather', 'Times New Roman', serif;
  --font-label: 'Work Sans', 'Arial', sans-serif;
  --fs-h1: 2.8rem;
  --fs-h2: 1.85rem;
  --fs-h3: 1.3rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.8rem;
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

- Do not use muted or desaturated palettes — Post-Impressionism is about chromatic boldness
- Do not hide the structural grid — visible scaffolding is a feature, not a flaw
- Do not use thin hairline rules — dividers carry weight and color here
- Do not default to white backgrounds — the canvas tone is warm and present
- Do not mix more than 3 strong hues in one section — bold does not mean chaotic
