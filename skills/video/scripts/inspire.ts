#!/usr/bin/env bun
/**
 * video/scripts/inspire.ts — Get creative brief for video production.
 *
 * Usage: bun scripts/inspire.ts --style art-deco
 *
 * Returns: Design DNA, palette, visual + motion vocabulary, camera
 *          strategies, and video-specific composition suggestions.
 */

import { runCLI, parseStyleFormat } from '../../_creative-shared/scripts/base';

const { style, format } = parseStyleFormat('video');

if (!style) {
  console.error('Usage: bun scripts/inspire.ts --style <slug>');
  console.error('Example: bun scripts/inspire.ts --style bauhaus');
  process.exit(1);
}

process.exit(runCLI(['inspire', '--style', style, '--format', format]));
