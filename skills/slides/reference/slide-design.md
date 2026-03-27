# Slide Design Reference

CSS patterns, transition implementations, and best practices for HTML-based presentations.

## Slide Layout Patterns

### Base Slide Container
```css
.slide {
  width: 1920px;
  height: 1080px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 80px 120px;
  box-sizing: border-box;
}
```

### Centered (Title Slides)
Hero text centered vertically and horizontally. Maximum impact, minimum clutter.
```css
.slide--centered {
  text-align: center;
  justify-content: center;
  align-items: center;
}
.slide--centered .hero {
  font-size: 64px;
  font-weight: 800;
  line-height: 1.1;
  max-width: 80%;
}
.slide--centered .subtitle {
  font-size: 28px;
  font-weight: 400;
  margin-top: 24px;
  opacity: 0.7;
}
```

### Split (Image + Text)
Two-column layout. Image fills one half, text occupies the other.
```css
.slide--split {
  flex-direction: row;
  padding: 0;
}
.slide--split .image-half {
  width: 50%;
  height: 100%;
  overflow: hidden;
}
.slide--split .image-half img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.slide--split .content-half {
  width: 50%;
  padding: 80px 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
/* 60/40 variant */
.slide--split-wide .image-half { width: 60%; }
.slide--split-wide .content-half { width: 40%; }
```

### Image-Full (Background Image + Overlay)
Full-bleed image with text overlay. Use gradient scrim for readability.
```css
.slide--image-full {
  padding: 0;
  background-size: cover;
  background-position: center;
}
.slide--image-full .scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.8) 0%,
    rgba(0, 0, 0, 0.3) 40%,
    transparent 70%
  );
}
.slide--image-full .overlay-text {
  position: absolute;
  bottom: 80px;
  left: 120px;
  right: 120px;
  color: #fff;
  z-index: 1;
}
```

### Quote
Large quote with dramatic typography and attribution.
```css
.slide--quote {
  text-align: center;
  padding: 120px 160px;
}
.slide--quote blockquote {
  font-size: 42px;
  font-style: italic;
  line-height: 1.4;
  position: relative;
  max-width: 900px;
}
.slide--quote blockquote::before {
  content: '\201C';
  font-size: 120px;
  position: absolute;
  top: -40px;
  left: -60px;
  opacity: 0.15;
  font-style: normal;
}
.slide--quote .attribution {
  font-size: 20px;
  margin-top: 32px;
  opacity: 0.6;
  font-style: normal;
}
```

### Comparison (Two-Column)
Side-by-side comparison for before/after, pros/cons, or A vs B.
```css
.slide--comparison {
  flex-direction: row;
  gap: 40px;
  padding: 80px;
}
.slide--comparison .column {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.slide--comparison .column-header {
  font-size: 32px;
  font-weight: 700;
  padding-bottom: 16px;
  border-bottom: 3px solid currentColor;
}
.slide--comparison .column:first-child {
  border-right: 1px solid rgba(128, 128, 128, 0.2);
  padding-right: 40px;
}
```

### Data (Big Number + Insight)
Single stat dominates the slide with a supporting label.
```css
.slide--data {
  text-align: center;
}
.slide--data .big-number {
  font-size: 120px;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -4px;
}
.slide--data .unit {
  font-size: 48px;
  font-weight: 400;
  opacity: 0.6;
}
.slide--data .insight {
  font-size: 24px;
  margin-top: 32px;
  max-width: 600px;
  opacity: 0.7;
}
```

## Transition Patterns by Style Category

### Dark Presets — Dramatic, Confident
```css
/* Slide transition: crossfade with slight zoom */
.slide-enter {
  opacity: 0;
  transform: scale(1.02);
}
.slide-enter-active {
  transition: opacity 400ms ease-out, transform 400ms ease-out;
}
.slide-leave {
  opacity: 1;
}
.slide-leave-active {
  transition: opacity 300ms ease-in;
  opacity: 0;
}

/* Element build-in: fade up */
.build-in {
  opacity: 0;
  transform: translateY(20px);
}
.build-in.active {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 300ms ease-out, transform 300ms ease-out;
}
/* Stagger: each child delays 50ms more */
.build-in.active:nth-child(1) { transition-delay: 0ms; }
.build-in.active:nth-child(2) { transition-delay: 50ms; }
.build-in.active:nth-child(3) { transition-delay: 100ms; }
.build-in.active:nth-child(4) { transition-delay: 150ms; }
.build-in.active:nth-child(5) { transition-delay: 200ms; }
.build-in.active:nth-child(6) { transition-delay: 250ms; }
```

