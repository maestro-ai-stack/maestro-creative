# Landing Page — Advanced Techniques (2025-2026)

Beyond basic layouts. The premium stack for award-winning landing pages.

## The Premium Stack

| Layer | Tool | Purpose |
|-------|------|---------|
| Smooth scroll | Lenis | Inertial feel, eliminates jank |
| Scroll orchestration | GSAP ScrollTrigger | Pin, scrub, horizontal, snap |
| Text animation | GSAP SplitText + ScrambleText | Per-char reveals, decoder effect |
| 3D hero | Three.js / R3F | Particle fields, product scenes |
| CSS-native scroll | `animation-timeline: view()` | Off-main-thread reveals |
| Page transitions | View Transitions API | SPA morphing |
| Cursor | Custom lerp + magnetic | Craft signal |
| Texture | SVG noise overlay | Analog warmth |
| Glass | `backdrop-filter` + grain | Layered depth |
| Parallax | CSS `perspective` + `translateZ` | True optical depth |

## 1. Lenis Smooth Scroll

```js
import Lenis from 'lenis';
const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 1.2 });
// Sync with GSAP
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
```

Why: Uses native `scrollTo` (not transforms) — doesn't break accessibility or `position: sticky`. Lerp interpolation eliminates micro-stutters.

## 2. GSAP ScrollTrigger Patterns

### Horizontal Scroll
```js
const sections = gsap.utils.toArray('.panel');
gsap.to(sections, {
  xPercent: -100 * (sections.length - 1),
  ease: 'none',
  scrollTrigger: {
    trigger: '.wrapper', pin: true, scrub: 1,
    snap: 1 / (sections.length - 1),
    end: () => '+=' + document.querySelector('.wrapper').offsetWidth
  }
});
```

### Per-Character Text Reveal
```js
const split = new SplitText('.title', { type: 'chars, words' });
gsap.from(split.chars, {
  y: 80, opacity: 0, rotateX: -90,
  stagger: 0.03, duration: 0.8,
  ease: 'back.out(1.7)',
  scrollTrigger: { trigger: '.title', start: 'top 80%' }
});
```

### Text Scramble (Decoder Effect)
```js
gsap.to('.tagline', {
  duration: 2,
  scrambleText: { text: 'Final text here', chars: 'XO@#$%&', speed: 0.4 }
});
```

**Free SplitText alternative**: `split-type` npm package.
**GSAP is now free** for all uses (2025, after Webflow acquisition).

### Card Stack Scroll
```js
gsap.utils.toArray('.stack-card').forEach((card, i) => {
  ScrollTrigger.create({
    trigger: card,
    start: `top-=${i * 30} top+=60`,
    end: 'bottom top', pin: true, pinSpacing: false
  });
  gsap.to(card, { scale: 1 - (i * 0.03),
    scrollTrigger: { trigger: card, start: 'top top', scrub: true }
  });
});
```

## 3. CSS-Native Scroll Animations (No JS)

```css
/* Fade-in on scroll entry */
.reveal {
  animation: fadeSlideUp linear both;
  animation-timeline: view();
  animation-range: entry 0% entry 100%;
}
@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Progress bar tied to page scroll */
.progress { animation: grow linear; animation-timeline: scroll(root); }
@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
```

Runs on compositor thread — zero jank. Chrome 115+, Safari 26+.

## 4. Three.js Particle Hero

```js
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(5000 * 3);
for (let i = 0; i < 5000 * 3; i++) positions[i] = (Math.random() - 0.5) * 20;
geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const points = new THREE.Points(geometry,
  new THREE.PointsMaterial({ size: 0.02, color: 0xffffff })
);
scene.add(points);
// Rotate on scroll
window.addEventListener('scroll', () => {
  points.rotation.y = window.scrollY * 0.0005;
});
```

## 5. Custom Cursor + Magnetic Buttons

```js
// Lerp cursor follower
const cursor = document.querySelector('.cursor');
let cx = 0, cy = 0, tx = 0, ty = 0;
document.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
function render() {
  cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
  cursor.style.transform = `translate(${cx}px, ${cy}px)`;
  requestAnimationFrame(render);
}
render();

// Magnetic pull on hover
btn.addEventListener('mousemove', (e) => {
  const rect = btn.getBoundingClientRect();
  const dx = e.clientX - (rect.left + rect.width / 2);
  const dy = e.clientY - (rect.top + rect.height / 2);
  btn.style.transform = `translate(${dx * 0.3}px, ${dy * 0.3}px)`;
});
```

## 6. SVG Noise Grain Overlay

```css
.grain {
  position: fixed; inset: 0; pointer-events: none; z-index: 9999;
  opacity: 0.04; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

Breaks digital perfection, adds analog warmth. Keep opacity ≤ 0.05.

## 7. Advanced Glassmorphism (Not Generic)

```css
.glass {
  background: rgba(255, 255, 255, 0.03);   /* almost invisible */
  backdrop-filter: blur(24px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),  /* top edge light catch */
    0 20px 60px rgba(0, 0, 0, 0.3);
}
```

Key differences from generic: (1) extremely low fill (0.03), (2) inset shadow for light catch, (3) grain inside, (4) high blur + saturate.

## 8. True Perspective Parallax

```css
.parallax-container { perspective: 1000px; overflow-x: hidden; }
.layer-back  { transform: translateZ(-200px) scale(1.2); }
.layer-mid   { transform: translateZ(-100px) scale(1.1); }
.layer-front { transform: translateZ(0); }
```

Real optical depth via CSS `perspective`, not fake "different scroll speeds."

## 9. View Transitions API

```js
document.startViewTransition(() => { updateDOM(); });
```
```css
::view-transition-old(hero) { animation: fadeOut 0.3s; }
::view-transition-new(hero) { animation: fadeIn 0.3s; }
.hero { view-transition-name: hero; }
```

Makes SPA navigation feel like native morphing.

## 10. Clip-Path Text Reveal (CSS Only)

```css
.text-reveal {
  clip-path: inset(0 100% 0 0);
  animation: reveal 1s cubic-bezier(0.77, 0, 0.175, 1) forwards;
}
@keyframes reveal { to { clip-path: inset(0 0 0 0); } }
```

## Anti-Patterns (What NOT to Do)

- AOS.js only → too basic for 2026, use GSAP or CSS scroll-driven
- Static hero with centered text → every template does this
- Uniform section padding → no rhythm, no surprise
- Generic gradient backgrounds → use grain + subtle nebula instead
- Default cursor → custom cursor is a craft signal
- Linear easing → always use exponential (ease-out-expo, ease-out-quart)
- Same animation on every element → choreograph with stagger + variety

## CDN Links (Self-Contained HTML)

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/SplitText.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@latest/dist/lenis.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.170/build/three.module.js" type="module"></script>
```
