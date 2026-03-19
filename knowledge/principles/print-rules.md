# CSS Paged Media Rules for Puppeteer PDF Export

## Base @page
```css
@page { size: A4; margin: 0; }
```
Zero margin on @page — all spacing handled by `.page` container padding.

## Named Pages
```css
@page chapter   { /* chapter opener pages */ }
@page content   { /* standard content pages */ }
@page dark      { /* dark background pages */ }
@page fullbleed { /* full-bleed image pages */ }
```
Assign via `.page { page: chapter; }`.

## Break Control
```css
.page        { break-before: page; }
.chapter     { break-before: right; }  /* start on recto */
.card, .spot { break-inside: avoid; }  /* keep cards intact */
h2, h3       { break-after: avoid; }   /* keep heading with content */
```

## Running Headers
```css
h1 { string-set: heading content(); }

@page content:right {
  @top-right { content: string(heading, last); }
}
```

## Page Numbers
```css
@page :left  { @bottom-left  { content: counter(page); } }
@page :right { @bottom-right { content: counter(page); } }
/* "X of Y": content: counter(page) " / " counter(pages); */
```

## Orphans & Widows
```css
p { orphans: 2; widows: 2; }
```
Minimum 2 lines at top/bottom of any page break.

## Font Loading in Puppeteer
- Wait 3–5 seconds after `networkidle0` before PDF capture
- Google Fonts / local @font-face both need this delay
- Without it: fallback fonts render, then swap mid-capture

## Background Rendering
```css
html, body {
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}
```
Without this, Chromium strips all background colors and images in print.

## Print vs Digital — Dual-Mode CSS Pattern

Brand guidelines must work both as web preview (screen) AND print-ready PDF.

### The Problem
- **Screen**: needs `margin: 20px auto`, `box-shadow`, dark body background for contrast
- **Print/PDF**: needs `margin: 0`, `box-shadow: none`, white body, flush pages
- **Puppeteer PDF**: `preferCSSPageSize: true` + `@page { size: 210mm 297mm; margin: 0 }`

### Recommended Dual-Mode CSS
```css
/* === ALWAYS (both modes) === */
@page { size: 210mm 297mm; margin: 0; }

.page {
  width: 210mm;
  height: 297mm;
  padding: 15mm;
  position: relative;
  overflow: hidden;      /* CRITICAL: prevents content overflow across pages */
  break-after: page;
  page-break-after: always;  /* legacy browser compat */
}

/* === SCREEN PREVIEW ONLY === */
@media screen {
  body { background: #666; padding: 20px 0; }
  .page {
    margin: 20px auto;
    box-shadow: 0 4px 24px rgba(0,0,0,0.3);
  }
}

/* === PRINT / PDF EXPORT === */
@media print {
  body { background: white; margin: 0; padding: 0; }
  .page { margin: 0; box-shadow: none; }
}
```

### Gotchas (from production failures)
1. **Content overflow** — ALWAYS set `overflow: hidden` on `.page`. If a grid/flex layout pushes content past 297mm, it bleeds onto the next page without a break.
2. **`@page` margin: 0** — Let `.page` padding handle margins, not `@page`. Puppeteer's `@page margin` adds ON TOP of page container padding.
3. **Font delay** — Wait 3-5s after `networkidle0` for CJK fonts (Noto Serif SC is ~5MB WOFF2).
4. **`preferCSSPageSize: true`** — Required in Puppeteer `page.pdf()` options. Without it, Puppeteer uses its own default page size.
5. **Grid/flex content on last page** — Count vertical space carefully. A 2-column grid with 4+ items will overflow A4 if items have `aspect-ratio`. Reduce content or split across pages.
6. **pagedjs-cli vs Puppeteer** — pagedjs-cli respects CSS Paged Media specs better (running headers, page counters), but Puppeteer is simpler for basic multi-page. Use Puppeteer for brand guidelines, pagedjs for handbooks.
7. **No `clamp()` in print** — Fluid typography `clamp()` resolves to the viewport width. In Puppeteer headless, viewport = 210mm. Use fixed `pt` sizes for print documents.
