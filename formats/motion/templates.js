/**
 * motion/templates.js — HTML builders for motion graphics templates.
 *
 * Each builder returns a complete HTML string with anime.js + vivus.js animations,
 * style CSS variables, Google Fonts, and a replay() function.
 */

const ANIME_CDN = 'https://cdn.jsdelivr.net/npm/animejs@3.2.2/lib/anime.min.js';
const VIVUS_CDN = 'https://cdn.jsdelivr.net/npm/vivus@0.4.6/dist/vivus.min.js';

// ---------------------------------------------------------------------------
// SVG ornaments — two variants (wide for intro, corner for social)
// ---------------------------------------------------------------------------
const SVG_ORNAMENTS = {
  'organic-vine': `<svg id="ornament" class="ornament ornament--vine" viewBox="0 0 600 120" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="var(--accent, #6A8EC1)" stroke-width="1.5" stroke-linecap="round">
    <path class="vine-main" d="M0 60 C80 20, 160 100, 240 60 S400 20, 480 60 S560 100, 600 60" opacity="0.9"/>
    <path class="vine-leaf-1" d="M120 50 Q135 20, 150 45" stroke-width="1.2"/>
    <path class="vine-leaf-2" d="M120 50 Q105 25, 125 40" stroke-width="1.2"/>
    <path class="vine-leaf-3" d="M300 70 Q315 100, 330 75" stroke-width="1.2"/>
    <path class="vine-leaf-4" d="M300 70 Q285 95, 305 80" stroke-width="1.2"/>
    <path class="vine-leaf-5" d="M480 50 Q495 20, 510 45" stroke-width="1.2"/>
    <path class="vine-leaf-6" d="M480 50 Q465 25, 485 40" stroke-width="1.2"/>
    <circle class="vine-dot" cx="60" cy="42" r="3" fill="var(--accent, #6A8EC1)" stroke="none"/>
    <circle class="vine-dot" cx="240" cy="60" r="3" fill="var(--accent, #6A8EC1)" stroke="none"/>
    <circle class="vine-dot" cx="420" cy="42" r="3" fill="var(--accent, #6A8EC1)" stroke="none"/>
    <circle class="vine-dot" cx="540" cy="78" r="3" fill="var(--accent, #6A8EC1)" stroke="none"/>
  </svg>`,

  'geometric-frame': `<svg id="ornament" class="ornament ornament--geometric" viewBox="0 0 600 120" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="var(--accent, #6A8EC1)" stroke-width="1.5" stroke-linecap="square">
    <line class="geo-h-top" x1="100" y1="20" x2="500" y2="20"/>
    <line class="geo-h-bot" x1="100" y1="100" x2="500" y2="100"/>
    <line class="geo-v-left" x1="100" y1="20" x2="100" y2="100"/>
    <line class="geo-v-right" x1="500" y1="20" x2="500" y2="100"/>
    <line class="geo-diag-1" x1="100" y1="20" x2="140" y2="60" stroke-width="1"/>
    <line class="geo-diag-2" x1="500" y1="20" x2="460" y2="60" stroke-width="1"/>
    <line class="geo-diag-3" x1="100" y1="100" x2="140" y2="60" stroke-width="1"/>
    <line class="geo-diag-4" x1="500" y1="100" x2="460" y2="60" stroke-width="1"/>
    <rect class="geo-diamond" x="280" y="40" width="40" height="40" rx="2" transform="rotate(45 300 60)" stroke-width="1"/>
    <circle class="geo-dot" cx="300" cy="60" r="4" fill="var(--accent, #6A8EC1)" stroke="none"/>
  </svg>`,

  'corner-organic': `<svg class="corner-ornament" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="var(--accent, #6A8EC1)" stroke-width="1.2" stroke-linecap="round">
    <path d="M10 110 Q10 10, 110 10" opacity="0.6"/>
    <path d="M20 100 Q20 30, 90 20" opacity="0.4"/>
    <path d="M15 80 Q25 60, 40 55" stroke-width="1"/>
    <path d="M60 15 Q55 30, 50 40" stroke-width="1"/>
    <circle cx="15" cy="80" r="2.5" fill="var(--accent, #6A8EC1)" stroke="none"/>
    <circle cx="60" cy="15" r="2.5" fill="var(--accent, #6A8EC1)" stroke="none"/>
  </svg>`,

  'corner-geometric': `<svg class="corner-ornament" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="var(--accent, #6A8EC1)" stroke-width="1.2" stroke-linecap="square">
    <line x1="10" y1="10" x2="60" y2="10"/>
    <line x1="10" y1="10" x2="10" y2="60"/>
    <line x1="20" y1="20" x2="45" y2="20" stroke-width="0.8"/>
    <line x1="20" y1="20" x2="20" y2="45" stroke-width="0.8"/>
    <rect x="10" y="10" width="8" height="8" fill="var(--accent, #6A8EC1)" stroke="none" opacity="0.3"/>
  </svg>`,
};

