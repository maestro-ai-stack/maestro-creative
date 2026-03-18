/**
 * 3d-hero preset — Three.js hero section + standard landing page below.
 *
 * Generates a canvas-based 3D hero (rotating geometry, particles, bloom)
 * that scroll-fades into standard 2D content sections.
 */

function buildPackageJSON(ctx) {
  return {
    name: ctx.projectName,
    version: '1.0.0',
    private: true,
    type: 'module',
    description: `Web (3d-hero): ${ctx.displayTitle}`,
    scripts: {
      dev: 'vite',
      build: 'vite build',
      preview: 'vite preview',
    },
    dependencies: {
      three: '^0.170.0',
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
html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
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
  --space-card:    clamp(1.5rem, 2.5vw, 2.5rem);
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

/* --- 3D HERO CANVAS --- */
.hero-3d {
  position: relative;
  height: 100vh;
  overflow: hidden;
  background: var(--ink, #111);
}
.hero-3d canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.hero-overlay {
  position: absolute;
  inset: 0;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  text-align: center;
  z-index: 2;
  padding: var(--space-gutter);
  pointer-events: none;
}
.hero-overlay > * { pointer-events: auto; }
.hero-overlay .overline {
  display: block; margin-bottom: 1.5rem;
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--accent, #6A8EC1);
  letter-spacing: 0.08em; text-transform: uppercase;
}
.hero-overlay h1 {
  color: var(--paper, #fff);
  max-width: 16ch; letter-spacing: -0.03em; line-height: 1.08;
}
.hero-overlay .tagline {
  font-size: var(--step-1);
  color: color-mix(in srgb, var(--paper, #fff) 70%, transparent);
  max-width: 42ch; margin-top: 1.5rem; line-height: 1.6;
}
.hero-overlay .hero-cta {
  display: flex; gap: 1rem; margin-top: 2.5rem;
  flex-wrap: wrap; justify-content: center;
}

/* Scroll fade transition from 3D to 2D */
.hero-3d::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 30vh;
  background: linear-gradient(to bottom, transparent, var(--paper, #fff));
  z-index: 3;
  pointer-events: none;
}

/* --- NAV --- */
.site-nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  height: var(--nav-height);
  display: flex; align-items: center;
  padding-inline: var(--space-gutter);
  background: transparent;
  transition: background 0.3s ease, box-shadow 0.3s ease;
}
.site-nav.scrolled {
  background: color-mix(in srgb, var(--paper, #fff) 90%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 2px 20px color-mix(in srgb, var(--ink, #000) 8%, transparent);
}
.nav-inner {
  display: flex; align-items: center; justify-content: space-between;
  max-width: var(--max-width); margin: 0 auto; width: 100%;
}
.brand {
  font-family: var(--font-heading, serif);
  font-size: var(--step-0); font-weight: 700;
  color: var(--paper, #fff); text-decoration: none;
  transition: color 0.3s ease;
}
.site-nav.scrolled .brand { color: var(--ink, #222); }
.nav-links {
  display: flex; gap: 2rem; list-style: none;
}
.nav-links a {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: color-mix(in srgb, var(--paper, #fff) 80%, transparent);
  text-decoration: none; letter-spacing: 0.04em; text-transform: uppercase;
  transition: color 0.3s ease;
}
.nav-links a:hover { color: var(--accent, #6A8EC1); }
.site-nav.scrolled .nav-links a { color: var(--ink-light, #888); }

/* --- SECTIONS --- */
section { padding-block: var(--space-section); }
.section-header {
  text-align: center;
  margin-bottom: clamp(2rem, 4vw, 4rem);
}
.section-header .overline {
  display: block; margin-bottom: 0.75rem;
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--accent, #6A8EC1);
  letter-spacing: 0.08em; text-transform: uppercase;
}
.section-header p {
  margin-inline: auto;
  color: var(--ink-light, #888);
  font-size: var(--step-1);
  margin-top: 1rem;
}

/* --- CARD GRID --- */
.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-card);
}
.card {
  padding: var(--space-card);
  background: var(--paper, #fff);
  border-left: 3px solid var(--accent, #6A8EC1);
  box-shadow:
    0 1px 3px color-mix(in srgb, var(--ink, #000) 4%, transparent),
    0 4px 12px color-mix(in srgb, var(--ink, #000) 3%, transparent);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow:
    0 4px 8px color-mix(in srgb, var(--ink, #000) 6%, transparent),
    0 12px 32px color-mix(in srgb, var(--ink, #000) 6%, transparent);
}
.card h3 { margin-bottom: 0.75rem; }
.card p {
  color: var(--ink-light, #888);
  font-size: var(--step--1); line-height: 1.7;
}

/* --- CTA --- */
.cta {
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
}
.btn-ghost {
  background: transparent;
  color: var(--paper, #fff);
  border-color: color-mix(in srgb, var(--paper, #fff) 50%, transparent);
}
.btn-ghost:hover {
  background: var(--paper, #fff);
  color: var(--ink, #333);
  border-color: var(--paper, #fff);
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
.site-footer .brand { color: var(--ink, #222); }
.site-footer p {
  font-family: var(--font-label, sans-serif);
  font-size: var(--step--1);
  color: var(--ink-light, #888);
}

/* --- RESPONSIVE --- */
@media (max-width: 1024px) {
  .features-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .nav-links { display: none; }
  .hero-overlay h1 { font-size: var(--step-4); max-width: 100%; }
  .features-grid { grid-template-columns: 1fr; }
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
  <meta name="description" content="${title} — 3D hero landing page styled with ${style.name}." />
  ${fontsLink}
  <link rel="stylesheet" href="src/style.css" />
</head>
<body data-style="${styleName}" data-preset="3d-hero">

  <nav class="site-nav" id="site-nav">
    <div class="nav-inner">
      <a href="#" class="brand">${title}</a>
      <ul class="nav-links">
        <li><a href="#features">Features</a></li>
        <li><a href="#cta">Contact</a></li>
      </ul>
    </div>
  </nav>

  <!-- 3D HERO — Three.js canvas with text overlay -->
  <section class="hero-3d" id="hero">
    <canvas id="hero-canvas"></canvas>
    <div class="hero-overlay">
      ${titleZh
        ? `<span class="overline">${titleZh}</span>`
        : `<span class="overline">${style.name} &middot; 3D</span>`}
      <h1>${title}</h1>
      <p class="tagline">${titleZh
        ? '科技与美学的交汇'
        : 'Where technology meets aesthetics'}</p>
      <div class="hero-cta">
        <a href="#features" class="btn btn-primary">${titleZh ? '探索' : 'Explore'}</a>
        <a href="#cta" class="btn btn-ghost">${titleZh ? '联系' : 'Contact'}</a>
      </div>
    </div>
  </section>

  <!-- FEATURES -->
  <section class="features" id="features">
    <div class="container">
      <div class="section-header">
        <span class="overline">${titleZh ? '核心能力' : 'Features'}</span>
        <h2>${titleZh ? '技术驱动创新' : 'Built for the Future'}</h2>
        <p>${titleZh ? '每个细节都经过精心打磨。' : 'Every detail crafted with precision.'}</p>
      </div>
      <div class="features-grid">
        <div class="card">
          <h3>${titleZh ? '实时渲染' : 'Real-time Rendering'}</h3>
          <p>${titleZh
            ? '基于 WebGL 的高性能 3D 渲染，流畅运行在任何现代浏览器中。'
            : 'High-performance WebGL rendering that runs smoothly in any modern browser.'}</p>
        </div>
        <div class="card">
          <h3>${titleZh ? '响应式设计' : 'Responsive Design'}</h3>
          <p>${titleZh
            ? '从手机到桌面端，自适应布局确保一致的视觉体验。'
            : 'From mobile to desktop, adaptive layouts ensure a consistent visual experience.'}</p>
        </div>
        <div class="card">
          <h3>${titleZh ? '设计系统' : 'Design System'}</h3>
          <p>${titleZh
            ? 'CSS 变量驱动的设计令牌，一键切换视觉风格。'
            : 'CSS custom property driven design tokens — switch visual styles in one click.'}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta" id="cta">
    <div class="container">
      <h2>${titleZh ? '准备开始了吗？' : 'Ready to Launch?'}</h2>
      <p>${titleZh ? '让3D技术为你的品牌赋能。' : 'Let 3D technology empower your brand.'}</p>
      <a href="#hero" class="btn btn-invert">${titleZh ? '开始使用' : 'Get Started'}</a>
    </div>
  </section>

  <footer class="site-footer">
    <div class="footer-inner">
      <span class="brand">${title}</span>
      <p>&copy; ${new Date().getFullYear()} &middot; Built with maestro-creative &middot; 3d-hero preset</p>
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
 * ${ctx.title} — 3d-hero preset
 * Three.js hero with rotating geometry, particles, and bloom
 */

import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

/* --- Scene setup --- */
const canvas = document.getElementById('hero-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x111111, 0.08);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 5);

/* --- Post-processing: bloom --- */
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.8,   // strength
  0.4,   // radius
  0.85   // threshold
);
composer.addPass(bloomPass);

/* --- Accent color from CSS vars --- */
const accentHex = getComputedStyle(document.documentElement)
  .getPropertyValue('--accent').trim() || '#6A8EC1';
const accentColor = new THREE.Color(accentHex);

/* --- Central geometry: icosahedron wireframe --- */
const icoGeo = new THREE.IcosahedronGeometry(1.2, 1);
const icoMat = new THREE.MeshStandardMaterial({
  color: accentColor,
  wireframe: true,
  emissive: accentColor,
  emissiveIntensity: 0.3,
});
const ico = new THREE.Mesh(icoGeo, icoMat);
scene.add(ico);

/* --- Particle field --- */
const particleCount = 600;
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
  positions[i * 3]     = (Math.random() - 0.5) * 20;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
}
const particleGeo = new THREE.BufferGeometry();
particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particleMat = new THREE.PointsMaterial({
  color: accentColor,
  size: 0.03,
  transparent: true,
  opacity: 0.6,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});
const particles = new THREE.Points(particleGeo, particleMat);
scene.add(particles);

/* --- Lighting --- */
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);
const pointLight = new THREE.PointLight(accentColor, 2, 15);
pointLight.position.set(3, 3, 3);
scene.add(pointLight);

/* --- Scroll-driven fade --- */
let scrollProgress = 0;
window.addEventListener('scroll', () => {
  scrollProgress = Math.min(window.scrollY / window.innerHeight, 1);
}, { passive: true });

/* --- Nav scroll shadow --- */
const nav = document.getElementById('site-nav');
window.addEventListener('scroll', () => {
  if (nav) nav.classList.toggle('scrolled', window.scrollY > window.innerHeight * 0.7);
}, { passive: true });

/* --- Resize handler --- */
window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
});

/* --- Animation loop --- */
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const elapsed = clock.getElapsedTime();

  // Rotate icosahedron
  ico.rotation.x = elapsed * 0.15;
  ico.rotation.y = elapsed * 0.25;
  ico.scale.setScalar(1 + Math.sin(elapsed * 0.5) * 0.05);

  // Rotate particle field slowly
  particles.rotation.y = elapsed * 0.03;
  particles.rotation.x = elapsed * 0.01;

  // Scroll-driven camera pull-back and fade
  camera.position.z = 5 + scrollProgress * 3;
  scene.fog.density = 0.08 + scrollProgress * 0.15;

  composer.render();
}

animate();

console.log('[maestro-creative] 3d-hero preset loaded');
`;
}

module.exports = { buildHTML, buildCSS, buildMainJS, buildPackageJSON };
