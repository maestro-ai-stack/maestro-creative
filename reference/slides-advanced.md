# Advanced Slide Deck Techniques

Practical reference for cinematic, code-driven presentations. Covers framework selection,
animation, 3D backgrounds, data visualization, typography, dark mode, and scroll-driven narratives.

---

## 1. Framework Comparison

| Feature | Slidev | reveal.js | Marp | Motion Canvas | impress.js |
|---|---|---|---|---|---|
| Language | Markdown + Vue | HTML/Markdown | Markdown | TypeScript | HTML/CSS |
| Build tool | Vite (HMR) | Gulp/manual | CLI | Vite | None |
| Interactivity | Vue components, Monaco live-code | Plugins, iframes | Static only | Programmatic animation | CSS 3D transforms |
| Code highlighting | Shiki + Magic Move + TwoSlash | highlight.js / Prism | Prism | Code-as-animation | Manual |
| Export | PDF, PPTX, PNG, SPA | PDF, HTML | PDF, PPTX, HTML | MP4 video | HTML |
| Styling | UnoCSS (atomic) | CSS themes | CSS themes | Canvas API | CSS 3D |
| Learning curve | Low (if you know Vue) | Low | Very low | Medium-high | Medium |
| Best for | Dev talks, live coding | General web slides | Quick Markdown decks | Explainer videos | Spatial/3D navigation |

### Slidev highlights

```md
<!-- slide.md -->
---
theme: seriph
transition: slide-left
---

# Title

<v-click>

Appears on click

</v-click>

```

- Vue components inline: `<Counter :start="0" />`
- Monaco editor: live-code with autocompletion during presentation
- Magic Move: animated code diffs between slides (Shiki-powered)
- Export: `slidev export --format pdf`

### reveal.js highlights

```html
<section data-transition="zoom" data-background-video="bg.mp4"
         data-background-video-loop data-background-video-muted>
  <h1 class="r-fit-text">Cinematic</h1>
</section>
```

- Plugin ecosystem: highlight, math, notes, search, zoom
- Fragments: `.fragment.fade-up`, `.fragment.highlight-red`
- Speaker view: `?showNotes=true`
- Multiplexing: sync slides across devices

### Motion Canvas highlights

```typescript
import { makeScene2D, Circle, Txt } from '@motion-canvas/2d';
import { createRef, waitFor } from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const circle = createRef<Circle>();
  view.add(<Circle ref={circle} size={100} fill="#e13238" />);
  yield* circle().size(300, 1);   // animate size over 1s
  yield* waitFor(0.5);
  yield* circle().opacity(0, 0.5);
});
```

- Generator-based animation timeline (yield* for sequencing)
- Exports to MP4 — embed in any framework
- Best for: algorithm visualizations, data flow diagrams

---

## 2. Cinematic Transitions with GSAP

### SplitText entrance

```javascript
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
gsap.registerPlugin(SplitText);

const split = new SplitText('.slide-title', { type: 'chars,words' });

gsap.from(split.chars, {
  y: 80,
  opacity: 0,
  rotationX: -90,
  stagger: 0.04,
  duration: 0.8,
  ease: 'power3.out',
});
```

### Slide crossfade with clip-path

```javascript
// Outgoing slide wipes away via clip-path
gsap.to('.slide-out', {
  clipPath: 'inset(0 100% 0 0)',
  duration: 1.2,
  ease: 'power2.inOut',
});
gsap.from('.slide-in', {
  clipPath: 'inset(0 0 0 100%)',
  duration: 1.2,
  ease: 'power2.inOut',
});
```

### MorphSVG between slides

```javascript
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
gsap.registerPlugin(MorphSVGPlugin);

// Morph a circle into a map outline
gsap.to('#circle', {
  morphSVG: '#map-path',
  duration: 1.5,
  ease: 'power2.inOut',
});
```

### Cylinder text rotation (3D letter spin)

```javascript
gsap.to('.letter', {
  rotationY: 360,
  transformOrigin: 'center center -100px',  // depth creates cylinder
  stagger: 0.1,
  ease: 'power2.inOut',
});
```

### Stagger patterns

```javascript
// Grid stagger (for card/grid reveals)
gsap.from('.card', {
  scale: 0,
  opacity: 0,
  stagger: { grid: [4, 3], from: 'center', amount: 0.8 },
  ease: 'back.out(1.7)',
});
```

### Custom easing

