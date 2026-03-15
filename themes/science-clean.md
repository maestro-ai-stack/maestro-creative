# Science Clean — Process Colors & Clear Hierarchy

> Benchmark: Educational / Scientific American

---

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | `#F4F6F8` | Cool white paper |
| `--ink` | `#1E2A3A` | Dark slate body text |
| `--ink-light` | `#5A6B7E` | Secondary text / captions |
| `--accent` | `#2563EB` | Process blue primary accent |
| `--accent-secondary` | `#059669` | Emerald secondary |
| `--accent-tertiary` | `#D97706` | Amber tertiary |
| `--accent-light` | `#EFF6FF` | Blue tint panels |
| `--rule` | `#CBD5E1` | Cool grey dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-zh` | Noto Serif SC | 400 / 700 | Chinese body & headings |
| `--font-en-heading` | Source Serif 4 | 600 / 700 | English headings |
| `--font-en-body` | IBM Plex Sans | 300 / 400 | English body |
| `--font-label` | IBM Plex Sans | 500 / 600 | Labels, page numbers, tags |

Google Fonts import: `Noto+Serif+SC:wght@400;700|Source+Serif+4:wght@600;700|IBM+Plex+Sans:wght@300;400;500;600`

## Decorative Rules

- **No drop caps**: Clean numbered section headings instead
- **Numbered headings**: Section numbers in `--accent` before titles (01, 02, 03...)
- **Info panels**: `--accent-light` background with 2px left border `--accent`
- **Callout boxes**: Color-coded by type — blue (info), emerald (tip), amber (warning)
- **Data tables**: Alternating row stripes, header row in `--ink` with white text
- **Annotations**: Small numbered circles in `--accent` for diagram references
- **Page numbers**: IBM Plex Sans 0.72em, bottom outside corner
- **Section dividers**: 1px `--rule` with generous 2rem padding

## Chapter Accent Palette

| Token | Hex | City / Chapter |
|-------|-----|----------------|
| `--ch-1` | `#2563EB` | Process blue — Overview / Kunming |
| `--ch-2` | `#059669` | Emerald — Dali |
| `--ch-3` | `#D97706` | Amber — Baoshan |
| `--ch-4` | `#7C3AED` | Violet — Tengchong |
| `--ch-5` | `#DC2626` | Signal red — Mangshi |
| `--ch-6` | `#0891B2` | Cyan — Appendix |

## Anti-Slop Blacklist

- No warm paper tones (no cream, no sepia, no ivory)
- No ornamental or decorative elements
- No drop shadows (use borders or color fills)
- No decorative or display fonts
- No script or calligraphic typefaces
- No gold or metallic accents
- No organic textures or patterns
- No rounded corners beyond 4px

## CSS Variable Override Block

```css
:root {
  /* Paper & Ink */
  --paper: #F4F6F8;
  --ink: #1E2A3A;
  --ink-light: #5A6B7E;
  --ink-rgb: 30, 42, 58;

  /* Accent */
  --accent: #2563EB;
  --accent-secondary: #059669;
  --accent-tertiary: #D97706;
  --accent-light: #EFF6FF;
  --accent-rgb: 37, 99, 235;

  /* Rules & Dividers */
  --rule: #CBD5E1;
  --rule-weight: 1px;
  --rule-accent-weight: 2px;

  /* Fonts */
  --font-zh: 'Noto Serif SC', serif;
  --font-en-heading: 'Source Serif 4', serif;
  --font-en-body: 'IBM Plex Sans', sans-serif;
  --font-label: 'IBM Plex Sans', sans-serif;

  /* Size Scale */
  --fs-h1: 2.4rem;
  --fs-h2: 1.5rem;
  --fs-h3: 1.1rem;
  --fs-body: 0.9rem;
  --fs-caption: 0.68rem;
  --fs-label: 0.7rem;

  /* Line Height */
  --lh-zh: 1.85;
  --lh-en: 1.65;

  /* Spacing */
  --gap-section: 2.5rem;
  --gap-paragraph: 0.75rem;
  --page-margin: 18mm 14mm 20mm 14mm;

  /* Drop Cap — disabled */
  --dropcap-lines: 0;
  --dropcap-color: transparent;
  --dropcap-font: var(--font-en-body);

  /* Border Radius */
  --radius-card: 4px;
  --radius-image: 2px;

  /* Chapter Accents */
  --ch-1: #2563EB;
  --ch-2: #059669;
  --ch-3: #D97706;
  --ch-4: #7C3AED;
  --ch-5: #DC2626;
  --ch-6: #0891B2;
}
```
