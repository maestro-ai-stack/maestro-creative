/**
 * Style system types — art styles, eras, tags, and CSS tokens.
 *
 * 54 styles across 7 eras, each with metadata + CSS variables.
 */

/** The 7 historical/digital eras */
export type Era =
  | 'ancient'
  | 'medieval'
  | 'renaissance'
  | 'modern'
  | 'postmodern'
  | 'eastern'
  | 'digital';

/** 24-tag taxonomy for style filtering */
export type ArtTag =
  | 'geometric' | 'minimal' | 'ornamental' | 'monochrome'
  | 'organic' | 'flat' | 'serif' | 'sans-serif'
  | 'brush' | 'symmetrical' | 'asymmetrical' | 'layered'
  | 'aged' | 'religious' | 'precise' | 'expressive'
  | 'retro' | 'neon' | 'japanese' | 'zen'
  | 'porcelain' | 'woodblock' | 'fresco' | 'silk';

/** Compact style metadata (returned by listStyles) */
export interface StyleMetadata {
  slug: string;
  name: string;
  era: Era;
  period: string;
  tags: ArtTag[];
  formats: string[];
  tone: string;
  mood: string;
}

/** Full style object (returned by loadStyle) */
export interface Style extends StyleMetadata {
  body: string;
  filePath: string;
}

/** Extracted CSS from a style definition */
export interface StyleCSS {
  css: string;
  fonts: string | null;
}

/** Style recommendation result */
export interface StyleRecommendation extends StyleMetadata {
  score: number;
}

/** Raw frontmatter parsed from a style .md file */
export interface StyleFrontmatter {
  name: string;
  slug: string;
  era: Era;
  period?: string;
  tags?: ArtTag[];
  formats?: string[];
  tone?: string;
  mood?: string;
}
