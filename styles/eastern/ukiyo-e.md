---
name: Ukiyo-e
slug: ukiyo-e
era: eastern
period: "1600–1900"
tags: [flat, woodblock, wave, outline, japanese]
formats: [handbook, poster, slides, web]
tone: poetic
mood: reflective
---

# Ukiyo-e — The floating world pressed flat into color and line

> Benchmark: Hokusai's *Thirty-six Views of Mount Fuji*; Hiroshige's *One Hundred Famous Views of Edo*

## Design DNA

1. **Flat color planes** — no gradients within a shape; each area is a single unmodulated tone, as carved blocks demand
2. **Bold black outline** — every form is defined by a continuous dark contour of consistent weight; line is structure, not sketch
3. **Compressed depth** — foreground, middle, and background stack vertically rather than receding; perspective is atmospheric, not geometric
4. **Cartouche text blocks** — titles and labels sit inside outlined rectangular or cloud-shaped frames, integrated into the composition
5. **Seasonal palette shifts** — color choices encode time of year; spring cherry-pink, summer indigo, autumn ochre, winter gray-blue

## Distinction

- vs Ink Wash: ukiyo-e fills every area with definite flat color; ink wash leaves areas uncolored — ukiyo-e is coverage, ink wash is absence
- vs Art Nouveau: both use sinuous outlines, but ukiyo-e flattens space completely while Art Nouveau allows organic depth and whiplash curves

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F2E8D5 | Mulberry paper — warm cream |
| `--ink` | #1C1C1E | Sumi ink — near-black outline |
| `--ink-light` | #5C5C60 | Lighter block ink — secondary text |
| `--accent` | #2B4B7E | Aizuri indigo — deep woodblock blue |
| `--accent-secondary` | #C44B2F | Beni vermillion — warm complement |
| `--accent-light` | #D4B872 | Ochre yellow — earth warmth |
| `--rule` | #8C8678 | Warm gray — subtle dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Shippori Mincho | 700 | Headings — Japanese Mincho with woodblock character |
| `--font-body` | Noto Serif JP | 400 | Body text — clean Japanese serif |
| `--font-label` | Zen Kaku Gothic New | 500 | Labels, cartouche text — geometric kaku gothic |

Google Fonts import: `Shippori+Mincho:wght@700&family=Noto+Serif+JP:wght@400;700&family=Zen+Kaku+Gothic+New:wght@400;500`

## Decorative Rules

- Cartouche frames (rounded rectangle with 2px outline) for pull quotes, labels, and page numbers
- Wave-pattern borders (simplified Seigaiha) at page headers or footers — never as all-over texture
- Flat color block backgrounds for section openers — single tone, no gradients
- Cloud-band separators (stylized horizontal cloud shapes) between major sections
- Vertical title strips (tategaki-style) as sidebar accents on chapter pages

## CSS Variables

```css
[data-style="ukiyo-e"] {
  --paper: #F2E8D5;
  --ink: #1C1C1E;
  --ink-light: #5C5C60;
  --ink-rgb: 28, 28, 30;
  --accent: #2B4B7E;
  --accent-secondary: #C44B2F;
  --accent-light: #D4B872;
  --accent-rgb: 43, 75, 126;
  --rule: #8C8678;
  --rule-weight: 1.5px;
  --rule-accent-weight: 2.5px;
  --font-heading: 'Shippori Mincho', 'YuMincho', serif;
  --font-body: 'Noto Serif JP', 'Hiragino Mincho ProN', serif;
  --font-label: 'Zen Kaku Gothic New', 'Hiragino Sans', sans-serif;
  --fs-h1: 2.8rem;
  --fs-h2: 1.75rem;
  --fs-h3: 1.2rem;
  --fs-body: 1.02rem;
  --fs-caption: 0.78rem;
  --gap-section: 3.5rem;
  --gap-paragraph: 1.2rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Mostly safe — red accent is used against neutral backgrounds, not alongside green

## Anti-Slop

- Never use CSS gradients within color blocks — ukiyo-e color is flat and unmodulated per shape
- Never use thin hairline rules — outlines are bold and definitive, minimum 1.5px
- Never use perspective transforms or 3D effects — space is compressed and vertical, never receding
- Never float text freely over images — text belongs inside cartouche frames with clear boundaries
- Never use photographic imagery without posterizing — all visuals must feel block-printed, not photorealistic
