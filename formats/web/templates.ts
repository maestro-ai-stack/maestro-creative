/**
 * web/templates.ts — Preset dispatcher for web format templates.
 *
 * Each preset exports: buildHTML(ctx), buildCSS(ctx), buildMainJS(ctx), buildPackageJSON(ctx)
 * Available presets: default, scroll-story, 3d-hero, editorial, shader-hero
 */

interface WebTemplateCtx {
  style: Record<string, unknown>;
  cssVars: string;
  fontsImport: string;
  fontsQuery: string | null;
  displayTitle: string;
  title: string;
  titleZh: string;
  styleName: string;
  hasBotanical: boolean;
  projectName: string;
}

interface WebTemplate {
  buildHTML(ctx: WebTemplateCtx): string;
  buildCSS(ctx: WebTemplateCtx): string;
  buildMainJS(ctx: WebTemplateCtx): string;
  buildPackageJSON(ctx: WebTemplateCtx): Record<string, unknown>;
}

const PRESETS: Record<string, () => WebTemplate> = {
  default: () => require('./templates/default'),
  'scroll-story': () => require('./templates/scroll-story'),
  '3d-hero': () => require('./templates/3d-hero'),
  editorial: () => require('./templates/editorial'),
  'shader-hero': () => require('./templates/shader-hero'),
};

function getPreset(name: string): WebTemplate {
  const loader = PRESETS[name] || PRESETS.default;
  return loader();
}

function listPresets(): string[] {
  return Object.keys(PRESETS);
}

export { PRESETS, getPreset, listPresets };
export type { WebTemplateCtx, WebTemplate };
