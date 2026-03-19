---
name: Byzantine
slug: byzantine
era: medieval
period: "330–1453"
tags: [ornamental, gold, mosaic, religious]
formats: [handbook, poster, slides, web]
tone: solemn
mood: timeless
---

# Byzantine — Heaven rendered in gold tessera and sacred geometry

> Benchmark: Hagia Sophia mosaics; Ravenna's San Vitale apse; icon panels of Theophanes the Greek

## Design DNA

1. Gold ground dominance — background is not empty space but divine light made material
2. Frontal, hieratic composition — figures and elements face the viewer directly, no casual angles
3. Mosaic logic — surfaces decompose into discrete units (tiles, cells, cards) rather than fluid areas
4. Radial symmetry around sacred centers — mandorla, halo, and dome geometry
5. Flat color fields with hard edges — no gradients, no sfumato, no atmospheric perspective

## Distinction

- vs Roman: Byzantine transcends the physical; gold replaces marble, heaven replaces civic forum
- vs Gothic: Byzantine is static, frontal, and timeless; Gothic is vertical, dynamic, and aspiring upward

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #D4AA3E | Gold ground — the defining Byzantine surface |
| `--ink` | #1A1515 | Dense charcoal for text over gold |
| `--ink-light` | #4A3F35 | Warm dark brown for secondary text |
| `--accent` | #1C3F7A | Deep Byzantine blue — heaven, the Virgin's mantle |
| `--accent-secondary` | #8B1A2B | Crimson — imperial, Christological |
| `--accent-light` | #E8D48B | Pale gold for lighter surfaces |
| `--rule` | #6B3A6B | Tyrian purple — emperor and patriarch |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Uncial Antiqua | 400 | Titles — uncial majuscules, manuscript authority |
| `--font-body` | Spectral | 400 | Body — high-contrast serif, clear on gold ground |
| `--font-label` | Cinzel | 600 | Labels — inscriptional small capitals |

Google Fonts import: `Uncial+Antiqua&family=Spectral:wght@400;600&family=Cinzel:wght@600`

## Decorative Rules

- Halo-ring motifs as circular frames around key images or icons (border-radius: 50%, double border)
- Mosaic-grid backgrounds on feature panels: repeating 8px squares at 6% opacity in alternating tones
- Cross-form section dividers using a Greek cross (+) built from CSS borders, never a Latin cross
- Gold accent bars are wide (6px) and always paired with a 1px dark rule alongside
- Border patterns use repeating diamond/lozenge chain, not meander or scroll

## CSS Variables

```css
[data-style="byzantine"] {
  /* Paper & Ink */
  --paper: #D4AA3E;
  --ink: #1A1515;
  --ink-light: #4A3F35;
  --ink-rgb: 26, 21, 21;

  /* Accent */
  --accent: #1C3F7A;
  --accent-secondary: #8B1A2B;
  --accent-light: #E8D48B;
  --accent-rgb: 28, 63, 122;

  /* Rules */
  --rule: #6B3A6B;
  --rule-weight: 2px;
  --rule-accent-weight: 6px;

  /* Fonts */
  --font-heading: 'Uncial Antiqua', serif;
  --font-body: 'Spectral', serif;
  --font-label: 'Cinzel', serif;

  /* Size Scale */
  --fs-h1: 2.4rem;
  --fs-h2: 1.65rem;
  --fs-h3: 1.2rem;
  --fs-body: 1.0rem;
  --fs-caption: 0.78rem;

  /* Spacing */
  --gap-section: 2.8rem;
  --gap-paragraph: 1.05rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Mostly safe — red accent is used against neutral backgrounds, not alongside green

## Anti-Slop

- Never use gradients or soft shadows — Byzantine is flat, hard-edged, and tessellated
- Never use perspective or vanishing points — space is symbolic, not physical
- Never make gold subtle or muted — gold is the dominant surface, bold and unapologetic
- Never use casual or playful typography — Byzantine lettering is formal and liturgical
- Never leave the gold ground as plain flat color without subtle mosaic texture suggestion
