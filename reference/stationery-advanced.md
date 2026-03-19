# Stationery Advanced Techniques Reference

Practical CSS techniques and production specs for premium business cards,
envelopes, and letterhead. Code-focused — copy-paste ready.

---

## 1. Foil Stamping Simulation in CSS

### Gold Foil Text

```css
.foil-gold {
  background: linear-gradient(
    to right,
    #462523 0%,
    #cb9b51 22%,
    #f6e27a 45%,
    #f6f2c0 50%,
    #f6e27a 55%,
    #cb9b51 78%,
    #462523 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

### Animated Shimmer (moving light sweep)

```css
.foil-shimmer {
  background: linear-gradient(
    110deg,
    #c4a35a 0%,
    #f6e27a 30%,
    #f6f2c0 50%,
    #f6e27a 70%,
    #c4a35a 100%
  );
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shimmer 4s linear infinite;
}

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

### Silver / Rose Gold Variants

```css
:root {
  /* Silver */
  --silver-dark:  #5a5a6a;
  --silver-mid:   #c0c0d0;
  --silver-light: #eeeef5;

  /* Rose Gold */
  --rose-dark:  #8e6a5a;
  --rose-mid:   #dba898;
  --rose-light: #f5e0d8;
}

.foil-silver {
  background: linear-gradient(
    110deg,
    var(--silver-dark),
    var(--silver-mid) 40%,
    var(--silver-light) 50%,
    var(--silver-mid) 60%,
    var(--silver-dark)
  );
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

### Foil on Dark Background (block element, not text)

```css
.foil-block {
  background: linear-gradient(
    135deg,
    #1a1a2e 0%,
    #c4a35a 15%,
    #f6e27a 30%,
    #c4a35a 50%,
    #1a1a2e 100%
  );
  background-size: 300% 300%;
  animation: foil-shift 6s ease infinite;
}

@keyframes foil-shift {
  0%, 100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}
