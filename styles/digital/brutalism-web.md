---
name: Brutalism (Web)
slug: brutalism-web
era: digital
period: "2014–present"
tags: [raw, high-contrast, anti-design, loud]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Brutalism (Web) — The anti-aesthetic that became an aesthetic

> Benchmark: Bloomberg Businessweek website, Craigslist, brutalistwebsites.com, Balenciaga digital campaigns

## Design DNA

1. **Raw HTML energy** — the default browser stylesheet is a starting point, not a problem to solve
2. **Maximum contrast** — pure black on pure white (or the reverse); no softening, no grey
3. **System fonts and monospace** — Courier, Times New Roman, or system defaults; custom fonts are suspicious
4. **Single shocking accent** — one color used sparingly to assault the eye; electric blue, warning yellow, or neon green
5. **Anti-polish** — visible structure, unstyled form elements, dense text, and deliberate awkwardness

## Distinction

- vs Deconstructivism: Web Brutalism is intentionally crude and low-effort; Deconstructivism is sophisticated fragmentation
- vs Minimalism: Brutalism is raw and confrontational; Minimalism is refined and serene

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #FFFFFF | Raw white — default browser |
| `--ink` | #000000 | Pure black — maximum contrast |
| `--ink-light` | #555555 | Mid grey — reluctant concession |
| `--accent` | #0000FF | Raw blue — default link color |
| `--accent-secondary` | #FF0000 | Alert red — warning, emphasis |
| `--accent-light` | #FFFF00 | Highlighter yellow — crude markup |
| `--rule` | #000000 | Black — heavy structural borders |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Courier Prime | 700 | Titles — typewriter blunt force |
| `--font-body` | Courier Prime | 400 | Body text — monospaced rawness |
| `--font-label` | Arial | 700 | Labels — system default, no apology |

Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&display=swap');`

## Decorative Rules

- Section dividers are `<hr>` styled with heavy black borders (3–6px), or raw HTML line breaks
- No rounded corners anywhere — all borders are sharp 90-degree edges
- Links use default blue with underline; visited purple is acceptable
- Pull-quotes use blockquote with heavy left border and monospaced text
- Tables use visible borders on every cell — the grid is the decoration

## CSS Variables

```css
[data-style="brutalism-web"] {
  --paper: #FFFFFF;
  --ink: #000000;
  --ink-light: #555555;
  --ink-rgb: 0, 0, 0;
  --accent: #0000FF;
  --accent-secondary: #FF0000;
  --accent-light: #FFFF00;
  --accent-rgb: 0, 0, 255;
  --rule: #000000;
  --rule-weight: 3px;
  --rule-accent-weight: 6px;
  --font-heading: 'Courier Prime', monospace;
  --font-body: 'Courier Prime', monospace;
  --font-label: Arial, Helvetica, sans-serif;
  --fs-h1: 3rem;
  --fs-h2: 2rem;
  --fs-h3: 1.4rem;
  --fs-body: 1rem;
  --fs-caption: 0.85rem;
  --gap-section: 2rem;
  --gap-paragraph: 1rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Mostly safe — red accent is used against neutral backgrounds, not alongside green

## Anti-Slop

- :x: Never use smooth transitions, hover effects, or animations — rawness means instant state changes
- :x: Never use subtle color palettes or soft greys — the only colors are black, white, and one screaming accent
- :x: Never use custom-designed icons or illustrations — use text, Unicode symbols, or nothing
