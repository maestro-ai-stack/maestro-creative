/**
 * Type definitions for the video showcase pipeline.
 */

export interface ClipEntry {
  brand: string;
  format: string;
  file: string;       // absolute path to MP4
  duration: number;   // seconds
}

export interface ShowcaseManifest {
  clips: ClipEntry[];
  brands: string[];        // unique brand names, ordered
  totalDuration: number;   // seconds
}

export interface ShowcaseConfig {
  clipsDir: string;
  output: string;
  brands?: string[];       // filter to these brands
  music?: string;          // path to background music
  fps: number;
  width: number;
  height: number;
  clipDuration: number;    // seconds per clip in showcase
  titleDuration: number;   // seconds per title card
}
