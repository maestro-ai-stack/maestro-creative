# Design Tokens — Print Handbook

> Impeccable fundamentals: `reference/color-and-contrast.md` (OKLCH, 60-30-10, tinted neutrals)
> Impeccable spatial: `reference/spatial-design.md` (4pt base, semantic naming)
>
> This file covers **print-specific** tokens and **CJK bilingual** additions
> that Impeccable does not address.

---

## 1. Print vs Screen Differences

| Concern | Screen (Impeccable) | Print (Handbook) |
|---------|--------------------|--------------------|
| Units | `rem`, `px`, `clamp()` | `pt`, `mm` (absolute) |
| Color space | OKLCH recommended | OKLCH for design, hex in CSS (Puppeteer compat) |
| Responsive | Fluid, container queries | Fixed 210mm × 297mm |
| Overflow | Scroll | Hidden — content must fit |
| Dark mode | `prefers-color-scheme` | N/A — paper is physical |
| Font loading | FOIT/FOUT strategy | Wait 5s in Puppeteer |
| Spacing system | 4pt base, fluid `clamp()` | 8pt base grid, fixed `pt` values |

### Why 8pt Grid (Not 4pt)

Impeccable recommends 4pt for screen granularity. Print at 300 DPI makes 4pt
indistinguishable — 8pt grid gives sufficient control with simpler mental math.
Exception: use 4pt for fine adjustments (card padding, label margins).

---

## 2. Base Token Set

Every handbook project starts with these tokens. Themes override colors and fonts.

```css
:root {
  /* ═══ Paper & Ink ═══ */
  --color-paper:      #F8F4EE;   /* warm off-white */
  --color-ink:        #1C1A18;   /* near-black, never pure #000 */
  --color-ink-mid:    #4A4540;   /* secondary text */
  --color-ink-faint:  #9A948C;   /* captions, folios, labels */
  --color-ink-ghost:  rgba(0,0,0,.04);  /* decorative ghost text */

  /* ═══ Functional Colors ═══ */
  --color-accent:     #C49A20;   /* primary accent (theme overrides) */
  --color-accent-lt:  #E8D48A;   /* light accent tint */
  --color-danger:     #B8311E;   /* warnings, important marks */
  --color-success:    #24695C;   /* positive indicators */

  /* ═══ Chapter Accent Slots ═══
     Each chapter maps to a slot. Theme defines the palette. */
  --ch-1: #3A6B9B;
  --ch-2: #24695C;
  --ch-3: #8B4513;
  --ch-4: #C45070;
  --ch-5: #283457;
  --ch-6: #C86B28;

  /* ═══ Typography ═══ */
  --font-serif-zh:    'Noto Serif SC', 'Songti SC', serif;
  --font-serif-en:    'EB Garamond', Georgia, serif;
  --font-sans-zh:     'PingFang SC', 'Hiragino Sans GB', sans-serif;
  --font-label:       'Futura', 'Century Gothic', sans-serif;

  /* ═══ Type Scale (Perfect Fourth 1.333) ═══ */
  --text-hero:        52pt;     /* cover title */
  --text-hero-en:     28pt;
  --text-chapter:     36pt;     /* chapter opener */
  --text-chapter-en:  18pt;
  --text-section:     18pt;     /* section heading */
  --text-section-en:  11pt;
  --text-body-zh:     11pt;     /* body Chinese */
  --text-body-en:     9.5pt;    /* body English */
  --text-caption:     8pt;      /* captions, annotations */
  --text-folio:       7.5pt;    /* page numbers */

  /* ═══ Line Height ═══ */
  --lh-zh:    1.85;    /* Chinese body */
  --lh-en:    1.65;    /* English body */
  --lh-head:  1.2;     /* headings */
  --lh-tight: 1.1;     /* labels, stats */

  /* ═══ Spacing (8pt grid) ═══ */
  --space-xs:   4pt;
  --space-sm:   8pt;
  --space-md:   16pt;
  --space-lg:   24pt;
  --space-xl:   40pt;
  --space-xxl:  64pt;

  /* ═══ Page Geometry ═══ */
  --page-w:        210mm;
  --page-h:        297mm;
  --margin-inner:  14mm;   /* binding side */
  --margin-outer:  14mm;
  --margin-top:    12mm;
  --margin-bottom: 14mm;
  --col-gap:       6mm;

  /* ═══ Component Tokens ═══ */
  --card-radius:   5px;    /* subtle, not bubbly */
  --accent-bar-w:  3pt;    /* border-left accent width */
  --overlay-dark:  rgba(28,26,24,.92);  /* image overlays */
  --overlay-mid:   rgba(28,26,24,.65);
  --glass-bg:      rgba(255,255,255,.08);
  --glass-blur:    8px;
}
```

