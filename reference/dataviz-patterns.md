# Data Visualization Design Patterns

> Design rules and tokens for data-driven charts. Chart builders live in `maestro-analyze` — this reference provides the visual language they should follow.

## 1. Color Palettes

### Editorial Academic (light background, print-ready)
```css
--paper: #fafaf8;
--ink: #2d2d2d;
--ink-light: #999;
--rule: #eeece8;
--accent-red: #b0413e;
--accent-blue: #4878a8;
--accent-green: #6a994e;
--accent-gold: #c9a855;
--accent-brown: #8b6f47;
--accent-purple: #7b68a8;
```

### 12-Color Categorical (distinguishable, colorblind-safe intent)
```
#b0413e  #4878a8  #6a994e  #c9a855  #8b6f47
#7b68a8  #c2797a  #d4644e  #3d7a47  #5c8da8
#a06040  #666666
```

### 10-Color Plotly Professional
```
#2E86AB  #A23B72  #F18F01  #C73E1D  #3B1F2B
#44BBA4  #E94F37  #393E41  #D4A373  #6B4226
```

### Dark Dashboard Theme
```css
--bg-primary: #0d1117;
--bg-card: #161b22;
--border: #30363d;
--text-primary: #e8eaf6;
--text-secondary: #6e7681;
--accent-teal: #80cbc4;
--accent-cyan: #4fc3f7;
```

### Sequential Heatmap (log-interpolated)
- Zero: `#ffffff` (light) or `#1a1f27` (dark)
- Low: `#d6e6d0` (light) or `#1a3a6c` (dark)
- High: `#2d6a3f` (light) or `#4fc3f7` (dark)

### Grade/Status Colors
| Grade | Light BG | Cell Color |
|-------|----------|-----------|
| exact/pass | `#e8f5e9` | `#4CAF50` |
| marginal | `#fff9c4` | `#FF9800` |
| fail | `#ffebee` | `#f44336` |
| skip/none | `#f5f5f5` | `#E0E0E0` |

## 2. Typography

### Editorial Academic
```css
font-family: Georgia, 'Times New Roman', serif;  /* headlines */
font-family: -apple-system, 'Helvetica Neue', sans-serif;  /* body, labels */
font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;  /* CJK content */
```

### Font Scale
| Element | Size | Weight | Color |
|---------|------|--------|-------|
| Dashboard title | 28px | 700 | var(--ink) |
| Section heading | 18px | 600 | var(--ink) |
| Chart title | 14px | 600 | var(--ink) |
| Axis label | 10-11px | 400 | var(--ink-light) |
| Annotation | 9px | 400 | var(--ink-light) |
| Data label | 10px | 500 | var(--ink) |

## 3. Layout Constants

### SVG Chart Dimensions
```
Standard: 920 × 440px
Wide: 920 × 520px
Compact: 460 × 300px
Sparkline: 120 × 30px

Margins (px):
  left: 60-80 (label space)
  right: 120-160 (legend space)
  top: 30-40
  bottom: 40-50
```

### Heatmap Grid
```
cell_width: 18px
cell_height: 16px
gap: 1px
label_width: 80px (row labels)
```

### Print Constraints
```
max-width: 960px (journal column)
min-font-size: 8px (legibility at print)
line-width: 0.5-1.5px (SVG strokes)
```

## 4. SVG Primitives

### Gridlines
```svg
stroke="#eeece8" stroke-width="0.5"  /* light theme */
stroke="#21262d" stroke-width="0.5"  /* dark theme */
```

### Axis Lines
```svg
stroke="#bbb" stroke-width="0.7"
```

### Dashed Reference Lines
```svg
stroke-dasharray="4,3"
```

### Data Points
```svg
r="2.5" (scatter/line markers)
r="4" (lollipop dots)
```

## 5. Plotly Layout Defaults

```python
PLOTLY_DEFAULTS = dict(
    template="plotly_white",
    font=dict(family="PingFang SC, Microsoft YaHei, sans-serif"),
    height=480,
    margin=dict(t=100, b=60, l=80, r=60),
    legend=dict(orientation="h", yanchor="bottom", y=1.02, xanchor="right", x=1),
    paper_bgcolor="#fafaf8",
    plot_bgcolor="#fafaf8",
)
```

## 6. Chart.js Defaults (dark dashboard)

```javascript
const GRID = { color: '#21262d' };
const TICK = { color: '#6e7681', font: { size: 10 } };
const LEG  = { labels: { color: '#b0bec5', font: { size: 10 } } };
```

## 7. Theme Pairing Guide

| Use Case | Theme | Palette | Font |
|----------|-------|---------|------|
| Academic paper figure | Editorial light | 12-color categorical | Georgia + system sans |
| Internal QA dashboard | Dark dashboard | Sequential heatmap | System sans |
| Client-facing report | Editorial light | 10-color Plotly | PingFang SC |
| Interactive explorer | Plotly white | 10-color Plotly | System sans |

## 8. Anti-Patterns

- Do NOT use rainbow colormaps for sequential data
- Do NOT exceed 12 series in a single chart (use small multiples)
- Do NOT use 3D charts for 2D data
- Do NOT use pie charts for >5 categories (use horizontal bar)
- Do NOT put legends inside the plot area for dense charts
- Do NOT use gradient fills on data-encoding elements (bars, lines)
- Do NOT mix serif and sans-serif within the same chart

## 9. Accessibility

- Minimum contrast ratio 4.5:1 for text on background
- Use both color AND shape/pattern for categorical distinction
- Provide alt-text for SVG charts: `<title>` + `<desc>` elements
- Sequential palettes must work in grayscale (test with desaturation)

---

*This reference is consumed by maestro-analyze chart builders. Update here when adding new palettes or themes.*
