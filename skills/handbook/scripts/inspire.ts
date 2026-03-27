#!/usr/bin/env bun
/**
 * handbook/scripts/inspire.ts — Get creative brief for handbook design.
 *
 * Usage: bun scripts/inspire.ts --style art-deco
 *
 * Returns: Design DNA, palette, CSS techniques, anti-slop rules, and
 *          handbook-specific layout suggestions for the given style.
 */

import { runCLI, parseStyleFormat } from '../../_creative-shared/scripts/base';

const { style, format } = parseStyleFormat('handbook');

if (!style) {
  console.error('Usage: bun scripts/inspire.ts --style <slug>');
  console.error('Example: bun scripts/inspire.ts --style art-deco');
  process.exit(1);
}

process.exit(runCLI(['inspire', '--style', style, '--format', format]));
