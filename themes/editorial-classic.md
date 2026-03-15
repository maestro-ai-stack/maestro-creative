# Editorial Classic — Warm Ink & Gold Rules

> Benchmark: Monocle / Cereal magazine

---

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | `#F8F4EE` | Warm off-white paper |
| `--ink` | `#1C1A18` | Near-black body text |
| `--ink-light` | `#6B6560` | Secondary text / captions |
| `--accent` | `#C49A20` | Gold rules, drop caps, pull quotes |
| `--accent-light` | `#E8D9A0` | Tinted boxes, subtle backgrounds |
| `--rule` | `#D4C9B8` | Horizontal rules, dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-zh` | Noto Serif SC | 400 / 700 | Chinese body & headings |
| `--font-en-heading` | EB Garamond | 400 / 600 | English headings |
| `--font-en-body` | EB Garamond | 400 / 400i | English body |
| `--font-label` | Futura, sans-serif | 500 / 700 | Labels, page numbers, tags |

Google Fonts import: `Noto+Serif+SC:wght@400;700|EB+Garamond:ital,wght@0,400;0,600;1,400`

## Decorative Rules

- **Drop caps**: First letter of each chapter opener, 3-line height, gold color `--accent`
- **Gold rules**: 2px solid `--accent` above chapter titles, 0.5px `--rule` between sections
- **Pull quotes**: Centered, EB Garamond italic 1.4em, gold left/right 2px border
- **Photo captions**: Futura 0.7em uppercase tracking 0.08em, `--ink-light`
- **Page numbers**: Futura 0.75em, gold on chapter openers, ink elsewhere
- **Tinted panels**: `--accent-light` background with 1px left border `--accent`

## Chapter Accent Palette

| Token | Hex | City / Chapter |
|-------|-----|----------------|
| `--ch-1` | `#C49A20` | Gold — Overview / Kunming |
| `--ch-2` | `#8B6914` | Deep gold — Dali |
| `--ch-3` | `#A0522D` | Sienna — Baoshan |
| `--ch-4` | `#6B7B3A` | Olive — Tengchong |
| `--ch-5` | `#8C5E3C` | Warm brown — Mangshi |
| `--ch-6` | `#9B7B4F` | Antique brass — Appendix |

## Anti-Slop Blacklist

- No cold blues or cyan accents
- No geometric sans-serif for body text
- No gradient text or gradient backgrounds
- No sharp neon highlights
- No flat/material design color palettes
- No rounded pill-shaped buttons or tags
- No emoji or icon fonts in body content

## CSS Variable Override Block

```css
:root {
  /* Paper & Ink */
  --paper: #F8F4EE;
  --ink: #1C1A18;
  --ink-light: #6B6560;
  --ink-rgb: 28, 26, 24;

  /* Accent */
  --accent: #C49A20;
  --accent-light: #E8D9A0;
  --accent-rgb: 196, 154, 32;

  /* Rules & Dividers */
  --rule: #D4C9B8;
  --rule-weight: 0.5px;
  --rule-accent-weight: 2px;

  /* Fonts */
  --font-zh: 'Noto Serif SC', serif;
  --font-en-heading: 'EB Garamond', serif;
  --font-en-body: 'EB Garamond', serif;
  --font-label: 'Futura', 'Trebuchet MS', sans-serif;

  /* Size Scale */
  --fs-h1: 2.4rem;
  --fs-h2: 1.6rem;
  --fs-h3: 1.15rem;
  --fs-body: 0.95rem;
  --fs-caption: 0.7rem;
  --fs-label: 0.72rem;

  /* Line Height */
  --lh-zh: 1.85;
  --lh-en: 1.65;

  /* Spacing */
  --gap-section: 2.5rem;
  --gap-paragraph: 0.8rem;
  --page-margin: 18mm 15mm 20mm 15mm;

  /* Drop Cap */
  --dropcap-lines: 3;
  --dropcap-color: var(--accent);
  --dropcap-font: var(--font-en-heading);

  /* Chapter Accents */
  --ch-1: #C49A20;
  --ch-2: #8B6914;
  --ch-3: #A0522D;
  --ch-4: #6B7B3A;
  --ch-5: #8C5E3C;
  --ch-6: #9B7B4F;
}
```