```

---

## 2. Embossing & Debossing Simulation

### Emboss (raised text)

```css
.emboss {
  color: #d0d0d0;
  text-shadow:
    -1px -1px 1px rgba(255, 255, 255, 0.8),
     1px  1px 1px rgba(0, 0, 0, 0.3);
}
```

### Deboss / Letterpress (pressed-in text)

```css
.deboss {
  color: #888;
  text-shadow:
     1px  1px 1px rgba(255, 255, 255, 0.6),
    -1px -1px 1px rgba(0, 0, 0, 0.15);
}
```

### Deep Letterpress (more dramatic)

```css
.letterpress-deep {
  color: rgba(0, 0, 0, 0.6);
  text-shadow: 0 1px 1px rgba(255, 255, 255, 0.4);
  /* Works best when text color is slightly darker than background */
}
```

### Emboss on Box (non-text element)

```css
.emboss-box {
  background: #e8e8e8;
  box-shadow:
    inset -2px -2px 4px rgba(255, 255, 255, 0.9),
    inset  2px  2px 4px rgba(0, 0, 0, 0.15);
  border-radius: 2px;
}
```

### Edge Painting (colored card edges)

```css
.edge-painted {
  border-left: 3px solid #c4a35a;
  /* Or use border-image for gradient edges */
  border-image: linear-gradient(to bottom, #c4a35a, #f6e27a, #c4a35a) 1;
}

/* All-sides edge paint via box-shadow */
.edge-painted-all {
  box-shadow:
     3px  0 0 #c4a35a,
    -3px  0 0 #c4a35a,
     0  3px 0 #c4a35a,
     0 -3px 0 #c4a35a;
}
```

---

## 3. Generative Per-Card Patterns

Each card gets a unique algorithmic design. Seed from card owner's name or ID.

### Hash-Based Seed

```js
function hashSeed(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
```

### SVG Generative Pattern

```js
function generatePattern(name, width = 400, height = 240) {
  const rand = seededRandom(hashSeed(name));
  const shapes = [];
  const count = 8 + Math.floor(rand() * 12);

  for (let i = 0; i < count; i++) {
    const x  = rand() * width;
    const y  = rand() * height;
    const r  = 10 + rand() * 40;
    const op = 0.05 + rand() * 0.15;
    shapes.push(
      `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" opacity="${op}" />`
    );
  }

  return `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    ${shapes.join('\n    ')}
  </svg>`;
}
```

### CSS-Only Generative (conic-gradient + custom properties)

```css
/* Each card gets unique --seed-angle and --seed-hue via inline style */
.generative-bg {
  background:
    conic-gradient(
      from var(--seed-angle, 30deg),
      transparent 0%,
      rgba(196, 163, 90, 0.08) 25%,
      transparent 50%
    ),
    radial-gradient(
      ellipse at var(--seed-x, 30%) var(--seed-y, 40%),
      rgba(196, 163, 90, 0.06) 0%,
      transparent 60%
    );
}
```

Usage: `<div class="generative-bg" style="--seed-angle: 47deg; --seed-x: 62%; --seed-y: 28%;">`

### Canvas-Based (for more complexity)

Use three.js or p5.js to render a unique pattern per card, then export to SVG/PNG.
Patrik Hubner's approach: custom 3D browser-based algorithm + holographic foil overlay
on print, making each physical card irreproducible.

---

## 4. QR Code as Design Element

### Principles

- QR codes have ~30% error correction (level H). Use that headroom for visual overlay.
- Embed logo in center (up to ~30% of QR area).
- Match QR module colors to card palette; avoid pure black on colored backgrounds.
- Round modules (dots instead of squares) feel friendlier.
- Frame the QR with a subtle border or caption ("Scan for vCard").

### Styled QR with CSS

```css
.qr-container {
  position: relative;
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.qr-container img {
  width: 100%;
  height: 100%;
  mix-blend-mode: multiply;    /* Blend with background color */
  filter: contrast(1.2);
}

.qr-container::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at center,
    transparent 30%,
    rgba(26, 26, 46, 0.03) 100%
  );
  pointer-events: none;
}
```

### QR Generation Libraries

- **qrcode** (npm): `QRCode.toDataURL(url, { width: 200, margin: 1, color: { dark: '#1a1a2e', light: '#00000000' } })`
- **qr-code-styling** (npm): Supports dot styles, corner shapes, embedded images, gradient fills.
- **AI-styled QR**: Services like QR Code AI, ME-QR generate artistic QR codes with AI blending.

### Placement on Card

Best positions: bottom-right corner (back face), or centered on back.
Size: minimum 20mm square for reliable scanning; 25-30mm recommended.
On metal cards: silver laser etching lets raw steel show through — scannable and elegant.

---

## 5. Bilingual CJK + Latin Card Layout

### Two-Sided Approach (recommended for formal contexts)

- **Front**: CJK (Chinese/Japanese) — name, title, company
- **Back**: Latin (English) — same info, matching layout
- Present CJK side up when meeting CJK-speaking contacts

### Single-Side Bilingual

```
+---------------------------------------+
|  COMPANY NAME (Latin)                 |
|  公司名称 (CJK, smaller)              |
|                                       |
|  张三 / Zhang San                     |
|  高级工程师                            |
|  Senior Engineer                      |
|                                       |
|  zhang@company.com                    |
|  +86 138-0000-0000                    |
|  company.com              [QR]        |
+---------------------------------------+
```

### Typography Rules

| Property | CJK | Latin |
|----------|-----|-------|
| Font pairing | Noto Serif SC / Source Han Serif | EB Garamond / Inter |
| Body size | 8-9pt | 7-8pt (scale up ~110% to match CJK optical size) |
| Line height | 1.7-1.85 | 1.4-1.6 |
| Name size | 12-14pt | 10-12pt |
| Letter-spacing | 0 (CJK is monospaced) | 0.02-0.05em |

### CSS Implementation

```css
.card-name-zh {
  font-family: 'Noto Serif SC', serif;
  font-size: 13pt;
  font-weight: 700;
  letter-spacing: 0.1em;   /* Slight tracking on CJK names is elegant */
  line-height: 1.2;
}

.card-name-en {
  font-family: 'EB Garamond', serif;
  font-size: 10pt;
  font-weight: 400;
  letter-spacing: 0.05em;
  line-height: 1.2;
  margin-top: 2pt;
}

.card-title-zh {
  font-family: 'Noto Sans SC', sans-serif;
  font-size: 7.5pt;
  font-weight: 300;
  color: var(--text-secondary);
}
```

### Gotchas

- CJK punctuation is full-width; do not use Latin commas/periods in CJK text.
- Line-break rules (kinsoku): CJK can break after any character, but certain
  punctuation must not start or end a line. Use `word-break: normal` + `overflow-wrap: break-word`.
- Avoid die-cut or non-standard shapes for cards used in Asia — rectangle is expected.
- Name order: CJK is family-given; Latin is given-family. Show both correctly.

---

## 6. Dark / Luxury Metallic Effects

### CSS Variables for Dark Luxury Theme

```css
:root {
  --card-bg:       #1a1a2e;
  --card-bg-alt:   #16213e;
  --gold-light:    #f5d7a1;
  --gold:          #c4a35a;
  --gold-dark:     #8a6d3b;
  --text-primary:  #f0ece4;
  --text-secondary: rgba(240, 236, 228, 0.6);
}
```

### Metallic Surface

```css
.card-surface {
  background:
    linear-gradient(
      135deg,
      var(--card-bg) 0%,
      var(--card-bg-alt) 50%,
      var(--card-bg) 100%
    );
  position: relative;
}

/* Subtle light reflection */
.card-surface::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at 30% 20%,
    rgba(255, 255, 255, 0.03) 0%,
    transparent 60%
  );
  pointer-events: none;
}
```

### Shine / Light Sweep on Hover

```css
.card-surface::after {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(
    transparent 0%,
    rgba(255, 255, 255, 0.03) 45%,
    rgba(255, 255, 255, 0.06) 50%,
    rgba(255, 255, 255, 0.03) 55%,
    transparent 100%
  );
  transform: rotate(30deg) translateX(-100%);
  transition: transform 0.8s ease;
  pointer-events: none;
}

