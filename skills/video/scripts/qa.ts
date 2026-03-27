#!/usr/bin/env bun
/**
 * video/scripts/qa.ts — Run quality checks on a video project.
 *
 * Usage: bun scripts/qa.ts [dir]
 *
 * Checks:
 * - Remotion composition renders without errors
 * - Duration and resolution match config
 * - Codec and file size appropriate for delivery
 * - Three.js scenes use --gl=angle flag
 * - No mixed frame rates across compositions
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);
const dir = args[0] || '.';

process.exit(runCLI(['qa', dir]));
