---
name: Dadaism
slug: dadaism
era: modern
period: "1916–1924"
tags: [chaotic, collage, anti-art, absurd]
formats: [handbook, poster, slides, web]
tone: refined
mood: balanced
---

# Dadaism — The deliberate destruction of aesthetic convention

> Benchmark: Marcel Duchamp's readymades; Kurt Schwitters' Merz collages and typographic compositions

## Design DNA

1. **Typographic anarchy** — mixed typefaces, sizes, weights, and orientations on a single surface; no hierarchy
2. **Collage as method** — torn paper, found images, newspaper clippings layered and overlapped
3. **Anti-composition** — deliberate violation of balance, alignment, and visual logic
4. **Found material** — newsprint textures, ticket stubs, rubber stamps as raw visual matter
5. **Absurdist juxtaposition** — unrelated elements placed together to provoke confusion and delight

## Distinction

- vs Surrealism: Dada is destructive and nihilistic; Surrealism builds a new dream-logic from the wreckage
- vs Constructivism: both use collage and bold type, but Dada rejects political purpose and rational structure

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #EDE8DA | Yellowed newsprint ground |
| `--ink` | #1A1A1A | Cheap printing black |
| `--ink-light` | #6B6560 | Faded ink secondary |
| `--accent` | #D43D2F | Rubber-stamp red — bureaucratic irony |
| `--accent-secondary` | #2B5BA0 | Ink-pot blue — found-text color |
| `--accent-light` | #C9B87A | Aged paper highlight |
| `--rule` | #8A8278 | Torn-edge gray |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Special Elite | 400 | Headings — typewriter, anti-polished |
| `--font-body` | Courier Prime | 400 | Body — mechanical typewriter serif |
| `--font-label` | Permanent Marker | 400 | Labels — hand-scrawled urgency |

Google Fonts import: `Special+Elite&family=Courier+Prime:wght@400;700&family=Permanent+Marker`

## Decorative Rules

- Mixed-font collage headings: each word or letter in a different typeface/size
- Torn-paper edge effects on images and content blocks
- Rubber-stamp and postmark-style circular overlays on accent elements
- Random rotation on elements (2–8 degrees) — nothing sits perfectly level
- Strikethrough, overprint, and redaction marks as decorative texture

## CSS Variables

```css
[data-style="dadaism"] {
  --paper: #EDE8DA;
  --ink: #1A1A1A;
  --ink-light: #6B6560;
  --ink-rgb: 26, 26, 26;
  --accent: #D43D2F;
  --accent-secondary: #2B5BA0;
  --accent-light: #C9B87A;
  --accent-rgb: 212, 61, 47;
  --rule: #8A8278;
  --rule-weight: 1px;
  --rule-accent-weight: 3px;
  --font-heading: 'Special Elite', 'Courier', monospace;
  --font-body: 'Courier Prime', 'Courier New', monospace;
  --font-label: 'Permanent Marker', 'Comic Sans MS', cursive;
  --fs-h1: 3rem;
  --fs-h2: 1.8rem;
  --fs-h3: 1.3rem;
  --fs-body: 1rem;
  --fs-caption: 0.8rem;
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

- Do not create clean, harmonious layouts — visual disorder is the entire point
- Do not use a single consistent typeface — font mixing is mandatory, not optional
- Do not use smooth vector graphics — textures should feel printed, torn, and found
- Do not apply conventional grid alignment — elements should appear randomly placed
- Do not aim for "readable" hierarchy — Dada makes the reader work to decode meaning
