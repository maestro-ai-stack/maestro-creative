/** web/templates/default.js — Default preset (CDN animations + art-style tokens) */

/** Generate src/style.css with full design system */
function generateStyleCSS(style, cssVars, fontsImport) {
  return `${fontsImport}

/* Art Style: ${style.name} (${style.era}) */
${cssVars}

/* --- RESET --- */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
body { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
img, picture, video, canvas, svg { display: block; max-width: 100%; }
input, button, textarea, select { font: inherit; }
p, h1, h2, h3, h4, h5, h6 { overflow-wrap: break-word; }

/* --- FLUID TYPOGRAPHY SCALE
   Uses clamp() for seamless scaling between 320px and 1200px viewports --- */
:root {
  --step--2: clamp(0.69rem, 0.66rem + 0.18vw, 0.80rem);
  --step--1: clamp(0.83rem, 0.78rem + 0.29vw, 1.00rem);
  --step-0:  clamp(1.00rem, 0.91rem + 0.43vw, 1.25rem);
  --step-1:  clamp(1.20rem, 1.07rem + 0.63vw, 1.56rem);
  --step-2:  clamp(1.44rem, 1.26rem + 0.89vw, 1.95rem);
  --step-3:  clamp(1.73rem, 1.48rem + 1.24vw, 2.44rem);
  --step-4:  clamp(2.07rem, 1.73rem + 1.70vw, 3.05rem);
  --step-5:  clamp(2.49rem, 2.03rem + 2.31vw, 3.82rem);

  /* Section spacing */
  --space-section: clamp(4rem, 8vw, 8rem);
  --space-gutter:  clamp(1rem, 4vw, 4rem);
  --space-element: clamp(1.5rem, 3vw, 3rem);
  --space-card:    clamp(1.5rem, 2.5vw, 2.5rem);

  /* Layout */
  --max-width: 1200px;
  --nav-height: 4rem;
}

/* --- BASE TYPOGRAPHY --- */
body {
  background: var(--paper, #fff);
  color: var(--ink, #333);
  font-family: var(--font-body, sans-serif);
  font-size: var(--step-0);
  line-height: 1.65;
  min-height: 100vh;
}

h1, h2, h3, h4 {
  font-family: var(--font-heading, serif);
  color: var(--ink, #222);
  line-height: 1.15;
  letter-spacing: -0.02em;
}

h1 { font-size: var(--step-5); }
h2 { font-size: var(--step-3); margin-bottom: var(--space-element); }
h3 { font-size: var(--step-1); }
h4 { font-size: var(--step-0); }

p { max-width: 65ch; }
p + p { margin-top: 1em; }

a {
  color: var(--accent, #6A8EC1);
  text-decoration: none;
  transition: color 0.3s ease;
}
a:hover { color: var(--accent-secondary, #D4A06A); }

.label, .caption, .overline {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--ink-light, #888);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* --- LAYOUT — Sections & Container --- */
.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding-inline: var(--space-gutter);
}

section {
  padding-block: var(--space-section);
}

.section-header {
  text-align: center;
  margin-bottom: var(--space-element);
}
.section-header .overline {
  display: block;
  margin-bottom: 0.75rem;
  color: var(--accent, #6A8EC1);
}
.section-header p {
  margin-inline: auto;
  color: var(--ink-light, #888);
  font-size: var(--step-1);
  margin-top: 1rem;
}

/* --- NAV — Sticky header --- */
.site-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--nav-height);
  display: flex;
  align-items: center;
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
.site-nav .nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: var(--max-width);
  margin: 0 auto;
  width: 100%;
}
.site-nav .brand {
  font-family: var(--font-heading, serif);
  font-size: var(--step-0);
  font-weight: 700;
  color: var(--ink, #222);
  text-decoration: none;
}
.site-nav .nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}
.site-nav .nav-links a {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--ink-light, #888);
  text-decoration: none;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  transition: color 0.3s ease;
}
.site-nav .nav-links a:hover {
  color: var(--accent, #6A8EC1);
}

/* --- HERO — Full viewport --- */
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: calc(var(--nav-height) + 2rem) var(--space-gutter) 4rem;
  position: relative;
  overflow: hidden;
}
.hero .overline {
  display: block;
  margin-bottom: 1.5rem;
  color: var(--accent, #6A8EC1);
}
.hero h1 {
  letter-spacing: -0.03em;
  line-height: 1.08;
  max-width: 16ch;
}
.hero .tagline {
  font-size: var(--step-1);
  color: var(--ink-light, #888);
  max-width: 42ch;
  margin-top: 1.5rem;
  line-height: 1.6;
}
.hero .hero-cta {
  display: flex;
  gap: 1rem;
  margin-top: 2.5rem;
  flex-wrap: wrap;
  justify-content: center;
}
.hero .scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: var(--ink-light, #888);
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--2);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  animation: bounce 2s ease infinite;
}
.hero .scroll-indicator svg {
  width: 24px;
  height: 24px;
  stroke: var(--accent, #6A8EC1);
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
  40% { transform: translateX(-50%) translateY(-8px); }
  60% { transform: translateX(-50%) translateY(-4px); }
}

/* Hero botanical SVG ornament (conditional — for organic/botanical styles) */
.hero-ornament {
  position: absolute;
  top: 15%;
  right: -5%;
  width: 300px;
  height: 400px;
  opacity: 0.12;
  pointer-events: none;
}
.hero-ornament path {
  stroke: var(--accent, #6A8EC1);
  stroke-width: 1.5;
  fill: none;
}

/* --- ABOUT — Two-column layout --- */
.about .about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-element);
  align-items: center;
}
.about .about-text h2 { margin-bottom: 1rem; }
.about .about-text p {
  color: var(--ink-light, #888);
  line-height: 1.8;
}
.about .about-text p + p { margin-top: 1.25em; }
.about .about-visual {
  aspect-ratio: 4/3;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--accent, #6A8EC1) 15%, var(--paper, #fff)),
    color-mix(in srgb, var(--accent-secondary, #D4A06A) 15%, var(--paper, #fff))
  );
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--ink-light, #888);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  border-left: 3px solid var(--accent, #6A8EC1);
}

/* --- FEATURES — Card grid --- */
.features .features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-card);
}

/* --- CARD COMPONENT --- */
.card {
  padding: var(--space-card);
  background: var(--paper, #fff);
  border-left: 3px solid var(--accent, #6A8EC1);
  box-shadow:
    0 1px 3px color-mix(in srgb, var(--ink, #000) 4%, transparent),
    0 4px 12px color-mix(in srgb, var(--ink, #000) 3%, transparent);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow:
    0 4px 8px color-mix(in srgb, var(--ink, #000) 6%, transparent),
    0 12px 32px color-mix(in srgb, var(--ink, #000) 6%, transparent);
}
.card .card-icon {
  width: 48px;
  height: 48px;
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent, #6A8EC1) 12%, var(--paper, #fff));
}
.card .card-icon svg {
  width: 24px;
  height: 24px;
  stroke: var(--accent, #6A8EC1);
  stroke-width: 1.5;
  fill: none;
}
.card h3 { margin-bottom: 0.75rem; }
.card p {
  color: var(--ink-light, #888);
  font-size: var(--step--1);
  line-height: 1.7;
}

/* --- STATS — Counter section --- */
.stats {
  background: color-mix(in srgb, var(--accent, #6A8EC1) 5%, var(--paper, #fff));
}
.stats .stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-card);
  text-align: center;
}
.stat-item .stat-number {
  font-family: var(--font-heading, serif);
  font-size: var(--step-4);
  font-weight: 700;
  color: var(--accent, #6A8EC1);
  line-height: 1;
  margin-bottom: 0.5rem;
}
.stat-item .stat-label {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--ink-light, #888);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

/* --- CTA — Call to action --- */
.cta {
  text-align: center;
  background: var(--accent, #6A8EC1);
  color: var(--paper, #fff);
}
.cta h2 { color: var(--paper, #fff); }
.cta p {
  color: color-mix(in srgb, var(--paper, #fff) 80%, transparent);
  margin-inline: auto;
  font-size: var(--step-0);
  margin-top: 1rem;
  margin-bottom: 2rem;
}

/* --- BUTTONS — Primary + Ghost + Invert variants --- */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.85em 2em;
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  border: 2px solid transparent;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.3s ease;
}
.btn-primary {
  background: var(--accent, #6A8EC1);
  color: var(--paper, #fff);
  border-color: var(--accent, #6A8EC1);
}
.btn-primary:hover {
  background: color-mix(in srgb, var(--accent, #6A8EC1) 85%, #000);
  border-color: color-mix(in srgb, var(--accent, #6A8EC1) 85%, #000);
  color: var(--paper, #fff);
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
  border-color: var(--ink, #333);
  color: var(--paper, #fff);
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
  text-align: center;
}
.site-footer .footer-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.site-footer .brand {
  font-family: var(--font-heading, serif);
  font-weight: 700;
  color: var(--ink, #222);
}
.site-footer p {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--2);
  color: var(--ink-light, #888);
}

/* --- RESPONSIVE GRID UTILITIES --- */
.grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-card); }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-card); }
.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-card); }

/* --- RESPONSIVE — Mobile first breakpoints --- */
@media (max-width: 1024px) {
  .features .features-grid { grid-template-columns: repeat(2, 1fr); }
  .stats .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 2rem; }
  .grid-4 { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .site-nav .nav-links { display: none; }
  .hero h1 { font-size: var(--step-4); max-width: 100%; }
  .hero .tagline { font-size: var(--step-0); }
  .about .about-grid { grid-template-columns: 1fr; gap: 2rem; }
  .about .about-visual { order: -1; }
  .features .features-grid { grid-template-columns: 1fr; }
  .stats .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; }
  .site-footer .footer-inner { flex-direction: column; gap: 1rem; }
  .hero-ornament { display: none; }
}

/* --- AOS overrides --- */
[data-aos] {
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important;
}

/* --- PRINT STYLES --- */
@media print {
  .site-nav, .scroll-indicator, .hero-ornament { display: none; }
  body { font-size: 11pt; line-height: 1.5; color: #000; background: #fff; }
  h1 { font-size: 24pt; }
  h2 { font-size: 18pt; }
  h3 { font-size: 14pt; }
  section { padding-block: 1.5rem; break-inside: avoid; }
  .card { box-shadow: none; border: 1px solid #ccc; break-inside: avoid; }
  .cta { background: #f5f5f5; color: #000; }
  .cta h2, .cta p { color: #000; }
  .btn { border: 1px solid #000; }
  a { color: #000; text-decoration: underline; }
  a[href^="http"]::after { content: " (" attr(href) ")"; font-size: 9pt; }
}
`;
}

