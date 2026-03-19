---
name: Cyberpunk
slug: cyberpunk
era: digital
period: "1980–present"
tags: [neon, dark, tech, glitch, futuristic]
formats: [handbook, poster, slides, web]
tone: edgy
mood: energetic
---

# Cyberpunk — High tech, low life, neon rain

> Benchmark: Ridley Scott's *Blade Runner* (1982), CD Projekt Red's *Cyberpunk 2077*, Syd Mead's concept art, *Ghost in the Shell*

## Design DNA

1. **Near-black foundation** — backgrounds are dark charcoal or deep navy, never pure black; the city never fully sleeps
2. **Neon accents at full saturation** — cyan, magenta, and yellow burn against the dark; each color is a signal
3. **Layered information density** — HUD overlays, data readouts, and ambient text create dense visual noise
4. **Rain and reflection** — wet surfaces, reflective glare, and chromatic aberration suggest a drenched megacity
5. **Monospaced tech text** — terminal fonts, hex codes, and scan-line artifacts reference hacker culture

## Distinction

- vs Vaporwave: Cyberpunk is dystopian, aggressive, and rain-soaked; Vaporwave is dreamy, ironic, and pastel
- vs Glitch Art: Cyberpunk uses glitch as environmental detail; Glitch Art makes corruption the entire subject

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #0D0D1A | Deep midnight — megacity dark |
| `--ink` | #E0E0E0 | Cool white — holographic text |
| `--ink-light` | #6B7B8D | Steel grey — secondary readout |
| `--accent` | #00F0FF | Neon cyan — primary signal |
| `--accent-secondary` | #FF2D6F | Hot magenta — danger/highlight |
| `--accent-light` | #F5FF00 | Warning yellow — tertiary alert |
| `--rule` | #1A3A4A | Dark teal — subtle structure |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Orbitron | 700 | Titles — angular, futuristic, tech |
| `--font-body` | Rajdhani | 400 | Body text — semi-condensed, technical |
| `--font-label` | Fira Code | 400 | Labels — monospaced hacker terminal |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@400;500;600&family=Fira+Code:wght@400;500&display=swap');`

## Decorative Rules

- Section dividers are thin neon lines with `box-shadow: 0 0 10px, 0 0 20px` double glow
- Hero sections feature scan-line overlays (repeating-linear-gradient, 2px pitch, low opacity)
- Pull-quotes in HUD-style frames: corner brackets instead of full borders
- Background noise texture (CSS radial-gradient dots at 2% opacity) for atmospheric grain
- Data readout decorations: small monospaced numbers, coordinates, hex codes as ambient detail

## CSS Variables

```css
[data-style="cyberpunk"] {
  --paper: #0D0D1A;
  --ink: #E0E0E0;
  --ink-light: #6B7B8D;
  --ink-rgb: 224, 224, 224;
  --accent: #00F0FF;
  --accent-secondary: #FF2D6F;
  --accent-light: #F5FF00;
  --accent-rgb: 0, 240, 255;
  --rule: #1A3A4A;
  --rule-weight: 1px;
  --rule-accent-weight: 2px;
  --font-heading: 'Orbitron', sans-serif;
  --font-body: 'Rajdhani', sans-serif;
  --font-label: 'Fira Code', monospace;
  --fs-h1: 3rem;
  --fs-h2: 1.8rem;
  --fs-h3: 1.3rem;
  --fs-body: 1rem;
  --fs-caption: 0.78rem;
  --gap-section: 3rem;
  --gap-paragraph: 1.1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- :x: Never use warm colors (orange, brown, beige) as background — the world is cold, wet, and neon-lit
- :x: Never use soft rounded shapes or bubbly fonts — everything is angular, sharp, and mechanical
- :x: Never use clean minimal layouts — cyberpunk is dense, layered, and information-saturated
