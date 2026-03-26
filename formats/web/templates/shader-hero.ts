/**
 * shader-hero preset — Fresnel + noise displacement sphere with Lenis + GSAP.
 *
 * Dark-bg landing page with:
 * - WebGL shader sphere (Fresnel rim glow, noise displacement, mouse interaction)
 * - Lenis smooth scroll + GSAP ScrollTrigger parallax
 * - Custom cursor (dual-layer: ring + dot)
 * - Preloader choreography
 * - Stagger text reveal entrance
 * - Ambient particle field + light rings
 */

function buildPackageJSON(ctx: Record<string, any>): Record<string, unknown> {
  return {
    name: ctx.projectName,
    version: '1.0.0',
    private: true,
    type: 'module',
    description: `Web (shader-hero): ${ctx.displayTitle}`,
    scripts: {
      dev: 'vite',
      build: 'vite build',
      preview: 'vite preview',
    },
    dependencies: {
      three: '^0.170.0',
      gsap: '^3.12.7',
      lenis: '^1.1.18',
    },
    devDependencies: {
      vite: '^6.0.0',
    },
  };
}

function buildCSS(ctx: Record<string, any>): string {
  const { style, fontsImport } = ctx;
  return `${fontsImport}

/* Art Style: ${style.name} (${style.era}) — shader-hero preset */

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #050505;
  --fg: #f0ece2;
  --dim: #666;
  --mute: #222;
  --accent: var(--accent-color, #ff3300);
  --accent2: #00e0ff;
  --font: var(--font-body, 'Inter', -apple-system, sans-serif);
  --font-heading: var(--font-heading, 'Inter', sans-serif);
  --mono: 'SF Mono', 'JetBrains Mono', monospace;
  --expo: cubic-bezier(.16, 1, .3, 1);
  --step-5: clamp(3.5rem, 2.5rem + 5vw, 9rem);
  --step-3: clamp(1.73rem, 1.48rem + 1.24vw, 2.44rem);
  --step-1: clamp(1.2rem, 1.07rem + 0.63vw, 1.56rem);
  --step-0: clamp(1rem, 0.91rem + 0.43vw, 1.25rem);
  --step--1: clamp(0.83rem, 0.78rem + 0.29vw, 1rem);
  --space-section: clamp(4rem, 8vw, 8rem);
  --space-gutter: clamp(1.5rem, 5vw, 6rem);
}

html { background: var(--bg); color: var(--fg); font-family: var(--font); }
body { overflow-x: hidden; cursor: none; -webkit-font-smoothing: antialiased; }
canvas, img, video { display: block; }
h1, h2, h3 { font-family: var(--font-heading); line-height: 1.1; }

/* Custom Cursor */
.cursor {
  position: fixed; width: 14px; height: 14px;
  border: 1.5px solid var(--fg); border-radius: 50%;
  pointer-events: none; z-index: 10000;
  mix-blend-mode: difference;
  transform: translate(-50%, -50%);
  transition: width .4s var(--expo), height .4s var(--expo);
}
.cursor.hover { width: 60px; height: 60px; border-color: var(--accent); }
.cursor-dot {
  position: fixed; width: 4px; height: 4px;
  background: var(--accent); border-radius: 50%;
  pointer-events: none; z-index: 10001;
  transform: translate(-50%, -50%);
}

/* Preloader */
.preloader {
  position: fixed; inset: 0; background: var(--bg); z-index: 9999;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.2rem;
}
.preloader-text {
  font-size: clamp(3rem, 8vw, 7rem); font-weight: 900;
  letter-spacing: -0.04em; text-transform: uppercase; overflow: hidden;
}
.preloader-text span { display: inline-block; transform: translateY(110%); }
.preloader-bar { width: 180px; height: 1px; background: var(--mute); overflow: hidden; }
.preloader-fill { width: 0; height: 100%; background: var(--accent); }
.preloader-pct { font-family: var(--mono); font-size: .65rem; letter-spacing: .2em; color: var(--dim); }

/* Hero */
.hero {
  position: relative; height: 100vh; overflow: hidden;
}
.hero canvas {
  position: absolute; inset: 0; z-index: 0;
}
.hero-content {
  position: relative; z-index: 2; height: 100%;
  display: flex; flex-direction: column; justify-content: center;
  padding: 0 var(--space-gutter);
}
.hero-eyebrow {
  font-family: var(--mono); font-size: .6rem;
  letter-spacing: .4em; text-transform: uppercase;
  color: var(--accent); margin-bottom: 1.2rem; overflow: hidden;
}
.hero-eyebrow span { display: inline-block; }
.hero-title {
  font-size: var(--step-5); font-weight: 900;
  line-height: .88; letter-spacing: -0.04em;
  text-transform: uppercase; mix-blend-mode: difference;
}
.hero-title .line { display: block; overflow: hidden; }
.hero-title .line-inner { display: block; will-change: transform; }
.hero-title .accent { color: var(--accent); }
.hero-desc {
  margin-top: 2rem; max-width: 32ch;
  font-size: var(--step-0); font-weight: 300;
  line-height: 1.7; color: var(--dim); overflow: hidden;
}
.hero-desc span { display: inline-block; }
.hero-scroll {
  position: absolute; bottom: 2.5rem; left: 50%; transform: translateX(-50%);
  display: flex; flex-direction: column; align-items: center; gap: .5rem; z-index: 5;
}
.hero-scroll-text {
  font-family: var(--mono); font-size: .5rem;
  letter-spacing: .3em; text-transform: uppercase; color: var(--dim);
}
.hero-scroll-line {
  width: 1px; height: 44px; background: var(--accent);
  animation: breathe 2.5s ease-in-out infinite;
}
@keyframes breathe {
  0%, 100% { transform: scaleY(1); opacity: 1; }
  50% { transform: scaleY(.3); opacity: .3; }
}

/* Content sections (below the fold) */
section { padding-block: var(--space-section); }
.container { max-width: 1200px; margin: 0 auto; padding-inline: var(--space-gutter); }

.section-label {
  font-family: var(--mono); font-size: .55rem;
  letter-spacing: .25em; text-transform: uppercase;
  color: var(--dim); margin-bottom: 2rem;
}
.section-label .num { color: var(--accent); }

/* Feature grid */
.features-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}
.feature-card {
  padding: 2rem; border: 1px solid var(--mute); border-radius: .75rem;
  transition: border-color .3s, transform .3s var(--expo);
}
.feature-card:hover { border-color: var(--accent); transform: translateY(-4px); }
.feature-card h3 { font-size: var(--step-1); margin-bottom: .75rem; }
.feature-card p { font-size: var(--step--1); color: var(--dim); line-height: 1.6; }

/* CTA */
.cta-section {
  text-align: center; padding-block: calc(var(--space-section) * 1.5);
}
.cta-section h2 { font-size: var(--step-3); margin-bottom: 1rem; }
.cta-section p { color: var(--dim); margin: 0 auto 2rem; max-width: 40ch; }
.btn {
  display: inline-block; padding: 1rem 3rem;
  border: 1px solid var(--fg); border-radius: 100px;
  font-family: var(--mono); font-size: .65rem;
  letter-spacing: .3em; text-transform: uppercase;
  color: var(--fg); text-decoration: none;
  position: relative; overflow: hidden;
  transition: all .4s var(--expo);
}
.btn::before {
  content: ''; position: absolute; inset: 0;
  background: var(--accent); transform: translateY(101%);
  transition: transform .4s var(--expo); z-index: -1;
}
.btn:hover { border-color: var(--accent); color: var(--bg); }
.btn:hover::before { transform: translateY(0); }

/* Footer */
.site-footer {
  padding: 2rem var(--space-gutter);
  border-top: 1px solid var(--mute);
  display: flex; justify-content: space-between; align-items: center;
  font-size: var(--step--1); color: var(--dim);
}
`;
}

