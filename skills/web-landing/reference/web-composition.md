# Web Composition — Deep Reference

Progressive-load reference for landing page design. Read when making hero, layout, scroll animation, or responsive decisions.

## Hero Variations

### Full-Bleed Image Hero
```css
.hero {
  position: relative;
  height: 100dvh;
  overflow: hidden;
}

.hero img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%; /* bias toward face/sky */
}

.hero-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: end;
  height: 100%;
  padding: clamp(2rem, 5vw, 6rem);
}

.hero-title {
  font-size: clamp(2.5rem, 6vw, 5rem);
  font-weight: 900;
  line-height: 1.05;
  color: white;
  text-shadow: 0 2px 40px rgba(0,0,0,0.5);
}
```

### Video Hero
```css
.hero-video {
  position: relative;
  height: 100dvh;
  overflow: hidden;
}

.hero-video video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Overlay gradient for text legibility */
.hero-video::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    transparent 40%,
    rgba(0,0,0,0.6) 100%
  );
}
```

```html
<section class="hero-video">
  <video autoplay muted loop playsinline poster="hero-poster.jpg">
    <source src="hero.webm" type="video/webm">
    <source src="hero.mp4" type="video/mp4">
  </video>
  <div class="hero-content">
    <h1 class="hero-title">Your Statement</h1>
  </div>
</section>
```

### Shader Hero (WebGL Background)
```css
.hero-shader {
  position: relative;
  height: 100dvh;
}

.hero-shader canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.hero-shader .content {
  position: relative;
  z-index: 1;
  mix-blend-mode: difference; /* text punches through shader */
  color: white;
}
```

### Text-Only Hero (Kinetic Type)
```css
.hero-text {
  height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(2rem, 5vw, 6rem);
  background: var(--color-bg);
}

.hero-text h1 {
  font-size: clamp(3rem, 8vw, 7rem);
  font-weight: 900;
  line-height: 0.95;
  letter-spacing: -0.03em;
  text-align: center;
  max-width: 15ch; /* force dramatic line breaks */
}

/* Variable font weight animation on scroll */
.hero-text h1 span {
  font-variation-settings: 'wght' var(--scroll-weight, 100);
  transition: font-variation-settings 0.1s ease-out;
}
```

## Responsive Breakpoint Strategy

Use fluid design, not fixed breakpoints. When breakpoints are needed, use content-driven thresholds.

```css
/* Fluid container */
.container {
  width: min(90vw, 1200px);
  margin-inline: auto;
  padding-inline: clamp(1rem, 3vw, 3rem);
}

/* Feature grid — fluid columns */
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: clamp(1.5rem, 3vw, 3rem);
}

/* Gallery masonry — container query */
.gallery {
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

@container (min-width: 640px) {
  .gallery { grid-template-columns: repeat(3, 1fr); }
}

@container (min-width: 1024px) {
  .gallery { grid-template-columns: repeat(4, 1fr); }
}

/* Section spacing — fluid vertical rhythm */
section {
  padding-block: clamp(4rem, 10vh, 8rem);
}

/* Hero always full viewport */
.hero, .hero-video, .hero-shader, .hero-text {
  height: 100dvh;
  height: 100vh; /* fallback */
}
```

### Mobile-First Adjustments
```css
/* Stack on mobile, side-by-side on desktop */
.about {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .about {
    grid-template-columns: 1fr 1fr;
    gap: clamp(2rem, 4vw, 4rem);
    align-items: center;
  }
}

/* Testimonial carousel → stack on mobile */
.testimonials {
  display: flex;
  gap: 2rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}

.testimonial-card {
  flex: 0 0 min(85vw, 500px);
  scroll-snap-align: center;
}

@media (min-width: 1024px) {
  .testimonials {
    overflow: visible;
    scroll-snap-type: none;
    justify-content: center;
  }
  .testimonial-card {
    flex: 0 1 400px;
  }
}
```

## Scroll Animation Patterns by Preset

### default (AOS)
```html
<link href="https://unpkg.com/aos@2.3.4/dist/aos.css" rel="stylesheet">
<script src="https://unpkg.com/aos@2.3.4/dist/aos.js"></script>
<script>AOS.init({ duration: 800, once: true, offset: 100 });</script>

<div data-aos="fade-up">Reveals on scroll</div>
<div data-aos="fade-up" data-aos-delay="200">Staggered</div>
```

### scroll-story (GSAP + Lenis)
```js
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Smooth scroll
const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// Pinned hero with parallax
gsap.to('.hero-bg', {
  yPercent: 30,
  scale: 1.1,
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1,
    pin: true,
  }
});

// Horizontal gallery scroll
gsap.to('.gallery-track', {
  xPercent: -100 * (panelCount - 1) / panelCount,
  ease: 'none',
  scrollTrigger: {
    trigger: '.gallery-wrapper',
    pin: true,
    scrub: 1,
    end: () => `+=${document.querySelector('.gallery-track').scrollWidth}`,
  }
});
```

### editorial (CSS scroll-driven)
```css
/* Native CSS — no JS required. Chrome 115+ */
@keyframes fade-slide-up {
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
}

.section-content {
  animation: fade-slide-up linear both;
  animation-timeline: view();
  animation-range: entry 10% entry 40%;
}

/* Parallax via scroll-driven animation */
@keyframes parallax-shift {
  from { transform: translateY(-20%); }
  to   { transform: translateY(20%); }
}

.parallax-bg {
  animation: parallax-shift linear both;
  animation-timeline: scroll(nearest block);
}
```

