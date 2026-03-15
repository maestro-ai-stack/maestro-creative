#!/usr/bin/env node
/**
 * schema-generator.js — Generate placeholder YAML per use-case schema.
 *
 * Creates chapter YAML files with realistic placeholder content
 * matching each use-case's field structure.
 */

const LOREM_ZH = [
  '这是一段示例文字，用于展示手册的排版效果。',
  '此处为占位内容，最终将替换为实际的描述文字。',
  '请在完成排版确认后，替换为真实的内容数据。',
  '手册的每一页都经过精心设计，确保阅读体验。',
  '通过合理的信息密度控制，实现最佳视觉效果。',
];

const LOREM_EN = [
  'This is placeholder text demonstrating the handbook layout.',
  'Replace this content with actual descriptions after confirming the design.',
  'Each page is carefully designed to ensure optimal reading experience.',
  'Information density is controlled for the best visual balance.',
  'The layout adapts to bilingual content with proper hierarchy.',
];

const COLORS = ['#3A6B9B', '#24695C', '#8B4513', '#C45070', '#283457', '#C86B28'];
const COLORS_DARK = ['#2D5A84', '#1B4D42', '#6B3410', '#A03858', '#1C2440', '#A0551F'];

function pick(arr, i) { return arr[i % arr.length]; }
function loremZh(i) { return pick(LOREM_ZH, i); }
function loremEn(i) { return pick(LOREM_EN, i); }

/**
 * Generate a chapter YAML object for a given use-case.
 *
 * @param {string} useCase - travel|science|food|product|outdoor
 * @param {string} chapterId - slug, e.g. "dali"
 * @param {string} titleZh - Chinese title
 * @param {number} chapterIndex - 0-based index for color picking
 * @param {boolean} wireframe - if true, use wireframe image paths
 * @returns {string} YAML content
 */
function generateChapterYAML(useCase, chapterId, titleZh, chapterIndex, wireframe) {
  const color = pick(COLORS, chapterIndex);
  const colorDark = pick(COLORS_DARK, chapterIndex);
  const titleEn = capitalize(chapterId.replace(/-/g, ' '));
  const imgPrefix = wireframe ? '/assets/images/wireframe' : `/assets/images/${chapterId}`;

  const generators = {
    travel: () => travelChapter(chapterId, titleZh, titleEn, color, colorDark, imgPrefix),
    science: () => scienceChapter(chapterId, titleZh, titleEn, color, colorDark, imgPrefix),
    food: () => foodChapter(chapterId, titleZh, titleEn, color, colorDark, imgPrefix),
    product: () => productChapter(chapterId, titleZh, titleEn, color, colorDark, imgPrefix),
    outdoor: () => outdoorChapter(chapterId, titleZh, titleEn, color, colorDark, imgPrefix),
  };

  const gen = generators[useCase];
  if (!gen) throw new Error(`Unknown use-case: ${useCase}`);
  return gen();
}

