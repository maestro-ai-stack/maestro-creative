/**
 * CLI types — argument parsing, use-cases, themes.
 */

/** Handbook use-case presets */
export type UseCase = 'travel' | 'science' | 'food' | 'product' | 'outdoor';

/** Visual theme presets */
export type Theme =
  | 'editorial-classic'
  | 'science-clean'
  | 'natural-luxe'
  | 'vivid-pop'
  | 'avant-garde'
  | 'monochrome-minimal';

/** Parsed CLI arguments */
export interface ParsedArgs {
  values: Record<string, string | boolean | undefined>;
  positionals: string[];
}

/** Slide presentation preset */
export type SlidePreset =
  | 'corporate'
  | 'minimal'
  | 'dark'
  | 'creative'
  | 'academic'
  | 'tech'
  | 'startup'
  | 'science'
  | 'gallery'
  | 'magazine'
  | 'keynote'
  | 'gradient';

/** Generative art algorithm */
export type Algorithm =
  | 'flow-field'
  | 'particle-system'
  | 'voronoi'
  | 'cellular-automata'
  | 'fractal'
  | 'wave';

/** Infographic layout */
export type InfographicLayout = 'vertical' | 'horizontal' | 'grid';

/** Motion template type */
export type MotionTemplateType = 'lower-third' | 'intro' | 'social';

/** Paper size */
export type PaperSize = 'a3' | 'a4' | 'a5' | 'letter' | string;

/** parseArgs option spec */
export interface ArgSpec {
  type: 'string' | 'boolean';
  short?: string;
  default?: string | boolean;
}
