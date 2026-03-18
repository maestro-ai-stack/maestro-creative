/**
 * web/templates.js — Preset dispatcher for web format templates.
 *
 * Each preset exports: buildHTML(ctx), buildCSS(ctx), buildMainJS(ctx), buildPackageJSON(ctx)
 * Available presets: default, scroll-story, 3d-hero, editorial
 */

const PRESETS = {
  default: () => require('./templates/default'),
  'scroll-story': () => require('./templates/scroll-story'),
  '3d-hero': () => require('./templates/3d-hero'),
  editorial: () => require('./templates/editorial'),
};

/**
 * Load a preset by name. Falls back to default if not found.
 * @param {string} name - Preset slug
 * @returns {{ buildHTML, buildCSS, buildMainJS, buildPackageJSON }}
 */
function getPreset(name) {
  const loader = PRESETS[name] || PRESETS.default;
  return loader();
}

/** List available preset names */
function listPresets() {
  return Object.keys(PRESETS);
}

module.exports = { PRESETS, getPreset, listPresets };
