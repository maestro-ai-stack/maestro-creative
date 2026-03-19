---
name: Glassmorphism
slug: glassmorphism
era: digital
period: "2020–present"
tags: [translucent, blur, layered, modern]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Glassmorphism — Frosted layers floating over living color

> Benchmark: macOS Big Sur, Windows 11 Mica/Acrylic, Apple visionOS spatial UI

## Design DNA

1. **Background blur** — `backdrop-filter: blur()` creates frosted glass; content behind is visible but diffused
2. **Translucent surfaces** — panels at 40–70% opacity; the background participates in the surface color
3. **Subtle borders** — 1px semi-transparent white borders catch the light on glass edges
4. **Vibrant underlayer** — the background must be colorful (gradients, imagery) for the glass to have meaning
5. **Layered depth** — multiple glass panels at different opacities create spatial hierarchy without heavy shadows

## Distinction

- vs Neumorphism: Glassmorphism is translucent and layered; Neumorphism is opaque and extruded
- vs Material Design: Glassmorphism uses optical blur for depth; Material Design uses shadow elevation

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F0F0F3 | Frosted white — glass at rest |
| `--ink` | #1D1D1F | Apple dark — crisp on glass |
| `--ink-light` | #86868B | System grey — secondary labels |
| `--accent` | #0071E3 | macOS blue — interactive focus |
| `--accent-secondary` | #BF5AF2 | macOS purple — gradient partner |
| `--accent-light` | #E8F0FE | Tinted glass — blue-white wash |
| `--rule` | rgba(255,255,255,0.3) | Translucent white — glass edge |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Inter | 600 | Titles — crisp, geometric, Apple-adjacent |
| `--font-body` | Inter | 400 | Body text — clean on translucent surfaces |
| `--font-label` | Inter | 500 | Labels — medium weight for glass panels |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');`

## Decorative Rules

- Container panels use `backdrop-filter: blur(20px)` with `background: rgba(255,255,255,0.5)`
- 1px border using `rgba(255,255,255,0.3)` on all glass surfaces for edge definition
- Background must feature a multi-color gradient or vivid image for glass effect to register
- Pull-quotes on glass panels with slightly higher opacity (0.7) for emphasis
- Shadows are soft and diffused (`0 8px 32px rgba(0,0,0,0.08)`) — never hard-edged

## CSS Variables

```css
[data-style="glassmorphism"] {
  --paper: #F0F0F3;
  --ink: #1D1D1F;
  --ink-light: #86868B;
  --ink-rgb: 29, 29, 31;
  --accent: #0071E3;
  --accent-secondary: #BF5AF2;
  --accent-light: #E8F0FE;
  --accent-rgb: 0, 113, 227;
  --rule: rgba(255, 255, 255, 0.3);
  --rule-weight: 1px;
  --rule-accent-weight: 1px;
  --font-heading: 'Inter', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-label: 'Inter', sans-serif;
  --fs-h1: 2.8rem;
  --fs-h2: 1.8rem;
  --fs-h3: 1.3rem;
  --fs-body: 1rem;
  --fs-caption: 0.78rem;
  --gap-section: 3rem;
  --gap-paragraph: 1.2rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Generally safe — verify critical color pairs with a contrast checker

## Anti-Slop

- :x: Never use glass panels over a plain white or solid-color background — the blur needs visual content behind it
- :x: Never use heavy drop shadows with glass — shadows should be extremely soft and low-opacity
- :x: Never use opaque colored backgrounds on glass panels — the translucency is the entire point