.card-surface:hover::after {
  transform: rotate(30deg) translateX(100%);
}
```

### Gold Accent Line

```css
.gold-rule {
  height: 1px;
  background: linear-gradient(
    to right,
    transparent,
    var(--gold) 20%,
    var(--gold-light) 50%,
    var(--gold) 80%,
    transparent
  );
  border: none;
}
```

### Spot UV Simulation (glossy area on matte background)

```css
.spot-uv {
  position: relative;
}

.spot-uv::after {
  content: '';
  position: absolute;
  inset: 0;
  background: inherit;
  filter: contrast(1.1) brightness(1.05);
  mask-image: url('logo-mask.svg');  /* Only logo area gets the gloss */
  -webkit-mask-image: url('logo-mask.svg');
  pointer-events: none;
}
```

---

## 7. Print Production Specs

### Standard Business Card Dimensions

| Region | Trim Size | With Bleed (3mm/0.125in each side) |
|--------|-----------|-------------------------------------|
| US/Canada | 3.5 x 2 in (89 x 51 mm) | 3.75 x 2.25 in (95.25 x 57.15 mm) |
| EU/UK | 85 x 55 mm | 91 x 61 mm |
| Japan | 91 x 55 mm | 97 x 61 mm |
| China | 90 x 54 mm | 96 x 60 mm |

### Zones

```
+--bleed (3mm outside trim)--+
|  +--trim line-----------+  |
|  |  +--safe zone (3mm)+ |  |
|  |  |                  | |  |
|  |  |  SAFE CONTENT    | |  |
|  |  |  (text, logos)   | |  |
|  |  |                  | |  |
|  |  +------------------+ |  |
|  +-----------------------+  |
+-----------------------------+
```

- **Bleed**: 3mm (0.125in) — extend backgrounds/images past trim.
- **Safe zone**: 3mm (0.125in) inside trim — keep all text and critical elements here.
- Effective safe area for US card: 3.25 x 1.75 in (82.5 x 44.5 mm).

### CMYK Notes for CSS-to-Print

CSS operates in RGB/sRGB. For print output:

```css
/* Approximate CMYK-safe colors in CSS */
/* Rich black (not pure #000000 which prints as dark gray) */
--print-black: #0a0a0a;
/* In CMYK: C60 M40 Y40 K100 — specify in print file, not CSS */

