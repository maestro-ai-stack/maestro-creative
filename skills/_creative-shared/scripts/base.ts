#!/usr/bin/env bun
/**
 * Shared base for per-skill scripts.
 *
 * Each format skill has scripts/ that delegate to the unified CLI.
 * This module provides common arg parsing and CLI delegation.
 */

import { resolve, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';

/** Root of the maestro-creative project */
export const PROJECT_ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..', '..');

/** Path to the unified CLI entry point */
export const CLI_PATH = resolve(PROJECT_ROOT, 'cli/creative.ts');

/**
 * Run a creative CLI command, inheriting stdio.
 * @param args — CLI arguments (e.g., ['inspire', '--style', 'art-deco', '--format', 'poster'])
 * @returns exit code
 */
export function runCLI(args: string[]): number {
  const result = spawnSync('bun', [CLI_PATH, ...args], {
    stdio: 'inherit',
    cwd: process.cwd(),
    env: process.env,
  });
  return result.status ?? 1;
}

/**
 * Parse --style and --format flags from process.argv.
 */
export function parseStyleFormat(defaultFormat: string): { style: string; format: string; rest: string[] } {
  const argv = process.argv.slice(2);
  let style = '';
  let format = defaultFormat;
  const rest: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    if ((argv[i] === '--style' || argv[i] === '-s') && argv[i + 1]) {
      style = argv[++i];
    } else if ((argv[i] === '--format' || argv[i] === '-f') && argv[i + 1]) {
      format = argv[++i];
    } else {
      rest.push(argv[i]);
    }
  }

  return { style, format, rest };
}

/**
 * Parse positional dir argument + remaining flags.
 */
export function parseDirAndFlags(defaultDir = '.'): { dir: string; flags: string[] } {
  const argv = process.argv.slice(2);
  const flags: string[] = [];
  let dir = defaultDir;

  for (const arg of argv) {
    if (arg.startsWith('-')) {
      flags.push(arg);
    } else if (dir === defaultDir) {
      dir = arg;
    } else {
      flags.push(arg);
    }
  }

  return { dir, flags };
}
