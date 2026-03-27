#!/usr/bin/env bun
/**
 * infographic/scripts/inspire.ts — Get creative brief for infographic design.
 *
 * Usage: bun scripts/inspire.ts --style swiss-modern
 *
 * Returns: Design DNA, palette, chart type recommendations, accessibility rules,
 *          and infographic-specific layout suggestions for the given style.
 */

import { runCLI, parseStyleFormat } from '../../_creative-shared/scripts/base';

const { style, format } = parseStyleFormat('infographic');

if (!style) {
  console.error('Usage: bun scripts/inspire.ts --style <slug>');
  console.error('Example: bun scripts/inspire.ts --style swiss-modern');
  process.exit(1);
}

process.exit(runCLI(['inspire', '--style', style, '--format', format]));
