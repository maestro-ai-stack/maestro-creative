# Poster — Advanced Techniques (2025-2026)

Beyond clean layouts. Techniques for visually arresting posters in browser-to-PDF workflows.

## Priority Matrix

| # | Technique | Effort | Visual Impact |
|---|-----------|--------|---------------|
| 1 | SVG noise texture (`feTurbulence`) | Low | High |
| 2 | Duotone image treatment (SVG filter) | Low | High |
| 3 | Variable font weight gradients | Medium | High |
| 4 | Risograph color layering | Medium | High |
| 5 | Halftone overlay | Low | Medium |
| 6 | Knockout text with image fills | Low | Medium |
| 7 | Generative p5.js background (SVG export) | High | Very High |
| 8 | NASA JPL flat-illustration SVG scenes | High | Very High |

---

## 1. Generative Poster Patterns (Algorithmic)

### Perlin Noise Flow Field
```js
// p5.js — generate at print resolution (300 DPI)
function setup() {
  createCanvas(2480, 3508); // A4 at 300 DPI
  background(20);
  noFill();
  let cols = 80, rows = 120, scale = width / cols;
  for (let i = 0; i < 5000; i++) {
    let x = random(width), y = random(height);
    stroke(random(200, 255), random(50, 150), random(80, 180), 60);
    beginShape();
    for (let j = 0; j < 100; j++) {
      let angle = noise(x * 0.003, y * 0.003) * TWO_PI * 2;
      vertex(x, y);
      x += cos(angle) * 2;
      y += sin(angle) * 2;
    }
    endShape();
  }
  save('flowfield.png');
}
```

### Recursive Subdivision (Mondrian-style)
```js
function subdivide(x, y, w, h, depth) {
  if (depth === 0 || w < 40 || h < 40) {
    fill(random(['#e63946','#457b9d','#f1faee','#a8dadc'][floor(random(4))]));
    rect(x + 2, y + 2, w - 4, h - 4);
    return;
  }
  if (random() > 0.5) {
    let split = random(0.3, 0.7) * w;
    subdivide(x, y, split, h, depth - 1);
    subdivide(x + split, y, w - split, h, depth - 1);
  } else {
    let split = random(0.3, 0.7) * h;
    subdivide(x, y, w, split, depth - 1);
    subdivide(x, y + split, w, h - split, depth - 1);
  }
}
```

**Export for print**: Use `p5.svg` for vector output, or `createGraphics()` at 4x for raster. Embed in HTML, export via Pagedjs.

