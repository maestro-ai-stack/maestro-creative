# Brand Tokens

`core/brand-tokens.js` generates a unified `brand-tokens.css` from any style slug.
The output is a self-contained design system that ALL formats can import.

## Usage

```js
const { generateBrandTokens } = require('~/maestro/projects/maestro-creative/core/brand-tokens');
generateBrandTokens('art-nouveau', '/output/dir/', {
  brandName: '森径',
  brandNameEn: 'SENJING',
});
```

## What It Produces

A single CSS file containing:
- CSS custom properties from the style definition
- Base reset and utility classes
- Typography scale (CJK + Latin bilingual)
- Component styles (cards, grids, headers)
- 8pt grid system for print
- Shape language detection (organic vs geometric vs neutral from style tags)

## Shape Language

Auto-detected from style tags:
- **Organic** tags: organic, curved, botanical, flowing, biomorphic → rounded corners, flowing shapes
- **Geometric** tags: geometric, angular, grid, rational, mechanical → sharp corners, structured layout
- **Neutral**: balanced mix → moderate rounding

## When to Use

Use brand-tokens when creating a project that needs consistent cross-format styling.
The CLI auto-generates brand-tokens during `init` / `new` commands.
