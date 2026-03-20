# SVG Filter Bank

Reusable SVG filters for texture, distortion, and material effects.
Place once in a hidden `<svg>` at the top of `<body>`, reference via `filter: url(#id)`.

## Table of Contents

- [Filter Bank Template](#filter-bank-template)
- [Paper Texture](#paper-texture)
- [Film Grain](#film-grain)
- [Ink Bleed](#ink-bleed)
- [Water Warp](#water-warp)
- [Frosted Glass](#frosted-glass)
- [Stone / Concrete](#stone--concrete)
- [Linen / Fabric](#linen--fabric)
- [CRT Scanlines](#crt-scanlines)
- [Woodblock (Ukiyo-e)](#woodblock-ukiyo-e)
- [Aged Paper (Composite)](#aged-paper-composite)
- [Duotone (Color Remap)](#duotone-color-remap)
- [Film Look (Composite)](#film-look-composite)

---

## Filter Bank Template

Drop this once in your HTML. Fill in from sections below.

```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <!-- Paste filters here -->
  </defs>
</svg>
```

CSS usage: `filter: url(#filter-id);`

---

## Paper Texture

feTurbulence fractalNoise + feDiffuseLighting simulates fiber surface.

```html
<filter id="f-paper" x="0%" y="0%" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5"
                seed="1" result="noise"/>
  <feDiffuseLighting in="noise" lighting-color="#f5f0e8" surfaceScale="2" result="lit">
    <feDistantLight azimuth="45" elevation="55"/>
  </feDiffuseLighting>
  <feComposite in="SourceGraphic" in2="lit" operator="arithmetic"
               k1="1" k2="0" k3="0" k4="0"/>
</filter>
```

**Parameters**:
- `baseFrequency` 0.03-0.06: fiber coarseness. Lower = rougher paper.
- `surfaceScale` 1-3: how pronounced the texture bumps are.
- `lighting-color`: paper tone. `#f5f0e8` warm cream, `#e8e0d0` aged.

```css
.paper-texture { filter: url(#f-paper); background: #f5f0e8; }
```

---

## Film Grain

feTurbulence at high frequency + desaturation = monochrome noise.

```html
<filter id="f-grain">
  <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3"
                stitchTiles="stitch" result="noise"/>
  <feColorMatrix type="saturate" values="0" in="noise" result="mono"/>
  <feBlend in="SourceGraphic" in2="mono" mode="multiply"/>
</filter>
```

**Parameters**:
- `baseFrequency` 0.5-0.8: fine grain. 0.3-0.5: coarser, more visible.
- Blend `mode`: `multiply` darkens. `overlay` adds contrast. `soft-light` subtler.

```css
.film-grain { filter: url(#f-grain); }
```

---

## Ink Bleed

Displacement + slight blur simulates ink absorption on paper.

```html
<filter id="f-ink-bleed" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="turbulence" baseFrequency="0.03" numOctaves="4" result="turb"/>
  <feDisplacementMap in="SourceGraphic" in2="turb" scale="8"
                     xChannelSelector="R" yChannelSelector="G" result="displaced"/>
  <feGaussianBlur in="displaced" stdDeviation="0.8"/>
</filter>
```

**Parameters**:
- `scale` 4-12: displacement intensity. 4 = subtle wobble, 12 = heavy bleed.
- `stdDeviation` 0.5-1.5: blur after displacement.

```css
.ink-bleed { filter: url(#f-ink-bleed); }
```

---

## Water Warp

Animated displacement for water/heat haze. Uses SMIL `<animate>` on seed.

```html
<filter id="f-water-warp">
  <feTurbulence type="turbulence" baseFrequency="0.015 0.025" numOctaves="3"
                seed="2" result="warp">
    <animate attributeName="seed" from="1" to="100" dur="8s"
             repeatCount="indefinite"/>
  </feTurbulence>
  <feDisplacementMap in="SourceGraphic" in2="warp" scale="18"
                     xChannelSelector="R" yChannelSelector="G"/>
</filter>
```

Remove `<animate>` for static distortion. `scale` 10-25 for effect intensity.

```css
.water-effect { filter: url(#f-water-warp); }
```

---

## Frosted Glass

Blur + noise displacement = textured blur (not smooth like CSS blur alone).

```html
<filter id="f-frosted">
  <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="4" result="noise"/>
  <feDisplacementMap in="blur" in2="noise" scale="4"/>
</filter>
```

```css
.frosted {
  filter: url(#f-frosted);
  backdrop-filter: blur(8px); /* fallback */
  background: rgba(255,255,255,0.15);
}
```

---

## Stone / Concrete

fractalNoise + lighting with directional shadow.

```html
<filter id="f-stone">
  <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="6"
                seed="7" result="noise"/>
  <feColorMatrix type="saturate" values="0" in="noise" result="gray"/>
  <feDiffuseLighting in="gray" lighting-color="#d4cfc4" surfaceScale="3" result="lit">
    <feDistantLight azimuth="225" elevation="40"/>
  </feDiffuseLighting>
  <feComposite in="SourceGraphic" in2="lit" operator="arithmetic"
               k1="0.7" k2="0.3" k3="0" k4="0"/>
</filter>
```

**Parameters**:
- `baseFrequency` 0.06-0.12: stone grain size.
- `surfaceScale` 2-5: bumpiness.
- `azimuth`: light direction (225 = top-left).

---

## Linen / Fabric

Anisotropic turbulence (different X/Y frequencies) creates thread lines.

```html
<filter id="f-linen">
  <feTurbulence type="turbulence" baseFrequency="0.3 0.05" numOctaves="2"
                result="weave"/>
  <feDiffuseLighting in="weave" lighting-color="#e8e0d0" surfaceScale="1.5">
    <feDistantLight azimuth="135" elevation="60"/>
  </feDiffuseLighting>
</filter>
```

Key: `baseFrequency="0.3 0.05"` -- high X frequency, low Y = horizontal thread lines.

---

## CRT Scanlines

For terminal/hacker aesthetic. Combine with CSS for full effect.

```html
<filter id="f-crt">
  <feTurbulence type="fractalNoise" baseFrequency="0 0.5" numOctaves="1"
                result="scanlines"/>
  <feColorMatrix type="saturate" values="0" in="scanlines" result="mono"/>
  <feBlend in="SourceGraphic" in2="mono" mode="multiply"/>
</filter>
```

Better done in pure CSS (see below), but SVG version composites with other filters.

```css
/* Pure CSS scanlines (preferred) */
.crt-scanlines::after {
  content: ''; position: absolute; inset: 0;
  background: repeating-linear-gradient(180deg,
    transparent, transparent 1px, rgba(0,0,0,0.15) 1px, rgba(0,0,0,0.15) 2px);
  pointer-events: none;
}
```

---

## Woodblock (Ukiyo-e)

Simulates woodgrain texture from ukiyo-e printing. Low-frequency directional turbulence.

```html
<filter id="f-woodblock">
  <feTurbulence type="fractalNoise" baseFrequency="0.02 0.2" numOctaves="3"
                seed="12" result="wood"/>
  <feColorMatrix type="saturate" values="0" in="wood" result="gray"/>
  <feDiffuseLighting in="gray" lighting-color="#d4c8a0" surfaceScale="1" result="lit">
    <feDistantLight azimuth="90" elevation="50"/>
  </feDiffuseLighting>
  <feBlend in="SourceGraphic" in2="lit" mode="multiply"/>
</filter>
```

Key: `baseFrequency="0.02 0.2"` -- low X = long horizontal grain, high Y = fine across-grain texture.

---

## Aged Paper (Composite)

Chains paper fiber + grain into a single filter.

```html
<filter id="f-aged-paper">
  <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="fiber"/>
  <feDiffuseLighting in="fiber" lighting-color="#f0e6d0" surfaceScale="2" result="lit">
    <feDistantLight azimuth="45" elevation="55"/>
  </feDiffuseLighting>
  <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" result="grain"/>
  <feColorMatrix type="saturate" values="0" in="grain" result="mono-grain"/>
  <feBlend in="lit" in2="mono-grain" mode="multiply" result="textured-bg"/>
  <feBlend in="SourceGraphic" in2="textured-bg" mode="multiply"/>
</filter>
```

---

## Duotone (Color Remap)

Desaturate then remap shadows/highlights to two colors.

```html
<filter id="f-duotone">
  <feColorMatrix type="saturate" values="0"/>
  <feComponentTransfer>
    <feFuncR type="table" values="0.05 0.90"/>
    <feFuncG type="table" values="0.10 0.80"/>
    <feFuncB type="table" values="0.30 0.40"/>
  </feComponentTransfer>
</filter>
```

`table values`: first number = shadow color channel, second = highlight. Adjust per palette.

Example pairs:
- Navy/Gold: `R="0.05 0.90" G="0.10 0.80" B="0.30 0.40"`
- Forest/Mint: `R="0.02 0.40" G="0.15 0.85" B="0.10 0.50"`
- Purple/Coral: `R="0.15 0.95" G="0.05 0.40" B="0.20 0.45"`

---

## Film Look (Composite)

Warm color shift + grain + contrast boost in one filter.

```html
<filter id="f-film-look" x="0%" y="0%" width="100%" height="100%">
  <feColorMatrix type="matrix"
    values="1.1  0.05 0    0 0.02
            0    1.0  0.05 0 0.01
            0    0.02 0.9  0 0.03
            0    0    0    1 0" result="warmed"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="4"
                seed="0" stitchTiles="stitch" result="grain"/>
  <feBlend in="warmed" in2="grain" mode="overlay" result="grained"/>
  <feComponentTransfer in="grained">
    <feFuncR type="linear" slope="1.1" intercept="-0.05"/>
    <feFuncG type="linear" slope="1.1" intercept="-0.05"/>
    <feFuncB type="linear" slope="1.05" intercept="-0.02"/>
  </feComponentTransfer>
</filter>
```

```css
.film-photo { filter: url(#f-film-look); }
```

---

## Performance Notes

- SVG filters on large elements are CPU-intensive. Avoid `feTurbulence` on full-page backgrounds.
- Add `will-change: filter` on animated filter targets.
- For print/PDF: SMIL animations will not render. Use static states for `@media print`.
- For production hero images: pre-render the filter to a WebP/AVIF and use that instead.
- Test each filter in PDF output (PagedJS/Puppeteer) before committing -- `feTurbulence` rendering varies by Chromium version.
