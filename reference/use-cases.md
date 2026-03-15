# Handbook Use-Case Configurations

Five pre-configured use-cases for the handbook framework.
Each defines: YAML data schema, page sequence, theme, and density targets.

---

## 1. Travel (旅行手册)

**Description**: City/destination-based travel guide with editorial magazine feel.
Bilingual (zh/en), heavy on photography, practical tips, and cultural context.

### Chapter Structure

Chapter = City or Destination. **5 pages per chapter**:

| Page | Type        | Purpose                              |
|------|-------------|--------------------------------------|
| 1    | Hero        | Full-bleed hero image + city name    |
| 2    | Intro       | City overview, stats sidebar, map    |
| 3    | Spots       | Top attractions grid (3-5 cards)     |
| 4    | Food        | Signature dishes grid (4-6 cards)    |
| 5    | History     | Timeline + cultural essay            |

**Extra pages** (append after city chapters):
- Feature spreads: thematic deep-dives (mushrooms, tea, ethnic groups, etc.)
- Practical info: packing list, transport, emergency contacts, itinerary summary

### YAML Schema

```yaml
# --- City-level fields ---
id: dali                     # slug, lowercase, [a-z0-9-] (max 20 chars)
zh: 大理                      # city name Chinese (max 10 chars)
en: Dali                     # city name English (max 30 chars)
color: "#2E7D6F"             # accent color hex
color_dark: "#1B4D42"        # dark variant hex
days: "Day 3–5"              # trip day range (max 20 chars)
tagline_zh: 苍山洱海间的慢时光  # Chinese tagline (max 30 chars)
tagline_en: "Slow days..."   # English tagline (max 60 chars)

# --- Page config ---
page:
  stats:                     # sidebar stats list
    - { label_zh: 海拔, label_en: Elevation, value: "1,972m" }
  spot_label_zh: 必去景点      # section heading (max 10 chars)
  spot_label_en: Must-See     # section heading (max 20 chars)
  food_label_zh: 必吃美食
  food_label_en: Must-Try
  history_label_zh: 历史脉络
  history_label_en: History

# --- Intro ---
intro_zh: |                  # city introduction (150-300 chars)
  大理是滇西的门户...
intro_en: |                  # English intro (80-200 words)
  Dali is the gateway...

# --- Spots ---
spots:
  - zh: 洱海生态廊道           # spot name Chinese (max 15 chars)
    en: Erhai Greenway        # spot name English (max 40 chars)
    meta_zh: "08:30–11:30 · 约30km · 电动车40–80元/天"  # practical info (max 50 chars)
    meta_en: "08:30–11:30 · 30 km · E-bike ¥40–80/day"  # (max 60 chars)
    image: erhai_greenway.jpg # filename in assets/images/{city}/
    body_zh: |               # description (100-200 chars)
      沿洱海骑行...
    body_en: |               # (60-120 words)
      Cycling along Erhai...
    tip_zh: 上午8–10点最佳     # insider tip (max 50 chars)
    tip_en: "Best at 8–10am" # (max 60 chars)

# --- Food ---
foods:
  - zh: 喜洲粑粑              # dish name (max 10 chars)
    en: Xizhou Baba           # (max 30 chars)
    image: xizhou_baba.jpg
    desc_zh: 酥脆的烤饼...     # (80-150 chars)
    desc_en: "Crispy..."      # (40-80 words)
    price: "¥5–10"           # price range (max 15 chars)

# --- Culture ---
culture:
  - zh: 白族扎染               # topic name (max 10 chars)
    en: Bai Tie-Dye           # (max 30 chars)
    body_zh: |               # (150-300 chars)
      周城是白族扎染的故乡...
    body_en: |               # (80-160 words)
      Zhoucheng village...

# --- Geography ---
geography:
  body_zh: |                 # geographic context (100-200 chars)
    大理坝子东临洱海...
  body_en: |                 # (60-120 words)
    The Dali plain...

# --- Fun Facts ---
funfacts:
  - zh: 大理有"风花雪月"四景    # (max 40 chars)
    en: "Four famed scenes..." # (max 60 chars)

# --- History ---
history:
  label_zh: 大理历史           # section title (max 10 chars)
  label_en: Dali History      # (max 30 chars)
  periods:
    - era_zh: 南诏国           # era name (max 10 chars)
      era_en: Nanzhao Kingdom # (max 30 chars)
      years: "738–902"       # date range (max 20 chars)
      body_zh: |             # (80-150 chars)
        南诏统一六诏...
      body_en: |             # (40-80 words)
        Nanzhao unified...

# --- Pull Quotes ---
pullquotes:
  - zh: 下关风，上关花...       # decorative quote (max 50 chars)
    en: "Wind at Xiaguan..."  # (max 80 chars)
```