---

## 3. Color Architecture

### 3.1 Paper & Ink (60-30-10 for Print)

Following Impeccable's 60-30-10 rule adapted for print:

| Role | Weight | Tokens |
|------|--------|--------|
| **60% Paper** | Background, margins, whitespace | `--color-paper` |
| **30% Ink** | Body text, headings, borders | `--color-ink`, `--color-ink-mid` |
| **10% Accent** | Labels, rules, badges, highlights | `--color-accent`, chapter colors |

### 3.2 Tinted Neutrals

> See Impeccable: `reference/color-and-contrast.md` §Tinted Neutral Trap

Never use pure gray. Tint toward the theme's warmth:

```css
/* ✗ Dead gray */
background: #E5E5E5;

/* ✓ Warm-tinted (editorial) */
background: #EDE9E0;

/* ✓ Cool-tinted (science) */
background: #E8EBF0;
```

### 3.3 Chapter Accent System

Each chapter gets a unique accent color via CSS custom property:

```css
/* Set per chapter section in HTML */
<div class="page" style="--ch-color: var(--ch-1); --ch-color-dark: #2D5A84;">

/* Use in components */
.sec-div__zh { color: var(--ch-color); }
.history-block { background: linear-gradient(135deg, var(--ch-color-dark), var(--ch-color)); }
.intro__zh::first-letter { color: var(--ch-color); }
```

---

## 4. CJK Bilingual Token Extensions

These tokens don't exist in Impeccable (screen-first, Latin-centric).

### 4.1 Bilingual Size Ratios

```css
/* Rule: English = Chinese size × 0.85 (body) or × 0.5 (headings) */
--ratio-body-en:    0.86;   /* 11pt → 9.5pt */
--ratio-head-en:    0.50;   /* 36pt → 18pt */
--ratio-caption-en: 0.81;   /* 8pt → 6.5pt */
```

### 4.2 Bilingual Color Hierarchy

```css
/* Chinese: full ink. English: 1-2 steps lighter */
.zh { color: var(--color-ink); }
.en { color: var(--color-ink-mid); }

/* On dark backgrounds */
.zh-on-dark { color: rgba(255,255,255,.88); }
.en-on-dark { color: rgba(255,255,255,.50); }
```

### 4.3 CJK-Specific Tokens

```css
/* Letter spacing for Chinese headings (open up for elegance) */
--ls-zh-head: 0.06em;

/* Letter spacing for English labels (uppercase tracking) */
--ls-en-label: 0.18em;

/* Chinese justified, English left-aligned */
--align-zh: justify;
--align-en: left;
```

---

## 5. Theme Override Contract

Each theme file overrides a defined subset of tokens. The base tokens above
serve as fallback. Themes MUST override:

```
Required:
  --color-paper, --color-ink, --color-ink-mid, --color-ink-faint
  --color-accent, --color-accent-lt
  --font-serif-zh, --font-serif-en, --font-label
  --ch-1 through --ch-6

Optional (defaults preserved):
  --text-* (type scale)
  --space-* (spacing)
  --card-radius
  --overlay-dark
```

---

## 6. Token Usage Rules

1. **Never hardcode** `color`, `font-size`, `padding`, or `margin` values in component CSS.
   Always use `var(--token-name)`.

2. **pt for type, mm for geometry**. Never mix: don't use `px` in print CSS.
   Exception: `--card-radius` in `px` (subpixel rendering).

3. **Semantic naming** over value naming. `--space-md` not `--space-16`.

4. **Theme-aware components**: Use `var(--ch-color)` not `var(--ch-1)` directly.
   Set `--ch-color` on the chapter wrapper element.

5. **Contrast check**: Body text on paper must pass WCAG AA (4.5:1).
   Captions on paper must pass WCAG A (3:1).
   Use Impeccable's contrast guidance for verification.
