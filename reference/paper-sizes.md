# Paper Sizes — Reference

> Source: ISO 216 (A-series), ANSI (US Letter/Legal), plus custom poster sizes.
> Adapted from [paper-css](https://github.com/cognitom/paper-css).

---

## Standard Sizes

| Name | Width | Height | Use Case |
|------|-------|--------|----------|
| A3 | 297mm | 420mm | Posters, large charts |
| A4 | 210mm | 297mm | Handbooks, documents, standard posters |
| A5 | 148mm | 210mm | Booklets, flyers |
| US Letter | 216mm | 279mm | US documents |
| US Legal | 216mm | 356mm | US legal documents |

## CSS Tokens

```css
:root {
  /* A-Series (ISO 216) */
  --page-a3-w: 297mm;   --page-a3-h: 420mm;
  --page-a4-w: 210mm;   --page-a4-h: 297mm;
  --page-a5-w: 148mm;   --page-a5-h: 210mm;

  /* US Sizes */
  --page-letter-w: 216mm;  --page-letter-h: 279mm;
  --page-legal-w: 216mm;   --page-legal-h: 356mm;

  /* Orientation tokens (set by format adapter) */
  --page-w: var(--page-a4-w);
  --page-h: var(--page-a4-h);
}

/* Landscape override */
.page--landscape {
  --page-w: var(--page-a4-h);
  --page-h: var(--page-a4-w);
}
```

## @page Rules

```css
@page {
  size: var(--page-w) var(--page-h);
  margin: 0;
}

@page :left  { margin-left: var(--margin-inner); margin-right: var(--margin-outer); }
@page :right { margin-left: var(--margin-outer); margin-right: var(--margin-inner); }

/* Cover pages: no folios */
@page cover { margin: 0; }
```

## Bleed & Crop Marks

For professional print, add 3mm bleed on all sides:

```css
@page {
  size: 216mm 303mm; /* A4 + 3mm bleed each side */
  marks: crop cross;
  bleed: 3mm;
}
```

## Usage in CLI

```bash
creative poster new ./my-poster --size A3       # Uses --page-a3-w/h
creative poster new ./my-poster --size A4       # Default
creative poster new ./my-poster --size letter   # US Letter
creative poster new ./my-poster --size 300x400  # Custom WxH in mm
```
