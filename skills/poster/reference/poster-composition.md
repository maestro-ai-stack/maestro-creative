# Poster Composition — Deep Reference

Progressive-load reference for poster design. Read when making composition, layout, or CSS decisions.

## CSS Page Setup (A3 Poster)

```css
@page { size: A3; margin: 0; }

.poster {
  width: 297mm;
  height: 420mm;
  padding: 15mm;
  position: relative;
  overflow: hidden;
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}

/* Bleed: extend backgrounds past page edge */
.poster-bleed {
  margin: -3mm;
  padding: 18mm; /* 15mm content + 3mm bleed */
  width: calc(297mm + 6mm);
  height: calc(420mm + 6mm);
}
```

## Composition Patterns by Style Era

### Geometric Styles (Art Deco, Bauhaus, De Stijl, Constructivism)
```css
/* Radiating sunburst — Art Deco */
.sunburst-bg {
  background: conic-gradient(
    from 0deg at 50% 60%,
    var(--color-accent) 0deg,
    var(--color-paper) 15deg,
    var(--color-accent) 30deg,
    var(--color-paper) 45deg
    /* repeat every 30deg */
  );
}

/* Diagonal wedge — Constructivism */
.wedge-composition {
  clip-path: polygon(0 0, 100% 0, 100% 60%, 0 100%);
  background: var(--color-accent);
}

/* Mondrian grid — De Stijl */
.mondrian-poster {
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-rows: 3fr 1fr 2fr;
  gap: 4mm;
  background: #1C1C1C; /* black grid lines */
}
```

### Organic Styles (Art Nouveau, Ink Wash, Wabi-Sabi)
```css
/* Whiplash curve frame — Art Nouveau */
.nouveau-frame {
  border: none;
  background-image: url('data:image/svg+xml,...'); /* SVG vine border */
  background-size: contain;
  padding: 25mm;
}

/* Ma (間) composition — Ink Wash */
.ink-wash-poster {
  padding: 30mm 25mm;
  background: linear-gradient(
    180deg,
    var(--color-paper) 0%,
    color-mix(in oklch, var(--color-paper), var(--color-ink) 3%) 100%
  );
}
.ink-wash-poster .hero-text {
  font-size: 72pt;
  font-weight: 300;
  writing-mode: vertical-rl; /* optional: vertical Chinese */
  position: absolute;
  right: 25mm;
  top: 30mm;
}
/* 70% of page is intentionally empty */
```

### Eastern Styles
```css
/* Ukiyo-e layered depth */
.ukiyo-poster {
  position: relative;
}
.ukiyo-poster .foreground-frame {
  position: absolute;
  inset: 15mm;
  border: 3pt solid var(--color-ink);
  z-index: 2;
}
.ukiyo-poster .background-layer {
  position: absolute;
  inset: 0;
  background: var(--color-paper);
  z-index: 0;
}

/* Dunhuang cave-mural palette */
.dunhuang-poster {
  --mineral-red: oklch(0.55 0.15 25);
  --mineral-blue: oklch(0.45 0.12 240);
  --mineral-green: oklch(0.50 0.10 150);
  --gold-leaf: oklch(0.75 0.12 85);
  --cave-wall: oklch(0.82 0.03 70);
  background: var(--cave-wall);
}
```

## Typography Patterns for Poster

### Hero Title Treatment
```css
/* Massive scale — the poster IS the type */
.poster-hero-title {
  font-size: 96pt;
  font-weight: 900;
  line-height: 0.85; /* tight leading for display */
  letter-spacing: -0.03em;
  text-wrap: balance;
}

/* CJK hero (visually denser, needs different sizing) */
.poster-hero-title-zh {
  font-size: 72pt;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: 0; /* NEVER letter-space CJK */
}
```

