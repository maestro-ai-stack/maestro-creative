/**
 * video/commands.js — Remotion-based video composition: scaffold, render, preview.
 *
 * Dependencies (runtime):
 *   - remotion CLI: npx remotion render / npx remotion studio
 *   - Node 18+
 */
import fs from 'node:fs';
import path from 'node:path';
import { execSync, spawn } from 'node:child_process';
import { parseHandbookArgs, fatal, info, success } from '../../cli/lib/args';

/**
 * new — Scaffold a Remotion + React Three Fiber video project.
 *
 * Usage: creative video new <dir> [--style <slug>] [--title <str>] [--title-zh <str>]
 */
async function newVideo(): Promise<void> {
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
  const styleName: string = (values.style as string) || 'impressionism';
  const title = values.title || projectName;
  const titleZh = values['title-zh'] || '';

  // Load art style for brand tokens
  const { loadStyle, getStyleCSS } = require('../../core/style-loader');
  let style, cssVars;
  try {
    style = loadStyle(styleName);
    cssVars = getStyleCSS(styleName);
  } catch (err) {
    fatal((err as Error).message);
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
async function renderVideo(): Promise<void> {
  const { values, positionals } = parseHandbookArgs({
    output: { type: 'string', short: 'o' },
    gl:     { type: 'string' },
  });

  const compId: string = (positionals.find((p: string) => p !== 'video' && p !== 'render') as string) || 'BrandIntro';
  const output = path.resolve(values.output as string || `./output/${compId}.mp4`);
  const gl: string = (values.gl as string) || '';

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
async function previewVideo(): Promise<void> {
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

/**
 * showcase — Compile brand clips into a showcase reel via Remotion.
 *
 * Usage: creative video showcase <clips-dir> [--brands egyptian,gothic] [--music bg.mp3] [--output showcase.mp4]
 */
async function showcaseVideo(): Promise<void> {
  const { values, positionals } = parseHandbookArgs({
    brands: { type: 'string' },
    music:  { type: 'string' },
    output: { type: 'string', short: 'o' },
  });

  const clipsDir = positionals.find(
    (p: string) => p !== 'video' && p !== 'showcase'
  );
  if (!clipsDir) fatal('Usage: creative video showcase <clips-dir> [--brands x,y] [--output showcase.mp4]');

  const output = path.resolve(values.output as string || './output/showcase.mp4');
  const filterBrands = values.brands ? (values.brands as string).split(',') : undefined;

  // 1. Build manifest from clips directory
  const { buildManifest } = require('./showcase/manifest');
  const manifest = buildManifest(clipsDir, filterBrands);

  if (manifest.clips.length === 0) {
    fatal('No clips found. Expected files like "brand_format.mp4" in the clips directory.');
  }

  info(`Found ${manifest.clips.length} clips across ${manifest.brands.length} brands`);

  // 2. Scaffold temporary Remotion project
  const os = require('os');
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'showcase-'));
  const srcDir = path.join(tmpDir, 'src');
  const showcaseDir = path.join(srcDir, 'showcase');
  fs.mkdirSync(showcaseDir, { recursive: true });

  const tpl = require('./showcase-templates');

  // Write project files
  fs.writeFileSync(path.join(tmpDir, 'package.json'), tpl.buildShowcasePackageJson());
  fs.writeFileSync(path.join(tmpDir, 'remotion.config.ts'), tpl.buildShowcaseRemotionConfig());
  fs.writeFileSync(path.join(tmpDir, 'tsconfig.json'), tpl.buildShowcaseTsConfig());
  fs.writeFileSync(path.join(srcDir, 'Root.tsx'), tpl.buildShowcaseRootTsx(manifest));

  // Copy showcase components from our source
  const componentDir = path.resolve(__dirname, 'showcase');
  const components = ['ShowcaseComposition.tsx', 'TitleCard.tsx', 'BrandClip.tsx', 'OpeningTitle.tsx', 'EndCard.tsx'];
  for (const comp of components) {
    const src = path.join(componentDir, comp);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(showcaseDir, comp));
    }
  }

  // 3. Install dependencies
  info('Installing Remotion dependencies...');
  try {
    execSync('npm install', { cwd: tmpDir, stdio: 'inherit', timeout: 120000 });
  } catch {
    fatal('npm install failed in temporary Remotion project.');
  }

  // 4. Render
  fs.mkdirSync(path.dirname(output), { recursive: true });
  info(`Rendering showcase → ${output}`);
  try {
    execSync(`npx remotion render Showcase ${output}`, {
      cwd: tmpDir,
      stdio: 'inherit',
      timeout: 600000,
    });
  } catch {
    fatal('Remotion render failed. Check the showcase composition.');
  }

  // 5. Cleanup
  fs.rmSync(tmpDir, { recursive: true, force: true });

  const fileSize = (fs.statSync(output).size / (1024 * 1024)).toFixed(1);
  success(`Showcase video rendered: ${output} (${fileSize}MB)`);
}

export { newVideo, renderVideo, previewVideo, showcaseVideo };