Use the [GreenSock Ease Visualizer](https://gsap.com/docs/v3/Eases/) to design curves,
then paste SVG path as `CustomEase.create("myEase", "M0,0 C0.2,1 0.4,1 1,1")`.

---

## 3. Apple Keynote Design Techniques

Reverse-engineered from Apple Events 2019-2025:

### Visual rules

| Principle | Implementation |
|---|---|
| One idea per slide | Max 6 words on text slides; product name repeated across slides |
| Full-bleed imagery | Edge-to-edge photos, no borders, no drop shadows |
| SF Pro + scale contrast | Title: 120px+ bold; subtitle: 28px regular; ratio >= 3:1 |
| Dark gradient backgrounds | Not flat black — subtle radial gradient `#000 → #1a1a2e` |
| Product isolation | Subject on solid/gradient bg, no clutter, generous whitespace |
| Color accent = one per section | Each product line gets one accent color (iPhone = blue, Mac = space gray) |
| Cinematic pacing | 3-5 seconds per slide in fast sections; 15-20s for hero shots |

### CSS implementation

```css
.apple-slide {
  background: radial-gradient(ellipse at 50% 120%, #1a1a2e 0%, #000 70%);
  color: #f5f5f7;
  font-family: -apple-system, 'SF Pro Display', sans-serif;
  display: grid;
  place-items: center;
  min-height: 100vh;
}

.apple-slide h1 {
  font-size: clamp(4rem, 10vw, 8rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  background: linear-gradient(180deg, #fff 0%, #a1a1a6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.apple-slide .stat {
  font-size: clamp(6rem, 15vw, 12rem);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}
```

### Storytelling structure

1. **Hook** — bold claim or surprising stat (one slide, big type)
2. **Problem** — relatable pain point with emotive imagery
3. **Reveal** — product appears with dramatic animation
4. **Proof** — specs/benchmarks, animated counters
5. **Emotional close** — lifestyle imagery, aspirational framing
6. **Repeat** — name/tagline reinforcement across every section break

---

## 4. WebGL / Three.js Backgrounds

### reveal.js + Three.js integration

```html
<!-- In reveal.js slide -->
<section>
  <canvas id="bg-canvas" style="position:fixed;inset:0;z-index:-1;"></canvas>
  <h1>Title over 3D</h1>
</section>

<script type="module">
import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, innerWidth/innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
  canvas: document.getElementById('bg-canvas'),
  alpha: true,    // transparent background
  antialias: true,
});
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

// Particle field
const count = 5000;
const positions = new Float32Array(count * 3);
for (let i = 0; i < count * 3; i++) positions[i] = (Math.random() - 0.5) * 20;

const geometry = new THREE.BufferGeometry();
geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const material = new THREE.PointsMaterial({ size: 0.02, color: 0x6366f1 });
const particles = new THREE.Points(geometry, material);
scene.add(particles);
camera.position.z = 5;

function animate() {
  requestAnimationFrame(animate);
  particles.rotation.y += 0.0005;
  particles.rotation.x += 0.0002;
  renderer.render(scene, camera);
}
animate();

// Sync camera to slide index
Reveal.on('slidechanged', (e) => {
  gsap.to(camera.position, { z: 5 - e.indexh * 0.5, duration: 1.5 });
});
</script>
```

### Shader background (gradient noise)

```glsl
// fragment shader — organic animated gradient
uniform float uTime;
varying vec2 vUv;

float noise(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 uv = vUv;
  float n = noise(uv * 3.0 + uTime * 0.1);
  vec3 color = mix(vec3(0.05, 0.0, 0.15), vec3(0.1, 0.05, 0.3), n);
  gl_FragColor = vec4(color, 1.0);
}
```

### Performance tips

- `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))` — cap at 2x
- Use `requestAnimationFrame` pause when slide is not visible
- Prefer `BufferGeometry` over legacy `Geometry`
- Keep draw calls < 50 for smooth 60fps alongside slide content

---

## 5. Data-Driven Animated Charts

### D3.js animated bar chart (slide-triggered)

```javascript
import * as d3 from 'd3';

function animateChart(selector, data) {
  const svg = d3.select(selector);
  const bars = svg.selectAll('rect').data(data);

  bars.enter()
    .append('rect')
    .attr('x', (d, i) => i * 60)
    .attr('y', 300) // start at baseline
    .attr('width', 50)
    .attr('height', 0)
    .attr('fill', '#6366f1')
    .transition()
    .duration(800)
    .delay((d, i) => i * 100)
    .attr('y', d => 300 - d.value * 3)
    .attr('height', d => d.value * 3);
}

// Trigger on slide enter (IntersectionObserver or reveal.js event)
Reveal.on('slidechanged', (e) => {
  if (e.indexh === 3) animateChart('#chart', dataset);
});
```

### GSAP counter animation

```javascript
const counter = { value: 0 };
gsap.to(counter, {
  value: 2400000,
  duration: 2,
  ease: 'power1.out',
  onUpdate() {
    document.querySelector('.counter').textContent =
      Math.round(counter.value).toLocaleString();
  },
});
```

### Chart.js with animation config

```javascript
new Chart(ctx, {
  type: 'line',
  data: { /* ... */ },
  options: {
    animation: {
      duration: 2000,
      easing: 'easeOutQuart',
      delay: (context) => context.dataIndex * 100,
    },
    transitions: {
      active: { animation: { duration: 300 } },
    },
  },
});
```

### Libraries for animated data in slides

| Library | Strength | Bundle size |
|---|---|---|
| D3.js | Full control, SVG/Canvas | ~30KB (modular) |
| Chart.js | Quick setup, Canvas-based | ~65KB |
| Recharts | React integration | ~45KB |
| Observable Plot | Concise API, D3-based | ~30KB |
| Flourish | No-code animated charts | Cloud-hosted |

---

## 6. Variable Font Animations

### CSS-only weight morph on hover

```css
@font-face {
  font-family: 'Inter';
  src: url('Inter-Variable.woff2') format('woff2-variations');
  font-weight: 100 900;
}

.vf-title {
  font-family: 'Inter', sans-serif;
  font-variation-settings: 'wght' 300;
  transition: font-variation-settings 0.6s ease;
}

.vf-title:hover,
.slide.active .vf-title {
  font-variation-settings: 'wght' 900;
}
```

### Per-character weight wave (CSS + Splitting.js)

```javascript
import Splitting from 'splitting';
Splitting({ target: '.wave-text', by: 'chars' });
```

```css
.wave-text .char {
  font-variation-settings: 'wght' 300;
  animation: weight-wave 2s ease-in-out infinite;
  animation-delay: calc(var(--char-index) * 0.05s);
}

@keyframes weight-wave {
  0%, 100% { font-variation-settings: 'wght' 300; }
  50%      { font-variation-settings: 'wght' 900; }
}
```

### Multi-axis animation with @property

```css
@property --wght {
  syntax: '<number>';
  initial-value: 400;
  inherits: false;
}

@property --wdth {
  syntax: '<number>';
  initial-value: 100;
  inherits: false;
}

.morph-text {
  font-variation-settings: 'wght' var(--wght), 'wdth' var(--wdth);
  transition: --wght 0.8s ease, --wdth 0.8s ease;
}

.slide.active .morph-text {
  --wght: 800;
  --wdth: 125;
}
```

### GSAP variable font animation

```javascript
gsap.to('.vf-hero', {
  fontVariationSettings: "'wght' 900, 'wdth' 125",
  duration: 1.2,
  ease: 'power2.out',
});
```

### Recommended variable fonts for slides

| Font | Axes | Notes |
|---|---|---|
| Inter | wght | Clean sans-serif, wide weight range 100-900 |
| IBM Plex Sans | wght, wdth | Two axes for dramatic morphing |
| Fraunces | wght, opsz, SOFT, WONK | Decorative, great for hero text |
| Recursive | wght, CASL, CRSV, slnt, MONO | Monospace-to-sans transition |

---

## 7. Dark Mode Presentation Best Practices

### Color foundations

```css
:root {
  /* NOT pure black — use dark gray or deep navy */
  --bg-primary: #121212;       /* Material Design recommendation */
  --bg-elevated: #1e1e2e;      /* Cards, code blocks */
  --bg-surface: #2a2a3c;       /* Subtle differentiation */

  /* NOT pure white — use off-white for body */
  --text-primary: #e0e0e0;     /* Body text */
  --text-heading: #f0f0f5;     /* Headings (slightly brighter) */
  --text-muted: #8888a0;       /* Captions, metadata */

  /* Desaturated accents — avoid neon */
  --accent: #818cf8;           /* Indigo, not electric blue */
  --accent-warm: #f59e42;      /* Amber, muted */
  --accent-success: #6ee7b7;   /* Soft green */
}
```

### Elevation with glow, not shadow

```css
.dark-card {
  background: var(--bg-elevated);
  /* Shadows are invisible on dark bg — use subtle glow instead */
  box-shadow: 0 0 20px rgba(129, 140, 248, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
}
```

### Typography rules for dark mode

- Body: minimum 18px, prefer sans-serif (Roboto, Inter, SF Pro)
- Avoid thin weights (< 400) — they lose legibility on dark backgrounds
- Line-height: 1.6-1.8 for body text (slightly more than light mode)
- Letter-spacing: +0.01em for body text to improve readability

### Image handling

```css
/* Reduce image brightness to avoid blinding flashes */
.dark-slide img {
  filter: brightness(0.85);
  border-radius: 8px;
}

/* Invert dark-on-white diagrams */
.dark-slide img.diagram {
  filter: invert(1) hue-rotate(180deg) brightness(0.9);
}
```

### Testing checklist

- [ ] Test on both OLED (true black) and LCD (backlit gray) displays
- [ ] Verify contrast ratio >= 4.5:1 for body text (WCAG AA)
- [ ] Check in ambient lighting: dim room, bright room, projector
- [ ] Ensure code blocks have distinct background from slide bg
- [ ] Validate accent colors remain distinguishable (colorblind simulation)

---

## 8. Scroll-Driven Narrative Presentations

### CSS scroll-driven animations (native, no JS)

```css
/* Requires Chrome 115+ / Edge 115+ */
.scroll-slide {
  animation: fade-in linear;
  animation-timeline: view();
  animation-range: entry 0% entry 100%;
}

@keyframes fade-in {
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

### Horizontal scroll deck

```css
.deck-container {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}

.scroll-slide {
  flex: 0 0 100vw;
  height: 100vh;
  scroll-snap-align: start;
}
```

### GSAP ScrollTrigger for cinematic sections

```javascript
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// Pin a slide while content animates within it
gsap.to('.hero-text', {
  y: -100,
  opacity: 0,
  scrollTrigger: {
    trigger: '.hero-section',
    start: 'top top',
    end: '+=500',
    pin: true,
    scrub: 1,           // ties animation progress to scroll position
  },
});
```

### Parallax layers

```javascript
gsap.to('.parallax-bg', {
  y: '-30%',
  scrollTrigger: {
    trigger: '.section',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
  },
});

gsap.to('.parallax-fg', {
  y: '-10%',
  scrollTrigger: {
    trigger: '.section',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
  },
});
```

### Three.js + scroll sync

```javascript
ScrollTrigger.create({
  trigger: '.narrative',
  start: 'top top',
  end: 'bottom bottom',
  onUpdate: (self) => {
    // Map scroll progress (0-1) to camera position
    camera.position.z = 10 - self.progress * 8;
    camera.position.y = self.progress * 3;
    particles.rotation.y = self.progress * Math.PI;
  },
});
```

### Architecture for scroll narratives

```
index.html
├── section.hero          (100vh, pinned)
│   ├── canvas.three-bg   (fixed, z-index: -1)
│   └── h1.split-text     (GSAP entrance)
├── section.story-1       (200vh, scrub animations)
│   ├── .parallax-bg
│   ├── .content-block    (fade-in on scroll)
│   └── .chart            (animate on enter)
├── section.story-2       (150vh)
│   └── .horizontal-scroll-inner
└── section.cta           (100vh, pinned)
```

### Performance

- Use `will-change: transform` sparingly (only on actively animating elements)
- Prefer `transform` and `opacity` — these skip layout/paint
- Debounce scroll listeners or use `scrub` (GSAP handles this internally)
- Lazy-load Three.js scenes: initialize only when section enters viewport
- `IntersectionObserver` as fallback for browsers without `animation-timeline`

---

## Quick Reference: Library CDN Links

```html
<!-- GSAP + plugins -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/SplitText.min.js"></script>

<!-- Three.js -->
<script type="importmap">
{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.170/build/three.module.js" } }
</script>

<!-- D3 -->
<script src="https://cdn.jsdelivr.net/npm/d3@7"></script>

<!-- Splitting.js (free SplitText alternative) -->
<script src="https://cdn.jsdelivr.net/npm/splitting/dist/splitting.min.js"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/splitting/dist/splitting.css" />

<!-- reveal.js -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/reveal.css" />
<script src="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/reveal.js"></script>
```
