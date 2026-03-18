# Art Style System

maestro-creative ships 54 art styles across 7 historical eras.
Each style is a complete design system: colors, fonts, CSS variables, design DNA, anti-slop rules.

## Location

Styles live in `~/maestro/projects/maestro-creative/styles/{era}/{slug}.md`.
Loaded by `core/style-loader.js`.

## 7 Eras (54 styles)

| Era | Count | Examples |
|-----|-------|---------|
| ancient | 3 | egyptian, greek, roman |
| medieval | 4 | byzantine, gothic, islamic, romanesque |
| renaissance | 5 | baroque, rococo, mannerism |
| modern | 17 | art-deco, bauhaus, impressionism, surrealism |
| postmodern | 8 | pop-art, memphis, minimalism, psychedelic |
| digital | 10 | cyberpunk, vaporwave, glassmorphism, y2k |
| eastern | 7 | ink-wash (水墨), ukiyo-e (浮世绘), wabi-sabi (侘寂) |

## Style Definition Structure

Each `.md` file contains:
- **YAML frontmatter**: name, slug, era, period, tags, supported formats
- **Design DNA**: 5 core visual principles
- **Color palette**: 7 CSS tokens (paper, ink, ink-light, accent, accent-secondary, accent-light, rule)
- **Font stack**: heading, body, label with Google Fonts import URL
- **CSS variables block**: complete `:root` / `[data-style]` override
- **Anti-slop rules**: style-specific prohibitions

## CLI Commands

```bash
CLI=~/maestro/projects/maestro-creative/cli/creative.js
node $CLI style list                    # All 54 styles
node $CLI style list --era modern       # Filter by era
node $CLI style list --tag minimal      # Filter by tag (24 tags)
node $CLI style info art-deco           # Full details + CSS vars
node $CLI style search "light"          # Search by name/tag/era
```

## Using --style Flag

All new-generation formats accept `--style <slug>`:
```bash
node $CLI web new ./site --style art-deco
node $CLI generative new ./art --style ink-wash
node $CLI infographic new ./viz --style pop-art
node $CLI motion template ./intro --style art-nouveau
```

Handbook and poster use `--theme` (6 legacy themes) OR `--style` (54 art styles).

## 6 Legacy Themes (handbook/poster)

editorial-classic, science-clean, natural-luxe, vivid-pop, avant-garde, monochrome-minimal.
Loaded via `core/theme-loader.js`. Still supported; art styles are the newer system.
