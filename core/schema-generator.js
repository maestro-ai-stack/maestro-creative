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
subtitle_zh: "深入解析核心机制与前沿发现"
subtitle_en: "Core Mechanisms and Frontier Discoveries"
hero_image: "${img}/hero.svg"
eyebrow: "CHAPTER"

overview_zh: |
  本章将系统介绍${zh}的核心原理、关键反应步骤及其在生物体内的调控机制。从分子层面到细胞尺度，我们将逐步拆解这一过程的精密运作方式，并探讨其在当代科学研究中的前沿进展与应用前景。
overview_en: |
  This chapter provides a systematic introduction to the core principles, key reaction steps, and regulatory mechanisms of ${en} within living organisms. From the molecular to the cellular scale, we will dissect the precision of this process and explore its frontier applications in contemporary research.

equation:
  formula: "6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂"
  label: "OVERALL REACTION EQUATION"

process_callout:
  label: "SUMMARY"
  body_zh: "本章核心产物：ATP + NADPH + O₂。其中ATP和NADPH作为高能载体，驱动后续暗反应将大气CO₂固定为有机碳化合物。"

page:
  stats:
    - { label_zh: 发现年份, label_en: Discovered, value: "1893" }
    - { label_zh: 关键反应, label_en: Key Reactions, value: "6" }
    - { label_zh: 涉及酶, label_en: Enzymes, value: "12+" }
    - { label_zh: 峰值波长, label_en: "Peak λ", value: "680nm" }

key_concepts:
  - zh: 光系统 II
    en: Photosystem II
    definition_zh: |
      首先被激活的光合蛋白复合体，负责水的光解和氧气的释放，吸收峰值680nm红光。
    definition_en: |
      First activated complex; splits water, releases O₂, absorbs 680nm red light.
  - zh: 电子传递链
    en: Electron Transport Chain
    definition_zh: |
      蛋白质复合体接力传递高能电子，从PSII到PSI，过程中建立跨膜质子梯度。
    definition_en: |
      Protein relay from PSII to PSI, building transmembrane H⁺ gradient en route.
  - zh: 化学渗透
    en: Chemiosmosis
    definition_zh: |
      质子沿浓度梯度通过ATP合酶旋转门回流，驱动ADP磷酸化生成ATP分子。
    definition_en: |
      H⁺ flows through ATP synthase rotary motor, phosphorylating ADP into ATP.

process_steps:
  - step: 1
    zh: 光能吸收
    en: Light Absorption
    detail_zh: |
      叶绿素a和b吸收红光(680nm)和蓝光(440nm)，天线复合体将光能汇聚到反应中心，激发特殊叶绿素对P680。
    detail_en: |
      Chlorophyll a/b absorb red (680nm) and blue (440nm) light. Antenna complexes funnel energy to P680 reaction center.
  - step: 2
    zh: 水的光解
    en: Water Photolysis
    detail_zh: |
      锰簇催化水分子裂解：2H₂O → 4H⁺ + 4e⁻ + O₂。释放的电子补充P680，氧气作为副产物释放。
    detail_en: |
      Mn₄CaO₅ cluster splits water: 2H₂O → 4H⁺ + 4e⁻ + O₂. Electrons replenish P680; O₂ exits as byproduct.
  - step: 3
    zh: 电子传递
    en: Electron Transport
    detail_zh: |
      高能电子沿传递链经质体醌(PQ)、细胞色素b6f和质体蓝素(PC)，每一步释放能量泵送H⁺进入类囊体腔。
    detail_en: |
      Electrons flow through PQ → Cyt b6f → PC, pumping H⁺ into the thylakoid lumen at each transfer step.
  - step: 4
    zh: ATP合成
    en: ATP Synthesis
    detail_zh: |
      累积的质子梯度驱动H⁺通过ATP合酶旋转门，每转一圈合成3个ATP，完成光能到化学能的核心转换。
    detail_en: |
      H⁺ gradient drives ATP synthase rotation — 3 ATP per revolution, converting photon energy to chemical bonds.
  - step: 5
    zh: NADPH生成
    en: NADPH Formation
    detail_zh: |
      PSI再激发电子，经铁氧还蛋白传至NADP⁺还原酶，将NADP⁺还原为NADPH——暗反应的核心还原力来源。
    detail_en: |
      PSI re-excites electrons via ferredoxin to NADP⁺ reductase, producing NADPH — the Calvin cycle's reducing agent.

