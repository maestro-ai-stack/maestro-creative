# Style Tags Reference

Complete tag taxonomy for the maestro-creative style encyclopedia.

## Tags

| Tag | Description | Count | Example Styles |
|-----|------------|-------|----------------|
| geometric | Strong geometric shapes, grids, and mathematical precision | 13 | egyptian, islamic, art-deco, bauhaus, de-stijl, bento-grid |
| ornamental | Rich decorative detail and embellishment | 10 | byzantine, gothic, art-nouveau, gongbi, dunhuang, chinoiserie |
| minimal | Reduction to essentials, negative space | 7 | minimalism, flat-design, ink-wash, song-minimal, wabi-sabi |
| monochrome | Single-color or grayscale palette dominance | 5 | ink-wash, brutalism, neo-brutalism, minimalism |
| organic | Natural curves, biological forms, flowing lines | 5 | art-nouveau, ink-wash, wabi-sabi, psychedelic, surrealism |
| flat | No depth, shadow, or gradient — pure 2D planes | 6 | ukiyo-e, flat-design, de-stijl, pop-art, memphis |
| serif | Serif typography as defining characteristic | 5 | neoclassicism, romanticism, early-renaissance, chinoiserie |
| sans-serif | Sans-serif typography as defining characteristic | 6 | bauhaus, international-style, flat-design, material-design |
| brush | Visible brush strokes or calligraphic mark-making | 4 | ink-wash, expressionism, abstract-expressionism, gongbi |
| symmetrical | Bilateral or radial symmetry as structural principle | 7 | egyptian, greek, roman, byzantine, islamic, art-deco |
| asymmetrical | Deliberate imbalance and dynamic tension | 6 | ink-wash, wabi-sabi, deconstructivism, grunge, cubism |
| layered | Multiple overlapping planes and transparency | 6 | gongbi, glassmorphism, vaporwave, cubism, surrealism |
| aged | Patina, weathering, and visible passage of time | 5 | wabi-sabi, dunhuang, grunge, brutalism, romanesque |
| religious | Sacred or devotional visual language | 5 | byzantine, gothic, islamic, dunhuang, romanesque |
| precise | Exacting detail and technical control | 6 | gongbi, art-deco, bauhaus, de-stijl, op-art, material-design |
| expressive | Emotional intensity and gestural energy | 5 | expressionism, abstract-expressionism, grunge, psychedelic |
| retro | Nostalgic reference to past aesthetics | 5 | retro-futurism, vaporwave, synthwave, y2k, skeuomorphism |
| neon | Bright electric colors, glow effects | 5 | cyberpunk, synthwave, vaporwave, y2k, psychedelic |
| japanese | Japanese aesthetic traditions | 2 | ukiyo-e, wabi-sabi |
| zen | Meditative calm and spiritual emptiness | 4 | ink-wash, song-minimal, wabi-sabi, minimalism |
| porcelain | Ceramic surface qualities and blue-white palette | 2 | chinoiserie, song-minimal |
| woodblock | Block-print aesthetic with flat color and bold outline | 2 | ukiyo-e, expressionism |
| fresco | Wall painting aesthetic with mineral pigments | 3 | dunhuang, romanesque, early-renaissance |
| silk | Textile-ground warmth and layered pigment | 2 | gongbi, byzantine |

## Era Summary

| Era | Period | Count | Styles |
|-----|--------|-------|--------|
| Ancient | 3000 BCE – 476 CE | 3 | egyptian, greek, roman |
| Medieval | 330 – 1500 | 4 | byzantine, gothic, islamic, romanesque |
| Renaissance | 1400 – 1600 | 5 | early-renaissance, high-renaissance, northern-renaissance, venetian, mannerism |
| Modern | 1750 – 1970 | 17 | neoclassicism, romanticism, impressionism, post-impressionism, art-nouveau, art-deco, bauhaus, constructivism, de-stijl, cubism, futurism, expressionism, surrealism, minimalism, pop-art, op-art, international-style |
| Postmodern | 1960 – present | 8 | abstract-expressionism, memphis, deconstructivism, grunge, psychedelic, retro-futurism, vaporwave, brutalism |
| Digital | 1990 – present | 10 | skeuomorphism, flat-design, material-design, neumorphism, glassmorphism, cyberpunk, synthwave, y2k, neo-brutalism, bento-grid |
| Eastern | 400 – present | 7 | ink-wash, gongbi, ukiyo-e, dunhuang, song-minimal, wabi-sabi, chinoiserie |

**Total: 54 styles across 7 eras with 24 tags**

## Usage

```bash
# Filter by tag
creative style list --tag minimal

# Filter by era
creative style list --era modern

# Combine filters
creative style list --era eastern --tag minimal

# Show style info
creative style info art-deco

# Apply style to format
creative poster new ./p --style art-deco
creative slides new ./s --style bauhaus
creative handbook new ./h --style ink-wash
creative web new ./w --style wabi-sabi
```

## Tag Co-occurrence Patterns

Useful for finding stylistically compatible pairings:

- **minimal + zen**: ink-wash, song-minimal, wabi-sabi, minimalism — for contemplative, quiet designs
- **geometric + precise**: art-deco, bauhaus, de-stijl, op-art — for structured, controlled designs
- **ornamental + religious**: byzantine, gothic, islamic, dunhuang — for rich sacred aesthetics
- **flat + sans-serif**: flat-design, material-design, constructivism — for clean digital interfaces
- **aged + organic**: wabi-sabi, grunge — for raw, time-worn textures
- **neon + retro**: synthwave, vaporwave, y2k, cyberpunk — for nostalgic-futuristic vibes
