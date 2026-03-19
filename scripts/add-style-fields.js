#!/usr/bin/env node
/**
 * Migration: add tone, mood, and ## Accessibility to all style .md files.
 *
 * Usage: node scripts/add-style-fields.js [--dry-run]
 */
const fs = require('node:fs');
const path = require('node:path');

const STYLES_DIR = path.resolve(__dirname, '../styles');
const DRY_RUN = process.argv.includes('--dry-run');

// ── Tone/mood inference rules (order matters: first match wins) ──────────

const TAG_RULES = [
  { match: ['minimal', 'monochrome', 'zen'],      tone: 'contemplative', mood: 'serene' },
  { match: ['geometric', 'luxe', 'grandeur'],      tone: 'authoritative', mood: 'dramatic' },
  { match: ['organic', 'natural', 'brush'],         tone: 'warm',          mood: 'gentle' },
  { match: ['neon', 'futuristic', 'dark', 'glitch'],tone: 'edgy',          mood: 'energetic' },
  { match: ['playful', 'colorful', 'pop'],          tone: 'playful',       mood: 'vibrant' },
  { match: ['elegant', 'refined'],                  tone: 'refined',       mood: 'sophisticated' },
];

const ERA_RULES = {
  eastern:     { tone: 'poetic',    mood: 'reflective' },
  ancient:     { tone: 'solemn',    mood: 'timeless' },
  medieval:    { tone: 'solemn',    mood: 'timeless' },
  renaissance: { tone: 'classical', mood: 'majestic' },
};

const FALLBACK = { tone: 'refined', mood: 'balanced' };

function inferToneMood(tags, era) {
  for (const rule of TAG_RULES) {
    if (rule.match.some(t => tags.includes(t))) {
      return { tone: rule.tone, mood: rule.mood };
    }
  }
  if (ERA_RULES[era]) return { ...ERA_RULES[era] };
  return { ...FALLBACK };
}

// ── Color-blind safety inference from palette ────────────────────────────

function inferColorBlindNote(body, tags) {
  if (tags.includes('monochrome') || tags.includes('monumental')) {
    return 'Inherently safe — monochrome palette avoids color distinction issues';
  }

  // Check for red/green reliance in the Color Palette section
  const paletteSection = body.match(/## Color Palette[\s\S]*?(?=\n## )/);
  const paletteText = paletteSection ? paletteSection[0].toLowerCase() : '';

  const hasRed = /\b(red|vermillion|crimson|scarlet|#[cde][0-3][0-3][a-f0-9]{3})\b/i.test(paletteText)
    || /#C23B22|#B22222|#CC0000|#8B0000/i.test(paletteText);
  const hasGreen = /\b(green|emerald|olive|jade)\b/i.test(paletteText)
    || /#[0-5][0-9a-f][6-9a-f][0-9a-f]{3}/i.test(paletteText);

  if (hasRed && hasGreen) {
    return 'Verify with deuteranopia simulation — palette uses both red and green tones';
  }
  if (hasRed) {
    return 'Mostly safe — red accent is used against neutral backgrounds, not alongside green';
  }
  if (tags.includes('minimal') || tags.includes('muted')) {
    return 'Inherently safe — muted, limited palette avoids problematic color pairs';
  }
  return 'Generally safe — verify critical color pairs with a contrast checker';
}

// ── File processing ──────────────────────────────────────────────────────

function processFile(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');

  // Parse frontmatter boundaries
  const fmMatch = raw.match(/^(---\n)([\s\S]*?)(\n---\n)([\s\S]*)$/);
  if (!fmMatch) {
    console.warn(`  SKIP (no frontmatter): ${filePath}`);
    return false;
  }

  const fmOpen = fmMatch[1];   // "---\n"
  let fmBody = fmMatch[2];     // YAML content
  const fmClose = fmMatch[3];  // "\n---\n"
  let body = fmMatch[4];       // markdown body

  // Skip if already has tone/mood
  if (/^tone:/m.test(fmBody) && /^mood:/m.test(fmBody) && body.includes('## Accessibility')) {
    console.log(`  SKIP (already migrated): ${path.basename(filePath)}`);
    return false;
  }

  // Extract tags and era from frontmatter
  const tagsMatch = fmBody.match(/^tags:\s*\[([^\]]*)\]/m);
  const tags = tagsMatch ? tagsMatch[1].split(',').map(s => s.trim()) : [];
  const eraMatch = fmBody.match(/^era:\s*(\S+)/m);
  const era = eraMatch ? eraMatch[1] : '';

  // ── 1. Add tone and mood after formats line ──
  if (!/^tone:/m.test(fmBody)) {
    const { tone, mood } = inferToneMood(tags, era);
    // Insert after formats: line
    fmBody = fmBody.replace(
      /^(formats:\s*\[.*\])$/m,
      `$1\ntone: ${tone}\nmood: ${mood}`
    );
  }

  // ── 2. Add ## Accessibility section ──
  if (!body.includes('## Accessibility')) {
    const colorBlindNote = inferColorBlindNote(body, tags);

    const accessibilitySection = `\n## Accessibility

- Minimum contrast ratio: 4.5:1 body text, 3:1 large text (WCAG 2.2 AA)
- Reduced motion: all animations must respect \`prefers-reduced-motion: reduce\`
- Touch targets: minimum 44x44px for interactive elements
- Color-blind safe: ${colorBlindNote}
`;

    // Insert before ## Anti-Slop, or append at end
    if (body.includes('## Anti-Slop')) {
      body = body.replace(/\n## Anti-Slop/, `${accessibilitySection}\n## Anti-Slop`);
    } else {
      body = body + accessibilitySection;
    }
  }

  const result = fmOpen + fmBody + fmClose + body;

  if (DRY_RUN) {
    console.log(`  DRY-RUN: ${path.basename(filePath)} → tone/mood added`);
  } else {
    fs.writeFileSync(filePath, result, 'utf-8');
    console.log(`  DONE: ${path.basename(filePath)}`);
  }
  return true;
}

// ── Main ─────────────────────────────────────────────────────────────────

function main() {
  console.log(`\nMigrating style files${DRY_RUN ? ' (DRY RUN)' : ''}...\n`);

  const eraDirs = fs.readdirSync(STYLES_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory());

  let total = 0;
  let modified = 0;

  for (const dir of eraDirs) {
    const eraPath = path.join(STYLES_DIR, dir.name);
    const files = fs.readdirSync(eraPath).filter(f => f.endsWith('.md'));

    if (files.length > 0) {
      console.log(`[${dir.name}]`);
    }

    for (const file of files) {
      total++;
      if (processFile(path.join(eraPath, file))) {
        modified++;
      }
    }
  }

  console.log(`\nTotal: ${total} files, ${modified} modified.\n`);
}

main();
