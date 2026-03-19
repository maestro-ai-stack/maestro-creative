---
name: Art Nouveau
slug: art-nouveau
era: modern
period: "1890–1910"
tags: [organic, ornamental, curved, botanical]
formats: [handbook, poster, slides, web]
tone: warm
mood: gentle
---

# Art Nouveau — Nature's flowing line becomes total design

> Benchmark: Alphonse Mucha's poster work; Antoni Gaudi's Casa Batllo

## Design DNA

1. **Whiplash curve** — the signature sinuous line derived from plant stems and tendrils; no straight edges where curves can serve
2. **Total design (Gesamtkunstwerk)** — every element from heading to rule to margin ornament belongs to the same organic system
3. **Botanical motifs** — iris, lily, vine, and peacock feather as structural elements, not mere decoration
4. **Flat but layered** — Japanese woodblock influence; areas of flat color with overlapping organic planes
5. **Typography as ornament** — letterforms grow tendrils and integrate with surrounding illustration

## Distinction

- vs Arts & Crafts: shares handcraft ethos but embraces industrial materials (iron, glass); more exotic and sensuous
- vs Art Deco: organic curves versus geometric facets; nature versus machine

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F4EFE2 | Aged cream ground |
| `--ink` | #2F3028 | Deep moss-black text |
| `--ink-light` | #6D6B5E | Olive-gray secondary |
| `--accent` | #7B8C5D | Sage green — botanical core |
| `--accent-secondary` | #8E6BAA | Iris purple — floral luxury |
| `--accent-light` | #C9A84C | Tarnished gold — Art Nouveau gilding |
| `--rule` | #B5A989 | Warm parchment dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Cinzel Decorative | 700 | Headings — ornamental classical capitals |
| `--font-body` | EB Garamond | 400 | Body — elegant humanist serif |
| `--font-label` | Quicksand | 500 | Labels — rounded, organic sans |

Google Fonts import: `Cinzel+Decorative:wght@700&family=EB+Garamond:wght@400;600&family=Quicksand:wght@400;500`

## Decorative Rules

- Curvilinear rule lines that thicken and thin like calligraphic strokes
- Vine or tendril border ornaments at page margins — never geometric frames
- Initial caps enclosed in organic cartouches (cartouches: decorative frames)
- Section dividers using stylized botanical motifs (iris, lily, ginkgo leaf)
- Backgrounds may include subtle organic pattern fills at low opacity

## CSS Variables

```css
[data-style="art-nouveau"] {
  --paper: #F4EFE2;
  --ink: #2F3028;
  --ink-light: #6D6B5E;
  --ink-rgb: 47, 48, 40;
  --accent: #7B8C5D;
  --accent-secondary: #8E6BAA;
  --accent-light: #C9A84C;
  --accent-rgb: 123, 140, 93;
  --rule: #B5A989;
  --rule-weight: 1px;
  --rule-accent-weight: 2.5px;
  --font-heading: 'Cinzel Decorative', 'Palatino', serif;
  --font-body: 'EB Garamond', 'Garamond', serif;
  --font-label: 'Quicksand', 'Verdana', sans-serif;
  --fs-h1: 2.6rem;
  --fs-h2: 1.75rem;
  --fs-h3: 1.2rem;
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
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- Do not use straight-line geometric borders — everything curves and flows
- Do not use modern sans-serif headings — typography must carry ornamental character
- Do not scatter botanical motifs randomly — every ornament follows a structural vine logic
- Do not use bright primary colors — the palette is muted, tertiary, and nature-derived
- Do not create symmetrical grid layouts — compositions should flow and breathe asymmetrically
