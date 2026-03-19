---
name: Y2K
slug: y2k
era: digital
period: "1997–2004"
tags: [glossy, chrome, futuristic, bubble, optimistic]
formats: [handbook, poster, slides, web]
tone: edgy
mood: energetic
---

# Y2K — The glossy future we believed was coming

> Benchmark: Apple iMac G3 (1998), Britney Spears era visual identity, early Flash websites, chrome 3D renders

## Design DNA

1. **Chrome and metallic surfaces** — silver, mercury, and liquid metal finishes on type and objects
2. **Translucent plastic** — Bondi Blue iMac transparency; see-through materials revealing inner workings
3. **Bubble and blob forms** — soft inflated shapes, pill buttons, rounded everything; tactile and squeezable
4. **Techno-optimism** — the future is shiny, clean, and friendly; technology is liberation, not threat
5. **Iridescent and holographic** — rainbow sheen, CD-ROM reflections, and prismatic light effects

## Distinction

- vs Vaporwave: Y2K was sincerely optimistic about digital futures; Vaporwave mourns that same optimism ironically
- vs Glassmorphism: Y2K translucency is plastic and colorful; Glassmorphism is frosted glass and subtle

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F0F4FF | Ice blue-white — clean tech surface |
| `--ink` | #2B2D42 | Dark navy — soft but readable |
| `--ink-light` | #8D99AE | Steel lavender — secondary text |
| `--accent` | #EF476F | Bubblegum pink — pop culture energy |
| `--accent-secondary` | #06D6A0 | Aqua green — iMac translucent |
| `--accent-light` | #B8D0EB | Sky blue — Windows XP cloud |
| `--rule` | #C0C0C0 | Chrome silver — metallic division |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Michroma | 400 | Titles — futuristic, wide, chrome-ready |
| `--font-body` | Nunito Sans | 400 | Body text — friendly, rounded, modern |
| `--font-label` | Chakra Petch | 500 | Labels — tech-forward, geometric |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Michroma&family=Nunito+Sans:wght@400;600;700&family=Chakra+Petch:wght@400;500;600&display=swap');`

## Decorative Rules

- Buttons and containers use pill-shaped (border-radius: 999px) or high-radius rounded corners
- Surface finishes use linear-gradient highlights (white→transparent) simulating plastic sheen
- Hero sections feature soft radial gradients (blue→pink→lavender) as ambient glow
- Chrome effects on headings using linear-gradient text fill (silver→white→silver)
- Decorative orbs and blob shapes floating as ambient elements (CSS border-radius: 50% + gradients)

## CSS Variables

```css
[data-style="y2k"] {
  --paper: #F0F4FF;
  --ink: #2B2D42;
  --ink-light: #8D99AE;
  --ink-rgb: 43, 45, 66;
  --accent: #EF476F;
  --accent-secondary: #06D6A0;
  --accent-light: #B8D0EB;
  --accent-rgb: 239, 71, 111;
  --rule: #C0C0C0;
  --rule-weight: 2px;
  --rule-accent-weight: 3px;
  --font-heading: 'Michroma', sans-serif;
  --font-body: 'Nunito Sans', sans-serif;
  --font-label: 'Chakra Petch', sans-serif;
  --fs-h1: 2.8rem;
  --fs-h2: 1.8rem;
  --fs-h3: 1.3rem;
  --fs-body: 1rem;
  --fs-caption: 0.8rem;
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

- :x: Never use flat matte colors — every surface needs sheen, gloss, or gradient to suggest material
- :x: Never use sharp corners or angular forms — Y2K is all curves, bubbles, and pills
- :x: Never use dark moody palettes — the Y2K future was bright, clean, and optimistic