/* Gold (CMYK approximate) */
/* Pantone 871C or CMYK: C0 M20 Y60 K20 */
--gold-cmyk-approx: #c4a035;

/* Avoid: neon/fluorescent colors, pure RGB primaries */
/* Safe: muted, desaturated tones convert cleanly */
```

**Workflow**: Design in CSS/HTML for preview and digital version. Export PDF at 300dpi.
Convert to CMYK in production using ICC profiles (e.g., FOGRA39 for EU, SWOP for US).
Specify Pantone spot colors for foil/metallic — they cannot be reproduced in CMYK.

### Resolution

- 300 DPI minimum for all rasterized elements.
- Text should remain vector (not rasterized) in final PDF.
- Export format: PDF/X-4 (supports transparency + ICC profiles).

### CSS Print Sizing

```css
@page card-front {
  size: 95.25mm 57.15mm;   /* Include bleed */
  margin: 0;
}

.card-front {
  page: card-front;
  width: 95.25mm;
  height: 57.15mm;
  padding: 6.175mm;          /* bleed + safe = 3 + 3.175 */
  box-sizing: border-box;
}
```

---

## 8. Stationery System Coherence

### Shared Design DNA Across Pieces

Every piece in the system must share:

1. **Color palette** — same CSS variables across card, envelope, letterhead.
2. **Typography** — same font pairing (CJK + Latin), same weight hierarchy.
3. **Accent element** — a recurring motif (gold rule, corner mark, generative pattern).
4. **Spatial rhythm** — consistent margins proportional to piece size.
5. **Material feel** — if card is matte + foil, envelope should echo with embossed flap.

### Design Token Approach

```css
/* Shared tokens — import into every piece */
:root {
  --brand-primary:    #1a1a2e;
  --brand-accent:     #c4a35a;
  --brand-accent-light: #f5d7a1;
  --brand-text:       #2c2c2c;
  --brand-text-light: #6b6b6b;

  --font-display: 'EB Garamond', serif;
  --font-body:    'Inter', sans-serif;
  --font-cjk:     'Noto Serif SC', serif;

  --radius-sm: 2px;
  --radius-md: 4px;

  --rule-gradient: linear-gradient(
    to right, transparent, var(--brand-accent) 20%,
    var(--brand-accent-light) 50%, var(--brand-accent) 80%, transparent
  );
}
```

### Proportional Scaling

| Element | Card (89x51mm) | Envelope (DL 220x110mm) | Letterhead (A4) |
|---------|----------------|--------------------------|-----------------|
| Logo height | 8mm | 15mm | 20mm |
| Name/heading | 12pt | — | 14pt |
| Body text | 7.5pt | — | 10pt |
| Accent rule thickness | 0.5pt | 1pt | 1.5pt |
| Margin | 5mm | 12mm | 20mm |

---

## 9. Premium Envelope Techniques

### Flap Embossing

Emboss brand name or monogram on the flap. CSS simulation:

```css
.envelope-flap {
  position: relative;
  background: var(--brand-primary);
  clip-path: polygon(0 0, 50% 40%, 100% 0);
  /* Triangle flap shape */
}