### Light Presets — Soft, Approachable
```css
/* Slide transition: gentle slide from right */
.slide-enter {
  opacity: 0;
  transform: translateX(40px);
}
.slide-enter-active {
  transition: opacity 350ms ease-in-out, transform 350ms ease-in-out;
}

/* Element build-in: scale up softly */
.build-in {
  opacity: 0;
  transform: scale(0.95);
}
.build-in.active {
  opacity: 1;
  transform: scale(1);
  transition: opacity 400ms ease-in-out, transform 400ms ease-in-out;
}
```

### Specialty Presets — Character-Driven
```css
/* Neon Cyber: glitch entrance */
@keyframes glitch-in {
  0% { opacity: 0; transform: translateX(-5px); filter: hue-rotate(90deg); }
  30% { opacity: 0.7; transform: translateX(3px); filter: hue-rotate(-45deg); }
  60% { opacity: 0.9; transform: translateX(-2px); filter: hue-rotate(0deg); }
  100% { opacity: 1; transform: translateX(0); filter: none; }
}
.slide--neon .build-in.active {
  animation: glitch-in 500ms ease-out forwards;
}

/* Terminal Green: typewriter */
@keyframes typewriter {
  from { width: 0; }
  to { width: 100%; }
}
.slide--terminal .build-in.active {
  overflow: hidden;
  white-space: nowrap;
  animation: typewriter 800ms steps(40) forwards;
  border-right: 2px solid #00ff41;
}

/* Swiss Modern: precise slide from grid position */
.slide--swiss .build-in {
  opacity: 0;
  transform: translateY(12px);
}
.slide--swiss .build-in.active {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 250ms ease-out, transform 250ms ease-out;
}
```

## Keyboard Navigation Implementation

```javascript
// Minimal keyboard navigation for HTML slide decks
(function() {
  const slides = document.querySelectorAll('.slide');
  let current = 0;

  function showSlide(index) {
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === index);
      s.setAttribute('aria-hidden', i !== index);
    });
    // Trigger build-in animations on the active slide
    const active = slides[index];
    const buildItems = active.querySelectorAll('.build-in:not(.active)');
    buildItems.forEach((item, i) => {
      setTimeout(() => item.classList.add('active'), i * 50);
    });
  }

  function next() {
    if (current < slides.length - 1) {
      current++;
      showSlide(current);
    }
  }

  function prev() {
    if (current > 0) {
      current--;
      showSlide(current);
    }
  }

  document.addEventListener('keydown', (e) => {
    switch(e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
      case ' ':
      case 'PageDown':
        e.preventDefault();
        next();
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
      case 'PageUp':
        e.preventDefault();
        prev();
        break;
      case 'Home':
        e.preventDefault();
        current = 0;
        showSlide(current);
        break;
      case 'End':
        e.preventDefault();
        current = slides.length - 1;
        showSlide(current);
        break;
      case 'Escape':
        // Toggle overview mode
        document.body.classList.toggle('overview');
        break;
      case 'f':
        // Toggle fullscreen
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen();
        } else {
          document.exitFullscreen();
        }
        break;
    }
  });

  // Click to advance
  document.addEventListener('click', (e) => {
    if (e.clientX > window.innerWidth / 2) next();
    else prev();
  });

  // Touch swipe support
  let touchStart = 0;
  document.addEventListener('touchstart', (e) => {
    touchStart = e.touches[0].clientX;
  });
  document.addEventListener('touchend', (e) => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
    }
  });

  // Initialize
  showSlide(0);

  // Slide counter
  const counter = document.createElement('div');
  counter.className = 'slide-counter';
  counter.style.cssText = 'position:fixed;bottom:16px;right:24px;font-size:14px;opacity:0.4;z-index:999;';
  document.body.appendChild(counter);
  new MutationObserver(() => {
    counter.textContent = `${current + 1} / ${slides.length}`;
  }).observe(document.body, { subtree: true, attributes: true });
  counter.textContent = `1 / ${slides.length}`;
})();
```

