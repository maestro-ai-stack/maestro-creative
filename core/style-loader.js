/**
 * Style Loader — loads art style definitions from styles/ directory
 *
 * Usage:
 *   const { loadStyle, listStyles, filterByTag, filterByEra } = require('./style-loader');
 *   const style = loadStyle('art-deco');
 *   const minimal = filterByTag('minimal');
 *   const modern = filterByEra('modern');
 */
const fs = require('node:fs');
const path = require('node:path');

const STYLES_DIR = path.resolve(__dirname, '../styles');

/** @type {Map<string, object>} Cache of parsed style objects keyed by slug */
const _cache = new Map();

/** @type {Array<object>|null} Cache of all style summaries */
let _listCache = null;

/**
 * Parse YAML frontmatter from a markdown string.
 * Handles the --- delimited block at the top of .md files.
 *
 * @param {string} content - Raw file content
 * @returns {{ meta: object, body: string }}
 */
function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: content };

  const yamlBlock = match[1];
  const body = match[2];
  const meta = {};

  for (const line of yamlBlock.split('\n')) {
    const kv = line.match(/^(\w[\w-]*)\s*:\s*(.+)$/);
    if (!kv) continue;

    const key = kv[1];
    let value = kv[2].trim();

    // Parse arrays: [tag1, tag2, tag3]
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value.slice(1, -1).split(',').map(s => s.trim());
    }
    // Strip surrounding quotes
    else if ((value.startsWith('"') && value.endsWith('"')) ||
             (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }

    meta[key] = value;
  }

  return { meta, body };
}

/**
 * Discover all .md files across era subdirectories.
 *
 * @returns {Array<{ slug: string, era: string, filePath: string }>}
 */
function discoverStyleFiles() {
  const results = [];
  const eraDirs = fs.readdirSync(STYLES_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory());

  for (const dir of eraDirs) {
    const eraPath = path.join(STYLES_DIR, dir.name);
    const files = fs.readdirSync(eraPath).filter(f => f.endsWith('.md'));
    for (const file of files) {
      results.push({
        slug: file.replace('.md', ''),
        era: dir.name,
        filePath: path.join(eraPath, file),
      });
    }
  }

  return results;
}

/**
 * Load a single style by slug. Returns the full parsed object with
 * frontmatter metadata and raw body content.
 *
 * @param {string} slug - Style identifier (e.g. 'art-deco')
 * @returns {object} Parsed style: { slug, name, era, period, tags, formats, body, filePath }
 * @throws {Error} if style not found
 */
function loadStyle(slug) {
  if (_cache.has(slug)) return _cache.get(slug);

  const files = discoverStyleFiles();
  const entry = files.find(f => f.slug === slug);
  if (!entry) {
    const available = files.map(f => f.slug).join(', ');
    throw new Error(`Style not found: "${slug}". Available: ${available}`);
  }

  const raw = fs.readFileSync(entry.filePath, 'utf-8');
  const { meta, body } = parseFrontmatter(raw);

  const style = {
    slug: meta.slug || entry.slug,
    name: meta.name || entry.slug,
    era: meta.era || entry.era,
    period: meta.period || '',
    tags: Array.isArray(meta.tags) ? meta.tags : [],
    formats: Array.isArray(meta.formats) ? meta.formats : [],
    tone: meta.tone || '',
    mood: meta.mood || '',
    body,
    filePath: entry.filePath,
  };

  _cache.set(slug, style);
  return style;
}

/**
 * List all available styles with summary metadata.
 * Results are cached after first call.
 *
 * @returns {Array<{ slug: string, name: string, era: string, tags: string[] }>}
 */
function listStyles() {
  if (_listCache) return _listCache;

  const files = discoverStyleFiles();
  _listCache = files.map(entry => {
    const raw = fs.readFileSync(entry.filePath, 'utf-8');
    const { meta } = parseFrontmatter(raw);
    return {
      slug: meta.slug || entry.slug,
      name: meta.name || entry.slug,
      era: meta.era || entry.era,
      period: meta.period || '',
      tags: Array.isArray(meta.tags) ? meta.tags : [],
    };
  });

  return _listCache;
}

/**
 * Filter styles by tag name.
 *
 * @param {string} tag - Tag to filter by (e.g. 'minimal')
 * @returns {Array<{ slug: string, name: string, era: string, tags: string[] }>}
 */
function filterByTag(tag) {
  return listStyles().filter(s => s.tags.includes(tag));
}

/**
 * Filter styles by era name.
 *
 * @param {string} era - Era directory name (e.g. 'modern', 'postmodern')
 * @returns {Array<{ slug: string, name: string, era: string, tags: string[] }>}
 */
function filterByEra(era) {
  return listStyles().filter(s => s.era === era);
}

/**
 * Extract the CSS variables block from a style's markdown body.
 * Looks for a ```css fenced block under "## CSS Variables".
 *
 * @param {string} slug - Style identifier
 * @returns {string} CSS content (the selector + variables block)
 * @throws {Error} if no CSS block found
 */
function getStyleCSS(slug) {
  const style = loadStyle(slug);
  const cssRe = /## CSS Variables[\s\S]*?```css\n([\s\S]*?)```/;
  const match = style.body.match(cssRe);
  if (!match) {
    throw new Error(`No CSS variables block found in style: ${slug}`);
  }
  return match[1].trim();
}

/**
 * Extract Google Fonts import string from a style's markdown body.
 *
 * @param {string} slug - Style identifier
 * @returns {string|null} Google Fonts families query string, or null
 */
function getStyleFonts(slug) {
  const style = loadStyle(slug);
  const match = style.body.match(/Google Fonts import:\s*`([^`]+)`/);
  return match ? match[1] : null;
}

/**
 * Fuzzy-match styles against a multi-word query.
 * Scores each style by how many query words appear in its metadata.
 *
 * @param {string} query - Space/comma-separated keywords (e.g. "warm zen minimal")
 * @returns {Array<object>} Top 8 matches sorted by score descending
 */
function recommendStyles(query) {
  const q = query.toLowerCase().split(/[\s,]+/).filter(Boolean);
  if (q.length === 0) return [];
  return listStyles()
    .map(s => {
      const full = loadStyle(s.slug);
      const haystack = [
        ...s.tags, s.era, s.slug, s.name.toLowerCase(),
        full.tone || '', full.mood || '',
      ].join(' ').toLowerCase();
      const score = q.reduce((acc, word) => acc + (haystack.includes(word) ? 1 : 0), 0);
      return { slug: s.slug, name: s.name, era: s.era, tags: s.tags, tone: full.tone, mood: full.mood, score };
    })
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}

/**
 * Clear all caches. Useful for testing or after adding new style files.
 */
function clearCache() {
  _cache.clear();
  _listCache = null;
}

module.exports = {
  loadStyle,
  listStyles,
  filterByTag,
  filterByEra,
  getStyleCSS,
  getStyleFonts,
  recommendStyles,
  clearCache,
  STYLES_DIR,
};
