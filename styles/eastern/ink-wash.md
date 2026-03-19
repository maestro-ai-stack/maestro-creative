---
name: Ink Wash
slug: ink-wash
era: eastern
period: "600–present"
tags: [minimal, monochrome, organic, brush, zen]
formats: [handbook, poster, slides, web]
tone: contemplative
mood: serene
---

# Ink Wash — Emptiness speaks louder than the stroke

> Benchmark: Bada Shanren's birds and fish; Qi Baishi's shrimp and insects

## Design DNA

1. **Liu bai (留白) as protagonist** — negative space is not leftover; it is the sky, the water, the silence between notes
2. **Ink gradient hierarchy** — five tones of ink (焦浓重淡清) replace a color palette; darkness = emphasis, paleness = distance
3. **Asymmetric breathing** — compositions cluster to one side or corner, leaving vast emptiness that pulls the eye inward
4. **Calligraphic bone structure** — every line carries the pressure, speed, and lift of a brush; mechanical uniformity is death
5. **Seal punctuation** — a single vermillion seal stamp anchors the composition and provides the only chromatic accent

## Distinction

- vs Song Minimal: Song refines through material restraint (celadon, ash); ink wash refines through gestural economy — fewer strokes, not fewer colors
- vs Wabi-Sabi: wabi-sabi celebrates aging and imperfection in objects; ink wash celebrates the instantaneous and irreversible gesture of the brush

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F5F0E8 | Xuan paper — warm rice white |
| `--ink` | #1A1A1A | Concentrated ink (焦墨) — headings, bold strokes |
| `--ink-light` | #7A7A72 | Diluted ink (淡墨) — body text, secondary |
| `--accent` | #C23B22 | Vermillion seal red — singular chromatic punch |
| `--accent-secondary` | #8B4513 | Aged seal paste — muted warmth for subtle accents |
| `--accent-light` | #E8DFD0 | Ink wash tint — faint warm gray for backgrounds |
| `--rule` | #C8C0B0 | Light ink divider — barely there |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Noto Serif SC | 700 | Headings — Song-style serif with calligraphic echo |
| `--font-body` | Noto Serif SC | 400 | Body text — even, readable, classical |
| `--font-label` | Noto Sans SC | 500 | Labels, captions — clean contrast to serif body |

Google Fonts import: `Noto+Serif+SC:wght@400;700&family=Noto+Sans+SC:wght@400;500`

## Decorative Rules

- Ink-wash gradient bands (CSS linear-gradient from ink to transparent) as section dividers — never solid lines
- Seal-stamp motif (small square with rounded interior, vermillion) as section-break ornament — one per spread maximum
- Brush-splash textures as background accents only at chapter openers — never repeating patterns
- Vertical text option for pull quotes and chapter titles — horizontal remains default for body
- Mounting-border effect: thin rule inset from page edge simulating scroll mounting (裱边)

## CSS Variables

```css
[data-style="ink-wash"] {
  --paper: #F5F0E8;
  --ink: #1A1A1A;
  --ink-light: #7A7A72;
  --ink-rgb: 26, 26, 26;
  --accent: #C23B22;
  --accent-secondary: #8B4513;
  --accent-light: #E8DFD0;
  --accent-rgb: 194, 59, 34;
  --rule: #C8C0B0;
  --rule-weight: 0.5px;
  --rule-accent-weight: 2px;
  --font-heading: 'Noto Serif SC', 'Songti SC', serif;
  --font-body: 'Noto Serif SC', 'Songti SC', serif;
  --font-label: 'Noto Sans SC', 'PingFang SC', sans-serif;
  --fs-h1: 2.6rem;
  --fs-h2: 1.7rem;
  --fs-h3: 1.2rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.8rem;
  --gap-section: 4rem;
  --gap-paragraph: 1.3rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Inherently safe — monochrome palette avoids color distinction issues

## Anti-Slop

- Never use solid color blocks or filled rectangles — ink wash dissolves at edges, never stops abruptly
- Never add drop shadows or glows — light in ink wash is implied by paper whiteness, not rendered effects
- Never use more than one accent color simultaneously — the vermillion seal is singular, not a palette
- Never center-align everything symmetrically — asymmetry and breathing room are structural, not decorative
- Never simulate brush strokes with thick CSS borders — use gradient opacity or actual texture images
