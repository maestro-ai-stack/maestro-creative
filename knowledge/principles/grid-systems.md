# Grid Patterns for A4 Print (210mm x 297mm)

## Page Container
```css
.page {
  width: 210mm;
  height: 297mm;
  overflow: hidden;       /* hard clip — nothing escapes */
  page-break-after: always;
  position: relative;
}
```

## Margins
| Edge   | Size   | Notes                          |
|--------|--------|--------------------------------|
| Inner  | 14–16mm | Extra for binding (saddle stitch) |
| Outer  | 14mm   | Standard                       |
| Top    | 14mm   | Standard                       |
| Bottom | 16mm   | Slightly larger for folio      |

## Layout Patterns

### Single Column (default)
- Text width: 62% of page width
- Best for body-heavy pages, intros, glossaries

### Two Column
```css
.two-col { column-count: 2; column-gap: 6mm; column-fill: balance; }
```
- Best for spot listings, food pages, practical info

### Sidebar (main + margin notes)
```css
.sidebar-layout { grid-template-columns: 1fr 38mm; }
```
- 38mm side column for tips, icons, mini-maps

### Asymmetric Split
- 38% / 62% for color-block pages (image left, text right or vice versa)

### 3-Column Cards
```css
.card-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6pt; }
```

### 12-Column Photo Mosaic
```css
.mosaic { display: grid; grid-template-columns: repeat(12, 1fr); }
```
- Items span 3–8 columns for varied sizes

## Full-Bleed Elements
```css
.bleed-header {
  margin-left: calc(-1 * var(--margin-inner));
  margin-right: calc(-1 * var(--margin-outer));
  width: calc(100% + var(--margin-inner) + var(--margin-outer));
}
```
- Use negative margins to escape page padding
- Image must cover the extended area completely
