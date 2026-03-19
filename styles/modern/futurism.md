---
name: Futurism
slug: futurism
era: modern
period: "1909–1944"
tags: [dynamic, speed, geometric, diagonal]
formats: [handbook, poster, slides, web]
tone: authoritative
mood: dramatic
---

# Futurism — Speed, machines, and the violent beauty of motion

> Benchmark: Umberto Boccioni's *Unique Forms of Continuity in Space*; Giacomo Balla's *Dynamism of a Dog on a Leash*

## Design DNA

1. **Diagonal dominance** — all major axes tilt; horizontals and verticals are static and therefore forbidden
2. **Speed lines** — radiating lines, motion blur, and force vectors convey velocity and dynamism
3. **Simultaneous states** — overlapping forms show movement through time on a single surface
4. **Machine aesthetics** — metallic grays, industrial forms, and mechanical precision celebrated
5. **Typographic violence** — words at angles, varying sizes, exploding across the page (parole in liberta)

## Distinction

- vs Cubism: both fragment form, but Futurism adds motion, speed, and temporal sequence
- vs Constructivism: both love geometry, but Futurism is kinetic and Italian; Constructivism is structural and Soviet

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #E5E1DC | Industrial warm gray ground |
| `--ink` | #1C1C20 | Machine black text |
| `--ink-light` | #6E6E72 | Steel gray secondary |
| `--accent` | #E03C31 | Racing red — velocity, danger |
| `--accent-secondary` | #3B82C4 | Electric blue — spark, energy |
| `--accent-light` | #A0A0A8 | Polished steel — mechanical sheen |
| `--rule` | #4A4A50 | Dark gunmetal dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Bebas Neue | 400 | Headings — tall condensed, poster-bold |
| `--font-body` | IBM Plex Sans | 400 | Body — industrial precision sans |
| `--font-label` | Orbitron | 500 | Labels — futuristic geometric display |

Google Fonts import: `Bebas+Neue&family=IBM+Plex+Sans:wght@400;600&family=Orbitron:wght@400;500`

## Decorative Rules

- Radiating speed lines from focal points — 5+ lines diverging at 10–30 degree intervals
- Diagonal rule dividers at 15–45 degrees — never horizontal
- Overlapping transparent geometric shapes suggesting motion blur
- Type set at angles (rotated 5–15 degrees) for headlines and callouts
- Pointed / arrow-shaped elements directing the eye forward and upward

## CSS Variables

```css
[data-style="futurism"] {
  --paper: #E5E1DC;
  --ink: #1C1C20;
  --ink-light: #6E6E72;
  --ink-rgb: 28, 28, 32;
  --accent: #E03C31;
  --accent-secondary: #3B82C4;
  --accent-light: #A0A0A8;
  --accent-rgb: 224, 60, 49;
  --rule: #4A4A50;
  --rule-weight: 2px;
  --rule-accent-weight: 4px;
  --font-heading: 'Bebas Neue', 'Impact', sans-serif;
  --font-body: 'IBM Plex Sans', 'Helvetica', sans-serif;
  --font-label: 'Orbitron', 'Eurostile', sans-serif;
  --fs-h1: 3.5rem;
  --fs-h2: 2.2rem;
  --fs-h3: 1.4rem;
  --fs-body: 1rem;
  --fs-caption: 0.78rem;
  --gap-section: 2.5rem;
  --gap-paragraph: 1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Verify with deuteranopia simulation — palette uses both red and green tones

## Anti-Slop

- Do not use horizontal/vertical alignment for major elements — everything must tilt and thrust
- Do not use serifs or calligraphic type — Futurism demands mechanical, industrial letterforms
- Do not create static, balanced compositions — asymmetry and forward motion are mandatory
- Do not use organic curves or botanical motifs — the machine is the muse
- Do not leave large quiet whitespace — density and energy fill every corner
