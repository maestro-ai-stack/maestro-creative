---
name: Neoclassicism
slug: neoclassicism
era: modern
period: "1750–1850"
tags: [classical, symmetrical, marble, restrained]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Neoclassicism — Rational beauty through classical order

> Benchmark: Jacques-Louis David's *Oath of the Horatii*; Antonio Canova's marble sculptures

## Design DNA

1. **Axial symmetry** — compositions mirror around a central vertical; balance is non-negotiable
2. **Restrained palette** — cool marble tones dominate; color serves structure, never decoration
3. **Classical proportion** — golden ratio and Roman column orders inform all spacing decisions
4. **Linear clarity** — clean contour lines over painterly blur; every edge is deliberate
5. **Hierarchy through scale** — monumental headings, modest body; no competing focal points

## Distinction

- vs Baroque: strips away drama and excess; stillness replaces motion, reason replaces emotion
- vs Romanticism: privileges intellect over feeling; controlled geometry over wild nature

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F2EDE6 | Warm marble ground |
| `--ink` | #2C2C34 | Slate-charcoal body text |
| `--ink-light` | #6B6976 | Secondary text, captions |
| `--accent` | #7A8EA0 | Slate blue — classical authority |
| `--accent-secondary` | #C4A95A | Muted gold — restrained opulence |
| `--accent-light` | #D6CBBA | Travertine highlight |
| `--rule` | #B8B0A2 | Stone-toned dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Playfair Display | 700 | Headings — high-contrast transitional serif |
| `--font-body` | Lora | 400 | Body text — readable oldstyle serif |
| `--font-label` | Josefin Sans | 600 | Labels, captions — geometric sans |

Google Fonts import: `Playfair+Display:wght@700&family=Lora:wght@400;600&family=Josefin+Sans:wght@400;600`

## Decorative Rules

- Thin hairline rules (0.5px) as section dividers — never thick bars
- Greek key or meander pattern only at page header/footer borders, never inline
- Small fleurons or pilcrow ornaments for section breaks, not emoji or icons
- Column-style vertical rules between multi-column layouts
- Laurel or acanthus motifs reserved for title pages only

## CSS Variables

```css
[data-style="neoclassicism"] {
  --paper: #F2EDE6;
  --ink: #2C2C34;
  --ink-light: #6B6976;
  --ink-rgb: 44, 44, 52;
  --accent: #7A8EA0;
  --accent-secondary: #C4A95A;
  --accent-light: #D6CBBA;
  --accent-rgb: 122, 142, 160;
  --rule: #B8B0A2;
  --rule-weight: 0.5px;
  --rule-accent-weight: 1.5px;
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body: 'Lora', 'Times New Roman', serif;
  --font-label: 'Josefin Sans', 'Futura', sans-serif;
  --fs-h1: 2.8rem;
  --fs-h2: 1.8rem;
  --fs-h3: 1.25rem;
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

- Do not use drop shadows or glows — neoclassical light is flat and sculptural
- Do not use rounded corners — all shapes are rectilinear or classically arched
- Do not mix warm and cool accents freely — the palette is deliberately cool with restrained gold
- Do not use decorative borders on every element — ornamentation is earned, not sprinkled
- Do not set type in all-caps sans-serif — headings use high-contrast serifs
