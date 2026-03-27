#!/usr/bin/env bun
/**
 * poster/scripts/qa.ts — Run quality checks on a poster project.
 *
 * Usage: bun scripts/qa.ts [dir]
 *
 * Checks:
 * - Content overflow (scrollHeight > clientHeight)
 * - Density analysis (image/text/whitespace ratios)
 * - Bleed zone content detection
 * - Typography contrast ratios
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);
const dir = args[0] || '.';

process.exit(runCLI(['qa', dir]));
