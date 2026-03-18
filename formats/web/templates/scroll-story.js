/**
 * scroll-story preset — GSAP ScrollTrigger + Lenis smooth scroll landing page.
 *
 * Generates a narrative scroll experience with pinned hero, horizontal gallery,
 * count-up stats, and batch-reveal sections.
 */

/**
 * @param {object} ctx
 * @returns {string} package.json content (stringified)
 */
function buildPackageJSON(ctx) {
  return {
    name: ctx.projectName,
    version: '1.0.0',
    private: true,
    type: 'module',
    description: `Web (scroll-story): ${ctx.displayTitle}`,
    scripts: {
      dev: 'vite',
      build: 'vite build',
      preview: 'vite preview',
    },
    dependencies: {
      gsap: '^3.12.5',
      '@studio-freight/lenis': '^1.0.42',
    },
    devDependencies: {
      vite: '^6.0.0',
    },
  };
}

/** @param {object} ctx */
function buildCSS(ctx) {
  const { style, cssVars, fontsImport } = ctx;
  return `${fontsImport}

/* Art Style: ${style.name} (${style.era}) */
${cssVars}

/* --- RESET --- */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-text-size-adjust: 100%; }
body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: var(--paper, #fff);
  color: var(--ink, #333);
  font-family: var(--font-body, sans-serif);
  font-size: clamp(1rem, 0.91rem + 0.43vw, 1.25rem);
  line-height: 1.65;
  overflow-x: hidden;
}

/* Lenis smooth scroll */
html.lenis { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto; }
.lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }

/* --- FLUID TYPOGRAPHY --- */
:root {
  --step--1: clamp(0.83rem, 0.78rem + 0.29vw, 1.00rem);
  --step-0:  clamp(1.00rem, 0.91rem + 0.43vw, 1.25rem);
  --step-1:  clamp(1.20rem, 1.07rem + 0.63vw, 1.56rem);
  --step-2:  clamp(1.44rem, 1.26rem + 0.89vw, 1.95rem);
  --step-3:  clamp(1.73rem, 1.48rem + 1.24vw, 2.44rem);
  --step-4:  clamp(2.07rem, 1.73rem + 1.70vw, 3.05rem);
  --step-5:  clamp(2.49rem, 2.03rem + 2.31vw, 3.82rem);
  --space-section: clamp(4rem, 8vw, 8rem);
  --space-gutter:  clamp(1rem, 4vw, 4rem);
  --max-width: 1200px;
  --nav-height: 4rem;
}

h1, h2, h3 {
  font-family: var(--font-heading, serif);
  color: var(--ink, #222);
  line-height: 1.15;
  letter-spacing: -0.02em;
}
h1 { font-size: var(--step-5); }
h2 { font-size: var(--step-3); }
h3 { font-size: var(--step-1); }
p { max-width: 65ch; }

.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding-inline: var(--space-gutter);
}

/* --- NAV --- */
.site-nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  height: var(--nav-height);
  display: flex; align-items: center;
  padding-inline: var(--space-gutter);
  background: color-mix(in srgb, var(--paper, #fff) 85%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid color-mix(in srgb, var(--rule, #ddd) 50%, transparent);
  transition: box-shadow 0.3s ease;
}
.site-nav.scrolled {
  box-shadow: 0 2px 20px color-mix(in srgb, var(--ink, #000) 8%, transparent);
}
.nav-inner {
  display: flex; align-items: center; justify-content: space-between;
  max-width: var(--max-width); margin: 0 auto; width: 100%;
}
.brand {
  font-family: var(--font-heading, serif);
  font-size: var(--step-0); font-weight: 700;
  color: var(--ink, #222); text-decoration: none;
}
.nav-links {
  display: flex; gap: 2rem; list-style: none;
}
.nav-links a {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--ink-light, #888);
  text-decoration: none; letter-spacing: 0.04em; text-transform: uppercase;
  transition: color 0.3s ease;
}
.nav-links a:hover { color: var(--accent, #6A8EC1); }

/* --- HERO — Pinned during scroll --- */
.hero {
  min-height: 100vh;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  text-align: center;
  padding: calc(var(--nav-height) + 2rem) var(--space-gutter) 4rem;
  position: relative;
}
.hero .overline {
  display: block; margin-bottom: 1.5rem;
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--accent, #6A8EC1);
  letter-spacing: 0.08em; text-transform: uppercase;
}
.hero h1 { max-width: 16ch; letter-spacing: -0.03em; line-height: 1.08; }
.hero .tagline {
  font-size: var(--step-1); color: var(--ink-light, #888);
  max-width: 42ch; margin-top: 1.5rem; line-height: 1.6;
}
.hero .hero-cta {
  display: flex; gap: 1rem; margin-top: 2.5rem;
  flex-wrap: wrap; justify-content: center;
}

/* Pin spacer (GSAP adds this wrapper) */
.pin-spacer { overflow: visible !important; }

/* --- NARRATIVE SECTIONS — Scroll-triggered reveals --- */
.narrative {
  padding-block: var(--space-section);
}
.narrative-block {
  max-width: 680px;
  margin: 0 auto var(--space-section);
  opacity: 0;
  transform: translateY(60px);
}
.narrative-block.is-active {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.8s ease, transform 0.8s ease;
}
.narrative-block h2 { margin-bottom: 1rem; }
.narrative-block p {
  color: var(--ink-light, #888);
  font-size: var(--step-0); line-height: 1.8;
}

/* --- HORIZONTAL SCROLL GALLERY --- */
.gallery-section {
  padding-block: var(--space-section);
  overflow: hidden;
}
.gallery-track {
  display: flex;
  gap: 2rem;
  padding-inline: var(--space-gutter);
  will-change: transform;
}
.gallery-item {
  flex: 0 0 clamp(280px, 35vw, 420px);
  aspect-ratio: 3/4;
  border-radius: 4px;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--accent, #6A8EC1) 15%, var(--paper, #fff)),
    color-mix(in srgb, var(--accent-secondary, #D4A06A) 15%, var(--paper, #fff))
  );
  border-left: 3px solid var(--accent, #6A8EC1);
  display: flex; align-items: flex-end; justify-content: flex-start;
  padding: 1.5rem;
}
.gallery-item .caption {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--ink-light, #888);
  letter-spacing: 0.05em; text-transform: uppercase;
}

/* --- STATS --- */
.stats {
  padding-block: var(--space-section);
  background: color-mix(in srgb, var(--accent, #6A8EC1) 5%, var(--paper, #fff));
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem; text-align: center;
}
.stat-number {
  font-family: var(--font-heading, serif);
  font-size: var(--step-4); font-weight: 700;
  color: var(--accent, #6A8EC1);
  line-height: 1; margin-bottom: 0.5rem;
}
.stat-label {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--ink-light, #888);
  letter-spacing: 0.04em; text-transform: uppercase;
}

/* --- CTA --- */
.cta {
  padding-block: var(--space-section);
  text-align: center;
  background: var(--accent, #6A8EC1);
  color: var(--paper, #fff);
}
.cta h2 { color: var(--paper, #fff); }
.cta p {
  color: color-mix(in srgb, var(--paper, #fff) 80%, transparent);
  margin-inline: auto; margin-top: 1rem; margin-bottom: 2rem;
}

/* --- BUTTONS --- */
.btn {
  display: inline-flex; align-items: center; justify-content: center;
  gap: 0.5rem; padding: 0.85em 2em;
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1); font-weight: 600;
  letter-spacing: 0.06em; text-transform: uppercase;
  text-decoration: none;
  border: 2px solid transparent; border-radius: 2px;
  cursor: pointer; transition: all 0.3s ease;
}
.btn-primary {
  background: var(--accent, #6A8EC1);
  color: var(--paper, #fff);
  border-color: var(--accent, #6A8EC1);
}
.btn-primary:hover {
  background: color-mix(in srgb, var(--accent, #6A8EC1) 85%, #000);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px color-mix(in srgb, var(--accent, #6A8EC1) 30%, transparent);
}
.btn-ghost {
  background: transparent;
  color: var(--ink, #333);
  border-color: var(--ink-light, #888);
}
.btn-ghost:hover {
  background: var(--ink, #333);
  color: var(--paper, #fff);
  border-color: var(--ink, #333);
}
.btn-invert {
  background: var(--paper, #fff);
  color: var(--accent, #6A8EC1);
  border-color: var(--paper, #fff);
}
.btn-invert:hover {
  background: transparent;
  color: var(--paper, #fff);
  border-color: var(--paper, #fff);
}

/* --- FOOTER --- */
.site-footer {
  padding: 3rem var(--space-gutter);
  border-top: 1px solid var(--rule, #ddd);
}
.footer-inner {
  max-width: var(--max-width); margin: 0 auto;
  display: flex; align-items: center; justify-content: space-between;
}
.site-footer p {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--ink-light, #888);
}

/* --- RESPONSIVE --- */
@media (max-width: 768px) {
  .nav-links { display: none; }
  .hero h1 { font-size: var(--step-4); max-width: 100%; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .gallery-item { flex: 0 0 80vw; }
  .footer-inner { flex-direction: column; gap: 1rem; }
}
`;
}

