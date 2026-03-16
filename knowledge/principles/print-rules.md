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
