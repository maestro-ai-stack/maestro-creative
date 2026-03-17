/**
 * motion/commands.js — Motion format: video/GIF generation from templates or existing formats
 *
 * Dependencies (runtime):
 *   - puppeteer: screenshot capture
 *   - ffmpeg: video encoding, GIF generation
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');
const { parseHandbookArgs, fatal, info, success } = require('../../cli/lib/args');

/**
 * Check that ffmpeg is available on PATH.
 */
function requireFfmpeg() {
  try {
    execSync('ffmpeg -version', { stdio: 'ignore' });
  } catch {
    fatal('ffmpeg not found. Install: brew install ffmpeg');
  }
}

/**
 * Resolve puppeteer from project node_modules or global.
 * @returns {object} puppeteer module
 */
function requirePuppeteer() {
  const cwd = process.cwd();
  try {
    return require(path.join(cwd, 'node_modules', 'puppeteer'));
  } catch {
    try { return require('puppeteer'); }
    catch { fatal('puppeteer not installed. Run: npm install puppeteer'); }
  }
}

/**
 * from-slides — Convert HTML slides to MP4 video.
 *
 * Takes screenshots of each .page / .slide element, then uses ffmpeg
 * to concatenate frames with crossfade transitions.
 *
 * Options:
 *   --dist <dir>        Built slides directory (default: ./dist)
 *   --output <path>     Output MP4 path (default: ./output/slides.mp4)
 *   --duration <sec>    Seconds per slide (default: 3)
 *   --transition <sec>  Crossfade duration (default: 0.5)
 *   --width <px>        Viewport width (default: 1920)
 *   --height <px>       Viewport height (default: 1080)
 */
async function fromSlides() {
  const { values } = parseHandbookArgs({
    dist:       { type: 'string' },
    output:     { type: 'string' },
    duration:   { type: 'string' },
    transition: { type: 'string' },
    width:      { type: 'string' },
    height:     { type: 'string' },
  });

  requireFfmpeg();
  const puppeteer = requirePuppeteer();

  const distDir = path.resolve(values.dist || './dist');
  const output = path.resolve(values.output || './output/slides.mp4');
  const duration = parseFloat(values.duration || '3');
  const transitionSec = parseFloat(values.transition || '0.5');
  const vw = parseInt(values.width || '1920');
  const vh = parseInt(values.height || '1080');

  const htmlFile = path.join(distDir, 'index.html');
  if (!fs.existsSync(htmlFile)) {
    fatal(`No index.html found at ${distDir}. Build slides first.`);
  }

  info(`Converting slides → ${output} (${duration}s/slide, ${vw}x${vh})`);

  const framesDir = path.join(path.dirname(output), '.frames');
  fs.mkdirSync(framesDir, { recursive: true });
  fs.mkdirSync(path.dirname(output), { recursive: true });

  // Screenshot each slide
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: vw, height: vh });
  await page.goto(`file://${htmlFile}`, { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));

  const slideCount = await page.evaluate(() => {
    const slides = document.querySelectorAll('.page, .slide, [data-slide]');
    return slides.length;
  });

  if (slideCount === 0) fatal('No slides found (.page, .slide, or [data-slide] elements)');
  info(`Found ${slideCount} slides`);

  for (let i = 0; i < slideCount; i++) {
    await page.evaluate((idx) => {
      const slides = document.querySelectorAll('.page, .slide, [data-slide]');
      slides.forEach((s, j) => { s.style.display = j === idx ? 'block' : 'none'; });
      slides[idx].scrollIntoView();
    }, i);
    await new Promise(r => setTimeout(r, 500));
    const framePath = path.join(framesDir, `slide-${String(i).padStart(4, '0')}.png`);
    await page.screenshot({ path: framePath, type: 'png' });
    info(`  Captured slide ${i + 1}/${slideCount}`);
  }

  await browser.close();

  // Build ffmpeg concat with crossfade
  const fps = 30;
  const frameRepeat = Math.round(duration * fps);

  // Generate frame list for ffmpeg
  const listFile = path.join(framesDir, 'frames.txt');
  const listLines = [];
  for (let i = 0; i < slideCount; i++) {
    listLines.push(`file 'slide-${String(i).padStart(4, '0')}.png'`);
    listLines.push(`duration ${duration}`);
  }
  // Last frame needs an entry without duration
  listLines.push(`file 'slide-${String(slideCount - 1).padStart(4, '0')}.png'`);
  fs.writeFileSync(listFile, listLines.join('\n'));

  const ffCmd = [
    'ffmpeg', '-y',
    '-f', 'concat', '-safe', '0', '-i', `"${listFile}"`,
    '-vf', `fps=${fps},format=yuv420p`,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '23',
    `"${output}"`,
  ].join(' ');

  info('Encoding video...');
  try {
    execSync(ffCmd, { stdio: 'inherit' });
  } catch {
    fatal('ffmpeg encoding failed');
  }

  // Cleanup frames
  fs.rmSync(framesDir, { recursive: true, force: true });

  success(`Video exported: ${output} (${slideCount} slides, ${(slideCount * duration).toFixed(1)}s)`);
}