.envelope-flap .monogram {
  color: var(--brand-primary);
  text-shadow:
    -1px -1px 0 rgba(255, 255, 255, 0.1),
     1px  1px 0 rgba(0, 0, 0, 0.3);
  /* Blind emboss: same color as background, visible only by shadow */
}
```

### Lined Interior

```css
.envelope-interior {
  background:
    repeating-linear-gradient(
      45deg,
      var(--brand-primary) 0px,
      var(--brand-primary) 2px,
      var(--brand-accent) 2px,
      var(--brand-accent) 4px
    );
  opacity: 0.15;
}
```

### Envelope Sizes (common)

| Name | Size | Use |
|------|------|-----|
| DL | 220 x 110 mm | A4 tri-fold letter |
| C5 | 229 x 162 mm | A5 sheet / A4 half-fold |
| C4 | 324 x 229 mm | A4 flat |
| #10 (US) | 241 x 105 mm | US letter tri-fold |
| Monarch | 191 x 98 mm | Personal correspondence |

### Print Specs for Envelopes

- Bleed: 3mm (if printing edge-to-edge on flap or body).
- Safe zone: 5mm from any fold/edge.
- Address window position (if applicable): 20mm from left, 50mm from top, 90x45mm.
- Flap design: keep text/logos 5mm from fold line.

---

## 10. Letterhead Beyond Header + Footer

### Full-Page Design Patterns

**Sidebar accent**: A narrow (15-20mm) colored strip on the left edge with contact
info rotated 90 degrees. Maximizes writing space while adding brand color.

```css
.letterhead {
  position: relative;
  padding: 25mm 20mm 20mm 35mm;  /* Extra left for sidebar */
}

.letterhead::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 18mm;
  background: var(--brand-primary);
}
```

**Watermark pattern**: Use the generative pattern (section 3) at very low opacity
as a full-page background. Each letter becomes subtly unique.

**Footer with gold rule**: Instead of a thick footer block, use a single gold
gradient rule 20mm from bottom, with contact info below in small caps.

```css
.letterhead-footer {
  position: absolute;
  bottom: 15mm;
  left: 35mm;
  right: 20mm;
  border-top: 0.5pt solid;
  border-image: var(--rule-gradient) 1;
  padding-top: 3mm;
  font-size: 7pt;
  font-variant: small-caps;
  letter-spacing: 0.08em;
  color: var(--brand-text-light);
}
```

### Letterhead Print Specs

- Paper: 100-120 gsm uncoated (cotton rag for luxury).
- Size: A4 (210 x 297 mm) or US Letter (216 x 279 mm).
- Bleed: 3mm if design extends to edges.
- Safe zone for body text: 20mm all sides minimum.
- Second-page template: minimal — just page number + thin header rule.

---

## Sources

Research compiled from 2025-2026 findings across:
- [ibelick.com — Creating metallic effects with CSS](https://ibelick.com/blog/creating-metallic-effect-with-css)
- [Patrik Hubner — Generative Business Cards](https://www.patrik-huebner.com/creative-coding/generative-business-cards/)
- [SitePoint — CSS text-shadow embossed text](https://www.sitepoint.com/using-css-text-shadow-to-create-embossed-text/)
- [Typotheque — CJK typesetting principles](https://www.typotheque.com/articles/typesetting-cjk-text)
- [Asian Absolute — CJK typesetting best practices](https://asianabsolute.co.uk/blog/cjk-typesetting-challenges-workflows-and-best-practices/)
- [CodeWithFaraz — Luxury business card HTML/CSS](https://www.codewithfaraz.com/content/518/create-luxury-business-card-template-with-html-css-and-javascript)
- [30 Seconds of Code — Engraved/embossed text CSS](https://www.30secondsofcode.org/css/s/engraved-embossed-text/)
- [QRCodeKit — Aesthetic QR codes guide](https://qrcodekit.com/guides/aesthetic-qr-codes/)
- [VistaPrint — Business card trends 2026](https://www.vistaprint.com/hub/business-card-trends)
- [Japan Print — Bilingual business cards](https://www.japanprint.com/translation/bilingual-business-cards/)
