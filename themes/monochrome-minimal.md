# Monochrome Minimal — Understated & Single Accent

> Benchmark: Kinfolk

---

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | `#F5F5F2` | Off-white paper |
| `--ink` | `#2D2D2D` | Charcoal body text |
| `--ink-light` | `#8A8A8A` | Secondary text / captions |
| `--accent` | `#C4503A` | Single warm red accent (configurable) |
| `--accent-light` | `#F0EDED` | Lightest grey panels |
| `--rule` | `#D5D5D0` | Neutral grey dividers |

To swap the accent color, override only `--accent` and `--accent-rgb`. All other tokens remain unchanged.

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-zh` | Noto Serif SC | 400 / 700 | Chinese body & headings |
| `--font-en-heading` | Instrument Serif | 400 | English headings |
| `--font-en-body` | DM Sans | 300 / 400 | English body |
| `--font-label` | DM Sans | 500 / 700 | Labels, page numbers, tags |

Google Fonts import: `Noto+Serif+SC:wght@400;700|Instrument+Serif&DM+Sans:wght@300;400;500;700`

## Decorative Rules

- **No drop caps**: Clean flush-left chapter openers
- **Hairline rules**: 0.5px `--rule` only, never heavy borders
- **Pull quotes**: DM Sans light 1.4em, no borders, extra whitespace above/below
- **Photography**: Black and white default; accent color used sparingly for icons/markers
- **Generous whitespace**: 30%+ of each page should be empty space
- **Page numbers**: DM Sans 0.7em light, bottom center
- **Section breaks**: Extra whitespace (3rem+), no decorative elements
- **Accent usage**: Only for interactive elements, links, and single highlight per spread

## Chapter Accent Palette

All chapters share the single accent with tonal variation:

| Token | Hex | City / Chapter |
|-------|-----|----------------|
| `--ch-1` | `#C4503A` | Warm red — Overview / Kunming |
| `--ch-2` | `#B04A36` | Deeper red — Dali |
| `--ch-3` | `#A04432` | Dark red — Baoshan |
| `--ch-4` | `#D45A42` | Lighter red — Tengchong |
| `--ch-5` | `#C4503A` | Base red — Mangshi |
| `--ch-6` | `#8A3A2A` | Darkest red — Appendix |

## Anti-Slop Blacklist

- No multi-color palettes (single accent only)
- No gradients of any kind
- No patterned or textured backgrounds
- No gold or metallic effects
- No colored photography (B&W only, accent overlay permitted)
- No decorative fonts or ornamental elements
- No heavy borders or box shadows
- No rounded pill shapes or badges

## CSS Variable Override Block

```css
:root {
  /* Paper & Ink */
  --paper: #F5F5F2;
  --ink: #2D2D2D;
  --ink-light: #8A8A8A;
  --ink-rgb: 45, 45, 45;

  /* Accent — single color, swap this to re-theme */
  --accent: #C4503A;
  --accent-light: #F0EDED;
  --accent-rgb: 196, 80, 58;

  /* Rules & Dividers */
  --rule: #D5D5D0;
  --rule-weight: 0.5px;
  --rule-accent-weight: 1px;

  /* Fonts */
  --font-zh: 'Noto Serif SC', serif;
  --font-en-heading: 'Instrument Serif', serif;
  --font-en-body: 'DM Sans', sans-serif;
  --font-label: 'DM Sans', sans-serif;

  /* Size Scale */
  --fs-h1: 2.8rem;
  --fs-h2: 1.5rem;
  --fs-h3: 1.05rem;
  --fs-body: 0.9rem;
  --fs-caption: 0.68rem;
  --fs-label: 0.7rem;

  /* Line Height */
  --lh-zh: 1.85;
  --lh-en: 1.65;

  /* Spacing — generous */
  --gap-section: 3.5rem;
  --gap-paragraph: 0.9rem;
  --page-margin: 22mm 18mm 24mm 18mm;

  /* Drop Cap — disabled */
  --dropcap-lines: 0;
  --dropcap-color: transparent;
  --dropcap-font: var(--font-en-body);

  /* Chapter Accents — monochrome tonal range */
  --ch-1: #C4503A;
  --ch-2: #B04A36;
  --ch-3: #A04432;
  --ch-4: #D45A42;
  --ch-5: #C4503A;
  --ch-6: #8A3A2A;
}
```
