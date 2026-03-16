# Advanced CSS Techniques Catalog
All techniques verified working in Chromium/Puppeteer.

## Shape & Composition
- `clip-path: polygon(...)` — non-rectangular image/section shapes
- `shape-outside: circle()/polygon()` — text wraps around custom shapes
- `object-fit: cover` + `object-position` — precise image cropping without distortion

## Color & Blending
- `mix-blend-mode: multiply/screen/overlay` — duotone images, ghost text overlays
- `filter: grayscale() sepia() contrast()` — photo treatments without Photoshop
- `background-blend-mode` — blend background layers (gradient + image)

## Masking & Fading
- `mask-image: linear-gradient(...)` — soft edge fades, vignettes
- `-webkit-mask-image` — same, with vendor prefix for safety
- `backdrop-filter: blur(16px)` — frosted glass panels over images

## Typography Effects
- `background-clip: text` + `-webkit-background-clip: text` — gradient/image-filled type
- `-webkit-text-stroke: 1px color` — outline typography (hollow letters)
- `text-shadow` stacking (3+ layers) — 3D depth illusion, emboss effects
- `initial-letter: 3` — CSS drop caps (Chromium only)

## Patterns & Decorative
- `repeating-radial-gradient(...)` — topographic map contour patterns
- `conic-gradient(...)` — sunburst, pie-chart, radar patterns
- `repeating-linear-gradient(...)` — stripe patterns, ruled lines

## Layout & Text Flow
- `writing-mode: vertical-rl` — CJK vertical text columns
- `text-combine-upright: digits 2` — horizontal numbers in vertical text
- `column-span: all` — element spans across multi-column layout
- `break-inside: avoid` — prevent element from splitting across pages

## Print-Specific
- `print-color-adjust: exact` — force background rendering in PDF
- `@page` margin boxes — running headers, footers, page numbers
- `string-set` / `string()` — capture heading text for running headers
