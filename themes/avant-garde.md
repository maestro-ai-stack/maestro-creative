# Avant-Garde — Stark Contrast & Bold Typography

> Benchmark: Wallpaper* magazine

---

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | `#FAFAFA` | Pure white paper |
| `--ink` | `#0C0C0C` | Deep black body text |
| `--ink-light` | `#555555` | Secondary text / captions |
| `--accent` | `#0C0C0C` | Primary accent (black-on-white) |
| `--accent-light` | `#E8E8E8` | Light grey panels |
| `--rule` | `#0C0C0C` | Bold black rules |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-zh` | Noto Sans SC | 300 / 700 | Chinese body & headings |
| `--font-en-heading` | DM Serif Display | 400 | English headings |
| `--font-en-body` | Space Grotesk | 300 / 500 | English body |
| `--font-label` | Space Grotesk | 500 / 700 | Labels, page numbers, tags |

Google Fonts import: `Noto+Sans+SC:wght@300;700|DM+Serif+Display&Space+Grotesk:wght@300;500;700`

## Decorative Rules

- **No drop caps**: Chapter openers use oversized H1 (4rem+) flush left
- **Bold rules**: 4px solid black above chapter titles, 1px black between sections
- **Pull quotes**: Left-aligned, Space Grotesk 1.5em light (300), no borders, oversized quotation mark
- **Asymmetric grids**: Text blocks offset to one side, images bleed opposite edge
- **Photo captions**: Space Grotesk 0.65em uppercase tracking 0.12em
- **Page numbers**: Space Grotesk 0.8em bold, bottom outside corner
- **Inverted panels**: Black background with white text for feature sections

## Chapter Accent Palette

| Token | Hex | City / Chapter |
|-------|-----|----------------|
| `--ch-1` | `#0C0C0C` | Black — Overview / Kunming |
| `--ch-2` | `#2A2A2A` | Dark grey — Dali |
| `--ch-3` | `#444444` | Mid grey — Baoshan |
| `--ch-4` | `#1A1A1A` | Near-black — Tengchong |
| `--ch-5` | `#333333` | Charcoal — Mangshi |
| `--ch-6` | `#555555` | Medium grey — Appendix |

## Anti-Slop Blacklist

- No warm paper tints (no cream, no sepia)
- No gold or metallic accents
- No drop caps or initial letters
- No ornamental rules or decorative borders
- No script or calligraphic fonts
- No rounded corners on any element
- No warm color temperature anywhere
- No gradients or soft shadows

## CSS Variable Override Block

```css
:root {
  /* Paper & Ink */
  --paper: #FAFAFA;
  --ink: #0C0C0C;
  --ink-light: #555555;
  --ink-rgb: 12, 12, 12;

  /* Accent */
  --accent: #0C0C0C;
  --accent-light: #E8E8E8;
  --accent-rgb: 12, 12, 12;

  /* Rules & Dividers */
  --rule: #0C0C0C;
  --rule-weight: 1px;
  --rule-accent-weight: 4px;

  /* Fonts */
  --font-zh: 'Noto Sans SC', sans-serif;
  --font-en-heading: 'DM Serif Display', serif;
  --font-en-body: 'Space Grotesk', sans-serif;
  --font-label: 'Space Grotesk', sans-serif;

  /* Size Scale */
  --fs-h1: 3.6rem;
  --fs-h2: 1.8rem;
  --fs-h3: 1.1rem;
  --fs-body: 0.9rem;
  --fs-caption: 0.65rem;
  --fs-label: 0.68rem;

  /* Line Height */
  --lh-zh: 1.85;
  --lh-en: 1.65;

  /* Spacing */
  --gap-section: 3rem;
  --gap-paragraph: 0.75rem;
  --page-margin: 15mm 12mm 18mm 12mm;

  /* Drop Cap — disabled */
  --dropcap-lines: 0;
  --dropcap-color: transparent;
  --dropcap-font: var(--font-en-body);

  /* Chapter Accents */
  --ch-1: #0C0C0C;
  --ch-2: #2A2A2A;
  --ch-3: #444444;
  --ch-4: #1A1A1A;
  --ch-5: #333333;
  --ch-6: #555555;
}
```
