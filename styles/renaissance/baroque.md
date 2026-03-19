---
name: Baroque
slug: baroque
era: renaissance
period: "1600–1750"
tags: [ornamental, dramatic, rich, dark, chiaroscuro]
formats: [handbook, poster, slides, web]
tone: edgy
mood: energetic
---

# Baroque — Drama, darkness, and the theatrical power of light against shadow

> Benchmark: Caravaggio's Calling of St Matthew (chiaroscuro); Bernini's Ecstasy of St Teresa; Rubens' ceiling paintings

## Design DNA

1. Chiaroscuro dominance — deep dark grounds with concentrated pools of light; high contrast is structural
2. Theatrical drama — every spread is a stage; elements enter from the wings, gestures are grand
3. Diagonal energy — compositions cut along powerful diagonals, never resting in static horizontals
4. Material opulence — surfaces suggest velvet, gold leaf, and dark polished wood
5. Emotional intensity — design provokes awe and immersion, not detached contemplation

## Distinction

- vs High Renaissance: Baroque shatters Renaissance calm with theatrical motion and extreme contrast
- vs Rococo: Baroque is heavy, dark, and monumental; Rococo lightens to pastel frivolity

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #1A1614 | Deep umber-black — Caravaggio's darkness |
| `--ink` | #F0E8D8 | Warm candlelight white |
| `--ink-light` | #B8A890 | Golden haze for secondary text |
| `--accent` | #C8A84E | Burnished gold — altar gilding, frame ornament |
| `--accent-secondary` | #8B1A2B | Deep crimson — velvet, blood, passion |
| `--accent-light` | #3A3028 | Dark warm brown — lighter shadow zone |
| `--rule` | #6B5A3E | Dark bronze — carved frame molding |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Playfair Display | 900 | Titles — maximum weight, theatrical impact |
| `--font-body` | Spectral | 400 | Body — high-contrast serif legible on dark ground |
| `--font-label` | Cormorant SC | 600 | Labels — elegant small caps, gilded inscription |

Google Fonts import: `Playfair+Display:wght@700;900&family=Spectral:wght@400;600&family=Cormorant+SC:wght@600`

## Decorative Rules

- Vignette effect on images: radial gradient overlay darkening edges, illuminating center
- Diagonal composition: hero images and feature panels placed along 30-45 degree implied diagonals
- Heavy ornamental frames (4-6px double borders in gold) around featured content blocks
- Drop shadow depth: 0 4px 20px rgba(0,0,0,0.6) — elements emerge from genuine darkness
- Gold foil texture effect on accent text: subtle gold gradient on heading color (background-clip: text)

## CSS Variables

```css
[data-style="baroque"] {
  /* Paper & Ink */
  --paper: #1A1614;
  --ink: #F0E8D8;
  --ink-light: #B8A890;
  --ink-rgb: 240, 232, 216;

  /* Accent */
  --accent: #C8A84E;
  --accent-secondary: #8B1A2B;
  --accent-light: #3A3028;
  --accent-rgb: 200, 168, 78;

  /* Rules */
  --rule: #6B5A3E;
  --rule-weight: 2px;
  --rule-accent-weight: 4px;

  /* Fonts */
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Spectral', serif;
  --font-label: 'Cormorant SC', serif;

  /* Size Scale */
  --fs-h1: 3.0rem;
  --fs-h2: 1.85rem;
  --fs-h3: 1.25rem;
  --fs-body: 1.05rem;
  --fs-caption: 0.78rem;

  /* Spacing */
  --gap-section: 3.4rem;
  --gap-paragraph: 1.15rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Mostly safe — red accent is used against neutral backgrounds, not alongside green

## Anti-Slop

- Never use flat, even lighting — chiaroscuro demands extreme light-dark contrast on every spread
- Never use white or light backgrounds — the Baroque ground is deep darkness, not daylight
- Never center-align everything statically — diagonal thrust and asymmetric drama are essential
- Never use thin, weightless typography — Baroque fonts are bold, heavy, and physically present
- Never add pastel colors — the palette is rich, deep, saturated, and gold-punctuated
