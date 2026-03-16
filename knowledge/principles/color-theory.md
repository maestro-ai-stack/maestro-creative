# Color Strategy for Print

## Core Model: Dominant + Accent
- Never distribute colors evenly — one dominant, one accent, rest neutral
- Accent color used sparingly: borders, highlights, pull quotes, icons

## Page Backgrounds
- **Dark pages**: `linear-gradient(155-170deg, #1a1a2e, #16213e)` — never flat black
- **Light pages**: subtle gradient `#F5F7FA → #F0F2F7` — never flat white (#fff)
- Gradients at shallow angles (155–170deg) feel more natural

## Accent Bars
- Left border: 2–3pt, chapter accent color
- NEVER use box borders around content blocks
- Accent bar replaces border — cleaner, more editorial

## Chapter Theming
CSS custom properties per chapter:
```css
.chapter-dali    { --ch-color: #2563EB; --ch-color-dark: #1e40af; }
.chapter-tengchong { --ch-color: #C49A20; --ch-color-dark: #a17e1a; }
```
All components reference `var(--ch-color)` — single source of truth.

## Palette Families
- **Science/cool**: blue family `#2563EB`, `#3B82F6`, `#60A5FA`
- **Travel/warm**: gold family `#C49A20`, `#D4AF37`, `#E8C547`

## Glass Effects
- Floating panels: `background: rgba(255,255,255,0.08); backdrop-filter: blur(16px)`
- Works in Chromium/Puppeteer, not in all browsers

## Print Requirement
- `print-color-adjust: exact` (and `-webkit-print-color-adjust: exact`) — mandatory on `html, body`
- Without this, backgrounds and gradients are stripped in PDF export
