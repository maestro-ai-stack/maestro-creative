---
name: Chinoiserie
slug: chinoiserie
era: eastern
period: "1600–1800"
tags: [ornamental, blue-white, eastern-western, porcelain]
formats: [handbook, poster, slides, web]
tone: poetic
mood: reflective
---

# Chinoiserie — Europe's porcelain dream of the East

> Benchmark: Willow pattern transferware; Chinoiserie wallpaper at Brighton Pavilion; Delft blue pottery

## Design DNA

1. **Cobalt on white ground** — the defining palette is blue pigment on white porcelain surface; this ratio (roughly 30% blue, 70% white) governs all layout
2. **Imagined exoticism** — Chinoiserie is not China; it is Europe's fantasy of China — pagodas, willows, bridges, and cranes arranged for Western compositional logic
3. **Toile patterning** — scenic vignettes (figures, landscapes, botanicals) repeat across surfaces as decorative wallpaper, not narrative illustration
4. **Symmetrical framing with organic fill** — borders and frames are classically European (symmetrical, architectural), but interiors are filled with organic Eastern motifs
5. **Precious material accents** — gold, lacquer red, and jade green appear as luxurious punctuation against the dominant blue-white field

## Distinction

- vs Gongbi: gongbi is Chinese artists painting China with meticulous observation; Chinoiserie is European artists imagining China with decorative fantasy
- vs Rococo: both are ornamental and aristocratic, but Chinoiserie specifically borrows Eastern motifs (pagodas, bamboo, cranes) while Rococo uses Western shells, scrolls, and cupids

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | #F5F5F0 | Porcelain white — cool, clean ground |
| `--ink` | #1E2A3A | Deep navy — text on porcelain |
| `--ink-light` | #5B6B80 | Faded indigo — secondary text |
| `--accent` | #2856A3 | Cobalt blue — the signature porcelain blue |
| `--accent-secondary` | #C43E3E | Lacquer red — precious accent |
| `--accent-light` | #D4B44A | Gold — luxurious structural highlight |
| `--rule` | #A8B8CC | Pale blue-gray — porcelain shadow |

## Font Stack

| Token | Family | Weight | Use |
|-------|--------|--------|-----|
| `--font-heading` | Playfair Display | 700 | Headings — high-contrast serif befitting European aristocratic framing |
| `--font-body` | Libre Baskerville | 400 | Body text — classical English transitional serif |
| `--font-label` | Cormorant Garamond | 600 | Labels — elegant old-style for captions and notes |

Google Fonts import: `Playfair+Display:wght@700&family=Libre+Baskerville:wght@400;700&family=Cormorant+Garamond:wght@400;600`

## Decorative Rules

- Blue-and-white border frames using simplified floral or geometric bands — never solid color borders
- Willow/bamboo/crane motif vignettes as section-break ornaments — small, centered, single-color cobalt
- Gold accent lines (1.5px) framing major content areas — simulating gilt porcelain edges
- Toile-style repeating pattern backgrounds at very low opacity (3–5%) for full-bleed sections
- Pagoda silhouette or chinoiserie arch shape as header/footer decorative element

## CSS Variables

```css
[data-style="chinoiserie"] {
  --paper: #F5F5F0;
  --ink: #1E2A3A;
  --ink-light: #5B6B80;
  --ink-rgb: 30, 42, 58;
  --accent: #2856A3;
  --accent-secondary: #C43E3E;
  --accent-light: #D4B44A;
  --accent-rgb: 40, 86, 163;
  --rule: #A8B8CC;
  --rule-weight: 1px;
  --rule-accent-weight: 1.5px;
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body: 'Libre Baskerville', 'Times New Roman', serif;
  --font-label: 'Cormorant Garamond', 'Garamond', serif;
  --fs-h1: 2.8rem;
  --fs-h2: 1.8rem;
  --fs-h3: 1.25rem;
  --fs-body: 1.02rem;
  --fs-caption: 0.8rem;
  --gap-section: 3.5rem;
  --gap-paragraph: 1.2rem;
}
```

## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect `prefers-reduced-motion: reduce`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: Verify with deuteranopia simulation — palette uses both red and green tones

## Anti-Slop

- Never use Chinese typefaces for body text — Chinoiserie is a European style; Latin serifs are correct
- Never use authentic Chinese motifs accurately — the style is deliberately fantastical and Western-interpreted
- Never omit blue-white dominance — if cobalt blue is not the primary visual tone, the identity is lost
- Never use flat modern design elements — Chinoiserie demands ornamental richness and decorative patterning
- Never mix Chinoiserie with Japanese or other specific Asian motifs — maintain the generic "imagined East" vocabulary