### Theme & Density

- **Recommended theme**: Editorial Classic
- **Alternatives**: Natural Luxe, Vivid Pop
- **Density profile**: Magazine style
  - Image area: 50–60%
  - Text area: 25–35%
  - Whitespace: 10–20%

---

## 2. Science (科普手册)

**Description**: Topic-based science explainer with clear diagrams,
step-by-step processes, and a glossary. Prioritises clarity over decoration.

### Chapter Structure

Chapter = Topic or Experiment. **3–4 pages per chapter**:

| Page | Type     | Purpose                                   |
|------|----------|-------------------------------------------|
| 1    | Hero     | Topic hero image + title                  |
| 2    | Overview | Key concepts, summary, sidebar stats      |
| 3    | Process  | Step-by-step walkthrough with diagrams    |
| 4    | Glossary | Term definitions + fun facts (optional)   |

### YAML Schema

```yaml
# --- Topic-level fields ---
id: photosynthesis           # slug (max 20 chars)
zh: 光合作用                   # topic name Chinese (max 15 chars)
en: Photosynthesis            # topic name English (max 40 chars)
color: "#388E3C"
color_dark: "#1B5E20"

title_zh: 光合作用             # display title (max 15 chars)
title_en: Photosynthesis      # (max 40 chars)
subtitle_zh: 植物如何制造食物  # subtitle (max 25 chars)
subtitle_en: "How plants..."  # (max 60 chars)

# --- Overview ---
overview_zh: |               # topic overview (150-300 chars)
  光合作用是植物利用阳光...
overview_en: |               # (80-200 words)
  Photosynthesis is the process...

# --- Key Concepts ---
key_concepts:
  - zh: 叶绿体                # concept name (max 10 chars)
    en: Chloroplast           # (max 30 chars)
    definition_zh: |         # definition (50-100 chars)
      植物细胞中进行光合作用的细胞器
    definition_en: |         # (30-60 words)
      The organelle within plant cells...

# --- Process Steps ---
process_steps:
  - step: 1                  # integer sequence
    zh: 光能吸收              # step name (max 15 chars)
    en: Light Absorption      # (max 30 chars)
    detail_zh: |             # step explanation (80-150 chars)
      叶绿素吸收红光和蓝光...
    detail_en: |             # (40-80 words)
      Chlorophyll absorbs...
    diagram: light_absorption.svg  # optional diagram filename

# --- Specimens ---
specimens:
  - zh: 向日葵                # specimen name (max 10 chars)
    en: Sunflower             # (max 30 chars)
    image: sunflower.jpg
    desc_zh: 典型的C3植物...   # (60-120 chars)
    desc_en: "A typical C3..." # (30-60 words)
    classification: "Helianthus annuus"  # binomial (max 40 chars)

# --- Glossary ---
glossary:
  - term_zh: ATP              # term (max 15 chars)
    term_en: ATP              # (max 30 chars)
    definition_zh: 腺苷三磷酸... # (30-80 chars)
    definition_en: "Adenosine..." # (20-50 words)

# --- Fun Facts ---
fun_facts:
  - zh: 一棵大树每天产生约100kg氧气  # (max 50 chars)
    en: "A large tree produces..."    # (max 80 chars)
```

### Theme & Density

- **Recommended theme**: Science Clean
- **Alternatives**: Editorial Classic
- **Density profile**: Science style
  - Image/diagram area: 30–40%
  - Text area: 40–50%
  - Whitespace: 15–25%

---

## 3. Food (美食手册)

**Description**: Cuisine/region-based food guide. Rich photography,
origin stories, technique deep-dives, and sourcing advice.

### Chapter Structure

Chapter = Cuisine or Region. **4 pages per chapter**:

| Page | Type     | Purpose                                 |
|------|----------|-----------------------------------------|
| 1    | Hero     | Full-bleed dish hero + region name      |
| 2    | Origin   | Culinary history and regional context   |
| 3    | Dishes   | Signature dish grid (4-6 cards)         |
| 4    | Sourcing | Ingredient sourcing guide + techniques  |

### YAML Schema

