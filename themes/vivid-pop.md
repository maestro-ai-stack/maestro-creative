# Vivid Pop — High Saturation & Playful Energy

> Benchmark: Lonely Planet

---

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | `#FFFFFF` | Clean white paper |
| `--ink` | `#1A1A2E` | Dark navy body text |
| `--ink-light` | `#5A5A7A` | Secondary text / captions |
| `--accent` | `#FF6B6B` | Coral primary accent |
| `--accent-secondary` | `#4ECDC4` | Electric teal secondary |
| `--accent-tertiary` | `#FFE66D` | Sunshine yellow tertiary |
| `--accent-light` | `#FFF5F5` | Coral tint panels |
| `--rule` | `#E0E0EE` | Cool grey dividers |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-zh` | Noto Sans SC | 400 / 700 | Chinese body & headings |
| `--font-en-heading` | Plus Jakarta Sans | 700 / 800 | English headings |
| `--font-en-body` | Outfit | 300 / 500 | English body |
| `--font-label` | Outfit | 600 / 700 | Labels, page numbers, tags |

Google Fonts import: `Noto+Sans+SC:wght@400;700|Plus+Jakarta+Sans:wght@700;800|Outfit:wght@300;500;600;700`

## Decorative Rules

- **No drop caps**: Chapter openers use bold color block headers
- **Color block headers**: Full-width colored band behind chapter title text
- **Geometric accents**: Small circles, triangles as section dividers
- **Pull quotes**: Bold coral background block with white text, no borders
- **Tag pills**: Rounded pill shapes (20px radius) with accent backgrounds
- **Photo captions**: Outfit 0.68em semibold, dark navy
- **Page numbers**: Outfit 0.8em bold, coral on chapter openers
- **Info boxes**: Teal left border 4px with `--accent-light` background

## Chapter Accent Palette

| Token | Hex | City / Chapter |
|-------|-----|----------------|
| `--ch-1` | `#FF6B6B` | Coral — Overview / Kunming |
| `--ch-2` | `#4ECDC4` | Electric teal — Dali |
| `--ch-3` | `#FFE66D` | Sunshine — Baoshan |
| `--ch-4` | `#A78BFA` | Lavender — Tengchong |
| `--ch-5` | `#F97316` | Tangerine — Mangshi |
| `--ch-6` | `#6EE7B7` | Mint — Appendix |

## Anti-Slop Blacklist

- No sepia or cream paper tones
- No gold or metallic accents
- No serif-heavy body layouts
- No muted or desaturated tones
- No thin hairline rules (min 2px)
- No old-fashioned drop caps
- No monochrome photography treatments
- No formal/editorial spacing patterns

## CSS Variable Override Block

```css
:root {
  /* Paper & Ink */
  --paper: #FFFFFF;
  --ink: #1A1A2E;
  --ink-light: #5A5A7A;
  --ink-rgb: 26, 26, 46;

  /* Accent */
  --accent: #FF6B6B;
  --accent-secondary: #4ECDC4;
  --accent-tertiary: #FFE66D;
  --accent-light: #FFF5F5;
  --accent-rgb: 255, 107, 107;

  /* Rules & Dividers */
  --rule: #E0E0EE;
  --rule-weight: 2px;
  --rule-accent-weight: 4px;

  /* Fonts */
  --font-zh: 'Noto Sans SC', sans-serif;
  --font-en-heading: 'Plus Jakarta Sans', sans-serif;
  --font-en-body: 'Outfit', sans-serif;
  --font-label: 'Outfit', sans-serif;

  /* Size Scale */
  --fs-h1: 2.8rem;
  --fs-h2: 1.6rem;
  --fs-h3: 1.15rem;
  --fs-body: 0.92rem;
  --fs-caption: 0.68rem;
  --fs-label: 0.7rem;

  /* Line Height */
  --lh-zh: 1.85;
  --lh-en: 1.65;

  /* Spacing */
  --gap-section: 2.5rem;
  --gap-paragraph: 0.7rem;
  --page-margin: 15mm 12mm 18mm 12mm;

  /* Drop Cap — disabled */
  --dropcap-lines: 0;
  --dropcap-color: transparent;
  --dropcap-font: var(--font-en-body);

  /* Border Radius */
  --radius-card: 8px;
  --radius-image: 4px;
  --radius-pill: 20px;

  /* Chapter Accents */
  --ch-1: #FF6B6B;
  --ch-2: #4ECDC4;
  --ch-3: #FFE66D;
  --ch-4: #A78BFA;
  --ch-5: #F97316;
  --ch-6: #6EE7B7;
}
```
