# Advanced Typography

Microtypography, optical corrections, variable fonts, and CJK deep knowledge.

## Microtypography (Bringhurst)

From "The Elements of Typographic Style" — character-level refinements:

### Hanging Punctuation
Punctuation at line edges should hang outside the text block for optical alignment:
```css
/* CSS hanging punctuation */
p {
  hanging-punctuation: first last;
  /* "first" hangs opening quotes/brackets at start of first line */
  /* "last" hangs periods/commas at end of last line */
}
```

### Proper Dashes
| Character | Name | Use | HTML |
|-----------|------|-----|------|
| - | Hyphen | Word breaks, compound words | `-` |
| – | En dash | Ranges (1–10, Jan–Mar) | `&ndash;` |
| — | Em dash | Parenthetical — like this — | `&mdash;` |
| ‒ | Figure dash | Number ranges in tables | `&#8210;` |
| − | Minus sign | Math: 5 − 3 = 2 | `&minus;` |

### Proper Quotes
| Language | Open | Close | CSS |
|----------|------|-------|-----|
| English | " ' | " ' | `quotes: "\201C" "\201D" "\2018" "\2019"` |
| Chinese | 「 『 | 」 』 | `quotes: "\300C" "\300D" "\300E" "\300F"` |
| French | « ‹ | » › | `quotes: "\00AB" "\00BB" "\2039" "\203A"` |
| German | „ ‚ | " ' | `quotes: "\201E" "\201C" "\201A" "\2018"` |

```css
/* Automatic smart quotes */
q { quotes: "\201C" "\201D" "\2018" "\2019"; }
q::before { content: open-quote; }
q::after { content: close-quote; }
```

### Ligatures
Common ligatures: fi, fl, ff, ffi, ffl — where the dot of i or crossbar of f would collide.
```css
/* Enable all available ligatures */
.text-refined {
  font-variant-ligatures: common-ligatures discretionary-ligatures;
  font-feature-settings: "liga" 1, "dlig" 1;
}
/* Disable in monospace (code blocks) */
code {
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0;
}
```

## Optical Corrections

Why geometric perfection ≠ visual perfection:

### Overshoot
- Round letters (O, C, G, S) must extend ~2% beyond baseline and cap height
- Pointed vertices (A, V, W) overshoot ~1%
- Without overshoot, round/pointed letters look shorter than flat letters (H, E)
- **Implication**: When manually aligning elements, circles need to be slightly larger to look "equal"

### Stroke Compensation
- Horizontal strokes appear thicker than vertical strokes of the same width
- Typographers thin horizontal strokes by ~10%
- **Implication**: horizontal rules should be thinner than vertical rules to look the same weight

### Optical Center
- Mathematical center of a page is too low visually
- Optical center ≈ 45% from top (not 50%)
- **Implication**: vertically "centered" text should sit slightly above true center
```css
/* Optical vertical centering */
.visually-centered {
  display: flex;
  align-items: center;
  padding-bottom: 5%; /* nudge content upward */
}
```

### White Space Around Text
- Text blocks need more space above than below (text "sits" on a baseline)
- Card padding: top padding slightly less than bottom for optical balance
```css
.card {
  padding: 20px 24px 24px 24px; /* top slightly less */
}
```

## Rhythm Grid (Baseline Grid)

### Concept
Every line of text sits on a consistent vertical grid. Leading (line-height) × integer = consistent rhythm.

### Implementation
```css
/* Base: 8px grid, 16px body text, 1.5 line-height = 24px baseline */
:root {
  --baseline: 24px; /* line-height of body text */
}

body { font-size: 16px; line-height: 24px; }

h1 { font-size: 48px; line-height: 48px; margin-bottom: 24px; }  /* 2× baseline */
h2 { font-size: 32px; line-height: 48px; margin-bottom: 24px; }  /* 2× baseline */
h3 { font-size: 24px; line-height: 24px; margin-bottom: 24px; }  /* 1× baseline */
p  { margin-bottom: 24px; }                                       /* 1× baseline */

/* Every element's total height (content + margin) = multiple of 24px */
```

