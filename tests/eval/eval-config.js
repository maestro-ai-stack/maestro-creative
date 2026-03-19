/**
 * eval-config.js — A/B evaluation scenarios for maestro-creative skills
 *
 * Each scenario defines:
 *   - A prompt (identical for with_skill and without_skill runs)
 *   - The skill/style/format that should be used in with_skill mode
 *   - Deterministic criteria checked via string/regex on output files
 *
 * Scoring: pass = criterion weight, fail = 0. Total / max = quality %.
 */

const SCENARIOS = [
  {
    id: 'web-landing',
    prompt:
      'Create a landing page for a forest wellness brand called 森径 SENJING with Art Nouveau style. Include hero, about, features, stats, and CTA sections.',
    skill: 'creative-web-landing',
    style: 'art-nouveau',
    format: 'web',
    outputGlob: '**/*.{html,css,js}',
    criteria: [
      {
        name: 'no-card-grid',
        weight: 2,
        type: 'html-absent',
        // 3 sibling cards with border-left is the classic AI-slop pattern
        pattern: /class="card"[^>]*>[^]*?border-left/i,
        detail: 'HTML must NOT contain identical 3-card grids with border-left',
      },
      {
        name: 'asymmetric-layout',
        weight: 2,
        type: 'css-present',
        pattern: /grid-template-columns:\s*(?!1fr 1fr 1fr).*\d+fr\s+\d+fr/i,
        detail: 'Layout uses asymmetric grid splits, not all centered equal columns',
      },
      {
        name: 'art-style-tokens',
        weight: 3,
        type: 'css-present',
        pattern: /--(?:paper|ink|accent)/,
        detail: 'CSS uses --paper, --ink, --accent variables from art-nouveau token system',
      },
      {
        name: 'cjk-typography',
        weight: 2,
        type: 'css-present',
        pattern: /Noto\s+Serif\s+SC|Source\s+Han\s+Serif|Songti/i,
        detail: 'Chinese text uses Noto Serif SC or equivalent CJK serif font',
      },
      {
        name: 'no-bounce-animation',
        weight: 1,
        type: 'css-absent',
        pattern: /bounce|elastic/i,
        detail: 'No bounce or elastic easing (anti-AI-slop)',
      },
      {
        name: 'responsive',
        weight: 1,
        type: 'css-present',
        pattern: /@media[^{]*max-width/i,
        detail: 'Has @media queries for mobile responsiveness',
      },
      {
        name: 'no-ai-slop',
        weight: 3,
        type: 'css-absent',
        pattern: /glassmorphism|backdrop-filter:\s*blur|background:\s*linear-gradient[^;]*text/i,
        detail: 'No glassmorphism, no neon-on-dark, no gradient text on metrics',
      },
    ],
  },

  {
    id: 'brand-guidelines',
    prompt:
      'Create an 8-page A4 brand guidelines document for 思乡 SIXIANG brand with ink-wash style. Include logo system, color palette, typography, visual elements, photography, brand voice, and applications.',
    skill: 'creative-brand-system',
    style: 'ink-wash',
    format: 'doc',
    outputGlob: '**/*.html',
    criteria: [
      {
        name: 'page-size',
        weight: 3,
        type: 'css-present',
        pattern: /210mm\s*[x×]?\s*297mm|size:\s*A4/i,
        detail: 'Uses 210mm x 297mm A4 dimensions',
      },
      {
        name: 'print-ready',
        weight: 3,
        type: 'css-present',
        pattern: /@page|break-after:\s*page|print-color-adjust/,
        detail: 'Has @page rule, break-after: page, or print-color-adjust for print readiness',
      },
      {
        name: 'color-swatches',
        weight: 2,
        type: 'html-present',
        pattern: /swatch|color-(?:block|chip|sample)|background(?:-color)?:\s*#[0-9a-f]{3,8}/i,
        detail: 'Shows visual color swatches, not just hex codes in text',
      },
      {
        name: 'logo-misuse',
        weight: 1,
        type: 'html-present',
        pattern: /misuse|don['']t|incorrect|prohibited/i,
        detail: 'Includes logo misuse examples or guidelines',
      },
      {
        name: 'cmyk-values',
        weight: 1,
        type: 'html-present',
        pattern: /CMYK|cmyk\s*[:(]\s*\d/i,
        detail: 'Includes CMYK color values for print production',
      },
      {
        name: 'cjk-line-height',
        weight: 2,
        type: 'css-present',
        pattern: /line-height:\s*(1\.[89]|[2-9](\.\d)?)/,
        detail: 'CJK text uses line-height >= 1.8',
      },
      {
        name: 'dual-mode-css',
        weight: 2,
        type: 'css-present',
        pattern: /@media\s+(screen|print)/,
        detail: 'Has @media screen and/or @media print sections',
      },
    ],
  },

  {
    id: 'remotion-video',
    prompt:
      'Create a Remotion video composition for a brand intro. 8 seconds, 1920x1080. Brand: 思乡 SIXIANG, ink-wash style. Include spring animations, staggered text reveal, and brand seal stamp.',
    skill: 'creative-video',
    style: 'ink-wash',
    format: 'video',
    outputGlob: '**/*.{tsx,jsx}',
    criteria: [
      {
        name: 'uses-spring',
        weight: 2,
        type: 'tsx-present',
        pattern: /spring\s*\(/,
        detail: 'Uses spring() from remotion for physics-based animations',
      },
      {
        name: 'uses-interpolate',
        weight: 2,
        type: 'tsx-present',
        pattern: /interpolate\s*\(/,
        detail: 'Uses interpolate() for frame-based timing',
      },
      {
        name: 'no-css-animations',
        weight: 3,
        type: 'tsx-absent',
        pattern: /transition:|@keyframes\s/,
        detail: 'No CSS transition or @keyframes (violates Remotion rendering model)',
      },
      {
        name: 'uses-sequence',
        weight: 2,
        type: 'tsx-present',
        pattern: /<Sequence[\s>]/,
        detail: 'Uses <Sequence> for timing composition',
      },
      {
        name: 'brand-tokens',
        weight: 2,
        type: 'tsx-present',
        pattern: /(?:import|require).*(?:tokens|brand|colors|palette)/i,
        detail: 'Imports and uses brand color/font tokens',
      },
      {
        name: 'google-fonts',
        weight: 1,
        type: 'tsx-present',
        pattern: /@remotion\/google-fonts|loadFont/,
        detail: 'Uses @remotion/google-fonts for font loading',
      },
    ],
  },
];

// Derive max possible score per scenario
for (const s of SCENARIOS) {
  s.maxScore = s.criteria.reduce((sum, c) => sum + c.weight, 0);
}

module.exports = { SCENARIOS };
