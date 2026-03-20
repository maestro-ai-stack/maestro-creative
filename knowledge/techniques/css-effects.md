# CSS Effects Library

Quick-reference for agents generating brand materials. Each effect: category, copy-paste CSS, key parameters.

## Table of Contents

- [Textures](#textures)
- [Animations](#animations)
- [Typography](#typography)
- [Patterns](#patterns)
- [Atmospherics](#atmospherics)
- [Print Effects](#print-effects)

---

## Textures

### Grain (Film / Editorial)

```css
.grain::before {
  content: "";
  position: absolute;
  inset: 0;
  background: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  filter: contrast(170%) brightness(1000%);
  mix-blend-mode: multiply;
  opacity: 0.15;
  pointer-events: none;
}
```

**Parameters**: `baseFrequency` 0.5-0.8 = fine film grain. 0.1-0.3 = coarse cloud. `opacity` 0.08-0.20.

### Paper Texture

Uses SVG filter (see `svg-filters.md#paper-texture`). CSS-only approximation:

```css
.paper {
  background-color: #f5f0e8;
  background-image:
    repeating-linear-gradient(90deg, transparent, transparent 2px,
      rgba(180,160,120,0.08) 2px, rgba(180,160,120,0.08) 4px);
}
```

### Concrete / Stone

```css
.concrete {
  background-color: #b5afa6;
  background-image:
    repeating-linear-gradient(180deg, transparent, transparent 18px,
      rgba(0,0,0,0.06) 18px, rgba(0,0,0,0.06) 19px),
    repeating-linear-gradient(92deg, transparent, transparent 3px,
      rgba(0,0,0,0.015) 3px, rgba(0,0,0,0.015) 4px);
}
```

### Linen / Fabric

Uses anisotropic SVG turbulence. CSS variable `baseFrequency="0.3 0.05"` creates horizontal thread lines. See `svg-filters.md#linen`.

### Ink Bleed

Combine SVG displacement + blur. See `svg-filters.md#ink-bleed`. CSS application:

```css
.ink-bleed { filter: url(#ink-bleed); color: #1a1a2e; }
```

---

## Animations

### @property Gradient Animation

```css
@property --grad-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}
.animated-gradient {
  --grad-angle: 0deg;
  background: linear-gradient(var(--grad-angle), #667eea, #764ba2, #f093fb);
  animation: spin-grad 4s linear infinite;
}
@keyframes spin-grad {
  to { --grad-angle: 360deg; }
}
```

### Scroll-Driven Reveal (No JS)

```css
.reveal-on-scroll {
  opacity: 0;
  transform: translateY(40px);
  animation: reveal linear both;
  animation-timeline: view();
  animation-range: entry 10% entry 40%;
}
@keyframes reveal {
  to { opacity: 1; transform: translateY(0); }
}
```

### Scroll-Driven Parallax (No JS)

```css
.parallax-bg {
  animation: shift-bg linear;
  animation-timeline: scroll();
}
@keyframes shift-bg { to { transform: translateY(-100px); } }

.parallax-fg {
  animation: shift-fg linear;
  animation-timeline: scroll();
}
@keyframes shift-fg { to { transform: translateY(-400px); } }
```

Browser support: Chrome 115+, Edge 115+. Firefox behind flag.

### Variable Font Morphing

```css
.vf-morph {
  font-family: 'Recursive', monospace;
  animation: vf-breathe 4s ease-in-out infinite alternate;
}
@keyframes vf-breathe {
  from { font-variation-settings: "wght" 300, "CASL" 0; letter-spacing: 0.05em; }
  to   { font-variation-settings: "wght" 900, "CASL" 1; letter-spacing: -0.02em; }
}
```

---

## Typography

### Oversized Hero

```css
.hero-title {
  font-size: clamp(3rem, 15vw, 12rem);
  line-height: 0.9;
  letter-spacing: -0.05em;
  font-weight: 800;
}
```

Rule: headline-to-body ratio >= 4:1. Award-tier uses 5:1 to 10:1.

### Outline / Stroke Text

```css
.outline-text {
  font-size: 8rem;
  font-weight: 900;
  color: transparent;
  -webkit-text-stroke: 2px var(--accent);
  paint-order: stroke fill;
}
```

### Text Masking (Gradient)

```css
.gradient-text {
  background: linear-gradient(135deg, #667eea, #764ba2, #f093fb);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

### Text Masking (Image)

```css
.image-text {
  background: url('landscape.jpg') center/cover;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: 10rem;
  font-weight: 900;
}
```

### Shimmer / Sweep

```css
.shimmer-text {
  background: linear-gradient(90deg, #333 0%, #f5f5f5 50%, #333 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shimmer 3s linear infinite;
}
@keyframes shimmer { to { background-position: -200% 0; } }
```

### 3D Layered Text

```css
.text-3d {
  color: #e94560;
  text-shadow:
    1px 1px 0 #c81e45, 2px 2px 0 #a31838, 3px 3px 0 #7f122b,
    4px 4px 0 #5a0c1e, 5px 5px 0 #360711, 6px 6px 10px rgba(0,0,0,0.4);
}
```

### Kinetic Typography (Scroll-Driven)

```css
.kinetic-headline {
  font-variation-settings: 'wght' 300, 'wdth' 75;
  animation: font-morph linear;
  animation-timeline: view();
  animation-range: entry 0% cover 50%;
}
@keyframes font-morph {
  to { font-variation-settings: 'wght' 900, 'wdth' 125; }
}
```

---

## Patterns

### Halftone (3-Declaration)

```css
.halftone {
  position: relative;
  filter: brightness(0.8) blur(3px) contrast(999);
}
.halftone::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(10px at center, black, white);
  background-size: 20px 20px;
  mix-blend-mode: screen;
}
```

### Moire / Interference

```css
.moire {
  background:
    repeating-conic-gradient(from 0deg at 50% 50%,
      transparent 0deg 2deg, rgba(0,0,0,0.3) 2deg 4deg),
    repeating-conic-gradient(from 3deg at 48% 52%,
      transparent 0deg 2deg, rgba(0,0,0,0.3) 2deg 4deg);
  background-size: 200px 200px;
  animation: moire-shift 20s linear infinite;
}
@keyframes moire-shift { to { background-position: center, 20px 20px; } }
```

### Tessellation (Checkerboard)

```css
.checkerboard {
  background: repeating-conic-gradient(#1a1a2e 0% 25%, #16213e 25% 50%);
  background-size: 60px 60px;
}
```

### Seigaiha (Japanese Wave)

Use SVG pattern. See `svg-elements.md#ukiyo-e-seigaiha`. CSS data-URI version:

```css
.seigaiha {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='28'%3E%3Cpath d='M28 0a14 14 0 010 28 14 14 0 010-28m0 4a10 10 0 010 20 10 10 0 010-20m0 4a6 6 0 010 12 6 6 0 010-12' fill='none' stroke='%232563eb' stroke-width='.8'/%3E%3C/svg%3E");
}
```

---

## Atmospherics

### Aurora / Northern Lights

```css
.aurora { position: relative; background: #0a0a2e; overflow: hidden; }
.aurora::before, .aurora::after {
  content: ""; position: absolute; width: 150%; height: 60%;
  top: 10%; left: -25%; border-radius: 50%;
  filter: blur(80px); opacity: 0.6; mix-blend-mode: screen;
}
.aurora::before {
  background: linear-gradient(90deg, transparent, #00ff88 20%, #00ccff 40%, #7b2ff7 60%, transparent);
  animation: aurora-wave 8s ease-in-out infinite alternate;
}
.aurora::after {
  background: linear-gradient(90deg, transparent, #ff00cc 30%, #00ff88 60%, transparent);
  animation: aurora-wave 12s ease-in-out infinite alternate-reverse; top: 20%;
}
@keyframes aurora-wave {
  0%   { transform: translateX(-20%) skewX(-5deg) scaleY(1); }
  50%  { transform: translateX(10%) skewX(5deg) scaleY(1.3); }
  100% { transform: translateX(-10%) skewX(-3deg) scaleY(0.8); }
}
```

### Neon Glow (Text)

```css
.neon-text {
  color: #00e5ff;
  text-shadow: 0 0 4px #00e5ff, 0 0 11px #00e5ff, 0 0 19px #00e5ff,
    0 0 40px rgba(0,229,255,0.3);
  font-family: 'Share Tech Mono', monospace;
}
```

### Bokeh Lights

```css
.bokeh::before {
  content: ""; position: absolute; inset: -50%;
  background:
    radial-gradient(circle 80px at 20% 30%, rgba(255,100,100,0.4), transparent),
    radial-gradient(circle 120px at 70% 20%, rgba(100,200,255,0.3), transparent),
    radial-gradient(circle 60px at 40% 70%, rgba(255,200,100,0.5), transparent),
    radial-gradient(circle 100px at 80% 60%, rgba(200,100,255,0.35), transparent);
  filter: blur(40px);
  animation: bokeh-drift 15s ease-in-out infinite alternate;
}
@keyframes bokeh-drift {
  0%   { transform: translate(0,0) scale(1); }
  50%  { transform: translate(30px,-20px) scale(1.05); }
  100% { transform: translate(10px,-10px) scale(1.02); }
}
```

### Rain

```css
.rain {
  background:
    linear-gradient(transparent, transparent 50%, rgba(174,194,224,0.3) 50%, transparent 51%),
    linear-gradient(transparent, transparent 30%, rgba(174,194,224,0.4) 30%, transparent 31%);
  background-size: 1px 100px, 1px 120px;
  animation: rainfall 0.5s linear infinite;
}
@keyframes rainfall { to { background-position: 0 100px, 0 120px; } }
```

---

## Print Effects

### Risograph (Misregistration + Grain)

```css
.riso { position: relative; isolation: isolate; }
.riso::before {
  content: ""; position: absolute; inset: 0;
  background: #ff6b6b; mix-blend-mode: multiply;
  transform: translate(2px, 1px); opacity: 0.8;
}
.riso::after {
  content: ""; position: absolute; inset: 0;
  background: #4ecdc4; mix-blend-mode: multiply;
  transform: translate(-1px, -2px); opacity: 0.7;
}
```

### Duotone

```css
.duotone { position: relative; overflow: hidden; }
.duotone img { filter: grayscale(100%) contrast(1.1); }
.duotone::before {
  content: ""; position: absolute; inset: 0;
  background: #1a1a2e; mix-blend-mode: darken; z-index: 1;
}
.duotone::after {
  content: ""; position: absolute; inset: 0;
  background: #e94560; mix-blend-mode: lighten; z-index: 2;
}
```

Color pairs: navy/coral (editorial), purple/gold (luxury), forest/mint (organic).

### Letterpress / Deboss

```css
.letterpress {
  color: #8b8b8b; background: #a0a0a0;
  text-shadow: 0px 1px 1px rgba(255,255,255,0.5);
}
.emboss {
  color: #a0a0a0; background: #a0a0a0;
  text-shadow: -1px -1px 1px rgba(255,255,255,0.6), 1px 1px 1px rgba(0,0,0,0.3);
}
```

### Overprint / Registration Marks

```css
.registration-mark::before {
  content: ""; position: absolute; top: 10px; left: 10px;
  width: 20px; height: 20px;
  background:
    linear-gradient(#000 0 0) center/1px 100% no-repeat,
    linear-gradient(#000 0 0) center/100% 1px no-repeat;
  border: 1px solid #000; border-radius: 50%;
}
```

### Glitch / Channel Split

```css
.glitch { position: relative; color: #fff; }
.glitch::before, .glitch::after {
  content: attr(data-text); position: absolute; top: 0; left: 0;
}
.glitch::before {
  color: #ff0000; mix-blend-mode: screen;
  clip-path: inset(0 0 60% 0);
  animation: glitch-r 3s steps(20) infinite;
}
.glitch::after {
  color: #00ffff; mix-blend-mode: screen;
  clip-path: inset(40% 0 0 0);
  animation: glitch-r 3s steps(20) infinite reverse;
}
```

Full keyframes in source doc: `css_art_techniques_research.md` section 3.1.