```yaml
# --- Region-level fields ---
id: yunnan                   # slug (max 20 chars)
zh: 云南菜                    # cuisine name Chinese (max 10 chars)
en: Yunnan Cuisine            # cuisine name English (max 30 chars)
color: "#D84315"
color_dark: "#BF360C"

region_zh: 滇西               # sub-region (max 10 chars)
region_en: Western Yunnan     # (max 30 chars)

# --- Origin Story ---
origin_zh: |                 # culinary history (150-300 chars)
  云南菜融合了25个少数民族...
origin_en: |                 # (80-200 words)
  Yunnan cuisine blends 25 ethnic...

# --- Signature Dishes ---
signature_dishes:
  - zh: 汽锅鸡                # dish name (max 10 chars)
    en: Steam Pot Chicken     # (max 30 chars)
    image: steam_pot.jpg
    story_zh: |              # dish backstory (80-200 chars)
      建水紫陶汽锅的蒸汽...
    story_en: |              # (40-100 words)
      The steam from Jianshui purple pottery...
    price: "¥68–128"        # price range (max 15 chars)
    ingredients_zh: 土鸡、虫草花、枸杞  # key ingredients (max 30 chars)

# --- Techniques ---
techniques:
  - zh: 腌制                  # technique name (max 10 chars)
    en: Curing & Pickling     # (max 30 chars)
    body_zh: |               # technique description (100-200 chars)
      云南人善用腌制保存食材...
    body_en: |               # (60-120 words)
      Yunnan people excel at curing...
    era: 明代                 # historical era (max 10 chars)

# --- Sourcing ---
sourcing:
  - item_zh: 松茸             # ingredient name (max 10 chars)
    item_en: Matsutake        # (max 20 chars)
    where_zh: 香格里拉松茸市场 # where to buy (max 20 chars)
    where_en: "Shangri-La market" # (max 40 chars)
    season_zh: 7–9月          # peak season (max 10 chars)
    tip_zh: 凌晨5点到最新鲜    # buying tip (max 30 chars)

# --- Pull Quotes ---
pullquotes:
  - zh: 云南人的餐桌就是一部民族志  # (max 40 chars)
    en: "A Yunnan table is an ethnography" # (max 80 chars)
```

### Theme & Density

- **Recommended theme**: Natural Luxe
- **Alternatives**: Editorial Classic, Vivid Pop
- **Density profile**: Magazine style
  - Image area: 50–60%
  - Text area: 25–35%
  - Whitespace: 10–20%

---

## 4. Product (产品手册)

**Description**: Product-line showcase with feature highlights,
spec tables, and model comparisons. Dense, information-first layout.

### Chapter Structure

Chapter = Product Line. **3 pages per chapter**:

| Page | Type       | Purpose                                |
|------|------------|----------------------------------------|
| 1    | Hero       | Product hero shot + tagline            |
| 2    | Features   | Value propositions + feature cards     |
| 3    | Specs      | Specification table + model comparison |

### YAML Schema

```yaml
# --- Product-level fields ---
id: pro-x1                   # slug (max 20 chars)
zh: 旗舰X1                   # product name Chinese (max 15 chars)
en: Flagship X1              # product name English (max 30 chars)
color: "#1565C0"
color_dark: "#0D47A1"

product_zh: 旗舰X1            # display name (max 15 chars)
product_en: Flagship X1       # (max 30 chars)
tagline_zh: 性能新标杆         # tagline (max 20 chars)
tagline_en: "The new benchmark" # (max 50 chars)

# --- Value Propositions ---
value_props:
  - zh: 极速处理               # prop name (max 10 chars)
    en: Blazing Fast           # (max 20 chars)
    icon: speed.svg            # icon filename
    body_zh: |                # description (80-150 chars)
      搭载最新M系列芯片...
    body_en: |                # (40-80 words)
      Powered by the latest M-series...

# --- Features ---
features:
  - zh: 视网膜显示屏            # feature name (max 15 chars)
    en: Retina Display         # (max 30 chars)
    image: display.jpg
    spec_zh: "3024×1964, 254ppi"  # key spec (max 30 chars)
    spec_en: "3024×1964, 254ppi"  # (max 30 chars)

# --- Specifications ---
specs:
  - label_zh: 处理器            # spec label (max 10 chars)
    label_en: Processor        # (max 20 chars)
    value: "M3 Pro 12-core"   # spec value (max 30 chars)

# --- Comparison ---
comparison:
  - model: "X1 Standard"      # model name (max 20 chars)
    processor: "M3 8-core"
    memory: "16GB"
    storage: "512GB"
    price: "¥12,999"
  - model: "X1 Pro"
    processor: "M3 Pro 12-core"
    memory: "36GB"
    storage: "1TB"
    price: "¥19,999"

# --- Milestones ---
milestones:
  - year: "2024"             # year string (max 10 chars)
    zh: 首次发布               # milestone name (max 15 chars)
    en: Initial Launch        # (max 30 chars)
    body_zh: |               # (60-120 chars)
      X1系列首次亮相...
    body_en: |               # (30-60 words)
      The X1 series debuted...
```

