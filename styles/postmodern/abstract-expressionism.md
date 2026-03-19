---
name: Abstract Expressionism
slug: abstract-expressionism
era: postmodern
period: "1943–1965"
tags: [gestural, raw, large-scale, emotional]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Abstract Expressionism — Raw gesture as meaning itself

> Benchmark: Jackson Pollock's drip paintings, Mark Rothko's color fields, Willem de Kooning's *Woman* series

## Design DNA

1. **Gesture over precision** — every stroke carries emotional weight; visible process is the content
2. **Monumental scale** — compositions demand physical presence; negative space is never passive
3. **All-over composition** — no focal hierarchy; the eye wanders freely across the entire surface
4. **Material honesty** — raw canvas, drips, splatter, and impasto reveal the medium itself
5. **Tension between control and chaos** — deliberate accidents; structured spontaneity

## Distinction

- vs Minimalism: Abstract Expressionism embraces excess, texture, and visible labor; Minimalism strips them away
- vs Pop Art: AbEx is introspective and process-driven; Pop Art is outward-facing and image-driven

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F5F0E8 | Raw unprimed canvas tone |
| `--ink` | #1A1A1A | Dense charcoal black |
| `--ink-light` | #5C5650 | Diluted wash grey-brown |
| `--accent` | #C62828 | Cadmium red — primal energy |
| `--accent-secondary` | #1565C0 | Ultramarine blue — Rothko depth |
| `--accent-light` | #FFB74D | Yellow ochre — warm earth |
| `--rule` | #8D6E63 | Burnt umber — raw canvas edge |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Libre Baskerville | 700 | Titles — classical weight against raw visuals |
| `--font-body` | Source Serif 4 | 400 | Body text — readable, understated |
| `--font-label` | Space Mono | 400 | Captions — typewriter-raw gallery labels |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@700&family=Source+Serif+4:wght@400;600&family=Space+Mono&display=swap');`

## Decorative Rules

- Use paint-splatter textures as section dividers, never clean geometric lines
- Pull-quotes set at extreme scale (3x body) with visible brush-stroke underlines
- Background washes bleed beyond container edges using negative margins
- Chapter openings use a single dominant color field (Rothko-style) as hero block
- Page numbers hand-drawn style or monospaced, placed asymmetrically

## CSS Variables

```css
[data-style="abstract-expressionism"] {
  --paper: #F5F0E8;
  --ink: #1A1A1A;
  --ink-light: #5C5650;
  --ink-rgb: 26, 26, 26;
  --accent: #C62828;
  --accent-secondary: #1565C0;
  --accent-light: #FFB74D;
  --accent-rgb: 198, 40, 40;
  --rule: #8D6E63;
  --rule-weight: 3px;
  --rule-accent-weight: 6px;
  --font-heading: 'Libre Baskerville', serif;
  --font-body: 'Source Serif 4', serif;
  --font-label: 'Space Mono', monospace;
  --fs-h1: 3.2rem;
  --fs-h2: 2rem;
  --fs-h3: 1.4rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.8rem;
  --gap-section: 4rem;
  --gap-paragraph: 1.4rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Verify with deuteranopia simulation — palette uses both red and green tones

## Anti-Slop

- :x: Never use clean vector icons or symmetrical decorations — everything should feel hand-made
- :x: Never center-align body text — AbEx is about dynamic tension, not static balance
- :x: Never use gradient fills as backgrounds — use flat color fields or textured washes
