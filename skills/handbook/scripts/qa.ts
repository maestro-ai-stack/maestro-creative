#!/usr/bin/env bun
/**
 * handbook/scripts/qa.ts — Run quality checks on a handbook project.
 *
 * Usage: bun scripts/qa.ts [dir] [--profile magazine]
 *
 * Checks:
 * - Content overflow (scrollHeight > clientHeight per .page)
 * - Density analysis (image/text/whitespace ratios)
 * - Bilingual completeness (every zh block has en pair)
 * - Page count divisible by 4 (saddle-stitch binding)
 * - Typography contrast ratios
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);
const dir = args[0] || '.';

// Pass remaining args (e.g. --profile magazine) through
const extraArgs = args.slice(1);

process.exit(runCLI(['qa', dir, ...extraArgs]));
