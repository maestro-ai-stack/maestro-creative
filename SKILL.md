# maestro-creative (创意大师)

> Unified creative toolkit — 12 formats, 54 art styles across 7 eras, one CLI. Generate handbooks, posters, slides, documents, brand assets, web landing pages, generative art, infographics, motion graphics, Remotion video compositions, AI-powered SVG logos, and AI music (ACE-Step 1.5 on RTX 4090).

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
creative motion gif --dist ./dist --output animation.gif
creative video new <dir> --style art-nouveau --title "Brand"
creative video render BrandIntro --output intro.mp4
creative video gen-hero --prompt "misty forest" --model wan2.1 --loop
creative logo gen --prompt "forest path logo" --style art-nouveau
creative logo from-image --input photo.png --model vtracer
creative web new <dir> --preset scroll-story --style bauhaus
creative infographic new <dir> --layout scroll-story --style ink-wash
creative infographic chart treemap <dir> --style art-deco
creative slides new <dir> --engine slidev --style impressionism
creative slides export --format pdf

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

## 12 Formats

| Format | Output | Key Options |
|--------|--------|-------------|
| **handbook** | Multi-page A4, saddle stitch | --use-case, --theme, --chapters, --wireframe |
| **poster** | Single-page A3/A4/custom | --size, --theme, map subcommand |
| **slides** | HTML / Slidev / Motion Canvas | --preset, --engine (html\|slidev\|motion-canvas), export |
| **doc** | XeLaTeX business documents | --template (quarterly, proposal, invoice) |
| **brand** | Logo variants (50+ sizes) | --generate |
| **web** | Vite landing pages | --style, --preset (default\|scroll-story\|3d-hero\|editorial) |
| **generative** | p5.js sketches | --algorithm, --style, --title |
| **infographic** | D3.js data-viz | --layout (default\|scroll-story\|dashboard), chart subcommand |
| **motion** | MP4/GIF from screenshots | --type, --style, from-slides, from-poster, gif |
| **video** | Remotion compositions + AI gen | new, render, preview, gen-hero, gen-animate |
| **logo** | AI SVG generation | gen, from-image, refine (Chat2SVG/OmniSVG/StarVector) |
| **music** | AI music generation (48kHz stereo) | ACE-Step 1.5 on RTX 4090, instrumental + vocal |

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

## Design Theory Knowledge Base

8 deep-dive reference docs in `knowledge/theory/`. CLI: `creative theory list` / `creative theory <topic>`.

| Topic | Content |
|-------|---------|
| **composition** | Golden ratio, rule of thirds, dynamic symmetry, gestalt, visual weight, Ma (間) |
| **color-harmony** | Itten's 7 contrasts, OKLCH, Albers' relativity, synesthetic color-sound mapping |
| **music-design** | Rhythm→layout, tempo→animation (BPM tables), harmony→color, dynamics→weight |
| **motion-principles** | Disney's 12 adapted for UI, easing→emotion mapping, choreography patterns |
| **electronic-art** | Creative coding history (Molnár→Art Blocks), algorithmic aesthetics, shader art |
| **art-movements** | Cross-era influence chains, key manifestos, Eastern→Western, contemporary movements |
| **design-engineering** | Atomic design, W3C design tokens, CSS architecture, theming, component APIs |
| **typography-advanced** | Microtypography, optical corrections, variable fonts, CJK deep rules (避头尾, 标点挤压) |

## Integrations

| Tool | What | How |
|------|------|-----|
| Google Stitch | AI design canvas | MCP server + agent skills (.agents/skills/) |
| Remotion | React video | `creative video new/render` + @remotion/three |
| Stitch DESIGN.md | Design system export | `creative style export-design-md <slug>` |

See `reference/stitch-integration.md` for token mapping and bidirectional workflows.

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
  knowledge/
    principles/          # Practical design rules (color, typography, grid, print, rhythm)
    references/          # Magazine case studies, CSS techniques
    theory/              # 8 deep-dive theory docs (composition → typography)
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