### CJK Baseline Adjustment
Chinese text has no descenders — characters sit fully on the baseline:
```css
/* CJK body text needs more line-height for readability */
.zh { line-height: 1.8; }  /* vs 1.5 for Latin */
.en { line-height: 1.5; }

/* Mixed CJK + Latin: use the CJK line-height */
.bilingual { line-height: 1.8; }
```

## Type Pairing Theory

### Three Relationships
1. **Concordant**: Same typeface family, different weights → Harmonious, safe, subtle
2. **Complementary**: Different typefaces sharing one dimension → Dynamic, professional
3. **Conflicting**: Similar but different typefaces → Awkward, avoid

### Pairing by Contrast
| Dimension | Example | Effect |
|-----------|---------|--------|
| **Serif + Sans** | Playfair Display + Inter | Classic contrast |
| **Weight** | Black heading + Light body | Hierarchy through mass |
| **Width** | Condensed label + Regular body | Spatial variety |
| **Case** | ALL CAPS label + Mixed case body | Role differentiation |
| **Style** | Italic pull-quote + Roman body | Emphasis through posture |

### Proven Pairings
| Heading | Body | Character |
|---------|------|-----------|
| Playfair Display | Source Sans 3 | Editorial, literary |
| Space Grotesk | Inter | Modern, technical |
| Fraunces | Work Sans | Warm, approachable |
| DM Serif Display | DM Sans | Contemporary, balanced |
| Noto Serif SC | Noto Sans SC | CJK editorial |
| EB Garamond | Lato | Scholarly, refined |
| Instrument Serif | Instrument Sans | Matched x-height, elegant |
| Sora | IBM Plex Sans | Geometric, precision |

## Variable Fonts

### Standard Axes
| Axis | Tag | Range | Use |
|------|-----|-------|-----|
| Weight | `wght` | 100–900 | Continuous weight control |
| Width | `wdth` | 75–125 | Condense/extend |
| Italic | `ital` | 0–1 | True italic toggle |
| Slant | `slnt` | -12–0 | Oblique angle |
| Optical Size | `opsz` | 8–144 | Auto-adjust for size context |

### Custom Axes (font-specific)
| Axis | Tag | Font Example | Use |
|------|-----|-------------|-----|
| Grade | `GRAD` | Roboto Flex | Weight without reflow (dark mode) |
| Softness | `SOFT` | Recursive | Round ↔ sharp corners |
| Casual | `CASL` | Recursive | Formal ↔ handwritten |
| Mono | `MONO` | Recursive | Proportional ↔ monospace |

```css
/* Variable font with responsive weight */
h1 {
  font-family: "Inter Variable", sans-serif;
  font-weight: 700;
  font-variation-settings: "opsz" 36; /* optical size for display */
}

/* Dark mode: increase grade instead of changing font-weight (no reflow) */
@media (prefers-color-scheme: dark) {
  body {
    font-variation-settings: "GRAD" 50; /* slightly heavier for dark bg */
  }
}

/* Responsive weight */
h1 {
  font-weight: clamp(600, 5vw + 400, 900);
}
```

## CJK Typography Deep

### Chinese Typesetting Rules (排版规范)

#### Line Breaking (避头尾)
Characters that CANNOT start a line (避头):
```
。，、；：！？）】」』》〉》）"'…—～·
```

Characters that CANNOT end a line (避尾):
```
（【「『《〈《（"'
```

```css
/* Browser handles this with proper lang attribute */
html[lang="zh"] {
  line-break: strict;
  word-break: normal;
  overflow-wrap: break-word;
}
```

#### Punctuation Squeezing (标点挤压)
When two punctuation marks are adjacent, they share space:
```
"正确。"的做法  →  标点间距压缩
```
```css
/* Advanced: enable punctuation compression */
.zh-text {
  font-feature-settings: "halt" 1; /* if font supports it */
  /* or use text-spacing-trim (CSS Text Level 4, emerging) */
}
```