// ---------------------------------------------------------------------------
// Intro template (1920x1080, 5-second brand intro)
// ---------------------------------------------------------------------------
function buildIntroHTML({ styleName, style, cssVars, fontsLink, ornamentVariant, title, tagline }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=1920" />
  ${fontsLink}
  <script src="${ANIME_CDN}"><\/script>
  <script src="${VIVUS_CDN}"><\/script>
  <style>
    /* Art Style: ${style.name} (${style.era}) */
    ${cssVars}

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1920px; height: 1080px;
      overflow: hidden; position: relative;
      background: #111;
      display: flex; align-items: center; justify-content: center;
    }

    .stage { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }

    .ornament-wrap { position: relative; width: 600px; height: 120px; opacity: 0; margin-bottom: 2rem; }
    .ornament { width: 100%; height: 100%; }

    .brand-name {
      font-family: var(--font-heading, serif);
      font-size: 5rem; font-weight: 700;
      color: var(--ink, #333);
      opacity: 0; transform: scale(0.8);
      letter-spacing: 0.04em;
      text-align: center;
    }

    .tagline {
      font-family: var(--font-label, sans-serif);
      font-size: 1.4rem; color: var(--ink-light, #888);
      letter-spacing: 0.12em; text-transform: uppercase;
      margin-top: 1.2rem; opacity: 0;
      text-align: center;
    }
    .tagline span {
      display: inline-block; opacity: 0;
      transform: translateY(14px);
    }

    .gold-rule {
      width: 0; height: 2px; margin-top: 2rem;
      background: linear-gradient(90deg, transparent, var(--accent, #C9A962), transparent);
    }

    @media (prefers-reduced-motion: reduce) {
      body { background: var(--paper, #FDF6E3); }
      .ornament-wrap, .brand-name, .tagline, .tagline span { opacity: 1 !important; transform: none !important; }
      .gold-rule { width: 240px; }
      .ornament path, .ornament line, .ornament rect, .ornament circle { stroke-dasharray: none !important; }
    }
  </style>
</head>
<body data-style="${styleName}" data-ornament="${ornamentVariant}">
  <div class="stage">
    <div class="ornament-wrap">
      ${SVG_ORNAMENTS[ornamentVariant]}
    </div>
    <div class="brand-name">${title}</div>
    <div class="tagline"></div>
    <div class="gold-rule"></div>
  </div>

  <script>
    (function() {
      var words = ${JSON.stringify(tagline)}.split(/\\s+/);
      var el = document.querySelector('.tagline');
      el.innerHTML = words.map(function(w) { return '<span>' + w + '</span>'; }).join(' ');
    })();

    function replay() {
      document.body.style.background = '#111';
      var ow = document.querySelector('.ornament-wrap');
      var bn = document.querySelector('.brand-name');
      var gr = document.querySelector('.gold-rule');
      ow.style.opacity = '0';
      bn.style.opacity = '0';
      bn.style.transform = 'scale(0.8)';
      gr.style.width = '0';
      document.querySelectorAll('.tagline span').forEach(function(s) {
        s.style.opacity = '0';
        s.style.transform = 'translateY(14px)';
      });
      if (window.__vivusInst) { try { window.__vivusInst.destroy(); } catch(e) {} }
      runAnimation();
    }

    function runAnimation() {
      var tl = anime.timeline({ easing: 'easeOutCubic', autoplay: true });

      tl.add({
        targets: 'body',
        backgroundColor: [
          { value: getComputedStyle(document.documentElement).getPropertyValue('--paper').trim() || '#FDF6E3' }
        ],
        duration: 1000,
        easing: 'easeInOutQuad',
      }, 0);

      tl.add({
        targets: '.ornament-wrap',
        opacity: [0, 1],
        duration: 200,
      }, 1000);

      setTimeout(function() {
        window.__vivusInst = new Vivus('ornament', {
          type: 'oneByOne',
          duration: 80,
          animTimingFunction: Vivus.EASE,
          start: 'autostart',
        });
      }, 1200);

      tl.add({
        targets: '.brand-name',
        opacity: [0, 1],
        scale: [0.8, 1],
        duration: 900,
        easing: 'easeOutBack',
      }, 2000);

      tl.add({
        targets: '.tagline span',
        opacity: [0, 1],
        translateY: [14, 0],
        duration: 500,
        delay: anime.stagger(90),
        easing: 'easeOutCubic',
      }, 3000);

      tl.add({
        targets: '.gold-rule',
        width: ['0px', '240px'],
        duration: 500,
        easing: 'easeInOutQuad',
      }, 4500);
    }

    document.fonts ? document.fonts.ready.then(runAnimation) : window.addEventListener('load', runAnimation);
  <\/script>
</body>
</html>`;
}

// ---------------------------------------------------------------------------
// Social template (1080x1080, Instagram/Xiaohongshu card)
// ---------------------------------------------------------------------------
function buildSocialHTML({ styleName, style, cssVars, fontsLink, ornamentVariant, isOrganic, title, tagline }) {
  const cornerKey = isOrganic ? 'corner-organic' : 'corner-geometric';
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=1080" />
  ${fontsLink}
  <script src="${ANIME_CDN}"><\/script>
  <style>
    /* Art Style: ${style.name} (${style.era}) */
    ${cssVars}

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1080px; height: 1080px;
      overflow: hidden; position: relative;
      background: var(--paper, #FDF6E3);
    }

    .card {
      position: absolute; inset: 60px;
      display: flex; flex-direction: column;
      justify-content: center; align-items: center;
      text-align: center;
    }

    .corner { position: absolute; width: 80px; height: 80px; opacity: 0; }
    .corner svg { width: 100%; height: 100%; }
    .corner--tl { top: 40px; left: 40px; }
    .corner--tr { top: 40px; right: 40px; transform: scaleX(-1); }
    .corner--bl { bottom: 40px; left: 40px; transform: scaleY(-1); }
    .corner--br { bottom: 40px; right: 40px; transform: scale(-1, -1); }

    .brand-name {
      font-family: var(--font-heading, serif);
      font-size: 4.5rem; font-weight: 700;
      color: var(--ink, #333);
      line-height: 1.15;
      opacity: 0; transform: translateY(20px);
      letter-spacing: 0.03em;
      max-width: 90%;
    }

    .tagline {
      font-family: var(--font-label, sans-serif);
      font-size: 1.1rem; color: var(--ink-light, #888);
      letter-spacing: 0.1em; text-transform: uppercase;
      margin-top: 1.6rem; opacity: 0;
      transform: translateY(12px);
    }

    .divider {
      width: 0; height: 2px; margin-top: 2rem;
      background: var(--accent, #6A8EC1);
    }

    .cta-strip {
      position: absolute; bottom: 0; left: 0; right: 0;
      height: 80px;
      background: var(--ink, #333);
      display: flex; align-items: center; justify-content: center;
      opacity: 0; transform: translateY(80px);
    }
    .cta-strip span {
      font-family: var(--font-label, sans-serif);
      font-size: 0.95rem; color: var(--paper, #FDF6E3);
      letter-spacing: 0.15em; text-transform: uppercase;
    }

    @media (prefers-reduced-motion: reduce) {
      .corner, .brand-name, .tagline, .cta-strip { opacity: 1 !important; transform: none !important; }
      .divider { width: 160px; }
    }
  </style>
</head>
<body data-style="${styleName}" data-ornament="${ornamentVariant}">
  <div class="corner corner--tl">${SVG_ORNAMENTS[cornerKey]}</div>
  <div class="corner corner--tr">${SVG_ORNAMENTS[cornerKey]}</div>
  <div class="corner corner--bl">${SVG_ORNAMENTS[cornerKey]}</div>
  <div class="corner corner--br">${SVG_ORNAMENTS[cornerKey]}</div>

  <div class="card">
    <div class="brand-name">${title}</div>
    <div class="tagline">${tagline}</div>
    <div class="divider"></div>
  </div>

  <div class="cta-strip">
    <span>Learn More &rarr;</span>
  </div>

  <script>
    function replay() {
      document.querySelectorAll('.corner').forEach(function(c) { c.style.opacity = '0'; });
      var bn = document.querySelector('.brand-name');
      var tg = document.querySelector('.tagline');
      var dv = document.querySelector('.divider');
      var cs = document.querySelector('.cta-strip');
      bn.style.opacity = '0'; bn.style.transform = 'translateY(20px)';
      tg.style.opacity = '0'; tg.style.transform = 'translateY(12px)';
      dv.style.width = '0';
      cs.style.opacity = '0'; cs.style.transform = 'translateY(80px)';
      runAnimation();
    }

    function runAnimation() {
      var tl = anime.timeline({ easing: 'easeOutCubic', autoplay: true });

      tl.add({
        targets: '.corner',
        opacity: [0, 0.8],
        duration: 600,
        delay: anime.stagger(120),
      }, 0);

      tl.add({
        targets: '.brand-name',
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 800,
        easing: 'easeOutBack',
      }, 300);

      tl.add({
        targets: '.tagline',
        opacity: [0, 1],
        translateY: [12, 0],
        duration: 600,
      }, 900);

      tl.add({
        targets: '.divider',
        width: ['0px', '160px'],
        duration: 500,
        easing: 'easeInOutQuad',
      }, 1200);

      tl.add({
        targets: '.cta-strip',
        opacity: [0, 1],
        translateY: [80, 0],
        duration: 700,
        easing: 'easeOutCubic',
      }, 1500);
    }

    document.fonts ? document.fonts.ready.then(runAnimation) : window.addEventListener('load', runAnimation);
  <\/script>
</body>
</html>`;
}

// ---------------------------------------------------------------------------
// Lower-third template (1920x200, broadcast strip)
// ---------------------------------------------------------------------------
function buildLowerThirdHTML({ styleName, style, cssVars, fontsLink, title, tagline }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=1920" />
  ${fontsLink}
  <script src="${ANIME_CDN}"><\/script>
  <style>
    /* Art Style: ${style.name} (${style.era}) */
    ${cssVars}

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1920px; height: 200px;
      overflow: hidden; position: relative;
      background: transparent;
    }

    .lower-third {
      position: absolute; bottom: 20px; left: 0;
      display: flex; align-items: stretch;
      transform: translateX(-100%);
      filter: drop-shadow(0 2px 8px rgba(0,0,0,0.15));
    }

    .accent-bar {
      width: 6px; height: 0;
      background: var(--accent, #6A8EC1);
      flex-shrink: 0;
    }

    .lt-content {
      display: flex; flex-direction: column;
      justify-content: center;
      padding: 0.8rem 2rem;
      background: var(--paper, #FDF6E3);
    }

    .lt-name {
      font-family: var(--font-heading, serif);
      font-size: 1.8rem; font-weight: 700;
      color: var(--ink, #333);
      opacity: 0;
      letter-spacing: 0.02em;
      white-space: nowrap;
    }

    .lt-title {
      font-family: var(--font-label, sans-serif);
      font-size: 0.95rem; color: var(--ink-light, #888);
      letter-spacing: 0.08em; text-transform: uppercase;
      margin-top: 0.25rem;
      opacity: 0;
      white-space: nowrap;
    }

    @media (prefers-reduced-motion: reduce) {
      .lower-third { transform: none; }
      .accent-bar { height: 100%; }
      .lt-name, .lt-title { opacity: 1; }
    }
  </style>
</head>
<body data-style="${styleName}">
  <div class="lower-third">
    <div class="accent-bar"></div>
    <div class="lt-content">
      <div class="lt-name">${title}</div>
      <div class="lt-title">${tagline}</div>
    </div>
  </div>

  <script>
    var _dismissTimeout = null;

    function replay() {
      if (_dismissTimeout) clearTimeout(_dismissTimeout);
      var lt = document.querySelector('.lower-third');
      var ab = document.querySelector('.accent-bar');
      var nm = document.querySelector('.lt-name');
      var tt = document.querySelector('.lt-title');
      lt.style.transform = 'translateX(-100%)';
      ab.style.height = '0';
      nm.style.opacity = '0';
      tt.style.opacity = '0';
      runAnimation();
    }

    function runAnimation() {
      var tl = anime.timeline({ easing: 'easeOutCubic', autoplay: true });

      tl.add({
        targets: '.lower-third',
        translateX: ['-100%', '60px'],
        duration: 600,
        easing: 'cubicBezier(0.22, 1, 0.36, 1)',
      }, 0);

      tl.add({
        targets: '.accent-bar',
        height: ['0%', '100%'],
        duration: 400,
        easing: 'easeOutQuart',
      }, 200);

      tl.add({
        targets: '.lt-name',
        opacity: [0, 1],
        translateX: [20, 0],
        duration: 500,
      }, 500);

      tl.add({
        targets: '.lt-title',
        opacity: [0, 1],
        translateX: [20, 0],
        duration: 500,
      }, 700);

      _dismissTimeout = setTimeout(function() {
        anime({
          targets: '.lower-third',
          translateX: [anime.get(document.querySelector('.lower-third'), 'translateX'), '-100%'],
          duration: 500,
          easing: 'easeInCubic',
        });
      }, 4000);
    }

    document.fonts ? document.fonts.ready.then(runAnimation) : window.addEventListener('load', runAnimation);
  <\/script>
</body>
</html>`;
}

// ---------------------------------------------------------------------------
// Render script generator
// ---------------------------------------------------------------------------
function buildRenderScript({ width, height, durationSec }) {
  return `#!/usr/bin/env node
/**
 * render.js — Capture motion template as MP4 via Puppeteer screencast + ffmpeg.
 *
 * Prerequisites:
 *   npm install puppeteer
 *   brew install ffmpeg
 *
 * Usage:
 *   node render.js                          # → output.mp4
 *   node render.js --output my-video.mp4    # custom output path
 *   node render.js --gif                    # → output.gif
 *
 * Pipeline:
 *   1. Puppeteer opens index.html at ${width}x${height}
 *   2. CDP screencast captures frames at 30fps for ${durationSec}s
 *   3. ffmpeg encodes frames → H.264 MP4 (or two-pass GIF)
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const WIDTH = ${width};
const HEIGHT = ${height};
const FPS = 30;
const DURATION = ${durationSec};
const TOTAL_FRAMES = FPS * DURATION;

const args = process.argv.slice(2);
const outputIdx = args.indexOf('--output');
const isGif = args.includes('--gif');
const defaultExt = isGif ? 'gif' : 'mp4';
const output = outputIdx !== -1 ? args[outputIdx + 1] : path.join(__dirname, 'output.' + defaultExt);

async function main() {
  let puppeteer;
  try {
    puppeteer = require(path.join(process.cwd(), 'node_modules', 'puppeteer'));
  } catch {
    try { puppeteer = require('puppeteer'); }
    catch { console.error('Install puppeteer: npm install puppeteer'); process.exit(1); }
  }

  try { execSync('ffmpeg -version', { stdio: 'ignore' }); }
  catch { console.error('Install ffmpeg: brew install ffmpeg'); process.exit(1); }

  const htmlFile = path.join(__dirname, 'index.html');
  const framesDir = path.join(__dirname, '.render-frames');
  fs.mkdirSync(framesDir, { recursive: true });
  fs.mkdirSync(path.dirname(output), { recursive: true });

  console.log('Launching browser...');
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: WIDTH, height: HEIGHT });

  await page.goto('file://' + htmlFile, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await page.evaluate(() => { if (typeof replay === 'function') replay(); });

  console.log('Capturing ' + TOTAL_FRAMES + ' frames at ' + FPS + 'fps...');
  const interval = 1000 / FPS;

  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const framePath = path.join(framesDir, 'frame-' + String(i).padStart(5, '0') + '.png');
    await page.screenshot({ path: framePath, type: 'png' });
    await new Promise(r => setTimeout(r, interval));
    if ((i + 1) % FPS === 0) console.log('  ' + ((i + 1) / FPS) + 's / ' + DURATION + 's');
  }

  await browser.close();
  console.log('Encoding...');

  const inputPattern = '"' + path.join(framesDir, 'frame-%05d.png') + '"';

  if (isGif) {
    const palette = path.join(framesDir, 'palette.png');
    execSync('ffmpeg -y -framerate ' + FPS + ' -i ' + inputPattern +
      ' -vf "fps=' + FPS + ',scale=' + WIDTH + ':-1:flags=lanczos,palettegen=stats_mode=diff" "' + palette + '"',
      { stdio: 'inherit' });
    execSync('ffmpeg -y -framerate ' + FPS + ' -i ' + inputPattern +
      ' -i "' + palette + '" -lavfi "fps=' + FPS + ',scale=' + WIDTH + ':-1:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle" "' + output + '"',
      { stdio: 'inherit' });
  } else {
    execSync('ffmpeg -y -framerate ' + FPS + ' -i ' + inputPattern +
      ' -vf "format=yuv420p" -c:v libx264 -preset medium -crf 20 "' + output + '"',
      { stdio: 'inherit' });
  }

  fs.rmSync(framesDir, { recursive: true, force: true });
  const size = (fs.statSync(output).size / 1024).toFixed(0);
  console.log('Done: ' + output + ' (' + size + 'KB)');
}

main().catch(err => { console.error(err); process.exit(1); });
`;
}

// ---------------------------------------------------------------------------
// Dimensions & durations per template type
// ---------------------------------------------------------------------------
const TEMPLATE_DIMENSIONS = {
  'intro':       { w: 1920, h: 1080, duration: 5.5 },
  'social':      { w: 1080, h: 1080, duration: 3 },
  'lower-third': { w: 1920, h: 200,  duration: 5 },
};

module.exports = {
  SVG_ORNAMENTS,
  TEMPLATE_DIMENSIONS,
  buildIntroHTML,
  buildSocialHTML,
  buildLowerThirdHTML,
  buildRenderScript,
};