### Theme & Density

- **Recommended theme**: Avant-Garde
- **Alternatives**: Science Clean
- **Density profile**: Reference style
  - Image area: 10–20%
  - Text area: 55–65%
  - Whitespace: 20–30%

---

## 5. Outdoor (户外手册)

**Description**: Trail/route-based outdoor guide with topographic data,
stop-by-stop breakdowns, gear lists, and safety information.

### Chapter Structure

Chapter = Trail or Route. **4 pages per chapter**:

| Page | Type     | Purpose                                  |
|------|----------|------------------------------------------|
| 1    | Hero     | Landscape hero + trail name              |
| 2    | Overview | Trail stats, elevation profile, map      |
| 3    | Stops    | Point-by-point guide + gear checklist    |
| 4    | Safety   | Weather, flora/fauna, emergency info     |

### YAML Schema

```yaml
# --- Trail-level fields ---
id: meili-trek               # slug (max 20 chars)
zh: 梅里雪山徒步              # trail name Chinese (max 15 chars)
en: Meili Snow Mountain Trek  # trail name English (max 40 chars)
color: "#4CAF50"
color_dark: "#2E7D32"

trail_zh: 梅里外转             # trail short name (max 10 chars)
trail_en: Meili Kora          # (max 30 chars)
difficulty: "★★★★☆"          # 1-5 stars
distance: "82km"             # total distance (max 10 chars)
elevation: "+3,200m / -3,400m"  # gain/loss (max 25 chars)

# --- Overview ---
overview_zh: |               # trail overview (150-300 chars)
  梅里外转是滇藏交界最经典的朝圣徒步路线...
overview_en: |               # (80-200 words)
  The Meili Kora is the most iconic pilgrimage trek...

# --- Stats ---
stats:
  - label_zh: 总里程           # stat label (max 10 chars)
    label_en: Total Distance  # (max 20 chars)
    value: "82 km"           # (max 15 chars)
  - label_zh: 最高海拔
    label_en: Max Elevation
    value: "4,815m"

# --- Stops ---
stops:
  - zh: 飞来寺                # stop name (max 10 chars)
    en: Feilai Temple         # (max 30 chars)
    km: 0                    # distance from start (number)
    elevation: 3,400         # meters (number)
    body_zh: |               # stop description (80-150 chars)
      徒步起点，可远眺卡瓦格博...
    body_en: |               # (40-80 words)
      The starting point with views of Kawagebo...
    image: feilai.jpg

# --- Gear ---
gear:
  - zh: 登山杖                # item name (max 10 chars)
    en: Trekking Poles        # (max 20 chars)
    essential: true          # boolean: must-have or optional
    desc_zh: 下坡保护膝盖必备  # (max 30 chars)
    desc_en: "Essential for downhill..." # (max 50 chars)

# --- Flora & Fauna ---
flora_fauna:
  - zh: 滇金丝猴              # species name (max 10 chars)
    en: Yunnan Snub-nosed Monkey # (max 40 chars)
    image: snub_nosed.jpg
    desc_zh: 国家一级保护动物... # (60-120 chars)
    desc_en: "Class I protected..." # (30-60 words)

# --- Safety ---
safety:
  - zh: 高反预防               # topic (max 10 chars)
    en: Altitude Sickness      # (max 30 chars)
    body_zh: |               # advice (80-200 chars)
      海拔超过3,500m后注意休息...
    body_en: |               # (40-100 words)
      Above 3,500m, rest frequently...

# --- Weather ---
weather:
  best_season_zh: 5–6月、9–10月  # best time to go (max 20 chars)
  avg_temp: "5–15°C"            # average temperature (max 15 chars)
  rainfall: "800mm/yr"          # annual rainfall (max 15 chars)
```

### Theme & Density

- **Recommended theme**: Vivid Pop
- **Alternatives**: Natural Luxe, Editorial Classic
- **Density profile**: Magazine style
  - Image area: 50–60%
  - Text area: 25–35%
  - Whitespace: 10–20%

---

## Summary Matrix

| Use-Case | Pages/Ch | Theme           | Image % | Text % | White % |
|----------|----------|-----------------|---------|--------|---------|
| Travel   | 5        | Editorial Classic | 50–60   | 25–35  | 10–20   |
| Science  | 3–4      | Science Clean   | 30–40   | 40–50  | 15–25   |
| Food     | 4        | Natural Luxe    | 50–60   | 25–35  | 10–20   |
| Product  | 3        | Avant-Garde     | 10–20   | 55–65  | 20–30   |
| Outdoor  | 4        | Vivid Pop       | 50–60   | 25–35  | 10–20   |