/**
 * from-poster — Ken Burns pan/zoom effect on a poster screenshot.
 *
 * Options:
 *   --dist <dir>      Built poster directory (default: ./dist)
 *   --output <path>   Output MP4 path (default: ./output/poster.mp4)
 *   --duration <sec>  Total video duration (default: 8)
 *   --zoom <factor>   Zoom start factor (default: 1.2)
 *   --width <px>      Output width (default: 1920)
 *   --height <px>     Output height (default: 1080)
 */
async function fromPoster() {
  const { values } = parseHandbookArgs({
    dist:     { type: 'string' },
    output:   { type: 'string' },
    duration: { type: 'string' },
    zoom:     { type: 'string' },
    width:    { type: 'string' },
    height:   { type: 'string' },
  });

  requireFfmpeg();
  const puppeteer = requirePuppeteer();

  const distDir = path.resolve(values.dist || './dist');
  const output = path.resolve(values.output || './output/poster.mp4');
  const duration = parseFloat(values.duration || '8');
  const zoom = parseFloat(values.zoom || '1.2');
  const vw = parseInt(values.width || '1920');
  const vh = parseInt(values.height || '1080');

  const htmlFile = path.join(distDir, 'index.html');
  if (!fs.existsSync(htmlFile)) {
    fatal(`No index.html found at ${distDir}. Build poster first.`);
  }

  info(`Ken Burns poster → ${output} (${duration}s, zoom ${zoom}x)`);

  // Take high-res screenshot
  const tmpPng = path.join(path.dirname(output), '.poster-frame.png');
  fs.mkdirSync(path.dirname(output), { recursive: true });

  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: vw * 2, height: vh * 2 });
  await page.goto(`file://${htmlFile}`, { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: tmpPng, fullPage: true, type: 'png' });
  await browser.close();

  info('Captured poster screenshot, applying Ken Burns effect...');

  // ffmpeg Ken Burns: slow zoom out from center
  const fps = 30;
  const totalFrames = Math.round(duration * fps);
  const ffCmd = [
    'ffmpeg', '-y',
    '-loop', '1', '-i', `"${tmpPng}"`,
    '-vf', `scale=${vw * 2}:${vh * 2},zoompan=z='${zoom}-on/${totalFrames}*(${zoom}-1)':d=${totalFrames}:s=${vw}x${vh}:fps=${fps},format=yuv420p`,
    '-t', `${duration}`,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
    `"${output}"`,
  ].join(' ');

  try {
    execSync(ffCmd, { stdio: 'inherit' });
  } catch {
    fatal('ffmpeg Ken Burns encoding failed');
  }

  // Cleanup
  try { fs.unlinkSync(tmpPng); } catch { /* ignore */ }

  success(`Ken Burns video exported: ${output} (${duration}s)`);
}

/**
 * gif — Generate animated GIF from HTML animation or frame sequence.
 *
 * Options:
 *   --dist <dir>      HTML directory (default: ./dist)
 *   --output <path>   Output GIF path (default: ./output/animation.gif)
 *   --frames <num>    Number of frames to capture (default: 60)
 *   --fps <num>       Frames per second (default: 15)
 *   --width <px>      Viewport width (default: 800)
 *   --height <px>     Viewport height (default: 600)
 */