/** Generate the full landing page index.html */
function generateIndexHTML({
  displayTitle, title, titleZh, styleName, style, fontsImport, hasBotanical,
}) {
  const botanicalSVG = hasBotanical ? `
      <!-- Botanical vine ornament (drawn by vivus.js) -->
      <svg class="hero-ornament" id="hero-vine" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
        <path d="M100,280 C100,250 80,230 90,200 C100,170 120,180 110,150 C100,120 70,130 80,100 C90,70 120,80 110,50 C100,20 90,10 95,0" />
        <path d="M90,200 C70,190 50,200 40,185 C30,170 50,160 55,150" />
        <path d="M110,150 C130,140 150,150 155,135 C160,120 140,110 135,105" />
        <path d="M80,100 C60,90 45,100 35,85 C25,70 45,60 50,55" />
        <path d="M110,50 C125,45 140,55 145,42 C150,30 135,22 130,20" />
        <path d="M90,200 C95,195 105,198 108,192" />
        <path d="M80,100 C85,95 95,98 98,92" />
      </svg>` : '';

  // Build Google Fonts <link> tags from the @import statement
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
  <meta name="description" content="${title} — a landing page styled with ${style.name} design language." />

  <!-- Google Fonts -->
  ${fontsLink}

  <!-- AOS — Scroll reveal animations -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css" />

  <!-- Project styles (works with Vite dev server or as static file) -->
  <link rel="stylesheet" href="src/style.css" />
</head>
<body data-style="${styleName}">

  <!-- ============================================================
       NAV — Sticky header with anchor links
       ============================================================ -->
  <nav class="site-nav" id="site-nav">
    <div class="nav-inner">
      <a href="#" class="brand">${title}</a>
      <ul class="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#stats">Numbers</a></li>
        <li><a href="#cta">Contact</a></li>
      </ul>
    </div>
  </nav>

  <!-- ============================================================
       HERO — Full viewport, centered brand
       ============================================================ -->
  <section class="hero" id="hero">
    ${titleZh ? `<span class="overline">${titleZh}</span>` : `<span class="overline">${style.name} &middot; ${style.period}</span>`}
    <h1>${title}</h1>
    <p class="tagline">${titleZh
      ? `在自然中找到自己<br><em style="font-size:0.7em;color:var(--ink-light)">Find yourself in nature</em>`
      : `A design-driven experience built with the visual language of <em>${style.name}</em> — where aesthetics meet intention.`}</p>
    <div class="hero-cta">
      <a href="#features" class="btn btn-primary">${titleZh ? '探索体验' : 'Explore'}</a>
      <a href="#about" class="btn btn-ghost">${titleZh ? '了解更多' : 'Learn More'}</a>
    </div>
    <div class="scroll-indicator">
      <span>Scroll</span>
      <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </div>${botanicalSVG}
  </section>

  <!-- ============================================================
       ABOUT — Two-column: text + visual
       ============================================================ -->
  <section class="about" id="about">
    <div class="container">
      <div class="about-grid">
        <div class="about-text" data-aos="fade-right">
          <span class="overline">${titleZh ? '关于我们' : 'About'}</span>
          <h2>${titleZh ? '源于自然的初心' : 'Crafted with Purpose'}</h2>
          ${titleZh ? `<p class="zh">每一次旅程都是一场与自然的对话。我们相信，当都市人走进森林，聆听风声与鸟鸣，内心的焦虑会被大地温柔地接纳。</p>
          <p class="en" style="color:var(--ink-light);font-size:0.9em">Every journey is a dialogue with nature. We believe that when urbanites step into the forest and listen to the wind and birdsong, the earth gently embraces their anxieties.</p>`
          : `<p>Every visual decision draws from the ${style.name} tradition — ${style.era} era sensibilities translated into modern digital form. The result is a page that feels intentional, not templated.</p>
          <p>Typography, color, spacing, and rhythm all derive from a unified set of design tokens, ensuring consistency from hero to footer.</p>`}
        </div>
        <div class="about-visual" data-aos="fade-left">
          <div style="aspect-ratio:4/3;background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 20%,var(--paper)),color-mix(in srgb,var(--accent-secondary,var(--accent)) 15%,var(--paper)));border-radius:4px;display:flex;align-items:center;justify-content:center;border-left:3px solid var(--accent)">
            <span style="font-family:var(--font-label);font-size:0.8rem;color:var(--ink-light);letter-spacing:0.05em;text-transform:uppercase">${titleZh ? '品牌图片' : 'Visual Placeholder'}</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============================================================
       FEATURES — 3-card grid with staggered AOS
       ============================================================ -->
  <section class="features" id="features">
    <div class="container">
      <div class="section-header" data-aos="fade-up">
        <span class="overline">${titleZh ? '核心体验' : 'Features'}</span>
        <h2>${titleZh ? '三大森系体验' : 'What Sets This Apart'}</h2>
        <p>${titleZh ? '每一种体验都经过精心策划，让你与自然深度连接。' : 'Design-system thinking applied to every pixel.'}</p>
      </div>
      <div class="features-grid">
        <div class="card" data-aos="fade-up" data-aos-delay="0">
          <div class="card-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
              <line x1="9" y1="9" x2="9.01" y2="9"></line>
              <line x1="15" y1="9" x2="15.01" y2="9"></line>
            </svg>
          </div>
          <h3>${titleZh ? '古树冥想' : 'Art-Directed Design'}</h3>
          <p>${titleZh ? '在百年古树下静坐冥想，感受大地的脉动与森林的呼吸。' : `Visual language drawn from the <strong>${style.era}</strong> era — not generic templates, but historically informed aesthetics with modern execution.`}</p>
          ${titleZh ? '<p style="color:var(--ink-light);font-size:0.85em;font-style:italic">Ancient Tree Meditation</p>' : ''}
        </div>
        <div class="card" data-aos="fade-up" data-aos-delay="100">
          <div class="card-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="4 7 4 4 20 4 20 7"></polyline>
              <line x1="9" y1="20" x2="15" y2="20"></line>
              <line x1="12" y1="4" x2="12" y2="20"></line>
            </svg>
          </div>
          <h3>${titleZh ? '溪谷徒步' : 'Curated Typography'}</h3>
          <p>${titleZh ? '沿着溪流深入峡谷，穿越原始森林与苔藓石阶，聆听水声与鸟鸣的交响。' : 'A carefully selected font stack loaded from Google Fonts — heading, body, and label faces that work in harmony.'}</p>
          ${titleZh ? '<p style="color:var(--ink-light);font-size:0.85em;font-style:italic">Valley Hiking</p>' : ''}
        </div>
        <div class="card" data-aos="fade-up" data-aos-delay="200">
          <div class="card-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="3" y1="9" x2="21" y2="9"></line>
              <line x1="9" y1="21" x2="9" y2="9"></line>
            </svg>
          </div>
          <h3>${titleZh ? '星空露营' : 'Design Tokens'}</h3>
          <p>${titleZh ? '远离光污染的营地，仰望银河与流星，在篝火旁分享旅途的感悟。' : 'CSS custom properties for color, spacing, and type — ensuring consistency and making customization effortless.'}</p>
          ${titleZh ? '<p style="color:var(--ink-light);font-size:0.85em;font-style:italic">Stargazing Camp</p>' : ''}
        </div>
      </div>
    </div>
  </section>

  <!-- ============================================================
       STATS — 4 numbers with countUp animation
       ============================================================ -->
  <section class="stats" id="stats">
    <div class="container">
      <div class="stats-grid">
        <div class="stat-item" data-aos="fade-up" data-aos-delay="0">
          <div class="stat-number" data-count="${titleZh ? '16' : '12'}">0</div>
          <div class="stat-label">${titleZh ? '皮质醇降低 %' : 'Design Tokens'}</div>
        </div>
        <div class="stat-item" data-aos="fade-up" data-aos-delay="100">
          <div class="stat-number" data-count="${titleZh ? '40' : '3'}">0</div>
          <div class="stat-label">${titleZh ? '焦虑指数降幅 %' : 'Font Families'}</div>
        </div>
        <div class="stat-item" data-aos="fade-up" data-aos-delay="200">
          <div class="stat-number" data-count="${titleZh ? '92' : '100'}" data-suffix="${titleZh ? '' : '%'}">0</div>
          <div class="stat-label">${titleZh ? 'NPS 体验评分' : 'Responsive'}</div>
        </div>
        <div class="stat-item" data-aos="fade-up" data-aos-delay="300">
          <div class="stat-number" data-count="${titleZh ? '700' : '0'}" data-suffix="${titleZh ? '+' : ''}">${titleZh ? '0' : 'A+'}</div>
          <div class="stat-label">${titleZh ? '小时森林疗愈' : 'Lighthouse Score'}</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============================================================
       CTA — Accent background, centered
       ============================================================ -->
  <section class="cta" id="cta">
    <div class="container">
      <div data-aos="zoom-in">
        <h2>${titleZh ? '开启你的森径之旅' : 'Ready to Begin?'}</h2>
        <p>${titleZh ? '让我们一起，在自然中找到自己。' : 'Start building on top of this foundation. Every element is customizable through design tokens.'}</p>
        <a href="#hero" class="btn btn-invert">${titleZh ? '立即预约' : 'Get Started'}</a>
      </div>
    </div>
  </section>

  <!-- ============================================================
       FOOTER — Minimal
       ============================================================ -->
  <footer class="site-footer">
    <div class="footer-inner">
      <span class="brand">${title}</span>
      <p>&copy; ${new Date().getFullYear()} &middot; Built with maestro-creative &middot; Style: ${style.name}</p>
    </div>
  </footer>

  <!-- ============================================================
       SCRIPTS — CDN libraries + initialization
       ============================================================ -->
  <!-- anime.js — Timeline sequencing (17KB) -->
  <script src="https://cdn.jsdelivr.net/npm/animejs@3.2.2/lib/anime.min.js"><\/script>
  <!-- AOS — Scroll reveal -->
  <script src="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js"><\/script>
  <!-- vivus.js — SVG path drawing -->
  <script src="https://cdn.jsdelivr.net/npm/vivus@0.4.6/dist/vivus.min.js"><\/script>

  <!-- Vite module entry (for dev server / build) -->
  <script type="module" src="/src/main.js"><\/script>

  <!-- Inline init (works without Vite for static preview) -->
  <script>
    document.addEventListener('DOMContentLoaded', function () {
      /* --- AOS Init --- */
      if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 800, once: true, offset: 100 });
      }

      /* --- Nav scroll shadow --- */
      var nav = document.getElementById('site-nav');
      if (nav) {
        window.addEventListener('scroll', function () {
          nav.classList.toggle('scrolled', window.scrollY > 40);
        }, { passive: true });
      }

      /* --- CountUp on stats via IntersectionObserver --- */
      var statsSection = document.getElementById('stats');
      if (statsSection && 'IntersectionObserver' in window) {
        var animated = false;
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !animated) {
              animated = true;
              document.querySelectorAll('.stat-number[data-count]').forEach(function (el) {
                var target = parseInt(el.getAttribute('data-count'), 10);
                var suffix = el.getAttribute('data-suffix') || '';
                if (isNaN(target) || target === 0) return;
                var start = 0;
                var duration = 1600;
                var startTime = null;
                function step(timestamp) {
                  if (!startTime) startTime = timestamp;
                  var progress = Math.min((timestamp - startTime) / duration, 1);
                  var eased = 1 - Math.pow(1 - progress, 3);
                  el.textContent = Math.floor(eased * target) + suffix;
                  if (progress < 1) requestAnimationFrame(step);
                }
                requestAnimationFrame(step);
              });
            }
          });
        }, { threshold: 0.3 });
        observer.observe(statsSection);
      }

      /* --- Hero entrance animation with anime.js --- */
      if (typeof anime !== 'undefined') {
        anime.timeline({ easing: 'easeOutExpo' })
          .add({ targets: '.hero .overline', opacity: [0, 1], translateY: [20, 0], duration: 800, delay: 200 })
          .add({ targets: '.hero h1', opacity: [0, 1], translateY: [40, 0], duration: 1000 }, '-=600')
          .add({ targets: '.hero .tagline', opacity: [0, 1], translateY: [20, 0], duration: 800 }, '-=700')
          .add({ targets: '.hero .hero-cta', opacity: [0, 1], translateY: [20, 0], duration: 800 }, '-=600')
          .add({ targets: '.hero .scroll-indicator', opacity: [0, 1], duration: 600 }, '-=400');
      }

      /* --- Vivus SVG vine drawing (botanical/organic styles) --- */
      var vine = document.getElementById('hero-vine');
      if (vine && typeof Vivus !== 'undefined') {
        new Vivus('hero-vine', { type: 'delayed', duration: 200, animTimingFunction: Vivus.EASE });
      }
    });
  <\/script>
