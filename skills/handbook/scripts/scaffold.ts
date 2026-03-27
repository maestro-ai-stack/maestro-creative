#!/usr/bin/env bun
/**
 * handbook/scripts/scaffold.ts — Scaffold a new handbook project.
 *
 * Usage: bun scripts/scaffold.ts <dir> [--use-case travel] [--style art-deco] [--title-zh "标题"]
 *
 * Creates: Eleventy config, YAML data files, page templates, and CSS
 * with design tokens from the specified style or theme.
 * After scaffolding, REPLACE placeholders with real content — the scaffold
 * is structure, not the finished design.
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: bun scripts/scaffold.ts <dir> [options]');
  console.error('');
  console.error('Options:');
  console.error('  --use-case <type>   travel | science | food | product | outdoor');
  console.error('  --style <slug>      Any of 54 art style slugs');
  console.error('  --theme <name>      Legacy theme (overridden by --style)');
  console.error('  --chapters <list>   Comma-separated chapter slugs');
  console.error('  --title-zh <text>   Chinese title');
  console.error('  --title-en <text>   English title');
  console.error('  --wireframe         Generate placeholder SVGs');
  console.error('');
  console.error('Example:');
  console.error('  bun scripts/scaffold.ts ./guide --use-case travel --style art-deco \\');
  console.error('    --title-zh "云南慢游" --chapters "kunming,dali,tengchong"');
  process.exit(1);
}

process.exit(runCLI(['handbook', 'init', ...args]));