### Overview Mode CSS
```css
body.overview .slide {
  transform: scale(0.2);
  margin: 20px;
  cursor: pointer;
  border: 2px solid transparent;
  transition: border-color 200ms, transform 200ms;
}
body.overview .slide:hover {
  border-color: var(--accent);
  transform: scale(0.22);
}
body.overview {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
  padding: 40px;
  overflow: auto;
}
```

## Speaker Notes Best Practices

### Structure
```html
<div class="slide" data-notes="Speaker notes go in data attributes.
They support multi-line text via escaped newlines.">
  <!-- Slide content -->
</div>
```

### Writing Effective Speaker Notes
- **First line = key message** — What the audience should remember from this slide
- **Transition cue** — How to introduce the next slide ("Now let's look at...")
- **Timing hint** — "~2 min", "PAUSE here", "CHECK audience"
- **Data source** — Where stats/quotes come from (for Q&A defense)
- Do NOT write scripts. Notes are prompts, not teleprompter text.

### Presenter Mode Implementation
```javascript
// Open presenter window with notes + timer
function openPresenterMode() {
  const win = window.open('', 'presenter', 'width=800,height=600');
  const doc = win.document;
  doc.title = 'Presenter Notes';

  function update() {
    const active = document.querySelector('.slide.active');
    const notes = active?.dataset.notes || '(no notes)';
    const num = [...document.querySelectorAll('.slide')].indexOf(active) + 1;
    const total = document.querySelectorAll('.slide').length;
    doc.body.innerHTML = `
      <h2>Slide ${num}/${total}</h2>
      <pre style="white-space:pre-wrap;font-size:18px;line-height:1.6;">${notes}</pre>
      <hr>
      <p id="timer" style="font-size:48px;font-family:monospace;">00:00</p>
    `;
  }

  // Poll for slide changes
  setInterval(update, 500);
  update();

  // Timer
  const start = Date.now();
  setInterval(() => {
    const elapsed = Math.floor((Date.now() - start) / 1000);
    const m = String(Math.floor(elapsed / 60)).padStart(2, '0');
    const s = String(elapsed % 60).padStart(2, '0');
    const timer = win.document.getElementById('timer');
    if (timer) timer.textContent = `${m}:${s}`;
  }, 1000);
}
```

## Style-to-Format Matrix — Slides Column Excerpt

Selected styles and their slide-specific treatment:

| Style | Slide Composition | Transition | Typography |
|-------|-------------------|------------|------------|
| Art Deco | Symmetrical, gold accents, geometric frames | Wipe with gold line | Futura + Display Serif |
| Bauhaus | Asymmetric grid, primary colors, bold shapes | Hard cut (no transition) | Mono + Geometric Sans |
| Brutalism | Raw, oversized type, exposed grid | Glitch/jump | Mono, ALL CAPS |
| Ink Wash | Minimal, single element per slide, 70% empty | Slow crossfade (800ms) | Serif, light weight |
| Swiss/International | Strict grid, left-aligned, clean | Slide-left (precise, fast) | Helvetica/Neue, medium |
| Vaporwave | Centered, gradient mesh, retro icons | Glitch + hue-rotate | Display + monospace |
| Minimalism | One element, maximum whitespace | Subtle fade (200ms) | Thin sans-serif |
| Pop Art | Bold, high-saturation, halftone dots | Scale-up with bounce | Impact/Black, comic-style |
| Cyberpunk | Dark, neon accents, scanline overlay | Glitch entrance | Mono + angular display |
| Editorial | Column-based, pull-quotes, elegant | Crossfade | Serif (Garamond, Caslon) |

## PDF Export CSS Overrides
```css
@media print {
  .slide {
    page-break-after: always;
    page-break-inside: avoid;
    width: 254mm; /* 16:9 at A4 width */
    height: 142.88mm;
  }
  .slide-counter,
  .build-in:not(.active) {
    display: none;
  }
  .build-in {
    opacity: 1 !important;
    transform: none !important;
  }
  /* Show all content, no animations */
  * {
    animation: none !important;
    transition: none !important;
  }
}
```
