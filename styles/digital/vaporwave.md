---
name: Vaporwave
slug: vaporwave
era: digital
period: "2012–present"
tags: [retro, neon, pastel, maximal, nostalgic]
formats: [handbook, poster, slides, web]
tone: edgy
mood: energetic
---

# Vaporwave — Nostalgia for a future that never arrived

> Benchmark: Macintosh Plus *Floral Shoppe* cover, Greek bust edits, early internet mall aesthetic, Windows 95 nostalgia

## Design DNA

1. **Sunset gradient palette** — hot pink to cyan to lavender; the gradient is the signature, not a decorative choice
2. **Classical statuary** — Greco-Roman busts and columns repurposed as ironic digital artifacts
3. **Retro tech artifacts** — early Macintosh windows, VHS scanlines, low-res pixelation, and 90s web tiling
4. **Japanese text as texture** — katakana and kanji used decoratively for exotic-future affect, not for meaning
5. **Grid and chrome** — wireframe grids receding to vanishing points; chrome and holographic surfaces

## Distinction

- vs Cyberpunk: Vaporwave is pastel, dreamy, and ironic; Cyberpunk is dark, aggressive, and dystopian
- vs Y2K: Vaporwave is melancholic and retrospective; Y2K was genuinely optimistic about the digital future

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #1A1030 | Deep purple-black — night sky base |
| `--ink` | #FFFFFF | White — reversed on dark |
| `--ink-light` | #B39DDB | Soft lavender — secondary text |
| `--accent` | #FF6EC7 | Hot pink — neon signature |
| `--accent-secondary` | #00E5FF | Electric cyan — gradient partner |
| `--accent-light` | #CE93D8 | Orchid — sunset midtone |
| `--rule` | #7C4DFF | Neon purple — glowing dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Audiowide | 400 | Titles — retro-futuristic, wide |
| `--font-body` | Exo 2 | 400 | Body text — clean sci-fi sans |
| `--font-label` | Share Tech Mono | 400 | Labels — terminal/tech readout |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Audiowide&family=Exo+2:wght@400;600&family=Share+Tech+Mono&display=swap');`

## Decorative Rules

- Hero sections use linear-gradient backgrounds: hot pink → cyan → lavender at 135deg
- Section dividers are thin neon lines with CSS `box-shadow: 0 0 8px` glow effect
- Grid floor patterns (perspective wireframe) as background texture for chapter openings
- Pull-quotes styled with VHS tracking distortion (horizontal offset, slight duplication)
- Decorative Japanese katakana scattered at low opacity as ambient texture

## CSS Variables

```css
[data-style="vaporwave"] {
  --paper: #1A1030;
  --ink: #FFFFFF;
  --ink-light: #B39DDB;
  --ink-rgb: 255, 255, 255;
  --accent: #FF6EC7;
  --accent-secondary: #00E5FF;
  --accent-light: #CE93D8;
  --accent-rgb: 255, 110, 199;
  --rule: #7C4DFF;
  --rule-weight: 1px;
  --rule-accent-weight: 2px;
  --font-heading: 'Audiowide', cursive;
  --font-body: 'Exo 2', sans-serif;
  --font-label: 'Share Tech Mono', monospace;
  --fs-h1: 3.2rem;
  --fs-h2: 1.9rem;
  --fs-h3: 1.35rem;
  --fs-body: 1rem;
  --fs-caption: 0.8rem;
  --gap-section: 3.5rem;
  --gap-paragraph: 1.3rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- :x: Never use warm earth tones or natural photography — everything must feel synthetic and digital
- :x: Never use hard-edged geometric shapes without glow — neon glow is the atmospheric signature
- :x: Never use modern UI patterns (cards, pills, chips) — the aesthetic references 1990s computing, not contemporary design