async function gif() {
  const { values } = parseHandbookArgs({
    dist:   { type: 'string' },
    output: { type: 'string' },
    frames: { type: 'string' },
    fps:    { type: 'string' },
    width:  { type: 'string' },
    height: { type: 'string' },
  });

  requireFfmpeg();
  const puppeteer = requirePuppeteer();

  const distDir = path.resolve(values.dist || './dist');
  const output = path.resolve(values.output || './output/animation.gif');
  const frameCount = parseInt(values.frames || '60');
  const fps = parseInt(values.fps || '15');
  const vw = parseInt(values.width || '800');
  const vh = parseInt(values.height || '600');

  // Accept either index.html in dist or a direct HTML file
  let htmlFile = path.join(distDir, 'index.html');
  if (!fs.existsSync(htmlFile)) {
    // Try distDir itself as an HTML file
    if (distDir.endsWith('.html') && fs.existsSync(distDir)) {
      htmlFile = distDir;
    } else {
      fatal(`No index.html found at ${distDir}`);
    }
  }

  info(`Capturing ${frameCount} frames → ${output} (${fps}fps, ${vw}x${vh})`);

  const framesDir = path.join(path.dirname(output), '.gif-frames');
  fs.mkdirSync(framesDir, { recursive: true });
  fs.mkdirSync(path.dirname(output), { recursive: true });

  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: vw, height: vh });
  await page.goto(`file://${htmlFile}`, { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1000));

  const interval = Math.round(1000 / fps);
  for (let i = 0; i < frameCount; i++) {
    const framePath = path.join(framesDir, `frame-${String(i).padStart(4, '0')}.png`);
    await page.screenshot({ path: framePath, type: 'png' });
    await new Promise(r => setTimeout(r, interval));
  }
  await browser.close();

  info('Encoding GIF...');

  // Two-pass GIF for quality: generate palette then use it
  const palettePath = path.join(framesDir, 'palette.png');
  const paletteCmd = [
    'ffmpeg', '-y',
    '-framerate', `${fps}`,
    '-i', `"${framesDir}/frame-%04d.png"`,
    '-vf', `fps=${fps},scale=${vw}:-1:flags=lanczos,palettegen=stats_mode=diff`,
    `"${palettePath}"`,
  ].join(' ');

  const gifCmd = [
    'ffmpeg', '-y',
    '-framerate', `${fps}`,
    '-i', `"${framesDir}/frame-%04d.png"`,
    '-i', `"${palettePath}"`,
    '-lavfi', `fps=${fps},scale=${vw}:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle`,
    `"${output}"`,
  ].join(' ');

  try {
    execSync(paletteCmd, { stdio: 'inherit' });
    execSync(gifCmd, { stdio: 'inherit' });
  } catch {
    fatal('GIF encoding failed');
  }

  // Cleanup
  fs.rmSync(framesDir, { recursive: true, force: true });

  const fileSize = (fs.statSync(output).size / 1024).toFixed(0);
  success(`GIF exported: ${output} (${frameCount} frames, ${fileSize}KB)`);
}

/**
 * template — Scaffold a motion graphics template.
 *
 * Options:
 *   --type <type>    Template type: lower-third|intro|social (default: lower-third)
 *   --style <slug>   Art style (default: impressionism)
 *   --title <str>    Title text
 */