### Bilingual Poster Layout
```css
/* Primary Chinese, secondary English */
.poster-bilingual .zh {
  font-size: 18pt;
  font-family: var(--font-zh);
  line-height: 1.85;
  color: var(--color-ink);
}
.poster-bilingual .en {
  font-size: 14pt;
  font-family: var(--font-en);
  line-height: 1.65;
  color: var(--color-ink-mid); /* 1-2 shades lighter */
  margin-top: 2pt;
}
```

## Grid Systems for Poster

### Golden Ratio Split (A3)
```css
.golden-split {
  display: grid;
  grid-template-rows: 259.5mm 160.5mm; /* 420mm × 0.618, 420mm × 0.382 */
  /* Hero image in top zone, text content in bottom */
}
```

### Rule of Thirds
```css
.thirds-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 1fr 1fr 1fr;
  /* Place focal element at intersection point */
}
.focal-upper-right {
  grid-column: 2 / 4;
  grid-row: 1 / 2;
}
```

### Centered Axis (Formal/Symmetrical)
```css
.centered-poster {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 16pt;
}
```

## Designer Signatures for Poster

### Saul Bass (Film Poster Master)
- **DNA**: Geometric cutouts, 2-3 flat colors, kinetic offset (mid-motion freeze-frame)
- **Palette**: `#E85D26` `#1A1A1A` `#F5F0E8` `#C41E3A`
- **Key**: asymmetry + imbalance. Compositions NEVER centered. Something is falling or spinning.
```css
.bass-poster-title {
  font-weight: 700;
  font-size: 96pt;
  transform: rotate(-8deg) translateX(-5%);
  letter-spacing: -0.03em;
  line-height: 0.9;
}
.bass-cutout {
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
  background: #E85D26;
}
```

### Massimo Vignelli (Grid Perfection)
- **DNA**: Helvetica only, visible mathematical grid, primary color blocks
- **Key**: Perfection of alignment. EVERY element locks to the grid.
```css
.vignelli-poster {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8pt;
  font-family: 'Helvetica Neue', sans-serif;
}
```

### Paula Scher (Typographic Energy)
- **DNA**: Type as image, oversized overlapping letters, carnival energy
- **Key**: Letters become architecture. Scale them until they become landscape.
```css
.scher-poster-title {
  font-size: 200pt;
  font-weight: 900;
  line-height: 0.75;
  overflow: hidden; /* letters intentionally clip */
  color: var(--color-accent);
  mix-blend-mode: multiply;
}
```

## Print-Specific CSS Effects

### Paper Texture
```css
.paper-texture {
  background-image:
    url('data:image/svg+xml,...'); /* noise SVG */
  background-blend-mode: soft-light;
  opacity: 0.05;
}
```

### Gold Foil Effect (Print Simulation)
```css
.gold-foil {
  background: linear-gradient(
    135deg,
    #C5A55A 0%, #E8D48B 25%, #C5A55A 50%, #E8D48B 75%, #C5A55A 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

### Emboss/Letterpress Effect
```css
.letterpress {
  color: transparent;
  text-shadow:
    0 1pt 1pt rgba(255,255,255,0.5),
    0 -1pt 1pt rgba(0,0,0,0.3);
}
```

### Halftone Pattern (Pop Art)
```css
.halftone {
  background-image: radial-gradient(
    circle, var(--color-ink) 1pt, transparent 1pt
  );
  background-size: 4pt 4pt;
}
```

## Overflow Prevention (Single Page)

There is NO overflow strategy for posters. Everything fits or it fails.

**Checklist:**
1. Set `overflow: hidden` on `.poster` container
2. Count vertical space: sum all element heights + gaps + padding ≤ page height
3. If content doesn't fit: REMOVE content (not shrink font)
4. Hero image: use `object-fit: cover` to prevent aspect ratio distortion
5. Test with longest possible content strings

```javascript
// QA check — run before PDF export
const page = document.querySelector('.poster');
if (page.scrollHeight > page.clientHeight) {
  console.error(`OVERFLOW: ${page.scrollHeight - page.clientHeight}px exceeds page`);
}
```
