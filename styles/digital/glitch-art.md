---
name: Glitch Art
slug: glitch-art
era: digital
period: "2000–present"
tags: [distorted, digital, chaotic, corrupted]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Glitch Art — Beauty in the broken signal

> Benchmark: Rosa Menkman's *Vernacular of File Formats*, Ant Scott's early web glitch, Takeshi Murata's data-bent video

## Design DNA

1. **RGB channel separation** — red, green, and blue layers offset from each other, revealing the hidden structure of digital color
2. **Data corruption aesthetics** — pixel sorting, JPEG artifacting, and binary manipulation as compositional tools
3. **Horizontal disruption** — scan lines, data bands, and horizontal tearing reference video signal failure
4. **Controlled chaos** — glitches are curated, not random; the artist chooses which errors to keep
5. **Digital materiality** — the medium's failure modes become its expressive vocabulary

## Distinction

- vs Cyberpunk: Glitch Art makes data corruption the subject; Cyberpunk uses glitch as atmosphere
- vs Vaporwave: Glitch Art is about signal breakdown; Vaporwave is about cultural nostalgia

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #0A0A0A | Near-black — dead pixel field |
| `--ink` | #F0F0F0 | Cool white — intact signal |
| `--ink-light` | #808080 | Mid grey — degraded data |
| `--accent` | #FF0040 | Red channel — separated RGB |
| `--accent-secondary` | #00FF88 | Green channel — shifted right |
| `--accent-light` | #0088FF | Blue channel — shifted left |
| `--rule` | #333333 | Dark grey — scan line base |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Space Mono | 700 | Titles — monospaced, digital, disruptable |
| `--font-body` | Space Mono | 400 | Body text — consistent mono grid |
| `--font-label` | VT323 | 400 | Labels — pixel font, CRT aesthetic |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=VT323&display=swap');`

## Decorative Rules

- Section dividers use horizontal bands of RGB-offset color (3 overlapping colored lines, offset 2–4px)
- Text elements use CSS `text-shadow` with RGB offsets: red left, blue right, green up
- Hero sections feature horizontal scan-line overlays (repeating-linear-gradient, 1–2px pitch)
- Pull-quotes rendered with visible JPEG compression artifacts (low-quality background image)
- Random horizontal sections "displaced" — shifted 5–20px left or right from baseline

## CSS Variables

```css
[data-style="glitch-art"] {
  --paper: #0A0A0A;
  --ink: #F0F0F0;
  --ink-light: #808080;
  --ink-rgb: 240, 240, 240;
  --accent: #FF0040;
  --accent-secondary: #00FF88;
  --accent-light: #0088FF;
  --accent-rgb: 255, 0, 64;
  --rule: #333333;
  --rule-weight: 1px;
  --rule-accent-weight: 3px;
  --font-heading: 'Space Mono', monospace;
  --font-body: 'Space Mono', monospace;
  --font-label: 'VT323', monospace;
  --fs-h1: 2.8rem;
  --fs-h2: 1.8rem;
  --fs-h3: 1.3rem;
  --fs-body: 0.95rem;
  --fs-caption: 0.8rem;
  --gap-section: 3rem;
  --gap-paragraph: 1.2rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Verify with deuteranopia simulation — palette uses both red and green tones

## Anti-Slop

- :x: Never use clean, smooth gradients — all color transitions should be abrupt, banded, or artifacted
- :x: Never use proportional serif or humanist fonts — only monospaced and pixel fonts belong here
- :x: Never apply glitch effects uniformly — corruption must be selective, leaving some elements intact for contrast