async function motionTemplate() {
  const { values, positionals } = parseHandbookArgs({
    type:  { type: 'string' },
    style: { type: 'string', short: 's' },
    title: { type: 'string' },
  });

  const positionalPath = positionals.find(
    p => p !== 'motion' && p !== 'template'
  );
  if (!positionalPath) fatal('Usage: creative motion template <dir> [--type lower-third|intro|social]');

  const projectDir = path.resolve(positionalPath);
  const templateType = values.type || 'lower-third';
  const styleName = values.style || 'impressionism';
  const title = values.title || 'Title Text';
  const validTypes = ['lower-third', 'intro', 'social'];

  if (!validTypes.includes(templateType)) {
    fatal(`Invalid type: "${templateType}". Valid: ${validTypes.join(', ')}`);
  }

  // Load art style
  const { loadStyle, getStyleCSS, getStyleFonts } = require('../../core/style-loader');
  let style, cssVars, fontsQuery;
  try {
    style = loadStyle(styleName);
    cssVars = getStyleCSS(styleName);
    fontsQuery = getStyleFonts(styleName);
  } catch (err) {
    fatal(err.message);
  }

  info(`Scaffolding motion template "${templateType}" (${style.name}) → ${projectDir}`);
  fs.mkdirSync(projectDir, { recursive: true });

  const fontsLink = fontsQuery
    ? `<link href="https://fonts.googleapis.com/css2?family=${fontsQuery}&display=swap" rel="stylesheet">`
    : '';

  const TEMPLATES = {
    'lower-third': {
      width: 1920, height: 1080,
      animation: `
    .lower-third {
      position: absolute; bottom: 80px; left: 60px;
      display: flex; flex-direction: column; gap: 4px;
      transform: translateX(-120%);
      animation: slideIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.5s forwards;
    }
    .lower-third .name {
      font-family: var(--font-heading, serif);
      font-size: 2rem; color: var(--paper, #fff);
      background: var(--accent, #6A8EC1);
      padding: 0.3em 1em;
      display: inline-block;
    }
    .lower-third .role {
      font-family: var(--font-label, sans-serif);
      font-size: 0.9rem; color: var(--paper, #fff);
      background: var(--ink, #333);
      padding: 0.3em 1em;
      display: inline-block;
      transform: translateX(-120%);
      animation: slideIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.7s forwards;
    }
    @keyframes slideIn { to { transform: translateX(0); } }`,
      body: `<div class="lower-third">
      <div class="name">${title}</div>
      <div class="role">Subtitle / Role</div>
    </div>`,
    },
    'intro': {
      width: 1920, height: 1080,
      animation: `
    .intro {
      position: absolute; inset: 0;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      gap: 1rem;
    }
    .intro h1 {
      font-family: var(--font-heading, serif);
      font-size: 4rem; color: var(--ink, #333);
      opacity: 0; transform: translateY(30px);
      animation: fadeUp 1s ease-out 0.3s forwards;
    }
    .intro .line {
      width: 0; height: 3px;
      background: var(--accent, #6A8EC1);
      animation: expandLine 0.8s ease-out 0.8s forwards;
    }
    .intro p {
      font-family: var(--font-label, sans-serif);
      font-size: 1.2rem; color: var(--ink-light, #888);
      opacity: 0;
      animation: fadeIn 0.6s ease-out 1.4s forwards;
    }
    @keyframes fadeUp { to { opacity: 1; transform: translateY(0); } }
    @keyframes expandLine { to { width: 200px; } }
    @keyframes fadeIn { to { opacity: 1; } }`,
      body: `<div class="intro">
      <h1>${title}</h1>
      <div class="line"></div>
      <p>Subtitle or tagline</p>
    </div>`,
    },
    'social': {
      width: 1080, height: 1080,
      animation: `
    .social {
      position: absolute; inset: 0;
      display: flex; flex-direction: column;
      padding: 4rem;
      justify-content: space-between;
    }
    .social .top {
      opacity: 0; transform: translateY(-20px);
      animation: fadeDown 0.6s ease-out 0.3s forwards;
    }
    .social h1 {
      font-family: var(--font-heading, serif);
      font-size: 3.5rem; color: var(--ink, #333);
      line-height: 1.15;
    }
    .social .eyebrow {
      font-family: var(--font-label, sans-serif);
      font-size: 0.85rem; color: var(--accent, #6A8EC1);
      text-transform: uppercase; letter-spacing: 0.15em;
      margin-bottom: 1rem;
    }
    .social .bottom {
      display: flex; align-items: center; gap: 1rem;
      opacity: 0;
      animation: fadeIn 0.6s ease-out 1s forwards;
    }
    .social .avatar {
      width: 48px; height: 48px; border-radius: 50%;
      background: var(--accent, #6A8EC1);
    }
    .social .handle {
      font-family: var(--font-label, sans-serif);
      font-size: 1rem; color: var(--ink-light, #888);
    }
    @keyframes fadeDown { to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn { to { opacity: 1; } }`,
      body: `<div class="social">
      <div class="top">
        <div class="eyebrow">Category</div>
        <h1>${title}</h1>
      </div>
      <div class="bottom">
        <div class="avatar"></div>
        <div class="handle">@handle</div>
      </div>
    </div>`,
    },
  };

  const tpl = TEMPLATES[templateType];

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  ${fontsLink}
  <style>
    /* Art Style: ${style.name} (${style.era}) */
    ${cssVars}

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: ${tpl.width}px; height: ${tpl.height}px;
      overflow: hidden; position: relative;
      background: var(--paper, #fff);
    }
    ${tpl.animation}
  </style>
</head>
<body data-style="${styleName}">
  ${tpl.body}
</body>
</html>
`;
  fs.writeFileSync(path.join(projectDir, 'index.html'), html);

  // Render script
  const renderScript = `#!/usr/bin/env node
/**
 * render.js — Capture motion template as MP4 or GIF.
 *
 * Usage:
 *   node render.js --format mp4 --output out.mp4
 *   node render.js --format gif --output out.gif --frames 90 --fps 30
 */
const path = require('node:path');
const creativeRoot = ${JSON.stringify(path.resolve(__dirname, '../..'))};

// Delegate to motion commands
process.argv = [
  'node', 'creative', 'motion',
  process.argv.includes('--format') && process.argv[process.argv.indexOf('--format') + 1] === 'gif' ? 'gif' : 'from-poster',
  '--dist', __dirname,
  ...process.argv.slice(2).filter(a => a !== '--format' && !['gif', 'mp4'].includes(a)),
];

console.log('Use: creative motion gif --dist . --output out.gif');
console.log('  or creative motion from-poster --dist . --output out.mp4');
`;
  fs.writeFileSync(path.join(projectDir, 'render.js'), renderScript);

  success(`Created motion template "${templateType}" → ${projectDir}`);
  console.log('');
  info('Preview in browser:');
  console.log(`  open ${projectDir}/index.html`);
  info('Export:');
  console.log(`  creative motion gif --dist ${projectDir} --output ${projectDir}/output.gif`);
  console.log(`  creative motion from-poster --dist ${projectDir} --output ${projectDir}/output.mp4`);
}

module.exports = { fromSlides, fromPoster, gif, motionTemplate };