</body>
</html>
`;
}

/** Generate the Vite module entry point (src/main.js) */
function generateMainJS(title, styleName, style) {
  return `/**
 * ${title} — main entry (Vite module)
 * Style: ${style.name} (${style.era})
 *
 * This file is loaded as a Vite module during development.
 * Core interactions are inlined in index.html for static-file compatibility.
 * Use this file for additional Vite-specific imports or custom logic.
 */

import './style.css';

console.log('[maestro-creative] Style: ${styleName}');
console.log('[maestro-creative] Vite module loaded — add custom logic here');
`;
}

/* --- Preset interface (ctx: { style, cssVars, fontsImport, displayTitle, title, titleZh, styleName, hasBotanical, projectName }) --- */
const buildCSS     = (ctx) => generateStyleCSS(ctx.style, ctx.cssVars, ctx.fontsImport);
const buildHTML    = (ctx) => generateIndexHTML(ctx);
const buildMainJS  = (ctx) => generateMainJS(ctx.title, ctx.styleName, ctx.style);
const buildPackageJSON = (ctx) => ({
  name: ctx.projectName, version: '1.0.0', private: true, type: 'module',
  description: `Web: ${ctx.displayTitle}`,
  scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
  devDependencies: { vite: '^6.0.0' },
});

module.exports = {
  generateStyleCSS, generateIndexHTML, generateMainJS,
  buildCSS, buildHTML, buildMainJS, buildPackageJSON,
};
