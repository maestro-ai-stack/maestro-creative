# Landing Page Advanced Patterns — Reference

> Scroll-driven animation, 3D heroes, and motion patterns for high-end landing pages.

---

## 1. GSAP ScrollTrigger

### Core Setup (with Lenis)

```js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

// Lenis smooth scroll
const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

### ScrollTrigger Patterns

| Pattern | Config | Use Case |
|---------|--------|----------|
| **Pin** | `pin: true, scrub: 1` | Section stays fixed while content animates |
| **Scrub** | `scrub: 0.5` (seconds lag) | Animation tied to scroll position |
| **Snap** | `snap: 1 / (sections - 1)` | Scroll snaps to discrete sections |
| **Batch** | `ScrollTrigger.batch('.card', { onEnter: ... })` | Stagger reveal on scroll |
| **Parallax** | `y: () => -innerHeight * 0.3, scrub: true` | Depth layers |

```js
// Pin + scrub: section stays fixed while content animates out
gsap.to('.hero-content', {
  opacity: 0, y: -100,
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1, pin: true },
});
```

---

## 2. CSS Scroll-Driven Animations (Native)

```css
/* Scroll timeline — progress bar */
@keyframes grow-width { from { width: 0; } to { width: 100%; } }

.progress-bar {
  animation: grow-width linear;
  animation-timeline: scroll(root);
}

/* View timeline — element enters viewport */
@keyframes fade-slide-up {
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
}

.reveal-on-scroll {
  animation: fade-slide-up ease-out both;
  animation-timeline: view();
  animation-range: entry 0% entry 100%;
}
```

| Property | Value | Notes |
|----------|-------|-------|
| `animation-timeline` | `scroll()`, `scroll(root)`, `view()` | Element or root scroller |
| `animation-range` | `entry 0% entry 100%` | When in viewport |
| Browser support | Chrome 115+, no Firefox/Safari (2026-03) | Needs GSAP fallback |

---

## 3. Three.js / R3F Hero Sections

Key packages: `@react-three/fiber`, `@react-three/drei` (Float, Environment, MeshDistortMaterial), `@react-three/postprocessing` (Bloom, ChromaticAberration).

| Rule | Target |
|------|--------|
| Triangle count | <100K for hero background |
| Texture size | Max 2048x2048, compress to KTX2 |
| Post-processing | Max 2 passes (Bloom + one other) |
| Mobile | Disable 3D, show static image fallback |
| LCP | Render poster image first, lazy-init Three.js after |

---

## 4. View Transitions API

SPA: `document.startViewTransition(() => updateDOM())`. MPA: `@view-transition { navigation: auto; }` in CSS.
Name elements: `.hero { view-transition-name: hero; }` — style `::view-transition-old(hero)` / `::view-transition-new(hero)`.
Browser support: Chrome 111+, Safari 18+. No Firefox (2026-03).

---

## 5. Parallax Depth Layers

CSS approach: `perspective: 1px` on container, `translateZ(-Npx) scale(N+1)` on layers.
GSAP approach (more control): `gsap.to('.layer-back', { y: '-30%', scrollTrigger: { scrub: true } })`

---

## 6. Key Repos and Inspiration

| Source | URL | Focus |
|--------|-----|-------|
| Codrops (Tympanus) | tympanus.net/codrops | Experimental UI, scroll effects |
| Awwwards | awwwards.com | Award-winning landing pages |
| Lenis | github.com/darkroomengineering/lenis | Smooth scroll library |
| GSAP | gsap.com | Animation platform |
| Three.js Journey | threejs-journey.com | Three.js learning |
| R3F examples | docs.pmnd.rs | React Three Fiber patterns |

---

## 7. Stack Recipes

### Minimal (no 3D)
```
GSAP + ScrollTrigger + Lenis
CSS scroll-driven animations (progressive enhancement)
```

### Standard
```
GSAP + ScrollTrigger + Lenis
R3F hero section (one scene, <50K triangles)
View Transitions API (SPA navigation)
```

---

## 8. Gotchas

| Trap | Fix |
|------|-----|
| Lenis + ScrollTrigger conflict | Must call `ScrollTrigger.update` on Lenis scroll event |
| GSAP ticker + Lenis | Disable GSAP lagSmoothing: `gsap.ticker.lagSmoothing(0)` |
| ScrollTrigger pin on mobile | Test extensively — iOS Safari has scroll quirks. Add `anticipatePin: 1` |
| Three.js canvas blocks click | Set `pointer-events: none` on canvas, re-enable on interactive meshes |
| View Transition flicker | Ensure `view-transition-name` is unique across all visible elements |
| CSS scroll animations no Firefox | Use GSAP ScrollTrigger as fallback, feature-detect with `CSS.supports()` |
| Parallax on mobile | Disable. iOS does not support `perspective` scrolling reliably |
| Too many scroll listeners | Use one ScrollTrigger per section, not per element. Batch where possible |
| LCP hurt by 3D canvas | Render poster image first, lazy-init Three.js after LCP |