function capitalize(s) {
  return s.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

function travelChapter(id, zh, en, color, colorDark, img) {
  return `# ${zh} / ${en}
id: ${id}
zh: "${zh}"
en: "${en}"
color: "${color}"
color_dark: "${colorDark}"
days: "Day 1-2"
tagline_zh: "${loremZh(0).slice(0, 25)}"
tagline_en: "Discover the charm of ${en}"
hero_image: "${img}/hero.svg"
eyebrow: "CHAPTER"

page:
  stats:
    - { label_zh: 海拔, label_en: Elevation, value: "1,800m" }
    - { label_zh: 人口, label_en: Population, value: "800K" }
    - { label_zh: 气温, label_en: Temperature, value: "15-25°C" }
  spot_label_zh: 必去景点
  spot_label_en: Must-See
  food_label_zh: 必吃美食
  food_label_en: Must-Try
  history_label_zh: 历史脉络
  history_label_en: History

intro_zh: |
  ${loremZh(0)}${loremZh(1)}${loremZh(2)}
intro_en: |
  ${loremEn(0)} ${loremEn(1)} ${loremEn(2)}

pullquote:
  zh: "${loremZh(3).slice(0, 20)}"
  en: "${loremEn(3).slice(0, 40)}"

geography:
  label: GEOGRAPHY
  body_zh: |
    ${loremZh(4)}${loremZh(0)}
  body_en: |
    ${loremEn(4)} ${loremEn(0)}

funfacts:
  - { zh: "${loremZh(1).slice(0, 30)}", en: "${loremEn(1).slice(0, 50)}" }
  - { zh: "${loremZh(2).slice(0, 30)}", en: "${loremEn(2).slice(0, 50)}" }
  - { zh: "${loremZh(3).slice(0, 30)}", en: "${loremEn(3).slice(0, 50)}" }

spots:
  - zh: 景点一
    en: Attraction One
    meta_zh: "09:00-17:00 · 免费"
    meta_en: "09:00-17:00 · Free"
    image: "${img}/spot-1.svg"
    body_zh: |
      ${loremZh(0)}
    body_en: |
      ${loremEn(0)}
    tip_zh: "${loremZh(1).slice(0, 25)}"
    tip_en: "${loremEn(1).slice(0, 40)}"
  - zh: 景点二
    en: Attraction Two
    meta_zh: "08:00-18:00 · ¥50"
    meta_en: "08:00-18:00 · ¥50"
    image: "${img}/spot-2.svg"
    body_zh: |
      ${loremZh(1)}
    body_en: |
      ${loremEn(1)}
    tip_zh: "${loremZh(2).slice(0, 25)}"
    tip_en: "${loremEn(2).slice(0, 40)}"
  - zh: 景点三
    en: Attraction Three
    image: "${img}/spot-3.svg"
    body_zh: |
      ${loremZh(2)}
    body_en: |
      ${loremEn(2)}

foods:
  - zh: 特色菜一
    en: Local Dish One
    image: "${img}/food-1.svg"
    desc_zh: "${loremZh(0).slice(0, 40)}"
    desc_en: "${loremEn(0).slice(0, 60)}"
    price: "¥20-30"
  - zh: 特色菜二
    en: Local Dish Two
    image: "${img}/food-2.svg"
    desc_zh: "${loremZh(1).slice(0, 40)}"
    desc_en: "${loremEn(1).slice(0, 60)}"
    price: "¥15-25"
  - zh: 特色菜三
    en: Local Dish Three
    image: "${img}/food-3.svg"
    desc_zh: "${loremZh(2).slice(0, 40)}"
    desc_en: "${loremEn(2).slice(0, 60)}"
    price: "¥30-50"
  - zh: 特色菜四
    en: Local Dish Four
    image: "${img}/food-4.svg"
    desc_zh: "${loremZh(3).slice(0, 40)}"
    desc_en: "${loremEn(3).slice(0, 60)}"
    price: "¥10-20"

history:
  label_zh: "${zh}历史"
  label_en: "${en} History"
  periods:
    - era_zh: 古代
      era_en: Ancient Era
      years: "200 BC–800 AD"
      body_zh: |
        ${loremZh(0)}
      body_en: |
        ${loremEn(0)}
    - era_zh: 中世纪
      era_en: Medieval
      years: "800–1400"
      body_zh: |
        ${loremZh(1)}
      body_en: |
        ${loremEn(1)}
    - era_zh: 近现代
      era_en: Modern Era
      years: "1900–Present"
      body_zh: |
        ${loremZh(2)}
      body_en: |
        ${loremEn(2)}
`;
}

function scienceChapter(id, zh, en, color, colorDark, img) {
  return `# ${zh} / ${en}
id: ${id}
zh: "${zh}"
en: "${en}"
color: "${color}"
color_dark: "${colorDark}"
title_zh: "${zh}"
title_en: "${en}"
subtitle_zh: "探索${zh}的奥秘"
subtitle_en: "Exploring the mysteries of ${en}"
hero_image: "${img}/hero.svg"
eyebrow: "TOPIC"

overview_zh: |
  ${loremZh(0)}${loremZh(1)}
overview_en: |
  ${loremEn(0)} ${loremEn(1)}

equation:
  formula: "6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂"
  label: "CORE EQUATION"

process_callout:
  label: "SUMMARY"
  body_zh: "${loremZh(4)}"

page:
  stats:
    - { label_zh: 发现年份, label_en: Discovered, value: "1890" }
    - { label_zh: 关键反应, label_en: Key Reactions, value: "6" }
    - { label_zh: 涉及酶, label_en: Enzymes, value: "12+" }
    - { label_zh: 峰值波长, label_en: "Peak λ", value: "680nm" }

key_concepts:
  - zh: 核心概念一
    en: Core Concept One
    definition_zh: |
      ${loremZh(0).slice(0, 60)}
    definition_en: |
      ${loremEn(0).slice(0, 80)}
  - zh: 核心概念二
    en: Core Concept Two
    definition_zh: |
      ${loremZh(1).slice(0, 60)}
    definition_en: |
      ${loremEn(1).slice(0, 80)}
  - zh: 核心概念三
    en: Core Concept Three
    definition_zh: |
      ${loremZh(2).slice(0, 60)}
    definition_en: |
      ${loremEn(2).slice(0, 80)}

process_steps:
  - step: 1
    zh: 步骤一
    en: Step One
    detail_zh: |
      ${loremZh(0)}
    detail_en: |
      ${loremEn(0)}
  - step: 2
    zh: 步骤二
    en: Step Two
    detail_zh: |
      ${loremZh(1)}
    detail_en: |
      ${loremEn(1)}
  - step: 3
    zh: 步骤三
    en: Step Three
    detail_zh: |
      ${loremZh(2)}
    detail_en: |
      ${loremEn(2)}

specimens:
  - zh: 标本一
    en: Specimen One
    image: "${img}/specimen-1.svg"
    desc_zh: "${loremZh(0).slice(0, 40)}"
    desc_en: "${loremEn(0).slice(0, 60)}"
    classification: "Genus species"
  - zh: 标本二
    en: Specimen Two
    image: "${img}/specimen-2.svg"
    desc_zh: "${loremZh(1).slice(0, 40)}"
    desc_en: "${loremEn(1).slice(0, 60)}"
    classification: "Genus species"

glossary:
  - term_zh: 术语一
    term_en: Term One
    definition_zh: "${loremZh(0).slice(0, 40)}"
    definition_en: "${loremEn(0).slice(0, 60)}"
  - term_zh: 术语二
    term_en: Term Two
    definition_zh: "${loremZh(1).slice(0, 40)}"
    definition_en: "${loremEn(1).slice(0, 60)}"

fun_facts:
  - { zh: "${loremZh(3).slice(0, 35)}", en: "${loremEn(3).slice(0, 60)}" }
  - { zh: "${loremZh(4).slice(0, 35)}", en: "${loremEn(4).slice(0, 60)}" }
`;
}

function foodChapter(id, zh, en, color, colorDark, img) {
  return `# ${zh} / ${en}
id: ${id}
zh: "${zh}"
en: "${en}"
color: "${color}"
color_dark: "${colorDark}"
region_zh: "${zh}地区"
region_en: "${en} Region"
hero_image: "${img}/hero.svg"
eyebrow: "CUISINE"

origin_zh: |
  ${loremZh(0)}${loremZh(1)}
origin_en: |
  ${loremEn(0)} ${loremEn(1)}

pullquote:
  zh: "${loremZh(3).slice(0, 25)}"
  en: "${loremEn(3).slice(0, 50)}"

page:
  stats:
    - { label_zh: 菜系, label_en: Cuisine, value: "滇菜" }
    - { label_zh: 特色菜, label_en: Signatures, value: "20+" }

signature_dishes:
  - zh: 招牌菜一
    en: Signature Dish One
    image: "${img}/dish-1.svg"
    story_zh: |
      ${loremZh(0)}
    story_en: |
      ${loremEn(0)}
    price: "¥68-128"
    ingredients_zh: 主料、辅料、调料
  - zh: 招牌菜二
    en: Signature Dish Two
    image: "${img}/dish-2.svg"
    story_zh: |
      ${loremZh(1)}
    story_en: |
      ${loremEn(1)}
    price: "¥38-68"
    ingredients_zh: 主料、辅料、调料
  - zh: 招牌菜三
    en: Signature Dish Three
    image: "${img}/dish-3.svg"
    story_zh: |
      ${loremZh(2)}
    story_en: |
      ${loremEn(2)}
    price: "¥28-58"
    ingredients_zh: 主料、辅料、调料

techniques:
  - zh: 烹饪技法一
    en: Cooking Technique One
    body_zh: |
      ${loremZh(0)}
    body_en: |
      ${loremEn(0)}
    era: 明代

sourcing:
  - item_zh: 食材一
    item_en: Ingredient One
    where_zh: 本地市场
    where_en: "Local market"
    season_zh: 全年
    tip_zh: "${loremZh(1).slice(0, 20)}"
  - item_zh: 食材二
    item_en: Ingredient Two
    where_zh: 特产市场
    where_en: "Specialty market"
    season_zh: 6-9月
    tip_zh: "${loremZh(2).slice(0, 20)}"
`;
}

function productChapter(id, zh, en, color, colorDark, img) {
  return `# ${zh} / ${en}
id: ${id}
zh: "${zh}"
en: "${en}"
color: "${color}"
color_dark: "${colorDark}"
product_zh: "${zh}"
product_en: "${en}"
tagline_zh: "性能新标杆"
tagline_en: "The new benchmark"
hero_image: "${img}/hero.svg"
eyebrow: "PRODUCT"

page:
  stats:
    - { label_zh: 处理器, label_en: Processor, value: "M3 Pro" }
    - { label_zh: 内存, label_en: Memory, value: "36GB" }

value_props:
  - zh: 核心优势一
    en: Key Advantage One
    body_zh: |
      ${loremZh(0)}
    body_en: |
      ${loremEn(0)}
  - zh: 核心优势二
    en: Key Advantage Two
    body_zh: |
      ${loremZh(1)}
    body_en: |
      ${loremEn(1)}

features:
  - zh: 功能特性一
    en: Feature One
    image: "${img}/feature-1.svg"
    spec_zh: "规格参数"
    spec_en: "Specification"
  - zh: 功能特性二
    en: Feature Two
    image: "${img}/feature-2.svg"
    spec_zh: "规格参数"
    spec_en: "Specification"

specs:
  - { label_zh: 处理器, label_en: Processor, value: "M3 Pro 12-core" }
  - { label_zh: 内存, label_en: Memory, value: "36GB unified" }
  - { label_zh: 存储, label_en: Storage, value: "1TB SSD" }
  - { label_zh: 显示屏, label_en: Display, value: "14.2-inch Retina" }

comparison:
  - { model: "Standard", processor: "M3 8-core", memory: "16GB", storage: "512GB", price: "¥12,999" }
  - { model: "Pro", processor: "M3 Pro 12-core", memory: "36GB", storage: "1TB", price: "¥19,999" }
`;
}

function outdoorChapter(id, zh, en, color, colorDark, img) {
  return `# ${zh} / ${en}
id: ${id}
zh: "${zh}"
en: "${en}"
color: "${color}"
color_dark: "${colorDark}"
trail_zh: "${zh}"
trail_en: "${en}"
difficulty: "★★★☆☆"
distance: "25km"
elevation: "+1,200m / -1,000m"
hero_image: "${img}/hero.svg"
eyebrow: "TRAIL"

overview_zh: |
  ${loremZh(0)}${loremZh(1)}
overview_en: |
  ${loremEn(0)} ${loremEn(1)}

page:
  stats:
    - { label_zh: 总里程, label_en: Distance, value: "25 km" }
    - { label_zh: 最高海拔, label_en: Max Elevation, value: "3,200m" }
    - { label_zh: 用时, label_en: Duration, value: "2 days" }

stops:
  - zh: 起点
    en: Start Point
    km: 0
    elevation: 2800
    body_zh: |
      ${loremZh(0)}
    body_en: |
      ${loremEn(0)}
    image: "${img}/stop-1.svg"
  - zh: 中途站
    en: Midpoint Camp
    km: 12
    elevation: 3200
    body_zh: |
      ${loremZh(1)}
    body_en: |
      ${loremEn(1)}
    image: "${img}/stop-2.svg"
  - zh: 终点
    en: End Point
    km: 25
    elevation: 2600
    body_zh: |
      ${loremZh(2)}
    body_en: |
      ${loremEn(2)}
    image: "${img}/stop-3.svg"

gear:
  - { zh: 登山杖, en: Trekking Poles, essential: true, desc_zh: "下坡保护膝盖", desc_en: "Essential for downhill" }
  - { zh: 头灯, en: Headlamp, essential: true, desc_zh: "早出晚归必备", desc_en: "For early/late hiking" }
  - { zh: 防晒霜, en: Sunscreen, essential: false, desc_zh: "高原紫外线强", desc_en: "Strong UV at altitude" }

safety:
  - zh: 高反预防
    en: Altitude Sickness
    body_zh: |
      ${loremZh(3)}
    body_en: |
      ${loremEn(3)}

weather:
  best_season_zh: 5-6月、9-10月
  avg_temp: "8-18°C"
  rainfall: "600mm/yr"
`;
}

/**
 * Generate meta.yaml for the project.
 *
 * @param {Object} opts
 * @returns {string} YAML content
 */
function generateMetaYAML(opts) {
  return `# Project metadata — generated by handbook CLI
title_zh: "${opts.titleZh}"
title_en: "${opts.titleEn || capitalize(opts.projectName || 'Handbook')}"
use_case: "${opts.useCase}"
theme: "${opts.theme}"
date: "${new Date().toISOString().slice(0, 10)}"
chapters:
${opts.chapters.map(c => `  - ${c}`).join('\n')}
`;
}

function generateCoverYAML(opts) {
  return `# Cover data
vol_label: "VOL. 01"
title_zh: "${opts.titleZh}"
title_en: "${opts.titleEn || capitalize(opts.projectName || 'Handbook')}"
route: ""
date: "${new Date().toISOString().slice(0, 10)}"

# Backcover
quote_zh: "${loremZh(3).slice(0, 25)}"
quote_en: "${loremEn(3).slice(0, 50)}"
edition: "First Edition"
`;
}

module.exports = {
  generateChapterYAML,
  generateMetaYAML,
  generateCoverYAML,
};