specimens:
  - zh: 向日葵
    en: Sunflower
    image: "${img}/specimen-1.svg"
    classification: "Helianthus annuus"
    variant: blue
  - zh: 银杏
    en: Ginkgo
    image: "${img}/specimen-2.svg"
    classification: "Ginkgo biloba · 2.7亿年活化石"
    variant: green
  - zh: 水稻
    en: Rice
    image: "${img}/specimen-1.svg"
    classification: "Oryza sativa · C₃ 作物典型"
    variant: amber
  - zh: 玉米
    en: Maize
    image: "${img}/specimen-2.svg"
    classification: "Zea mays · C₄ 高效光合"
    variant: blue

glossary:
  - term_zh: ATP
    term_en: Adenosine Triphosphate
    definition_zh: 腺苷三磷酸——细胞的通用能量货币
    definition_en: The cell's universal energy currency
  - term_zh: NADPH
    term_en: Reduced Coenzyme II
    definition_zh: 还原型辅酶II——暗反应的核心还原力
    definition_en: Key reducing agent for the Calvin cycle
  - term_zh: 叶绿素
    term_en: Chlorophyll
    definition_zh: 绿色光合色素，吸收红蓝光反射绿光
    definition_en: Green pigment absorbing red and blue light
  - term_zh: 类囊体
    term_en: Thylakoid
    definition_zh: 叶绿体内扁平膜囊，光反应发生场所
    definition_en: Flattened membrane sacs where light reactions occur
  - term_zh: 光系统
    term_en: Photosystem
    definition_zh: 色素-蛋白超分子复合体，PSI与PSII
    definition_en: Pigment-protein supercomplexes PSI and PSII
  - term_zh: 卡尔文循环
    term_en: Calvin Cycle
    definition_zh: 暗反应核心途径，固定CO₂为有机碳
    definition_en: Dark reactions fixing CO₂ into organic carbon

fun_facts:
  - zh: 一片成熟树叶含约5亿个叶绿体，每个叶绿体每秒完成数百次光反应循环。
    en: A mature leaf contains ~500 million chloroplasts, each cycling hundreds of reactions per second.
  - zh: 光合作用每年固定约1,300亿吨碳，释放约2,600亿吨O₂——维系地球所有好氧生命。
    en: "Photosynthesis fixes ~130 Gt carbon/year, releasing ~260 Gt O₂ — sustaining all aerobic life on Earth."
  - zh: 最早的光合生物蓝藻出现于27亿年前，它们制造的氧气引发了地球大氧化事件。
    en: "Cyanobacteria appeared 2.7 Gya — their oxygen output triggered Earth's Great Oxidation Event."

# ── Sidebar Page Data ──
sidebar_section_zh: 深度解析
sidebar_section_en: DEEP ANALYSIS
sidebar_body_zh: |
  叶绿素a（C₅₅H₇₂MgN₄O₅）的卟啉环中心螯合一个镁离子，其共轭双键系统赋予分子吸收红光(680nm)和蓝光(440nm)的能力，反射绿光使植物呈现绿色。
sidebar_body_en: |
  Chlorophyll a (C₅₅H₇₂MgN₄O₅) chelates a magnesium ion in its porphyrin ring — the conjugated double-bond system enables absorption of red (680nm) and blue (440nm) light.
sidebar_detail_zh: |
  叶绿素b与a的结构差异仅在于C-7位上的甲基被替换为醛基，这微小变化使吸收峰偏移至453nm和642nm，拓宽光能利用波段。
sidebar_detail_en: |
  Chlorophyll b differs at the C-7 position (methyl → aldehyde), shifting absorption peaks to 453nm and 642nm, broadening the usable light spectrum.
margin_notes:
  - { label: "KEY FIGURE", value: "680", unit: "nm", zh: 叶绿素a的吸收峰值波长, en: "Peak absorption of chlorophyll a" }
  - { label: "ETYMOLOGY", zh: "chlorophyll = χλωρός (绿) + φύλλον (叶)", en: "Greek: chloros (green) + phyllon (leaf)" }
  - { label: "DISCOVERY", zh: "1893年 Charles Barnes首创此词", en: "Term coined by Charles Barnes, 1893" }
  - { label: "EFFICIENCY", value: "3–6", unit: "%", zh: 典型植物光能转化效率, en: "Typical plant conversion efficiency" }
  - { label: "SCALE", value: "130", unit: "Gt", zh: 全球光合固碳量/年, en: "Global carbon fixation per year" }

# ── Infographic Page Data ──
infographic_title_zh: 关键数据
infographic_title_en: PHOTOSYNTHESIS BY THE NUMBERS
stats_cards:
  - { value: "130", unit: "Gt", zh: 全球年固碳量, en: "Annual global carbon fixation", color: "var(--sc-blue-60)" }
  - { value: "260", unit: "Gt", zh: 年释放氧气量, en: "Annual O₂ released", color: "#10B981" }
  - { value: "2.7", unit: "Gya", zh: 光合生物起源, en: "Origin of photosynthetic life", color: "#D97706" }
