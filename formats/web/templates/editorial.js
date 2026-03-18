/**
 * editorial preset — Magazine-style parallax, CSS-only (no heavy JS deps).
 *
 * CSS scroll-driven animations, parallax depth layers, asymmetric magazine grid,
 * pull quotes, and large typography. Minimal JS for nav shadow + IntersectionObserver.
 */

function buildPackageJSON(ctx) {
  return {
    name: ctx.projectName,
    version: '1.0.0',
    private: true,
    type: 'module',
    description: `Web (editorial): ${ctx.displayTitle}`,
    scripts: {
      dev: 'vite',
      build: 'vite build',
      preview: 'vite preview',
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
  font-family: var(--font-body, serif);
  font-size: clamp(1rem, 0.91rem + 0.43vw, 1.25rem);
  line-height: 1.75;
  overflow-x: hidden;
}

:root {
  --step--2: clamp(0.69rem, 0.66rem + 0.18vw, 0.80rem);
  --step--1: clamp(0.83rem, 0.78rem + 0.29vw, 1.00rem);
  --step-0:  clamp(1.00rem, 0.91rem + 0.43vw, 1.25rem);
  --step-1:  clamp(1.20rem, 1.07rem + 0.63vw, 1.56rem);
  --step-2:  clamp(1.44rem, 1.26rem + 0.89vw, 1.95rem);
  --step-3:  clamp(1.73rem, 1.48rem + 1.24vw, 2.44rem);
  --step-4:  clamp(2.07rem, 1.73rem + 1.70vw, 3.05rem);
  --step-5:  clamp(2.49rem, 2.03rem + 2.31vw, 3.82rem);
  --step-6:  clamp(3.00rem, 2.40rem + 3.00vw, 4.77rem);
  --space-section: clamp(4rem, 8vw, 8rem);
  --space-gutter:  clamp(1rem, 4vw, 4rem);
  --space-card:    clamp(1.5rem, 2.5vw, 2.5rem);
  --max-width: 1200px;
  --max-width-narrow: 720px;
  --nav-height: 4rem;
}

h1, h2, h3, h4 {
  font-family: var(--font-heading, serif);
  color: var(--ink, #222);
  line-height: 1.1;
  letter-spacing: -0.03em;
}
h1 { font-size: var(--step-6); }
h2 { font-size: var(--step-4); }
h3 { font-size: var(--step-2); }
p { max-width: 65ch; }
p + p { margin-top: 1.25em; }

a {
  color: var(--accent, #6A8EC1);
  text-decoration: none;
  transition: color 0.3s ease;
}

.label, .overline {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--ink-light, #888);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding-inline: var(--space-gutter);
}
.container-narrow {
  max-width: var(--max-width-narrow);
  margin: 0 auto;
  padding-inline: var(--space-gutter);
}

/* --- NAV --- */
.site-nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  height: var(--nav-height);
  display: flex; align-items: center;
  padding-inline: var(--space-gutter);
  background: color-mix(in srgb, var(--paper, #fff) 90%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}
.site-nav.scrolled {
  border-bottom-color: var(--rule, #ddd);
  box-shadow: 0 1px 12px color-mix(in srgb, var(--ink, #000) 5%, transparent);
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
  font-size: var(--step--2);
  color: var(--ink-light, #888);
  text-decoration: none; letter-spacing: 0.06em; text-transform: uppercase;
  transition: color 0.3s ease;
}
.nav-links a:hover { color: var(--accent, #6A8EC1); }

/* --- HERO — Editorial masthead --- */
.hero-editorial {
  min-height: 100vh;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  text-align: center;
  padding: calc(var(--nav-height) + 4rem) var(--space-gutter) 6rem;
  position: relative;
}
.hero-editorial .issue-label {
  display: block; margin-bottom: 2rem;
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--2);
  color: var(--accent, #6A8EC1);
  letter-spacing: 0.15em; text-transform: uppercase;
}
.hero-editorial h1 {
  max-width: 14ch;
  letter-spacing: -0.04em;
}
.hero-editorial .deck {
  font-family: var(--font-body, serif);
  font-size: var(--step-1);
  font-style: italic;
  color: var(--ink-light, #888);
  max-width: 50ch;
  margin-top: 2rem;
  line-height: 1.6;
}
.hero-editorial .byline {
  margin-top: 2.5rem;
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--2);
  color: var(--ink-light, #888);
  letter-spacing: 0.06em; text-transform: uppercase;
}
.hero-editorial .divider {
  width: 60px; height: 2px;
  background: var(--accent, #6A8EC1);
  margin: 2rem auto 0;
}

/* --- PARALLAX DEPTH LAYERS --- */
.parallax-section {
  position: relative;
  overflow: hidden;
  padding-block: var(--space-section);
}
.parallax-bg {
  position: absolute; inset: -20% 0;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--accent, #6A8EC1) 8%, var(--paper, #fff)),
    color-mix(in srgb, var(--accent-secondary, #D4A06A) 6%, var(--paper, #fff))
  );
  z-index: 0;
  transform: translateZ(-1px) scale(1.5);
}

/* CSS scroll-driven animations (progressive enhancement) */
@supports (animation-timeline: view()) {
  .parallax-bg {
    animation: parallaxShift linear both;
    animation-timeline: view();
    animation-range: entry 0% exit 100%;
  }
  @keyframes parallaxShift {
    from { transform: translateY(-15%); }
    to   { transform: translateY(15%); }
  }

  .reveal-on-scroll {
    animation: revealUp linear both;
    animation-timeline: view();
    animation-range: entry 10% entry 40%;
  }
  @keyframes revealUp {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .fade-in-view {
    animation: fadeInView linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 30%;
  }
  @keyframes fadeInView {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
}

/* Fallback for browsers without scroll-driven animations */
@supports not (animation-timeline: view()) {
  .reveal-on-scroll,
  .fade-in-view {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .reveal-on-scroll.is-visible,
  .fade-in-view.is-visible {
    opacity: 1;
    transform: translateY(0);
  }
}

/* --- MAGAZINE GRID — Asymmetric columns --- */
.magazine-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: var(--space-section) var(--space-gutter);
  align-items: start;
}
.magazine-grid.reverse {
  grid-template-columns: 1fr 1.4fr;
}

.article-body h2 { margin-bottom: 1.5rem; }
.article-body p {
  color: var(--ink, #333);
  line-height: 1.85;
}

.article-visual {
  position: relative;
}
.article-visual .visual-placeholder {
  aspect-ratio: 3/4;
  background: linear-gradient(
    160deg,
    color-mix(in srgb, var(--accent, #6A8EC1) 12%, var(--paper, #fff)),
    color-mix(in srgb, var(--accent-secondary, #D4A06A) 10%, var(--paper, #fff))
  );
  border-left: 3px solid var(--accent, #6A8EC1);
  display: flex; align-items: center; justify-content: center;
}
.article-visual .visual-placeholder span {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--2);
  color: var(--ink-light, #888);
  letter-spacing: 0.06em; text-transform: uppercase;
}

/* --- PULL QUOTE --- */
.pull-quote {
  padding: var(--space-section) var(--space-gutter);
  text-align: center;
  position: relative;
}
.pull-quote blockquote {
  font-family: var(--font-heading, serif);
  font-size: var(--step-3);
  font-style: italic;
  color: var(--ink, #222);
  max-width: 28ch;
  margin: 0 auto;
  line-height: 1.35;
  letter-spacing: -0.02em;
}
.pull-quote blockquote::before {
  content: '\\201C';
  display: block;
  font-size: var(--step-5);
  color: var(--accent, #6A8EC1);
  line-height: 1;
  margin-bottom: 0.5rem;
}
.pull-quote cite {
  display: block;
  margin-top: 1.5rem;
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--2);
  font-style: normal;
  color: var(--ink-light, #888);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* --- FULL-BLEED IMAGE --- */
.full-bleed {
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  aspect-ratio: 21/9;
  background: linear-gradient(
    to right,
    color-mix(in srgb, var(--accent, #6A8EC1) 10%, var(--paper, #fff)),
    color-mix(in srgb, var(--accent-secondary, #D4A06A) 10%, var(--paper, #fff))
  );
  display: flex; align-items: center; justify-content: center;
}
.full-bleed span {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--ink-light, #888);
  letter-spacing: 0.06em; text-transform: uppercase;
}

/* --- CTA --- */
.cta-editorial {
  padding: var(--space-section) var(--space-gutter);
  text-align: center;
}
.cta-editorial h2 { margin-bottom: 1rem; }
.cta-editorial p {
  color: var(--ink-light, #888);
  margin-inline: auto;
  margin-bottom: 2rem;
}

/* --- BUTTONS --- */
.btn {
  display: inline-flex; align-items: center; justify-content: center;
  gap: 0.5rem; padding: 0.85em 2em;
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1); font-weight: 600;
  letter-spacing: 0.06em; text-transform: uppercase;
  text-decoration: none;
  border: 2px solid transparent; border-radius: 0;
  cursor: pointer; transition: all 0.3s ease;
}
.btn-primary {
  background: var(--ink, #222);
  color: var(--paper, #fff);
  border-color: var(--ink, #222);
}
.btn-primary:hover {
  background: var(--accent, #6A8EC1);
  border-color: var(--accent, #6A8EC1);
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
.site-footer .brand { color: var(--ink, #222); }
.site-footer p {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--2);
  color: var(--ink-light, #888);
}

/* --- RESPONSIVE --- */
@media (max-width: 1024px) {
  .magazine-grid,
  .magazine-grid.reverse {
    grid-template-columns: 1fr;
  }
  .article-visual { order: -1; }
}
@media (max-width: 768px) {
  .nav-links { display: none; }
  .hero-editorial h1 { font-size: var(--step-4); }
  .pull-quote blockquote { font-size: var(--step-2); }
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
  <meta name="description" content="${title} — editorial magazine-style page styled with ${style.name}." />
  ${fontsLink}
  <link rel="stylesheet" href="src/style.css" />
</head>
<body data-style="${styleName}" data-preset="editorial">

  <nav class="site-nav" id="site-nav">
    <div class="nav-inner">
      <a href="#" class="brand">${title}</a>
      <ul class="nav-links">
        <li><a href="#story">Story</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#cta">Subscribe</a></li>
      </ul>
    </div>
  </nav>

  <!-- HERO — Editorial masthead -->
  <section class="hero-editorial" id="hero">
    <span class="issue-label">${titleZh ? '本期专题' : 'Feature Story'}</span>
    <h1>${title}</h1>
    <p class="deck">${titleZh
      ? '一场关于美学与意义的深度对话'
      : 'A deep conversation between aesthetics and meaning'}</p>
    <p class="byline">${titleZh
      ? '文 / 编辑部'
      : `By the Editors &middot; ${style.name} Issue`}</p>
    <div class="divider"></div>
  </section>

  <!-- ARTICLE — Asymmetric magazine grid -->
  <section class="parallax-section" id="story">
    <div class="parallax-bg"></div>
    <div class="container">
      <div class="magazine-grid">
        <div class="article-body reveal-on-scroll">
          <span class="overline">${titleZh ? '第一节' : 'Section One'}</span>
          <h2>${titleZh ? '设计的起源' : 'The Origin of Design'}</h2>
          <p>${titleZh
            ? '每一个伟大的设计都始于一个问题。不是"如何让它更漂亮"，而是"如何让它更有意义"。当我们回到设计的本源，发现最持久的美来自最诚实的表达。'
            : 'Every great design begins with a question. Not "how to make it prettier," but "how to make it meaningful." When we return to the origin of design, the most enduring beauty comes from the most honest expression.'}</p>
          <p>${titleZh
            ? '在这个信息过载的时代，克制是最稀缺的品质。少，但更好。'
            : 'In an age of information overload, restraint is the scarcest quality. Less, but better.'}</p>
        </div>
        <div class="article-visual reveal-on-scroll">
          <div class="visual-placeholder">
            <span>${titleZh ? '编辑配图' : 'Editorial Image'}</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- PULL QUOTE -->
  <section class="pull-quote fade-in-view">
    <blockquote>${titleZh
      ? '好的设计是尽可能少的设计'
      : 'Good design is as little design as possible'}</blockquote>
    <cite>${titleZh ? '迪特 · 拉姆斯' : 'Dieter Rams'}</cite>
  </section>

  <!-- FULL-BLEED VISUAL -->
  <div class="full-bleed fade-in-view" id="gallery">
    <span>${titleZh ? '全幅图片占位' : 'Full-bleed Image Placeholder'}</span>
  </div>

  <!-- ARTICLE SECTION TWO — Reversed grid -->
  <section class="parallax-section">
    <div class="container">
      <div class="magazine-grid reverse">
        <div class="article-visual reveal-on-scroll">
          <div class="visual-placeholder">
            <span>${titleZh ? '编辑配图' : 'Editorial Image'}</span>
          </div>
        </div>
        <div class="article-body reveal-on-scroll">
          <span class="overline">${titleZh ? '第二节' : 'Section Two'}</span>
          <h2>${titleZh ? '工艺与细节' : 'Craft & Detail'}</h2>
          <p>${titleZh
            ? '真正的品质藏在看不见的地方。接缝的处理、留白的比例、字距的微调——这些微小的决定汇聚成一种无法言说的"对"的感觉。'
            : 'True quality hides in the invisible. The treatment of seams, the proportion of whitespace, the micro-adjustment of kerning — these small decisions converge into an ineffable sense of "rightness."'}</p>
          <p>${titleZh
            ? '我们不追求完美，我们追求诚实。每一个元素都必须证明自己存在的价值。'
            : 'We do not chase perfection; we chase honesty. Every element must justify its existence.'}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta-editorial" id="cta">
    <div class="container-narrow">
      <span class="overline">${titleZh ? '订阅' : 'Subscribe'}</span>
      <h2>${titleZh ? '不错过每一期' : 'Never Miss an Issue'}</h2>
      <p>${titleZh
        ? '加入我们的读者社群，获取最新的设计洞察与故事。'
        : 'Join our readers for the latest design insights and stories.'}</p>
      <a href="#hero" class="btn btn-primary">${titleZh ? '立即订阅' : 'Subscribe Now'}</a>
    </div>
  </section>

  <footer class="site-footer">
    <div class="footer-inner">
      <span class="brand">${title}</span>
      <p>&copy; ${new Date().getFullYear()} &middot; Built with maestro-creative &middot; editorial preset</p>
    </div>
  </footer>

  <script type="module" src="/src/main.js"><\/script>
</body>
</html>
`;
}

/** @param {object} ctx */
function buildMainJS(ctx) {
  return `/**
 * ${ctx.title} — editorial preset
 * Minimal JS: nav scroll shadow + IntersectionObserver fallback for reveals
 */

import './style.css';

/* --- Nav scroll shadow --- */
const nav = document.getElementById('site-nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* --- IntersectionObserver fallback for browsers without scroll-driven animations --- */
const supportsScrollTimeline = CSS.supports('animation-timeline', 'view()');

if (!supportsScrollTimeline) {
  const revealElements = document.querySelectorAll('.reveal-on-scroll, .fade-in-view');

  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  }
}

console.log('[maestro-creative] editorial preset loaded');
console.log('[maestro-creative] scroll-driven animations:', supportsScrollTimeline ? 'native' : 'IntersectionObserver fallback');
`;
}

module.exports = { buildHTML, buildCSS, buildMainJS, buildPackageJSON };
