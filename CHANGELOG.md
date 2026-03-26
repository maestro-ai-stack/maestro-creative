# Changelog

All notable changes to maestro-creative are documented here.

## [0.2.0] — 2026-03-26

### Added
- **email** format: newsletter, announcement, transactional, invite templates with inline CSS and Outlook/Gmail compatibility
- **shader-hero** web preset: Three.js Fresnel + noise displacement sphere with Lenis smooth scroll, GSAP ScrollTrigger, custom cursor, preloader choreography
- **Generative art**: 6 real working p5.js templates (flow-field, particle-system, voronoi, cellular-automata, fractal, wave)
- **Logo generation**: Programmatic SVG logo variants (lettermark, wordmark, monogram, icon, minimal, stamp) from text input
- Advanced animation reference: `reference/advanced-animation.md` with 10 copy-paste code patterns
- 12 new gotchas for web-landing skill (video, frame sequence, shaders, variable fonts)

### Changed
- **Runtime switched from tsx to Bun** — eliminates broken tsup build, runs TypeScript natively
- All 10 SKILL.md files updated: CLI references changed from `node ./cli/creative.js` to `bun cli/creative.ts`
- `package.json` bin entry now points directly to `cli/creative.ts` (Bun shebang)
- slides scaffolds: added `keyboard_nav.js` (was only `.ts`, causing ENOENT error)

### Fixed
- `creative slides new` crash: missing `keyboard_nav.js` scaffold file (ENOENT error)
- Build system: replaced broken `tsup` build with `tsc --noEmit` typecheck + Bun direct execution

## [0.1.0] — 2026-03-15

### Added
- Initial release: 12 format modules (handbook, poster, slides, document, motion, infographic, web, video, generative, logo, brand, brand-suite)
- 54 art styles across 7 eras (ancient → digital)
- Core modules: style-loader, brand-tokens, knowledge-engine, qa, schema-generator
- Design knowledge base: 15+ theory docs (color, typography, composition, motion, anti-slop)
- 6 legacy themes for print formats
- Smoke test suite (9 tests)
- VLM + heuristic evaluation framework with 12 format scenarios
