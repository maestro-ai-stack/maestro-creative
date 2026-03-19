# Presentation Frameworks — Reference

> Comparison of code-driven slide frameworks. Updated 2026-03.

---

## 1. Framework Comparison

| Framework | Stars | Stack | Input Format | Animations | Best For |
|-----------|-------|-------|-------------|------------|----------|
| **Slidev** | 44k+ | Vue + Vite | Markdown + Vue | Built-in + Motion | Developer talks, best DX |
| **reveal.js** | 68k+ | Vanilla JS | HTML/Markdown | CSS + plugins | Most mature, broadest ecosystem |
| **Motion Canvas** | 16k+ | TypeScript + Canvas | Code (imperative) | Programmatic (frame-level) | Technical animations, math explainers |
| **Marp** | 7k+ | Markdown-it | Pure Markdown | CSS only | Simplest, purest MD experience |
| **Spectacle** | 10k+ | React | JSX/MDX | React Spring | React teams, interactive slides |
| **Manim** | 68k+ | Python | Code (imperative) | Programmatic (scene-level) | Math/physics animations (3Blue1Brown) |

---

## 2. When to Use Which

| Scenario | Pick | Why |
|----------|------|-----|
| Developer conference talk | **Slidev** | Code highlighting, live coding, Vue components, fast iteration |
| Academic presentation | **Marp** | LaTeX math support, PDF export, minimal setup |
| Animated math explainer | **Manim** | Purpose-built for mathematical animations |
| Programmatic video tutorial | **Motion Canvas** | Frame-level control, export to MP4 |
| Interactive product demo | **Spectacle** | React components in slides, live data |
| Legacy/team project | **reveal.js** | Most plugins, most docs, everyone knows it |
| Quick internal slides | **Marp** | Write Markdown, get PDF. Zero config |

---

## 3. Slidev Deep Dive

### Setup

```bash
npm init slidev@latest   # interactive scaffold
# or
npx slidev slides.md     # run from existing file
```

Key features: `{lines}` code highlighting, `<Monaco>` live coding, `<v-click>` progressive reveal, LaTeX via KaTeX, press `P` for presenter mode, `D` for drawing. Export: `npx slidev export` (PDF), `--with-clicks` for per-click pages.

---

## 4. Motion Canvas

Generator-based animation: `function*` scenes, `yield*` for sequential motion. `createRef<Circle>()` + property tweening (`circle().opacity(1, 0.5)`). Renders to Canvas, exports MP4/WebM.

---

## 5. Marp

Frontmatter: `marp: true`, `paginate: true`, `math: katex`. Export: `npx @marp-team/marp-cli slides.md -o slides.pdf` (also `.pptx`, `.html`).

---

## 6. reveal.js

Nested `<section>` tags for slides. Vertical slides = nested sections. Markdown mode: `<section data-markdown="slides.md">`. Plugins loaded in order: Markdown, Highlight, Math, Notes.

---

## 7. Export Capabilities

| Framework | PDF | PPTX | MP4/WebM | HTML (standalone) | PNG per slide |
|-----------|-----|------|----------|-------------------|---------------|
| Slidev | Yes | No | No | Yes (SPA) | Yes |
| reveal.js | Yes (plugin) | No | No | Yes | Yes (plugin) |
| Motion Canvas | No | No | **Yes** (native) | No | Yes |
| Marp | **Yes** (native) | **Yes** | No | Yes | Yes |
| Spectacle | Yes (print) | No | No | Yes | No |
| Manim | No | No | **Yes** (native) | No | Yes |

---

## 8. Theme Integration

- **Slidev**: `npm init slidev-theme` — npm package with `layouts/`, `components/`, `styles/` dirs.
- **reveal.js**: SCSS variables (`$mainFont`, `$backgroundColor`, etc.) + `@import "../template/theme"`.
- **Marp**: CSS file with `/* @theme name */` comment, register via `--theme file.css`.

---

## 9. Manim

`pip install manim`. Use community edition (`manim`), not 3b1b original (`manimgl`). Dev: `manim -pql scene.py Class` (preview, low quality). Final: `manim -qh` (high quality MP4).

---

## 10. Gotchas

| Trap | Fix |
|------|-----|
| Slidev PDF missing animations | Use `--with-clicks` flag to generate one page per click state |
| reveal.js Markdown indentation | Use `data-separator="---"` and avoid tabs in MD content |
| Motion Canvas no text wrapping | Use `<Txt>` component with explicit `width` for wrapping |
| Marp image sizing | Use `![w:500](img.png)` syntax, not HTML img tags |
| Spectacle bundle too large | Tree-shake: import only needed components |
| Manim render slow | Use `-pql` (preview quality low) during development |
| CJK fonts in Slidev | Add `@import url()` in `style.css`, set font in `windicss` config |
| CJK fonts in Marp | Declare in theme CSS, ensure font is installed on build machine |
| reveal.js plugin conflicts | Load plugins in order: Markdown → Highlight → Math → Notes |
| Motion Canvas no slides | Not a slide tool — it is a video tool. Use for animated segments, embed in slides |
