/**
 * video/commands.js — Remotion-based video composition: scaffold, render, preview.
 *
 * Dependencies (runtime):
 *   - remotion CLI: npx remotion render / npx remotion studio
 *   - Node 18+
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync, spawn } = require('node:child_process');
const { parseHandbookArgs, fatal, info, success } = require('../../cli/lib/args');

/**
 * new — Scaffold a Remotion + React Three Fiber video project.
 *
 * Usage: creative video new <dir> [--style <slug>] [--title <str>] [--title-zh <str>]
 */
async function newVideo() {
  const { values, positionals } = parseHandbookArgs({
    style:      { type: 'string', short: 's' },
    title:      { type: 'string' },
    'title-zh': { type: 'string' },
  });

  const positionalPath = positionals.find(
    p => p !== 'video' && p !== 'new'
  );
  if (!positionalPath) fatal('Usage: creative video new <dir> [--style <slug>] [--title <str>] [--title-zh <str>]');

  const projectDir = path.resolve(positionalPath);
  const projectName = path.basename(projectDir);
  const styleName = values.style || 'impressionism';
  const title = values.title || projectName;
  const titleZh = values['title-zh'] || '';

  // Load art style for brand tokens
  const { loadStyle, getStyleCSS } = require('../../core/style-loader');
  let style, cssVars;
  try {
    style = loadStyle(styleName);
    cssVars = getStyleCSS(styleName);
  } catch (err) {
    fatal(err.message);
  }

  info(`Scaffolding Remotion project "${projectName}" (style: ${style.name}) → ${projectDir}`);
  fs.mkdirSync(path.join(projectDir, 'src'), { recursive: true });

  const tpl = require('./templates');

  // Write project files
  const files = {
    'package.json':       tpl.buildPackageJson(projectName),
    'remotion.config.ts': tpl.buildRemotionConfig(),
    'tsconfig.json':      tpl.buildTsConfig(),
    'src/Root.tsx':        tpl.buildRootTsx([{ id: 'BrandIntro', component: 'BrandIntro', durationInFrames: 150, width: 1920, height: 1080 }]),
    'src/BrandIntro.tsx':  tpl.buildBrandIntroTsx({ style, title, titleZh }),
    'src/tokens.ts':       tpl.buildTokensTs({ style, cssVars }),
  };

  for (const [relPath, content] of Object.entries(files)) {
    const absPath = path.join(projectDir, relPath);
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, content);
  }

  info('Installing dependencies...');
  try {
    execSync('npm install', { cwd: projectDir, stdio: 'inherit', timeout: 120000 });
  } catch {
    fatal('npm install failed. Check your network connection and try again.');
  }

  success(`Remotion project created: ${projectDir}`);
  console.log('');
  info('Start Remotion Studio:');
  console.log(`  cd ${projectDir} && npx remotion studio`);
  info('Render to MP4:');
  console.log(`  cd ${projectDir} && npx remotion render BrandIntro out.mp4`);
}

/**
 * render — Render a Remotion composition to MP4.
 *
 * Usage: creative video render [comp-id] [--output <path>] [--gl angle]
 */
async function renderVideo() {
  const { values, positionals } = parseHandbookArgs({
    output: { type: 'string', short: 'o' },
    gl:     { type: 'string' },
  });

  const compId = positionals.find(p => p !== 'video' && p !== 'render') || 'BrandIntro';
  const output = path.resolve(values.output || `./output/${compId}.mp4`);
  const gl = values.gl || '';

  // Verify remotion.config.ts exists
  if (!fs.existsSync(path.join(process.cwd(), 'remotion.config.ts'))) {
    fatal('No remotion.config.ts found. Run this command from a Remotion project directory.');
  }

  fs.mkdirSync(path.dirname(output), { recursive: true });

  const args = ['remotion', 'render', compId, output];
  if (gl) args.push('--gl', gl);

  info(`Rendering composition "${compId}" → ${output}`);
  try {
    execSync(`npx ${args.join(' ')}`, { stdio: 'inherit', timeout: 600000 });
  } catch {
    fatal('Remotion render failed. Check composition ID and project config.');
  }

  const fileSize = (fs.statSync(output).size / (1024 * 1024)).toFixed(1);
  success(`Video rendered: ${output} (${fileSize}MB)`);
}

/**
 * preview — Start Remotion Studio for live preview.
 *
 * Usage: creative video preview
 */
async function previewVideo() {
  if (!fs.existsSync(path.join(process.cwd(), 'remotion.config.ts'))) {
    fatal('No remotion.config.ts found. Run this command from a Remotion project directory.');
  }

  info('Starting Remotion Studio...');
  const child = spawn('npx', ['remotion', 'studio'], {
    stdio: 'inherit',
    shell: true,
  });

  child.on('error', () => {
    fatal('Failed to start Remotion Studio. Ensure remotion is installed.');
  });
}

module.exports = { newVideo, renderVideo, previewVideo };
