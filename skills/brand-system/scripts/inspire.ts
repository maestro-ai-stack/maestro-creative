#!/usr/bin/env bun
/**
 * brand-system/scripts/inspire.ts — Visual inspiration for a given art style.
 *
 * Usage: bun scripts/inspire.ts --style art-nouveau
 *        bun scripts/inspire.ts --list
 */

import { runCLI, parseStyleFormat } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);

if (args.includes('--list')) {
  process.exit(runCLI(['style', 'list']));
}

const { style } = parseStyleFormat('brand');

if (!style) {
  console.error('Usage: bun scripts/inspire.ts --style <slug>');
  console.error('       bun scripts/inspire.ts --list');
  process.exit(1);
}

process.exit(runCLI(['inspire', '--style', style]));
