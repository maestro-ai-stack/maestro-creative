#!/usr/bin/env bun
/**
 * motion/scripts/inspire.ts — Get creative brief for motion design.
 *
 * Usage: bun scripts/inspire.ts --style art-deco
 *
 * Returns: Design DNA, palette, motion vocabulary, easing palette,
 *          and motion-specific timing suggestions for the given style.
 */

import { runCLI, parseStyleFormat } from '../../_creative-shared/scripts/base';

const { style, format } = parseStyleFormat('motion');

if (!style) {
  console.error('Usage: bun scripts/inspire.ts --style <slug>');
  console.error('Example: bun scripts/inspire.ts --style art-deco');
  process.exit(1);
}

process.exit(runCLI(['inspire', '--style', style, '--format', format]));
