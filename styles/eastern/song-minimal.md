---
name: Song Minimal
slug: song-minimal
era: eastern
period: "960–1279"
tags: [minimal, muted, refined, ceramic, literati]
formats: [handbook, poster, slides, web]
tone: contemplative
mood: serene
---

# Song Minimal — The quietest dynasty perfected the art of almost nothing

> Benchmark: Ru ware celadon (汝窑); Ma Yuan's *Walking on a Mountain Path in Spring*

## Design DNA

1. **Celadon restraint** — the entire palette derives from Song ceramics: jade-gray-green, ash white, warm stone; no bright accents compete
2. **Monochrome sufficiency** — a single muted tone plus ink is enough; adding color is a last resort, not a first instinct
3. **Material honesty** — surfaces feel like ceramic glaze, paper fiber, or ink stone; no chrome, no glass, no synthetic sheen
4. **Corner composition** — following Ma Yuan's "one-corner" style: content anchors to edges and corners, leaving center space open and breathing
5. **Literati hierarchy** — calligraphy and text are the highest art form; images serve text, never dominate it

## Distinction

- vs Ink Wash: ink wash is gestural and expressive — a single bold stroke; Song minimal is restrained and cumulative — many quiet decisions that add up to serenity
- vs Wabi-Sabi: wabi-sabi embraces visible damage and decay; Song minimal seeks flawless subtlety — the crack in Ge ware is controlled, not accidental

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F0EDE5 | Rice paper white — warm neutral |
| `--ink` | #2E2E2C | Ink stone black — warm near-black |
| `--ink-light` | #8A8880 | Ink wash gray — secondary text |
| `--accent` | #8FAC89 | Celadon — jade-gray-green |
| `--accent-secondary` | #B8A48A | Warm stone — subtle earth warmth |
| `--accent-light` | #E5E0D5 | Ash glaze — barely-there tint |
| `--rule` | #CCC8BC | Kiln ash — soft neutral divider |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Noto Serif SC | 600 | Headings — semi-bold, dignified but not heavy |
| `--font-body` | Noto Serif SC | 400 | Body text — classical Song-style |
| `--font-label` | Noto Sans SC | 400 | Labels — light sans for minimal contrast |

Google Fonts import: `Noto+Serif+SC:wght@400;600&family=Noto+Sans+SC:wght@400`

## Decorative Rules

- Single hairline rules (0.5px) as section dividers — never double or decorative borders
- No ornamental motifs — if decoration is needed, a single celadon-toned dot or dash is the maximum
- Generous whitespace margins (minimum 15% of page width) — the page breathes like a Song landscape
- Subtle paper-texture backgrounds only (grain at 2% opacity) — never patterns or illustrations as backgrounds
- Vertical calligraphy option for chapter titles — understated, not theatrical

## CSS Variables

```css
[data-style="song-minimal"] {
  --paper: #F0EDE5;
  --ink: #2E2E2C;
  --ink-light: #8A8880;
  --ink-rgb: 46, 46, 44;
  --accent: #8FAC89;
  --accent-secondary: #B8A48A;
  --accent-light: #E5E0D5;
  --accent-rgb: 143, 172, 137;
  --rule: #CCC8BC;
  --rule-weight: 0.5px;
  --rule-accent-weight: 1px;
  --font-heading: 'Noto Serif SC', 'Songti SC', serif;
  --font-body: 'Noto Serif SC', 'Songti SC', serif;
  --font-label: 'Noto Sans SC', 'PingFang SC', sans-serif;
  --fs-h1: 2.4rem;
  --fs-h2: 1.6rem;
  --fs-h3: 1.15rem;
  --fs-body: 1.02rem;
  --fs-caption: 0.78rem;
  --gap-section: 4rem;
  --gap-paragraph: 1.3rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Inherently safe — muted, limited palette avoids problematic color pairs

## Anti-Slop

- Never use saturated colors — Song minimal exists in the muted zone; if a color looks "bright," it is wrong
- Never add decorative borders, shadows, or ornamental flourishes — every non-essential mark violates the principle
- Never crowd the layout — if there is no generous whitespace, the Song spirit is lost
- Never use display fonts, script fonts, or heavy black type — weight should be medium at most
- Never place images larger than text blocks — in literati hierarchy, text leads and images defer