#### Paragraph Indent
Standard Chinese: first line indent 2em (两个字宽):
```css
.zh p { text-indent: 2em; }
.zh p:first-child { text-indent: 0; } /* no indent after heading */
```

### Inter-Script Spacing (中西文混排)
Between CJK and Latin/numbers, add 1/4 em space:
```css
/* Automatic inter-script spacing (CSS Text Level 4) */
.mixed-text {
  text-autospace: ideograph-alpha ideograph-numeric;
  /* Fallback for browsers without support: manual thin spaces */
}
```

### Vertical Typesetting (竖排)
```css
/* Traditional Chinese vertical text */
.vertical-zh {
  writing-mode: vertical-rl;
  text-orientation: mixed; /* CJK upright, Latin rotated */
}

/* Ruby annotations (注音/furigana) */
ruby { ruby-align: center; }
ruby rt { font-size: 0.5em; }
```

## Fluid Typography

### The `clamp()` Pattern
```css
/* Min size, preferred (fluid), max size */
:root {
  --fs-body:  clamp(0.875rem, 0.8rem + 0.25vw, 1rem);      /* 14–16px */
  --fs-h3:    clamp(1.125rem, 1rem + 0.5vw, 1.5rem);        /* 18–24px */
  --fs-h2:    clamp(1.5rem, 1.2rem + 1vw, 2.25rem);         /* 24–36px */
  --fs-h1:    clamp(2rem, 1.5rem + 2vw, 3.5rem);            /* 32–56px */
  --fs-hero:  clamp(2.5rem, 1.5rem + 4vw, 5rem);            /* 40–80px */
}
```

### Modular Scale
```
Ratio 1.333 (Perfect Fourth):
  Base: 16px
  × 1.333 = 21.3px (h4)
  × 1.333 = 28.4px (h3)
  × 1.333 = 37.9px (h2)
  × 1.333 = 50.5px (h1)

Ratio 1.25 (Major Third): tighter, for UI
Ratio 1.414 (Augmented Fourth): dramatic, for editorial
Ratio 1.618 (Golden Ratio): natural, for fine typography
```

## OpenType Features

```css
/* Tabular (fixed-width) numbers for tables */
.table-numbers { font-variant-numeric: tabular-nums; }

/* Old-style (lowercase) numbers for body text */
.body-numbers { font-variant-numeric: oldstyle-nums; }

/* Small caps */
.small-caps { font-variant-caps: small-caps; }
.all-small-caps { font-variant-caps: all-small-caps; }

/* Fractions */
.fractions { font-variant-numeric: diagonal-fractions; }

/* Stylistic sets (font-specific alternates) */
.alt-g { font-feature-settings: "ss01" 1; } /* e.g., single-story g */
.alt-a { font-feature-settings: "ss02" 1; } /* e.g., double-story a */

/* Contextual alternates (automatic) */
.smart-text { font-variant-alternates: contextual; }
```

## Type Rendering

```css
/* Font smoothing */
body {
  -webkit-font-smoothing: antialiased;  /* macOS: thinner, crisper */
  -moz-osx-font-smoothing: grayscale;   /* Firefox macOS */
  text-rendering: optimizeLegibility;    /* kerning + ligatures */
}

/* For dark backgrounds, switch to subpixel for better readability */
.dark-bg {
  -webkit-font-smoothing: auto; /* subpixel rendering on light-on-dark */
}
```

## Anti-Patterns

- System fonts as design choice → lazy, not intentional (unless deliberately using system-ui)
- Same font-weight everywhere → no hierarchy, flat visual texture
- line-height: 1 → characters overlap. Minimum readable: 1.3 for Latin, 1.6 for CJK
- All caps body text → unreadable beyond 1–2 lines. Reserve for labels, nav, metadata
- Centering body paragraphs → hard to read past 2–3 lines. Justified or left-aligned
- Monospace as default "technical" font → cliché. Use monospace intentionally (code, data)
- Ignoring the font's built-in spacing (kerning/tracking overrides) → fighting the designer
- Loading 6+ font files → performance hit. Max 3 families, use variable fonts
