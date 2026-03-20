# Color Science -- Palettes from Real Artifacts

Corrected color values sourced from actual pigments, glass, tilework, and prints.
Each palette: hex values, mineral/material source, and usage context.

## Table of Contents

- [Egyptian (Mineral Pigments)](#egyptian)
- [Gothic (Stained Glass + Manuscripts)](#gothic)
- [Islamic (Alhambra Tilework)](#islamic)
- [Renaissance (Florentine Pigments)](#renaissance)
- [Art Nouveau (Tiffany Glass + Mucha)](#art-nouveau)
- [Art Deco (NY vs Miami Dialects)](#art-deco)
- [Song Dynasty (Ru Ware vs Longquan)](#song-dynasty)
- [Ukiyo-e (Woodblock Printing Inks)](#ukiyo-e)

---

## Egyptian

Source: Tomb of Nebamun, Tomb of Nefertari. Mineral pigments on limestone/papyrus.

| Swatch | Name | Hex | Mineral Source | Usage |
|--------|------|-----|----------------|-------|
| | Egyptian Blue | `#1E3F66` | Cuprorivaite (calcium copper silicate) | Sky, water, Amun's skin |
| | Malachite Green | `#2D6A4F` | Copper carbonate | Vegetation, papyrus, fertility |
| | Red Ochre | `#B5451B` | Hematite | Male skin, desert, sun disk |
| | Yellow Ochre | `#D4A843` | Goethite/limonite | Female skin, sand, gold substitute |
| | Carbon Black | `#1A1A1A` | Charcoal/soot | Outlines, hair, hieroglyphs |
| | Gypsum White | `#F0E6D3` | Calcium sulfate | Background, clothing |
| | Orpiment Yellow | `#E8B830` | Arsenic sulfide | Precious objects, divine |

**Anti-slop**: Gold is RARE in actual tomb paintings. Most "gold" is yellow ochre. The palette is balanced -- blue-green appears as often as ochre.

---

## Gothic

Source: Chartres Cathedral glass, Sainte-Chapelle, Book of Hours manuscripts.

| Swatch | Name | Hex | Source | Usage |
|--------|------|-----|--------|-------|
| | Chartres Blue | `#1B3A6B` | Cobalt in glass / Lapis lazuli in paint | Backgrounds, Virgin's mantle |
| | Ruby Red | `#8B1A1A` | Copper/gold in glass / Vermilion | Christ's robes, fire, borders |
| | Burnished Gold | `#C5973E` | Gold leaf on gesso | Initials, halos, divine light |
| | Verdigris Green | `#3A6B4A` | Copper acetate | Foliage, inhabited initials |
| | Tyrian Purple | `#5C2A5E` | Folium or murex | Royalty, book bindings |
| | Parchment | `#F0E5D0` | Prepared calfskin | Ground/background |
| | Lamp Black | `#1C1C1C` | Carbon soot | Text, outlines |

**Anti-slop**: Gothic is about LIGHT, not darkness. The dark stone walls exist to dissolve into luminous color. Gold leaf has depth and directional reflectance -- flat gold hex is wrong.

### Gold Shimmer CSS

```css
.illuminated-gold {
  background: linear-gradient(135deg,
    #8B6914 0%, #C5973E 25%, #E8C55A 45%,
    #C5973E 55%, #8B6914 75%, #A07828 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

---

## Islamic

Source: Alhambra (Nasrid Palace), Samarkand tilework, Fez zellij.

| Swatch | Name | Hex | Source | Role |
|--------|------|-----|--------|------|
| | Tin White | `#F2EDE3` | Tin oxide glaze | Ground, negative space |
| | Cobalt Blue | `#1B4D89` | Cobalt oxide | Primary star outlines |
| | Turquoise | `#2D8E8E` | Copper oxide on alkaline glaze | Secondary fills, water |
| | Alhambra Green | `#3A7A4E` | Copper-lead glaze | Arabesques, Quranic text bg |
| | Amber/Honey | `#B8862B` | Iron-manganese | Muqarnas, stucco accents |
| | Manganese Black | `#2A2420` | Manganese dioxide | Outlines, calligraphy |
| | Zellij Red | `#9B3A2A` | Iron oxide | Moroccan tilework (less Nasrid) |

**Anti-slop**: Maximum 5-6 colors in authentic zellij. Color marks symmetry roles in the pattern: primary star, secondary star, fill. Too many colors = not authentic.

---

## Renaissance

Source: Florentine workshop pigments. Botticelli, Leonardo, Raphael.

| Swatch | Name | Hex | Pigment | Usage |
|--------|------|-----|---------|-------|
| | Lead White | `#F0EAE0` | Basic lead carbonate | Flesh highlights, sky |
| | Terre Verte | `#6B7F5E` | Green earth (celadonite) | Flesh underpainting, landscape |
| | Azurite Blue | `#3B6B8C` | Basic copper carbonate | Sky, robes (cheaper) |
| | Ultramarine | `#2B4570` | Lapis lazuli | Virgin's mantle (expensive) |
| | Vermilion Red | `#B03A2E` | Mercuric sulfide | Warm flesh, drapery |
| | Yellow Ochre | `#C4A556` | Hydrated iron oxide | Flesh midtones, stone |
| | Burnt Umber | `#6B4226` | Calcined iron oxide | Deep shadows, hair |
| | Raw Sienna | `#A67B4B` | Hydrated iron oxide | Warm midtones |
| | Red Lake | `#8C3044` | Kermes on alumina | Glazes, fabrics |
| | Bone Black | `#2A2824` | Charred bone | Darkest darks |

**Anti-slop**: The palette is WARM and MUTED. If it looks like a superhero movie, it is wrong. Sfumato is graduated transparency, not blur.

---

## Art Nouveau

Source: Mucha posters, Tiffany glass, Horta/Guimard metalwork.

| Swatch | Name | Hex | Reference | Usage |
|--------|------|-----|-----------|-------|
| | Sage Green | `#8FA682` | Tiffany opalescent glass | Botanical, backgrounds |
| | Dusty Rose | `#C4868B` | Mucha flesh/flowers | Floral, textile accents |
| | Amber/Honey | `#C89640` | Tiffany warm glass, Horta brass | Metal fixtures, warm accents |
| | Lilac | `#9B8DB7` | Mucha secondary palette | Atmospheric backgrounds |
| | Deep Teal | `#2A6B5E` | Tiffany dragonfly lamps | Saturated accent, leaves |
| | Cream | `#F5ECD7` | Poster ground | Paper/background |
| | Rich Brown | `#4A3728` | Outline/contour | Outlines (NOT black) |
| | Copper | `#A0522D` | Guimard metalwork | Structural accents |

**Anti-slop**: Outlines are warm brown `#4A3728`, NEVER pure black. Colors are opalescent and muted, with occasional deep accents. Primary-color Art Nouveau does not exist.

---

## Art Deco

Two distinct dialects that must not be mixed.

### New York Deco (1928-1932)

Chrysler Building, Waldorf-Astoria, Radio City. Vertical, dark, metallic.

| Swatch | Name | Hex | Reference | Usage |
|--------|------|-----|-----------|-------|
| | Chrome Silver | `#C0C0C0` | Chrysler cladding | Metal accents, type |
| | Onyx Black | `#0F0F0F` | Lacquered surfaces | Backgrounds |
| | Emerald | `#1B6B4A` | Waldorf-Astoria lobby | Luxury accent |
| | Champagne Gold | `#C9A84C` | Elevator doors, railings | Primary accent |
| | Deep Burgundy | `#5C1A2A` | Theater interiors | Rich accent |
| | Ivory | `#F5F0E1` | Marble, porcelain | Contrast surface |

### Miami Beach Deco (1935-1945)

Colony Hotel, Ocean Drive. Horizontal, pastel, tropical (Streamline Moderne).

| Swatch | Name | Hex | Reference | Usage |
|--------|------|-----|-----------|-------|
| | Seafoam | `#7EC8B8` | Colony Hotel facade | Primary wall |
| | Flamingo Pink | `#E8838E` | McAlpin Hotel | Accent, neon |
| | Cream | `#F5EFE0` | Stucco base | Ground |
| | Turquoise | `#3AAFA9` | Ocean motifs | Water references |
| | Peach | `#E8B890` | Sunset tones | Warm accent |
| | White | `#FFFFFF` | Eyebrow ledges | Trim, structure |

**Anti-slop**: NEVER mix the two dialects. Futura is NOT Deco (it is Bauhaus). NY Deco needs gold-on-black contrast to read as luxury.

---

## Song Dynasty

Source: Ru ware (Ruzhou kilns), Longquan celadon, Song ink painting.

| Swatch | Name | Hex | Source | Usage |
|--------|------|-----|--------|-------|
| | Ru Ware Glaze | `#7B8F8A` | Ru kiln celadon (sky-after-rain) | Primary surface, NOT green |
| | Longquan Celadon | `#6B8E6B` | Longquan kiln (greener variant) | Secondary surface |
| | Ink Black | `#1A1815` | Pine soot ink | Calligraphy, outlines |
| | Rice Paper | `#F5F0E5` | Xuan paper (bark+rice straw) | Ground |
| | Cinnabar Seal | `#C23B22` | Vermilion paste | Seal stamps only |
| | Tea Brown | `#8B7355` | Jian ware tenmoku | Accent, tea culture |
| | Mountain Mist | `#C5C0B8` | Distant mountain washes | Background atmospheric |

**Anti-slop**: Ru ware celadon is GREY-BLUE `#7B8F8A`, NOT the saturated green most people imagine. The aesthetic is about restraint, subtle tonal shifts, and material surface quality. "Celadon green" is Longquan, not Ru.

---

## Ukiyo-e

Source: Hokusai, Hiroshige woodblock prints. Specific printing inks.

| Swatch | Name | Hex | Ink Source | Usage |
|--------|------|-----|-----------|-------|
| | Prussian Blue | `#1B3A5C` | Berlin blue (ferric ferrocyanide) | Sky, water, outlines |
| | Indigo | `#2B4570` | Ai (plant indigo) | Deep water, night sky |
| | Beni Red | `#C23B40` | Safflower (benibana) | Figures, accents, kimono |
| | Yellow Ochre | `#C4A556` | Mineral earth pigment | Landscape, architecture |
| | Buff/Paper | `#E8DCC8` | Mulberry paper (washi) | Ground |
| | Sumi Black | `#1A1815` | Pine soot + hide glue | Key block outlines |
| | Mica Grey | `#B0A898` | Ground mica (kirazuri) | Luxurious shimmer bg |

**Anti-slop**: NO gradients, NO shadows, everything FLAT. Ukiyo-e uses flat color areas bounded by black key-block outlines. Color variation happens through layered printing (bokashi) but reads as flat zones, not smooth gradients. The "Great Wave" blue is Prussian Blue `#1B3A5C`, not cyan.

### Hokusai Wave Blue CSS

```css
:root {
  --ukiyo-prussian: #1B3A5C;
  --ukiyo-indigo: #2B4570;
  --ukiyo-beni: #C23B40;
  --ukiyo-ochre: #C4A556;
  --ukiyo-paper: #E8DCC8;
  --ukiyo-sumi: #1A1815;
}
```
