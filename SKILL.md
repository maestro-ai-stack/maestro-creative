# maestro-creative (创意大师)

> Unified creative toolkit — 9 formats, 54 art styles across 7 eras, one CLI. Generate handbooks, posters, slides, documents, brand assets, web landing pages, generative art, infographics, and motion graphics.

## Quick Reference

```bash
# Format commands
creative handbook init <dir> --use-case travel --theme editorial-classic
creative poster new <dir> --size A3 --theme vivid-pop
creative slides new <dir> --preset corporate
creative doc new <dir> --template quarterly
creative brand generate <dir>
creative web new <dir> --style art-deco --title "Launch"
creative generative new <dir> --algorithm flow-field --style impressionism
creative infographic new <dir> --layout vertical --style pop-art --size poster
creative motion template <dir> --type intro --style art-nouveau
creative motion from-slides --dist ./dist --output slides.mp4
creative motion from-poster --dist ./dist --output poster.mp4
creative motion gif --dist ./dist --output animation.gif

# Style commands
creative style list                    # List all styles
creative style list --era modern       # Filter by era
creative style list --tag minimal      # Filter by tag
creative style info impressionism      # Show style details + CSS vars
creative style search "light"          # Search by name/tag/era

# Shared commands (auto-detect format from cwd)
creative build [--serve]
creative qa [--profile magazine]
creative pdf [--output path] [--open]
creative improve
```

## 9 Formats

| Format | Output | Key Options |
|--------|--------|-------------|
| **handbook** | Multi-page A4, saddle stitch | --use-case, --theme, --chapters, --wireframe |
| **poster** | Single-page A3/A4/custom | --size, --theme, map subcommand |
| **slides** | Self-contained HTML presentations | --preset (12 style presets) |
| **doc** | XeLaTeX business documents | --template (quarterly, proposal, invoice) |
| **brand** | Logo variants (50+ sizes) | --generate |
| **web** | Vite landing pages | --style, --title, --title-zh |
| **generative** | p5.js sketches | --algorithm, --style, --title |
| **infographic** | D3.js data-viz posters | --style, --layout, --size |
| **motion** | MP4/GIF from templates | --type, --style, from-slides, from-poster, gif |

## Art Styles (7 Eras)

Styles live in `styles/{era}/{slug}.md` with YAML frontmatter and CSS variables.

| Era | Count | Styles |
|-----|-------|--------|
| **ancient** | 3 | egyptian, greek, roman |
| **medieval** | 4 | byzantine, gothic, islamic, romanesque |
| **renaissance** | 5 | baroque, early-renaissance, high-renaissance, mannerism, rococo |
| **modern** | 17 | art-deco, art-nouveau, arts-crafts, bauhaus, constructivism, cubism, dadaism, de-stijl, expressionism, fauvism, futurism, impressionism, international-style, neoclassicism, post-impressionism, romanticism, surrealism |
| **postmodern** | 8 | abstract-expressionism, deconstructivism, memphis, minimalism, op-art, pop-art, postmodernism, psychedelic |
| **eastern** | 7 | chinoiserie, dunhuang, gongbi, ink-wash, song-minimal, ukiyo-e, wabi-sabi |
| **digital** | 10 | brutalism-web, cyberpunk, flat-design, glassmorphism, glitch-art, material-design, neumorphism, skeuomorphism, vaporwave, y2k |

Each style definition includes:
- YAML frontmatter: name, slug, era, period, tags, formats
- Design DNA: 5 core principles
- Color palette: 7 CSS tokens (paper, ink, ink-light, accent, accent-secondary, accent-light, rule)
- Font stack: heading, body, label with Google Fonts import
- CSS variables block: complete `:root` / `[data-style]` override
- Anti-slop rules: what NOT to do

## Architecture

```
maestro-creative/
  cli/
    creative.js          # Unified CLI entry (9 formats + style commands)
    lib/args.js          # Arg parser + theme validation
    lib/server.js        # Dev server for QA
  core/
    style-loader.js      # Load/query/filter art styles from styles/
    theme-loader.js      # Legacy theme CSS extraction
    renderer.js          # Shared rendering pipeline
    wireframe.js         # Placeholder SVG generation
    qa.js                # QA checks
    schema-generator.js  # JSON schema from YAML
    template-extractor.js # Design token extraction
  formats/
    handbook/            # Eleventy + Puppeteer (5 use-cases, 6 themes, 7 primitives)
    poster/              # Single-page (A3/A4/custom, map-to-poster)
    slides/              # HTML presentations (12 presets)
    document/            # XeLaTeX business docs
    brand/               # Logo variant generation
    web/                 # Vite landing pages with art styles
    generative/          # p5.js sketches (6 algorithms)
    infographic/         # D3.js data-viz (3 layouts)
    motion/              # Video/GIF (from-slides, from-poster, gif, template)
  styles/
    ancient/             # 3 styles: egyptian, greek, roman
    medieval/            # 4 styles: byzantine, gothic, islamic, romanesque
    renaissance/         # 5 styles: baroque → rococo
    modern/              # 17 styles: neoclassicism → surrealism
    postmodern/          # 8 styles: abstract-expressionism → psychedelic
    eastern/             # 7 styles: chinoiserie → wabi-sabi
    digital/             # 10 styles: brutalism-web → y2k
  primitives/            # Reusable .njk + .css visual components
  themes/                # Legacy 6-theme CSS variable blocks
  generators/            # Python asset generators (map, illustration, diagram, brand)
  reference/             # Design knowledge (tokens, paper sizes, use-cases)
  knowledge/             # Design research and documentation
```

## Design System

**Themes** (legacy, handbook/poster): 6 themes — editorial-classic, science-clean, natural-luxe, vivid-pop, avant-garde, monochrome-minimal.

**Art Styles** (new formats): 54 styles across 7 eras. Each style provides complete CSS variables, font stacks, and design principles. Loaded via `core/style-loader.js`.

All tokens use CSS custom properties. CJK + Latin bilingual support. 8pt grid for print.

## Dependencies

- **Build**: Eleventy 3.x (handbook/poster), Vite 6.x (web)
- **Visualization**: p5.js (generative), D3.js v7 (infographic)
- **Export**: Puppeteer (screenshots), ffmpeg (video/GIF encoding)
- **Print**: pagedjs-cli (PDF)
