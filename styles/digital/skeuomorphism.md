---
name: Skeuomorphism
slug: skeuomorphism
era: digital
period: "2007–2013"
tags: [realistic, textured, 3d, leather]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Skeuomorphism — Digital surfaces that remember being real

> Benchmark: iOS 6 (Forstall era), early macOS Aqua interface, iBooks wooden shelves, Game Center felt

## Design DNA

1. **Real-world texture mapping** — leather stitching, linen, felt, wood grain, brushed metal applied to UI surfaces
2. **Realistic lighting and shadow** — consistent light source creates highlights, reflections, and cast shadows
3. **Dimensional buttons** — controls look pressable; bevels, inner shadows, and gloss suggest physical depth
4. **Metaphor fidelity** — a notepad app looks like a yellow legal pad; a compass app has a real compass bezel
5. **Rich detail density** — every pixel earns its place through texture, reflection, or dimensional illusion

## Distinction

- vs Material Design: Skeuomorphism mimics specific real objects; Material Design creates abstract paper with physics
- vs Neumorphism: Skeuomorphism is richly textured and detailed; Neumorphism is monochrome and minimal with soft extrusion

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #ECE5D5 | Aged linen — warm textured surface |
| `--ink` | #333333 | Dark grey — embossed text |
| `--ink-light` | #8E8E93 | System grey — secondary labels |
| `--accent` | #007AFF | iOS blue — interactive highlight |
| `--accent-secondary` | #4CD964 | iOS green — positive confirmation |
| `--accent-light` | #D1D1D6 | Light grey — toolbar surface |
| `--rule` | #C8C7CC | Separator grey — engraved line |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Merriweather | 700 | Titles — warm serif, embossed feel |
| `--font-body` | Source Sans 3 | 400 | Body text — clean, readable on texture |
| `--font-label` | Source Sans 3 | 600 | Labels — same family, semibold for buttons |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@700;900&family=Source+Sans+3:wght@400;600;700&display=swap');`

## Decorative Rules

- Section dividers are engraved lines: 1px dark shadow + 1px light highlight below
- Buttons have multi-layer CSS: gradient fill, inner highlight, outer shadow, active pressed state
- Container surfaces use subtle repeating texture patterns (linen, paper grain, leather)
- Pull-quotes rendered on raised "card" surfaces with stitched border detail
- Headers use subtle text-shadow to create embossed or debossed (letterpress) effect

## CSS Variables

```css
[data-style="skeuomorphism"] {
  --paper: #ECE5D5;
  --ink: #333333;
  --ink-light: #8E8E93;
  --ink-rgb: 51, 51, 51;
  --accent: #007AFF;
  --accent-secondary: #4CD964;
  --accent-light: #D1D1D6;
  --accent-rgb: 0, 122, 255;
  --rule: #C8C7CC;
  --rule-weight: 1px;
  --rule-accent-weight: 2px;
  --font-heading: 'Merriweather', serif;
  --font-body: 'Source Sans 3', sans-serif;
  --font-label: 'Source Sans 3', sans-serif;
  --fs-h1: 2.6rem;
  --fs-h2: 1.7rem;
  --fs-h3: 1.25rem;
  --fs-body: 1rem;
  --fs-caption: 0.8rem;
  --gap-section: 2.5rem;
  --gap-paragraph: 1.1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- :x: Never use flat solid-color surfaces — every background needs texture, grain, or subtle gradient
- :x: Never use thin hairline borders — borders should have dimensional depth (highlight + shadow pair)
- :x: Never mix lighting directions — all shadows and highlights must come from one consistent light source