highlight_stat:
  value: "500M"
  zh: 一片成熟树叶含有约5亿个叶绿体，每个叶绿体每秒完成数百次光反应循环，是地球上最高效的太阳能电池。
  en: "A mature leaf contains ~500 million chloroplasts, each cycling hundreds of reactions per second."
bar_chart:
  - { label: "C₃ 水稻", pct: 35, value: "3.5%", color: "var(--sc-blue-60)", color_end: "var(--sc-blue)" }
  - { label: "C₃ 小麦", pct: 42, value: "4.2%", color: "var(--sc-blue-60)", color_end: "var(--sc-blue)" }
  - { label: "C₄ 玉米", pct: 60, value: "6.0%", color: "#10B981", color_end: "#34D399" }
  - { label: "C₄ 甘蔗", pct: 80, value: "8.0%", color: "#10B981", color_end: "#34D399" }
  - { label: "理论极限", pct: 100, value: "11.0%", color: "#D97706", color_end: "#FBBF24" }

# ── Comparison Page Data ──
comparison:
  a:
    badge: "C₃ PATHWAY"
    title_zh: "C₃ 光合"
    title_en: "Calvin Cycle Classic"
    items:
      - { zh: 首个产物, en: First product, value: "3-PGA (三碳)" }
      - { zh: 固碳酶, en: Carbon-fixing enzyme, value: "RuBisCO" }
      - { zh: 光呼吸, en: Photorespiration, value: "显著 (20-30%)" }
      - { zh: 最适温度, en: Optimal temperature, value: "15–25°C" }
      - { zh: 代表物种, en: Representative, value: "水稻、小麦、大豆" }
      - { zh: 光合效率, en: Efficiency, value: "3–4%" }
  b:
    badge: "C₄ PATHWAY"
    title_zh: "C₄ 光合"
    title_en: "Hatch-Slack Pathway"
    items:
      - { zh: 首个产物, en: First product, value: "OAA (四碳)" }
      - { zh: 固碳酶, en: Carbon-fixing enzyme, value: "PEP 羧化酶" }
      - { zh: 光呼吸, en: Photorespiration, value: "极少 (<5%)" }
      - { zh: 最适温度, en: Optimal temperature, value: "30–40°C" }
      - { zh: 代表物种, en: Representative, value: "玉米、甘蔗、高粱" }
      - { zh: 光合效率, en: Efficiency, value: "6–8%" }

# ── Timeline Page Data ──
timeline_title_zh: 研究历史
timeline_title_en: "TIMELINE · KEY DISCOVERIES"
timeline_nodes:
  - { year: "1771", zh: 普利斯特利, en: "Priestley's mint experiment" }
  - { year: "1845", zh: 迈尔, en: "Mayer: energy conservation" }
  - { year: "1937", zh: 希尔反应, en: "Hill reaction discovered" }
  - { year: "1961", zh: 卡尔文循环, en: "Calvin wins Nobel Prize" }
  - { year: "2006", zh: PSII晶体结构, en: "PSII crystal at 3.0Å" }
timeline_details:
  - { label_en: "EARLY OBSERVATIONS", zh: 早期探索, body_zh: "普利斯特利发现植物能净化空气，英格豪斯证实阳光是必要条件，萨克斯首次证明光合作用产生淀粉。", body_en: "Priestley found plants purify air; Ingenhousz showed light is essential; Sachs proved starch production." }
  - { label_en: "MOLECULAR ERA", zh: 分子时代, body_zh: "希尔发现离体叶绿体可释放氧气，阿尔农阐明光合磷酸化，卡尔文用¹⁴C追踪揭示暗反应路径。", body_en: "Hill showed isolated chloroplasts release O₂; Arnon clarified photophosphorylation; Calvin mapped dark reactions." }
  - { label_en: "STRUCTURAL BIOLOGY", zh: 结构生物学, body_zh: "戴森霍费尔解析细菌反应中心获诺奖，岩田想一解析PSII至3.0Å分辨率，揭示水裂解机制。", body_en: "Deisenhofer solved bacterial reaction center (Nobel); Iwata resolved PSII at 3.0Å, revealing water splitting." }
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
quote_zh: "万物生长靠太阳，知识点亮每一程。"
quote_en: "All life depends on the sun; knowledge illuminates every step."
edition: "First Edition"
`;
}

module.exports = {
  generateChapterYAML,
  generateMetaYAML,
  generateCoverYAML,
};
