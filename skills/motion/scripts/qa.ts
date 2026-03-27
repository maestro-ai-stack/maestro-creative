#!/usr/bin/env bun
/**
 * motion/scripts/qa.ts — Run quality checks on a motion project.
 *
 * Usage: bun scripts/qa.ts [dir]
 *
 * Checks:
 * - Frame count and duration match config
 * - File size within limits (GIF < 10MB, MP4 < 50MB)
 * - Encoding correctness (codec, fps, resolution)
 * - Animation uses intentional easing (no default `ease`)
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);
const dir = args[0] || '.';

process.exit(runCLI(['qa', dir]));
