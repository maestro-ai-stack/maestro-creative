# Natural Luxe — Earth Tones & Organic Warmth

> Benchmark: Conde Nast Traveler

---

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | `#FAF6F0` | Cream paper |
| `--ink` | `#2C2420` | Earth brown body text |
| `--ink-light` | `#7A6E64` | Secondary text / captions |
| `--accent` | `#6B8E6B` | Sage green primary accent |
| `--accent-secondary` | `#C86B28` | Terracotta secondary accent |
| `--accent-light` | `#E8E4D8` | Warm sand panels |
| `--rule` | `#D4CCBE` | Soft warm dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-zh` | Noto Serif SC | 400 / 700 | Chinese body & headings |
| `--font-en-heading` | Cormorant | 500 / 700 | English headings |
| `--font-en-body` | Lora | 400 / 400i | English body |
| `--font-label` | Lora | 500 / 700 | Labels, page numbers, tags |

Google Fonts import: `Noto+Serif+SC:wght@400;700|Cormorant:wght@500;700|Lora:ital,wght@0,400;0,500;0,700;1,400`

## Decorative Rules

- **Drop caps**: Optional, 2-line height, terracotta `--accent-secondary`
- **Organic rules**: 1px solid `--rule` with generous padding above/below
- **Pull quotes**: Left-aligned, Cormorant italic 1.3em, sage green left border 3px
- **Photo treatment**: Subtle 4px border-radius on inset images (never on bleed)
- **Tinted panels**: `--accent-light` background, no border, 1.5rem padding
- **Page numbers**: Lora 0.72em, sage green on chapter openers
- **Section markers**: Small terracotta dot before section titles

## Chapter Accent Palette

| Token | Hex | City / Chapter |
|-------|-----|----------------|
| `--ch-1` | `#6B8E6B` | Sage green — Overview / Kunming |
| `--ch-2` | `#5B8FA8` | Muted teal — Dali |
| `--ch-3` | `#C86B28` | Terracotta — Baoshan |
| `--ch-4` | `#8B7355` | Warm taupe — Tengchong |
| `--ch-5` | `#9B6B4A` | Clay — Mangshi |
| `--ch-6` | `#7A8B5A` | Moss — Appendix |

## Anti-Slop Blacklist

- No neon or high-saturation colors
- No geometric shapes or hard-edge patterns
- No pure black (`#000`) backgrounds
- No sharp 0-radius corners on cards or panels
- No synthetic/digital textures
- No cold grey or blue-grey tones
- No heavy drop shadows (subtle only, max 4px blur)

## CSS Variable Override Block

```css
:root {
  /* Paper & Ink */
  --paper: #FAF6F0;
  --ink: #2C2420;
  --ink-light: #7A6E64;
  --ink-rgb: 44, 36, 32;

  /* Accent */
  --accent: #6B8E6B;
  --accent-secondary: #C86B28;
  --accent-light: #E8E4D8;
  --accent-rgb: 107, 142, 107;

  /* Rules & Dividers */
  --rule: #D4CCBE;
  --rule-weight: 1px;
  --rule-accent-weight: 3px;

  /* Fonts */
  --font-zh: 'Noto Serif SC', serif;
  --font-en-heading: 'Cormorant', serif;
  --font-en-body: 'Lora', serif;
  --font-label: 'Lora', serif;

  /* Size Scale */
  --fs-h1: 2.6rem;
  --fs-h2: 1.5rem;
  --fs-h3: 1.1rem;
  --fs-body: 0.92rem;
  --fs-caption: 0.7rem;
  --fs-label: 0.72rem;

  /* Line Height */
  --lh-zh: 1.85;
  --lh-en: 1.65;

  /* Spacing */
  --gap-section: 2.8rem;
  --gap-paragraph: 0.85rem;
  --page-margin: 20mm 16mm 22mm 16mm;

  /* Drop Cap */
  --dropcap-lines: 2;
  --dropcap-color: var(--accent-secondary);
  --dropcap-font: var(--font-en-heading);

  /* Border Radius */
  --radius-card: 4px;
  --radius-image: 4px;

  /* Chapter Accents */
  --ch-1: #6B8E6B;
  --ch-2: #5B8FA8;
  --ch-3: #C86B28;
  --ch-4: #8B7355;
  --ch-5: #9B6B4A;
  --ch-6: #7A8B5A;
}
```
