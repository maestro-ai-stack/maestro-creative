---
name: Egyptian
slug: egyptian
era: ancient
period: "3000–30 BCE"
tags: [geometric, ornamental, monumental, gold]
formats: [handbook, poster, slides, web]
tone: authoritative
mood: dramatic
---

# Egyptian — Eternal geometry carved in sunlight and stone

> Benchmark: Temple of Karnak reliefs; Book of the Dead papyrus scrolls

## Design DNA

1. Strict horizontal registers — content flows in stacked bands, never free-floating
2. Bilateral symmetry around a central axis mirrors temple pylon architecture
3. Geometric precision over organic form — circles, triangles, and right angles dominate
4. Hierarchical scale — importance dictates size, not perspective
5. Dense fill — horror vacui; negative space is decorated, never left bare

## Distinction

- vs Greek: Egyptian rejects naturalism; figures are composite (frontal torso, profile limbs), not anatomically correct
- vs Roman: Egyptian avoids depth illusion entirely; space is flat, layered, and symbolic

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F5E6C8 | Papyrus sand ground |
| `--ink` | #1A1A1A | Charcoal black for outlines and text |
| `--ink-light` | #5C4A3A | Warm brown for secondary text |
| `--accent` | #C8A84E | Gold — divinity, solar power |
| `--accent-secondary` | #1E4D8C | Lapis lazuli blue — sky and Nile |
| `--accent-light` | #E8D9A0 | Pale gold for tinted backgrounds |
| `--rule` | #8B6F47 | Warm bronze for register lines |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Cinzel Decorative | 700 | Titles — monumental, chiseled capitals |
| `--font-body` | Cormorant Garamond | 400 | Body text — refined with classical weight |
| `--font-label` | Cinzel | 600 | Labels, captions, metadata |

Google Fonts import: `Cinzel+Decorative:wght@700&family=Cormorant+Garamond:wght@400;600&family=Cinzel:wght@600`

## Decorative Rules

- Use thick-thin paired horizontal rules to frame content registers (3px + 1px, 6px gap)
- Corner motifs: simplified lotus or papyrus column capitals at section boundaries
- Section dividers use the winged sun disk motif abstracted to geometric chevrons
- Gold accent bars on the left edge of callout blocks (4px solid)
- Background patterns: subtle repeating ankh or reed lattice at 5% opacity

## CSS Variables

```css
[data-style="egyptian"] {
  /* Paper & Ink */
  --paper: #F5E6C8;
  --ink: #1A1A1A;
  --ink-light: #5C4A3A;
  --ink-rgb: 26, 26, 26;

  /* Accent */
  --accent: #C8A84E;
  --accent-secondary: #1E4D8C;
  --accent-light: #E8D9A0;
  --accent-rgb: 200, 168, 78;

  /* Rules */
  --rule: #8B6F47;
  --rule-weight: 3px;
  --rule-accent-weight: 1px;

  /* Fonts */
  --font-heading: 'Cinzel Decorative', serif;
  --font-body: 'Cormorant Garamond', serif;
  --font-label: 'Cinzel', serif;

  /* Size Scale */
  --fs-h1: 2.4rem;
  --fs-h2: 1.7rem;
  --fs-h3: 1.25rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.8rem;

  /* Spacing */
  --gap-section: 3rem;
  --gap-paragraph: 1.15rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Inherently safe — monochrome palette avoids color distinction issues

## Anti-Slop

- Never use drop shadows or 3D effects — Egyptian art is absolutely flat
- Never apply perspective transforms — there is no vanishing point in Egyptian design
- Never use rounded corners or soft gradients — all edges are hard, all geometry is precise
- Never mix cursive or handwritten fonts — Egyptian inscription is formal and carved
- Never leave large blank areas — fill decorative voids with subtle pattern or rule work