**Tools**: p5.js, paper.js (vector-native), canvas-sketch (Matt DesLauriers' print-resolution toolkit)

---

## 2. Halftone / Duotone Effects

### CSS Halftone (3 declarations)
```css
.halftone {
  background: radial-gradient(circle, black 40%, transparent 41%);
  background-size: 8px 8px;
  filter: contrast(20);
}
```

### SVG Halftone Filter
```svg
<filter id="halftone">
  <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
  <feComponentTransfer>
    <feFuncA type="discrete" tableValues="0 1" />
  </feComponentTransfer>
</filter>
```

### SVG Duotone (feComponentTransfer)
```svg
<filter id="duotone">
  <!-- Desaturate -->
  <feColorMatrix type="saturate" values="0" />
  <!-- Map shadows→highlights per channel -->
  <feComponentTransfer>
    <feFuncR type="table" tableValues="0.2 0.9" />
    <feFuncG type="table" tableValues="0.0 0.4" />
    <feFuncB type="table" tableValues="0.4 0.1" />
  </feComponentTransfer>
</filter>
```
`tableValues` pair = shadow color, highlight color per channel.

### CSS Blend Mode Duotone (simpler, less precise)
```css
.duotone {
  position: relative;
  background: #2b0a3d; /* shadow color */
}
.duotone img {
  filter: grayscale(100%) contrast(1.2);
  mix-blend-mode: lighten;
}
.duotone::after {
  content: '';
  position: absolute; inset: 0;
  background: #e94560; /* highlight color */
  mix-blend-mode: darken;
}
```

**Tool**: cssduotone.com (live preview, generates CSS)

---

## 3. NASA JPL Poster Style

Inspired by 1930s WPA national parks posters. JPL's "Visions of the Future" series (The Studio at JPL) uses flat color planes, silhouetted figures, limited palette, geometric sans-serif type.

### Design Rules
- **5-7 color palette**, split-complementary (not harmonious)
- **Flat illustration**: no surface gradients, only atmospheric gradients (sky/glow)
- **Silhouette layering**: foreground dark, midground medium, background light
- **All-caps geometric sans**: Futura, League Spartan, Neuzeit
- **Hidden details**: Easter eggs that reward close inspection

### SVG Implementation
```html
<svg viewBox="0 0 600 900" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="atmo" cx="50%" cy="70%">
      <stop offset="0%" stop-color="var(--sky-glow)" />
      <stop offset="100%" stop-color="var(--sky-deep)" />
    </radialGradient>
  </defs>
  <!-- Background atmosphere -->
  <rect fill="url(#atmo)" width="600" height="900" />
  <!-- Midground silhouette -->
  <path d="M0,600 Q150,500 300,580 T600,550 V900 H0Z"
        fill="var(--mid)" opacity="0.7" />
  <!-- Foreground silhouette -->
  <path d="M0,700 Q200,650 400,720 T600,680 V900 H0Z"
        fill="var(--fg)" />
  <!-- Figure -->
  <g transform="translate(280,520) scale(0.4)" fill="var(--fg)">
    <circle cx="25" cy="10" r="10" /> <!-- head -->
    <rect x="15" y="20" width="20" height="40" rx="5" /> <!-- body -->
  </g>
</svg>
```

```css
:root {
  --sky-glow: #f4a261;
  --sky-deep: #264653;
  --mid: #2a9d8f;
  --fg: #1d3557;
}
```

---

## 4. Risograph Simulation in CSS

Three layers: color separation + grain + paper.

### Color Separation (Overprint)
```css
.riso-container { position: relative; background: #f5f0e8; }

.riso-layer {
  position: absolute; inset: 0;
  mix-blend-mode: multiply;
}
.riso-layer--red  { background: #ff6b6b; }
.riso-layer--teal {
  background: #4ecdc4;
  transform: translate(2px, 1px); /* misregistration */
}
```

### Grain Texture (SVG filter)
```svg
<filter id="riso-grain">
  <feTurbulence type="fractalNoise" baseFrequency="0.65"
                numOctaves="3" stitchTiles="stitch" />
  <feColorMatrix type="saturate" values="0" />
  <feBlend in="SourceGraphic" mode="multiply" />
</filter>
```

### Paper Base
```css
.riso-paper {
  background-color: #f5f0e8;
  /* Inline SVG noise for paper texture */
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.8' numOctaves='4'/%3E%3C/filter%3E%3Crect filter='url(%23n)' opacity='.05' width='100%25' height='100%25'/%3E%3C/svg%3E");
}
```

**Tools**: p5.Riso.js (color separation), RizzCraft (75+ classic Riso ink colors)

---

## 5. Typography-Driven Poster Techniques

### Distressed Type (SVG displacement)
```svg
<filter id="roughen">
  <feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="2" />
  <feDisplacementMap in="SourceGraphic" scale="3" />
</filter>
```
```css
.distressed { filter: url(#roughen); }
```

### Knockout Text (Image through letterforms)
```css
.knockout {
  background: url('hero.jpg') center/cover;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 20vw;
  font-weight: 900;
}
```

### Fragmented Baseline (Carson-style)
```css
.fragment span {
  display: inline-block;
  transform: rotate(calc(var(--r) * 1deg)) translateY(calc(var(--y) * 1px));
}
```
```js
document.querySelectorAll('.fragment span').forEach(el => {
  el.style.setProperty('--r', (Math.random() - 0.5) * 12);
  el.style.setProperty('--y', (Math.random() - 0.5) * 8);
});
```

### Overlapping Text Layers
```css
.layer-1, .layer-2 { position: absolute; inset: 0; }
.layer-1 { color: #e63946; opacity: 0.7; mix-blend-mode: multiply; }
.layer-2 {
  color: #457b9d; opacity: 0.6;
  mix-blend-mode: difference;
  transform: translate(3px, -2px);
}
```

### Scale Violence
```css
.headline { font-size: clamp(8rem, 20vw, 24rem); line-height: 0.85; }
.caption  { font-size: clamp(0.4rem, 0.5vw, 0.6rem); letter-spacing: 0.3em; }
/* Nothing in between. */
```

---

## 6. SVG Filter Effects for Print

### Noise Texture Background
```svg
<filter id="noise">
  <feTurbulence type="fractalNoise" baseFrequency="0.04"
                numOctaves="4" stitchTiles="stitch" />
  <feSpecularLighting surfaceScale="5" specularConstant="0.75"
                      specularExponent="20" lighting-color="#fff">
    <fePointLight x="-5000" y="-10000" z="20000" />
  </feSpecularLighting>
</filter>
```
Produces a 3D paper/fabric texture. Apply to a full-bleed rect.

### Distortion / Warp
```svg
<filter id="warp">
  <feTurbulence type="turbulence" baseFrequency="0.015 0.08"
                numOctaves="3" seed="42" />
  <feDisplacementMap in="SourceGraphic" scale="15"
                     xChannelSelector="R" yChannelSelector="G" />
</filter>
```
- `baseFrequency` two values = directional grain (horizontal vs vertical)
- `scale` = distortion intensity (3-5 subtle, 15-30 dramatic, 50+ psychedelic)
- `xChannelSelector`/`yChannelSelector`: R, G, B, or A channels drive displacement

### Key `feTurbulence` Parameters

| `baseFrequency` | `numOctaves` | Result |
|-----------------|-------------|--------|
| 0.02 | 1 | Large smooth blobs |
| 0.02 | 5 | Detailed clouds |
| 0.2 | 3 | Fine grain (risograph feel) |
| 0.65 | 3 | Dense noise (paper texture) |
| "0.02 0.15" | 3 | Directional streaks |

**Tools**: fffuel.co/nnnoise (interactive generator), fffuel.co/gggrain (grainy gradients)

---

## 7. Data-Driven Poster Layouts

Feltron Annual Report style: personal data rendered as infographic art. In MoMA's permanent collection.

### Design Principles
- **Small multiples**: same chart repeated 12/52/365 times
- **Monochrome base + single accent**: restraint amplifies impact
- **Data as texture**: 10K data points at small scale become visual pattern
- **Hand-drawn legends**: personal, not corporate

### SVG Small Multiples
```html
<div class="small-multiples">
  <!-- Repeat for each data point -->
  <svg viewBox="0 0 60 60" class="cell">
    <circle cx="30" cy="30" r="${value * 25}" fill="var(--accent)" opacity="0.7" />
  </svg>
</div>
```
```css
.small-multiples {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 2px;
}
.cell { aspect-ratio: 1; }
```

### Data-Derived SVG Pattern
```svg
<pattern id="data-tex" width="10" height="10" patternUnits="userSpaceOnUse">
  <!-- JavaScript-generated rects/circles from data array -->
  <rect x="0" y="0" width="${d.value}" height="10" fill="var(--accent)" opacity="0.3" />
</pattern>
```

**Tools**: D3.js, Observable Plot, RAWGraphs (quick SVG dataviz export)

---

## 8. Variable Font Effects

### Weight Gradient Across Headline
```css
.vf-headline span {
  font-variation-settings: 'wght' var(--w);
}
```
```js
const spans = document.querySelectorAll('.vf-headline span');
spans.forEach((s, i) => {
  const w = 100 + (i / (spans.length - 1)) * 800; // 100→900
  s.style.setProperty('--w', w);
});
```

### Width Oscillation
```js
spans.forEach((s, i) => {
  const wdth = 75 + Math.sin(i * 0.5) * 50; // 25→125
  s.style.fontVariationSettings = `'wdth' ${wdth}`;
});
```

### Animated Preview (freeze for print)
```css
@keyframes breathe {
  0%   { font-variation-settings: 'wght' 100, 'wdth' 75; }
  50%  { font-variation-settings: 'wght' 900, 'wdth' 125; }
  100% { font-variation-settings: 'wght' 100, 'wdth' 75; }
}
.vf-animate { animation: breathe 4s ease-in-out infinite; }

@media print { .vf-animate { animation: none; } }
```

### Recommended Variable Fonts for Posters

| Font | Notable Axes | Style |
|------|-------------|-------|
| Recursive | wght, CASL, MONO, slnt | Code meets handwriting |
| Fraunces | wght, opsz, WONK, SOFT | Decorative, old-style |
| Shantell Sans | wght, INFM, BNCE | Hand-drawn, bouncy |
| Anybody | wght, wdth, ital | Extreme width range |
| Inter | wght, opsz, slnt | Workhorse, all sizes |

**Tool**: wakamaifondue.com (upload font, get all axes + CSS snippets)

**Library**: Splitting.js (target individual characters for per-letter variation)

---

## Print Workflow Gotchas

- `mix-blend-mode` may not render in all PDF engines. Test with Pagedjs + Puppeteer.
- SVG filters render at screen resolution by default. Set explicit `width`/`height` on filter region or use `filterUnits="userSpaceOnUse"`.
- `background-clip: text` needs `-webkit-` prefix even in 2026.
- For `@page` poster sizing: `@page { size: A3 portrait; margin: 0; }`.
- `break-inside: avoid` on poster sections prevents mid-element page breaks.
- Variable font animations must be frozen (`animation: none`) in `@media print`.