/** @param {object} ctx */
function buildHTML(ctx) {
  const { displayTitle, title, titleZh, styleName, style, fontsImport } = ctx;

  const fontsLink = fontsImport.startsWith('@import')
    ? fontsImport
        .replace("@import url('", '<link rel="preconnect" href="https://fonts.googleapis.com" />\n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n  <link rel="stylesheet" href="')
        .replace("');", '" />')
    : '<!-- Add font imports manually -->';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${displayTitle}</title>
  <meta name="description" content="${title} — scroll-story landing page styled with ${style.name}." />
  ${fontsLink}
  <link rel="stylesheet" href="src/style.css" />
</head>
<body data-style="${styleName}" data-preset="scroll-story">

  <nav class="site-nav" id="site-nav">
    <div class="nav-inner">
      <a href="#" class="brand">${title}</a>
      <ul class="nav-links">
        <li><a href="#narrative">Story</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#stats">Numbers</a></li>
        <li><a href="#cta">Contact</a></li>
      </ul>
    </div>
  </nav>

  <!-- HERO — Pinned during scroll -->
  <section class="hero" id="hero">
    ${titleZh
      ? `<span class="overline">${titleZh}</span>`
      : `<span class="overline">${style.name} &middot; Scroll Story</span>`}
    <h1>${title}</h1>
    <p class="tagline">${titleZh
      ? '向下滚动，开始旅程'
      : 'Scroll down to begin the journey'}</p>
    <div class="hero-cta">
      <a href="#narrative" class="btn btn-primary">${titleZh ? '开始' : 'Begin'}</a>
    </div>
  </section>

  <!-- NARRATIVE — Scroll-triggered reveal blocks -->
  <section class="narrative" id="narrative">
    <div class="container">
      <div class="narrative-block" data-scroll-reveal>
        <span class="overline">${titleZh ? '第一章' : 'Chapter One'}</span>
        <h2>${titleZh ? '起点' : 'The Beginning'}</h2>
        <p>${titleZh
          ? '每一段故事都有一个起点。让我们从这里开始，探索未知的可能。'
          : 'Every story has an origin. This is where intention meets design — a foundation built on purpose.'}</p>
      </div>
      <div class="narrative-block" data-scroll-reveal>
        <span class="overline">${titleZh ? '第二章' : 'Chapter Two'}</span>
        <h2>${titleZh ? '探索' : 'The Journey'}</h2>
        <p>${titleZh
          ? '在探索的路上，我们发现了意想不到的美。每一步都是新的发现。'
          : 'Through the middle passage, complexity gives way to clarity. Each section builds upon the last.'}</p>
      </div>
      <div class="narrative-block" data-scroll-reveal>
        <span class="overline">${titleZh ? '第三章' : 'Chapter Three'}</span>
        <h2>${titleZh ? '发现' : 'The Revelation'}</h2>
        <p>${titleZh
          ? '当一切汇聚在一起，我们看到了完整的画面。这就是故事的力量。'
          : 'When all elements converge, the full picture emerges. This is the power of narrative design.'}</p>
      </div>
    </div>
  </section>

  <!-- GALLERY — Horizontal scroll -->
  <section class="gallery-section" id="gallery">
    <div class="container">
      <div class="section-header">
        <span class="overline">${titleZh ? '精选' : 'Gallery'}</span>
        <h2>${titleZh ? '视觉故事' : 'Visual Stories'}</h2>
      </div>
    </div>
    <div class="gallery-track" id="gallery-track">
      <div class="gallery-item"><span class="caption">${titleZh ? '作品一' : 'Work 01'}</span></div>
      <div class="gallery-item"><span class="caption">${titleZh ? '作品二' : 'Work 02'}</span></div>
      <div class="gallery-item"><span class="caption">${titleZh ? '作品三' : 'Work 03'}</span></div>
      <div class="gallery-item"><span class="caption">${titleZh ? '作品四' : 'Work 04'}</span></div>
      <div class="gallery-item"><span class="caption">${titleZh ? '作品五' : 'Work 05'}</span></div>
    </div>
  </section>

  <!-- STATS -->
  <section class="stats" id="stats">
    <div class="container">
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-number" data-count="${titleZh ? '100' : '100'}" data-suffix="+">0</div>
          <div class="stat-label">${titleZh ? '项目' : 'Projects'}</div>
        </div>
        <div class="stat-item">
          <div class="stat-number" data-count="50" data-suffix="+">0</div>
          <div class="stat-label">${titleZh ? '客户' : 'Clients'}</div>
        </div>
        <div class="stat-item">
          <div class="stat-number" data-count="12">0</div>
          <div class="stat-label">${titleZh ? '年经验' : 'Years'}</div>
        </div>
        <div class="stat-item">
          <div class="stat-number" data-count="98" data-suffix="%">0</div>
          <div class="stat-label">${titleZh ? '满意度' : 'Satisfaction'}</div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta" id="cta">
    <div class="container">
      <h2>${titleZh ? '开始你的故事' : 'Start Your Story'}</h2>
      <p>${titleZh ? '让我们一起创造不凡。' : 'Let us craft something remarkable together.'}</p>
      <a href="#hero" class="btn btn-invert">${titleZh ? '联系我们' : 'Get in Touch'}</a>
    </div>
  </section>

  <footer class="site-footer">
    <div class="footer-inner">
      <span class="brand">${title}</span>
      <p>&copy; ${new Date().getFullYear()} &middot; Built with maestro-creative &middot; scroll-story preset</p>
    </div>
  </footer>

  <!-- Vite module entry -->
  <script type="module" src="/src/main.js"><\/script>
</body>
</html>
`;
}

/** @param {object} ctx */
function buildMainJS(ctx) {
  return `/**
 * ${ctx.title} — scroll-story preset
 * GSAP ScrollTrigger + Lenis smooth scroll
 */

import './style.css';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* --- Lenis smooth scroll --- */
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Sync Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

/* --- Nav scroll shadow --- */
const nav = document.getElementById('site-nav');
if (nav) {
  ScrollTrigger.create({
    start: 'top -40',
    onUpdate: (self) => nav.classList.toggle('scrolled', self.progress > 0),
  });
}

/* --- Hero pin --- */
const hero = document.querySelector('.hero');
if (hero) {
  ScrollTrigger.create({
    trigger: hero,
    start: 'top top',
    end: 'bottom top',
    pin: true,
    pinSpacing: false,
  });

  // Fade out hero on scroll
  gsap.to(hero, {
    opacity: 0,
    scale: 0.95,
    scrollTrigger: {
      trigger: hero,
      start: 'center center',
      end: 'bottom top',
      scrub: 0.5,
    },
  });
}

/* --- Narrative batch reveals --- */
const blocks = gsap.utils.toArray('[data-scroll-reveal]');
blocks.forEach((block) => {
  gsap.fromTo(block,
    { opacity: 0, y: 60 },
    {
      opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: {
        trigger: block,
        start: 'top 80%',
        end: 'top 50%',
        toggleActions: 'play none none reverse',
      },
    }
  );
});

/* --- Horizontal scroll gallery --- */
const galleryTrack = document.getElementById('gallery-track');
const gallerySection = document.querySelector('.gallery-section');
if (galleryTrack && gallerySection) {
  const totalScroll = galleryTrack.scrollWidth - window.innerWidth;

  gsap.to(galleryTrack, {
    x: () => -totalScroll,
    ease: 'none',
    scrollTrigger: {
      trigger: gallerySection,
      start: 'top top',
      end: () => '+=' + totalScroll,
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
    },
  });
}

/* --- Stats count-up --- */
const statsSection = document.getElementById('stats');
if (statsSection) {
  ScrollTrigger.create({
    trigger: statsSection,
    start: 'top 70%',
    once: true,
    onEnter: () => {
      document.querySelectorAll('.stat-number[data-count]').forEach((el) => {
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        if (isNaN(target) || target === 0) return;
        gsap.to({ val: 0 }, {
          val: target,
          duration: 1.6,
          ease: 'power3.out',
          onUpdate() {
            el.textContent = Math.floor(this.targets()[0].val) + suffix;
          },
        });
      });
    },
  });
}

console.log('[maestro-creative] scroll-story preset loaded');
`;
}

module.exports = { buildHTML, buildCSS, buildMainJS, buildPackageJSON };