### 3d-hero (Three.js particles)
```js
import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
camera.position.z = 5;

// Particle field
const geo = new THREE.BufferGeometry();
const positions = new Float32Array(5000 * 3);
for (let i = 0; i < positions.length; i++) {
  positions[i] = (Math.random() - 0.5) * 20;
}
geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particles = new THREE.Points(geo, new THREE.PointsMaterial({
  size: 0.02, color: 0xffffff, transparent: true, opacity: 0.8
}));
scene.add(particles);

// Scroll-reactive rotation
ScrollTrigger.create({
  trigger: '.hero',
  start: 'top top',
  end: 'bottom top',
  scrub: 1,
  onUpdate: (self) => {
    particles.rotation.y = self.progress * Math.PI * 0.5;
    camera.position.z = 5 - self.progress * 2;
  }
});
```

### frame-sequence (Canvas + GSAP)
```js
const canvas = document.querySelector('.sequence-canvas');
const ctx = canvas.getContext('2d');
const frameCount = 120;
const images = [];

// Preload ALL frames into memory
for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.src = `frames/frame_${String(i).padStart(4, '0')}.jpg`;
  images.push(img);
}

const state = { frame: 0 };

gsap.to(state, {
  frame: frameCount - 1,
  snap: 'frame',
  ease: 'none',
  scrollTrigger: {
    trigger: '.sequence-section',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.5,
    pin: true,
  },
  onUpdate: () => {
    const img = images[state.frame];
    if (img.complete) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
  }
});
```

## Style-to-Format Matrix — Web Landing Column

Excerpt of how different style eras map to landing page design decisions:

| Style Era | Hero Type | Scroll Motion | Section Transitions | Decorative Elements |
|-----------|-----------|---------------|--------------------|--------------------|
| Art Deco | Geometric image + gold overlay | Angular slide-ins | Chevron wipe | Sunburst dividers, fan borders |
| Bauhaus | Bold color block, type-dominant | Grid reveals, snap | Hard cut | Primary-color bars, grid lines |
| Ink Wash | Full-bleed wash texture | Dissolve fades, slow | Ink bleed transition | Brush stroke SVGs, seal stamps |
| Wabi-Sabi | Muted photo, natural texture | Gentle parallax | Fade through grain | Paper texture, organic shapes |
| Ukiyo-e | Wave/landscape illustration | Layered parallax (depth) | Layer slide | Cloud SVGs, wave borders |
| Art Nouveau | Flowing botanical hero | Organic curves, ease-in-out | Vine growth reveal | Whiplash borders, floral frames |
| Constructivism | Diagonal wedge, red/black | Sharp diagonal wipe | Angle cut | Diagonal bars, propaganda geometry |
| Swiss/International | Clean type on white grid | Precise grid reveals | Clean fade | Grid overlay, hairline rules |
| Cyberpunk | Glitch shader, neon glow | Glitch transitions | Data corruption effect | Scanlines, HUD elements |
| Vaporwave | Gradient mesh, 3D grid | Slow float, dreamy | Color wash dissolve | Greek busts, palm trees, grids |

## Performance Patterns

### Image Optimization
```html
<!-- Responsive hero image with AVIF/WebP fallback -->
<picture>
  <source srcset="hero.avif" type="image/avif">
  <source srcset="hero.webp" type="image/webp">
  <img src="hero.jpg" alt="" loading="eager"
       fetchpriority="high"
       decoding="async"
       width="1440" height="900">
</picture>

<!-- Below-fold images: lazy load -->
<img src="gallery-1.webp" loading="lazy" decoding="async"
     width="600" height="400" alt="">
```

### Preloader Pattern (for heavy presets)
```js
// Gate content behind asset loading
const preloader = document.querySelector('.preloader');
const assets = [
  fetch('hero.webm'),
  document.fonts.ready,
  // Three.js scene init promise
];

Promise.all(assets).then(() => {
  preloader.classList.add('loaded');
  // Start animations after preloader fades
  setTimeout(() => {
    preloader.remove();
    initScrollAnimations();
  }, 600);
});
```

```css
.preloader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: var(--color-bg);
  display: grid;
  place-items: center;
  transition: opacity 0.6s ease;
}

.preloader.loaded {
  opacity: 0;
  pointer-events: none;
}
```

### Code Splitting for Presets
```js
// Only load Three.js for 3d-hero preset
if (document.querySelector('[data-preset="3d-hero"]')) {
  const { initHero3D } = await import('./hero-3d.js');
  initHero3D();
}

// Only load GSAP for scroll-story
if (document.querySelector('[data-preset="scroll-story"]')) {
  const { gsap } = await import('gsap');
  const { ScrollTrigger } = await import('gsap/ScrollTrigger');
  gsap.registerPlugin(ScrollTrigger);
  initScrollStory();
}
```

### Lighthouse Targets
| Metric | Threshold | How to Hit |
|--------|-----------|-----------|
| LCP < 2.5s | Hero image: `fetchpriority="high"`, preload in `<head>` | `<link rel="preload" as="image" href="hero.webp">` |
| CLS < 0.1 | Explicit `width`/`height` on all images. Reserve space for fonts. | `font-display: optional` or `font-display: swap` with size-adjust |
| FID < 100ms | Defer non-critical JS. Code-split animation libraries. | Dynamic `import()` for GSAP, Three.js |
| Total blocking time < 200ms | No synchronous `<script>` in `<head>`. | All scripts: `defer` or `type="module"` |