function buildHTML(ctx: Record<string, any>): string {
  const { title, titleZh, displayTitle } = ctx;
  const sub = titleZh
    ? '设计、动效与代码的融合，创造无法被忽视的数字体验。'
    : 'Design, motion, and code converge to create digital experiences that refuse to be ignored.';
  const eyebrow = titleZh ? '创意技术工作室 — 2026' : 'Creative Technology — 2026';

  return `<!DOCTYPE html>
<html lang="${titleZh ? 'zh' : 'en'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${displayTitle}</title>
  <link rel="stylesheet" href="/src/style.css">
</head>
<body>

  <!-- Cursor -->
  <div class="cursor" id="cursor"></div>
  <div class="cursor-dot" id="cursor-dot"></div>

  <!-- Preloader -->
  <div class="preloader" id="preloader">
    <div class="preloader-text"><span>${title}</span></div>
    <div class="preloader-bar"><div class="preloader-fill" id="pre-fill"></div></div>
    <div class="preloader-pct" id="pre-pct">0%</div>
  </div>

  <!-- Hero -->
  <section class="hero" id="hero">
    <canvas id="hero-canvas"></canvas>
    <div class="hero-content">
      <div class="hero-eyebrow"><span>${eyebrow}</span></div>
      <h1 class="hero-title">
        <span class="line"><span class="line-inner">${titleZh ? '我们创造' : 'We make'}</span></span>
        <span class="line"><span class="line-inner"><span class="accent">${titleZh ? '大胆的' : 'bold'}</span> ${titleZh ? '作品' : 'things'}</span></span>
        <span class="line"><span class="line-inner">${titleZh ? '为互联网' : 'for the web'}</span></span>
      </h1>
      <p class="hero-desc"><span>${sub}</span></p>
    </div>
    <div class="hero-scroll">
      <span class="hero-scroll-text">${titleZh ? '向下滚动' : 'Scroll'}</span>
      <div class="hero-scroll-line"></div>
    </div>
  </section>

  <!-- Features -->
  <section id="features">
    <div class="container">
      <div class="section-label"><span class="num">01</span> — ${titleZh ? '能力' : 'Capabilities'}</div>
      <div class="features-grid" id="features-grid">
        <div class="feature-card">
          <h3>${titleZh ? 'WebGL 着色器' : 'WebGL Shaders'}</h3>
          <p>${titleZh ? '自定义 GLSL 着色器驱动的实时 3D 图形，Fresnel 边缘光、噪声位移、鼠标交互。' : 'Custom GLSL-driven real-time 3D graphics with Fresnel rim glow, noise displacement, and mouse interaction.'}</p>
        </div>
        <div class="feature-card">
          <h3>${titleZh ? '丝滑滚动' : 'Smooth Scroll'}</h3>
          <p>${titleZh ? 'Lenis 驱动的亚像素级平滑滚动，与 GSAP ScrollTrigger 完美同步。' : 'Lenis-powered sub-pixel smooth scrolling, perfectly synchronized with GSAP ScrollTrigger.'}</p>
        </div>
        <div class="feature-card">
          <h3>${titleZh ? '动效编排' : 'Motion Orchestration'}</h3>
          <p>${titleZh ? 'GSAP 时间线驱动的交错动画、视差效果和滚动触发过渡。' : 'GSAP timeline-driven stagger animations, parallax effects, and scroll-triggered transitions.'}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta-section" id="cta">
    <div class="container">
      <h2>${titleZh ? '准备好了吗？' : 'Ready to go bold?'}</h2>
      <p>${titleZh ? '让我们一起创造不平凡的数字体验。' : 'Let us create extraordinary digital experiences together.'}</p>
      <a href="#hero" class="btn">${titleZh ? '开始探索' : 'Explore'}</a>
    </div>
  </section>

  <footer class="site-footer">
    <span>${title}</span>
    <span>&copy; ${new Date().getFullYear()} &middot; Built with maestro-creative &middot; shader-hero</span>
  </footer>

  <script type="module" src="/src/main.js"><\/script>
</body>
</html>
`;
}

