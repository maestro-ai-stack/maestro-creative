#!/usr/bin/env bun
/**
 * logo/scripts/inspire.ts — Get creative brief for logo design.
 *
 * Usage: bun scripts/inspire.ts --style art-deco
 *
 * Returns: Design DNA, palette, mark language, anti-slop rules, and
 *          logo-specific shape/composition suggestions for the given style.
 */

import { runCLI, parseStyleFormat } from '../../_creative-shared/scripts/base';

const { style, format } = parseStyleFormat('logo');

if (!style) {
  console.error('Usage: bun scripts/inspire.ts --style <slug>');
  console.error('Example: bun scripts/inspire.ts --style swiss-modern');
  process.exit(1);
}

process.exit(runCLI(['inspire', '--style', style, '--format', format]));
