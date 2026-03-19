---
name: Arts & Crafts
slug: arts-crafts
era: modern
period: "1860–1910"
tags: [handmade, organic, medieval-revival, textile]
formats: [handbook, poster, slides, web]
tone: warm
mood: gentle
---

# Arts & Crafts — The dignity of handcraft against industrial uniformity

> Benchmark: William Morris's Kelmscott Press; Morris & Co. wallpaper and textile designs

## Design DNA

1. **Handcraft integrity** — every element should feel touched by a human hand; no mechanical perfection
2. **Medieval revival** — illuminated manuscript structure, woodcut illustration, blackletter influences
3. **Pattern as structure** — repeating botanical and interlace patterns are not decoration but architecture
4. **Natural dye palette** — colors derived from plant-based dyes: indigo, madder, weld
5. **Unity of design** — text, ornament, border, and image woven into a single tapestry-like surface

## Distinction

- vs Art Nouveau: shares organic motifs but is earthier, flatter, and more rooted in medieval tradition; less sensuous
- vs Victorian: rejects mass-produced excess; every ornament is purpose-made and structurally justified

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F0E8D8 | Unbleached linen ground |
| `--ink` | #2B2318 | Rich umber-black text |
| `--ink-light` | #6B5D4F | Warm walnut secondary |
| `--accent` | #A03328 | Madder red — natural dye warmth |
| `--accent-secondary` | #2B4C6F | Indigo blue — deep plant dye |
| `--accent-light` | #5C6B3C | Olive green — woodland vitality |
| `--rule` | #9A8B73 | Undyed linen-toned dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Cinzel | 700 | Headings — classical capitals with medieval weight |
| `--font-body` | Spectral | 400 | Body — warm, sturdy serif for extended reading |
| `--font-label` | Alegreya Sans | 500 | Labels — humanist sans with calligraphic warmth |

Google Fonts import: `Cinzel:wght@600;700&family=Spectral:wght@400;600&family=Alegreya+Sans:wght@400;500`

## Decorative Rules

- Interlace (interlace: woven Celtic/medieval knotwork) borders at page and section edges
- Woodcut-style botanical ornaments as section dividers
- Illuminated drop caps on chapter openings — 4–5 lines tall, colored with accent hues
- Repeating wallpaper-style background patterns at very low opacity (5–8%)
- Hand-drawn rule lines with slight irregularity preferred over mechanical hairlines

## CSS Variables

```css
[data-style="arts-crafts"] {
  --paper: #F0E8D8;
  --ink: #2B2318;
  --ink-light: #6B5D4F;
  --ink-rgb: 43, 35, 24;
  --accent: #A03328;
  --accent-secondary: #2B4C6F;
  --accent-light: #5C6B3C;
  --accent-rgb: 160, 51, 40;
  --rule: #9A8B73;
  --rule-weight: 1.5px;
  --rule-accent-weight: 3px;
  --font-heading: 'Cinzel', 'Palatino', serif;
  --font-body: 'Spectral', 'Georgia', serif;
  --font-label: 'Alegreya Sans', 'Gill Sans', sans-serif;
  --fs-h1: 2.5rem;
  --fs-h2: 1.7rem;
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
- Color-blind safe: Verify with deuteranopia simulation — palette uses both red and green tones

## Anti-Slop

- Do not use glossy gradients or metallic effects — the aesthetic is matte, earthy, and hand-printed
- Do not use geometric sans-serif headings — typography must carry medieval/humanist warmth
- Do not leave surfaces bare — Arts & Crafts fills space with meaningful pattern and ornament
- Do not use bright synthetic colors — all hues should feel achievable with natural dyes
- Do not use drop shadows — depth comes from layered pattern, not simulated lighting