function buildMainJS(ctx: Record<string, any>): string {
  return `/**
 * ${ctx.title} — shader-hero preset
 * Fresnel + noise displacement sphere with Lenis + GSAP
 */

import './style.css';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/* ── Lenis Smooth Scroll ── */
const lenis = new Lenis({ lerp: 0.07, smoothWheel: true, wheelMultiplier: 0.8 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop(); // pause until preloader finishes

/* ── Custom Cursor ── */
const cursorEl = document.getElementById('cursor');
const dotEl = document.getElementById('cursor-dot');
let mx = 0, my = 0, cx = 0, cy = 0, dx = 0, dy = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

function tickCursor() {
  cx += (mx - cx) * 0.12;
  cy += (my - cy) * 0.12;
  dx += (mx - dx) * 0.25;
  dy += (my - dy) * 0.25;
  if (cursorEl) { cursorEl.style.left = cx + 'px'; cursorEl.style.top = cy + 'px'; }
  if (dotEl) { dotEl.style.left = dx + 'px'; dotEl.style.top = dy + 'px'; }
  requestAnimationFrame(tickCursor);
}
tickCursor();

document.querySelectorAll('a, button, .feature-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursorEl?.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursorEl?.classList.remove('hover'));
});

/* ── Preloader ── */
const preFill = document.getElementById('pre-fill');
const prePct = document.getElementById('pre-pct');
const preText = document.querySelector('.preloader-text span');
const preloader = document.getElementById('preloader');

if (preText) gsap.to(preText, { y: 0, duration: 0.8, ease: 'power4.out', delay: 0.2 });

let progress = 0;
const preInterval = setInterval(() => {
  progress += Math.random() * 15 + 3;
  if (progress >= 100) { progress = 100; clearInterval(preInterval); finishPreloader(); }
  if (preFill) preFill.style.width = progress + '%';
  if (prePct) prePct.textContent = Math.round(progress) + '%';
}, 70);

function finishPreloader() {
  setTimeout(() => {
    if (preText) gsap.to(preText, { y: -110, duration: 0.6, ease: 'power3.in' });
    gsap.to([preFill?.parentElement, prePct].filter(Boolean), { opacity: 0, duration: 0.4, delay: 0.1 });
    if (preloader) {
      gsap.to(preloader, {
        yPercent: -100, duration: 1, ease: 'power4.inOut', delay: 0.5,
        onComplete: () => { preloader.style.display = 'none'; lenis.start(); revealHero(); }
      });
    }
  }, 300);
}

function revealHero() {
  const tl = gsap.timeline();
  tl.from('.hero-eyebrow span', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' })
    .from('.hero-title .line-inner', { y: '105%', rotationX: -15, stagger: 0.12, duration: 1, ease: 'power4.out' }, '-=0.4')
    .from('.hero-desc span', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
    .from('.hero-scroll', { opacity: 0, y: 20, duration: 0.6 }, '-=0.3');
}

/* ── Three.js Shader Sphere ── */
const canvas = document.getElementById('hero-canvas');
if (canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050505, 0.02);

  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 4.5);

  /* Accent color from CSS */
  const rootStyle = getComputedStyle(document.documentElement);
  const accentHex = rootStyle.getPropertyValue('--accent').trim() || '#ff3300';
  const accent2Hex = rootStyle.getPropertyValue('--accent2').trim() || '#00e0ff';
  const accentColor = new THREE.Color(accentHex);
  const accent2Color = new THREE.Color(accent2Hex);

  /* Shader sphere */
  const geo = new THREE.IcosahedronGeometry(1.5, 80);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uColor1: { value: accentColor },
      uColor2: { value: accent2Color },
    },
    vertexShader: \`
      uniform float uTime;
      uniform vec2 uMouse;
      varying vec3 vNormal, vPosition;
      varying float vDisplacement;

      // Compact 3D value noise
      vec3 mod289(vec3 x) { return x - floor(x / 289.0) * 289.0; }
      vec4 mod289(vec4 x) { return x - floor(x / 289.0) * 289.0; }
      vec4 perm(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
      float noise(vec3 p) {
        vec3 a = floor(p), d = p - a;
        d = d * d * (3.0 - 2.0 * d);
        vec4 b = a.xxyy + vec4(0, 1, 0, 1);
        vec4 k1 = perm(b.xyxy), k2 = perm(k1.xyxy + b.zzww);
        vec4 c = k2 + a.zzzz, k3 = perm(c), k4 = perm(c + 1.0);
        vec4 o1 = fract(k3 / 41.0), o2 = fract(k4 / 41.0);
        vec4 o3 = o2 * d.z + o1 * (1.0 - d.z);
        vec2 o4 = o3.yw * d.x + o3.xz * (1.0 - d.x);
        return o4.y * d.y + o4.x * (1.0 - d.y);
      }

      void main() {
        vNormal = normal;
        vPosition = position;
        float n = noise(position * 1.8 + uTime * 0.25) * 0.4;
        float n2 = noise(position * 3.5 - uTime * 0.4) * 0.18;
        float mouseInfluence = smoothstep(2.0, 0.0, length(position.xy - uMouse * 2.5));
        n += mouseInfluence * 0.25;
        vDisplacement = n + n2;
        vec3 newPos = position + normal * (n + n2);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
      }
    \`,
    fragmentShader: \`
      uniform float uTime;
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      varying vec3 vNormal, vPosition;
      varying float vDisplacement;

      void main() {
        vec3 viewDir = normalize(cameraPosition - vPosition);
        float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 3.5);
        vec3 col = mix(uColor1, uColor2, vDisplacement * 2.0 + 0.5);
        col += fresnel * uColor1 * 0.6;
        // Subtle scan lines
        float scan = sin(vPosition.y * 60.0 + uTime * 2.0) * 0.5 + 0.5;
        col += scan * 0.015;
        // Edge glow
        col += fresnel * fresnel * uColor1 * 0.3;
        gl_FragColor = vec4(col, 0.88);
      }
    \`,
    transparent: true,
  });

  const sphere = new THREE.Mesh(geo, mat);
  sphere.position.set(1.8, -0.2, 0);
  scene.add(sphere);

  /* Particle field */
  const particleGeo = new THREE.BufferGeometry();
  const pCount = 800;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 12;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 12;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particleMat = new THREE.PointsMaterial({
    size: 0.02, color: accentColor, transparent: true, opacity: 0.35,
  });
  scene.add(new THREE.Points(particleGeo, particleMat));

  /* Light rings for depth */
  for (let i = 0; i < 6; i++) {
    const ringGeo = new THREE.RingGeometry(2 + i * 0.6, 2.05 + i * 0.6, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: i % 2 ? accent2Color : accentColor,
      side: THREE.DoubleSide, transparent: true, opacity: 0.08,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(1.8, -0.2, -3 - i * 2);
    ring.rotation.x = 0.15;
    scene.add(ring);
  }

  /* Render loop */
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    mat.uniforms.uTime.value = t;
    mat.uniforms.uMouse.value.set(
      (mx / window.innerWidth) * 2 - 1,
      -(my / window.innerHeight) * 2 + 1
    );
    sphere.rotation.y = t * 0.08;
    sphere.rotation.x = Math.sin(t * 0.04) * 0.15;
    renderer.render(scene, camera);
  }
  animate();

  /* Resize */
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  /* Scroll parallax — sphere drifts down */
  gsap.to(sphere.position, {
    y: -2,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
  });
}

/* ── Section Entrance Animations ── */
gsap.from('.feature-card', {
  y: 60, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out',
  scrollTrigger: { trigger: '#features', start: 'top 70%' },
});

gsap.from('.cta-section h2, .cta-section p, .cta-section .btn', {
  y: 40, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
  scrollTrigger: { trigger: '.cta-section', start: 'top 70%' },
});

console.log('[maestro-creative] shader-hero preset loaded');
`;
}

export { buildHTML, buildCSS, buildMainJS, buildPackageJSON };
