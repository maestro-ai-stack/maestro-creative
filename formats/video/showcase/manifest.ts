/**
 * Build ShowcaseManifest from a clips directory.
 * Parses filenames like "egyptian_poster.mp4" → { brand: "egyptian", format: "poster" }.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { ClipEntry, ShowcaseManifest } from './types';

export function buildManifest(clipsDir: string, filterBrands?: string[]): ShowcaseManifest {
  const absDir = path.resolve(clipsDir);
  if (!fs.existsSync(absDir)) {
    throw new Error(`Clips directory not found: ${absDir}`);
  }

  const files = fs.readdirSync(absDir).filter(f => f.endsWith('.mp4')).sort();
  const clips: ClipEntry[] = [];

  for (const file of files) {
    const stem = path.basename(file, '.mp4');
    const lastUnderscore = stem.lastIndexOf('_');
    if (lastUnderscore === -1) continue; // skip files that don't match pattern

    const brand = stem.substring(0, lastUnderscore);
    const format = stem.substring(lastUnderscore + 1);

    if (filterBrands && filterBrands.length > 0 && !filterBrands.includes(brand)) {
      continue;
    }

    clips.push({
      brand,
      format,
      file: path.join(absDir, file),
      duration: 5, // default; could probe with ffprobe
    });
  }

  const brands = [...new Set(clips.map(c => c.brand))];
  const totalDuration = clips.length * 1 + brands.length * 1 + 6; // rough estimate

  return { clips, brands, totalDuration };
}
