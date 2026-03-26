/**
 * Format module types — the 12 creative output formats.
 *
 * Each format is a plugin with { name, commands, detect }.
 */

/** All supported format names */
export type FormatName =
  | 'handbook'
  | 'poster'
  | 'slides'
  | 'doc'
  | 'brand'
  | 'web'
  | 'generative'
  | 'infographic'
  | 'motion'
  | 'video'
  | 'logo'
  | 'music'
  | 'social'
  | 'business-card'
  | 'packaging'
  | 'brand-suite'
  | 'email';

/** A format command handler */
export type FormatCommand = (...args: unknown[]) => void | Promise<void>;

/** Format module interface — exported by each format's index.ts */
export interface FormatModule {
  name: string;
  commands: Record<string, FormatCommand>;
  detect?: (meta: Record<string, unknown>) => boolean;
}

/** Format registry — lazy-loaded in CLI */
export type FormatRegistry = Record<FormatName, () => FormatModule>;
