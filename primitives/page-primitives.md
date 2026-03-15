# Page Primitives — Reusable Handbook Archetypes

7 generalized page archetypes for print handbooks (A4, Pagedjs).
Set `--ch-color` / `--ch-color-dark` per page for chapter theming.

**Required CSS variables**: `--ch-color`, `--ch-color-dark`, `--color-paper` (#F8F4EE),
`--color-ink` (#1C1A18), `--color-ink-mid`, `--color-ink-faint`, `--color-gold` (#C49A20),
`--font-serif-zh`, `--font-serif-en`, `--font-label`, `--margin-inner` (14mm), `--margin-outer` (14mm).

---

## 1. hero-page

Full-bleed background image with overlay text. Chapter opener. Glassmorphism stats bar at bottom.

### HTML

```html
<div class="page page--chapter" style="--ch-color:{{ ch.color }};">
  <div class="hero-page">
    <img class="hero-page__img" src="{{ ch.hero_image }}" alt="{{ ch.title_zh }}">
    <div class="hero-page__overlay"></div>
    <div class="hero-page__content">
      <span class="hero-page__eyebrow">{{ ch.eyebrow }}</span>
      <h1 class="hero-page__title-zh">{{ ch.title_zh }}</h1>
      <p class="hero-page__tagline-zh">{{ ch.tagline_zh }}</p>
      <p class="hero-page__title-en">{{ ch.title_en }}</p>
    </div>
    <div class="hero-page__stats">
      {% for s in ch.stats %}
      <div class="hero-page__stat">
        <span class="hero-page__stat-value">{{ s.value }}</span>
        <span class="hero-page__stat-label-zh">{{ s.label_zh }}</span>
        <span class="hero-page__stat-label-en">{{ s.label_en }}</span>
      </div>
      {% endfor %}
    </div>
  </div>
</div>
```

### CSS

```css
.hero-page { position: relative; width: 210mm; height: 297mm; overflow: hidden; }
.hero-page__img { width: 100%; height: 100%; object-fit: cover; filter: brightness(.7) saturate(1.1); }
.hero-page__overlay { position: absolute; inset: 0; background: linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.7) 100%); }
.hero-page__content { position: absolute; bottom: 80pt; left: var(--margin-inner); right: var(--margin-outer); color: white; z-index: 2; }
.hero-page__eyebrow { font: 500 7pt/1 var(--font-label); letter-spacing: 0.25em; text-transform: uppercase; color: rgba(255,255,255,0.6); display: block; margin-bottom: 8pt; }
.hero-page__title-zh { font: 700 48pt/1.1 var(--font-serif-zh); letter-spacing: 0.08em; color: white; }
.hero-page__tagline-zh { font: 300 16pt/1.3 var(--font-serif-zh); letter-spacing: 0.06em; color: rgba(255,255,255,0.85); margin-top: 6pt; }
.hero-page__title-en { font: italic 14pt/1.3 var(--font-serif-en); color: rgba(255,255,255,0.55); margin-top: 8pt; }
.hero-page__stats { position: absolute; bottom: 0; left: 0; right: 0; display: flex; justify-content: space-around; padding: 14pt var(--margin-inner); background: rgba(255,255,255,0.08); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); border-top: 0.5pt solid rgba(255,255,255,0.2); z-index: 3; }
.hero-page__stat { text-align: center; }
.hero-page__stat-value { font: 600 16pt/1.2 var(--font-serif-en); color: white; display: block; }
.hero-page__stat-label-zh { font-size: 8pt; color: rgba(255,255,255,0.7); display: block; margin-top: 2pt; }
.hero-page__stat-label-en { font: 500 6pt/1 var(--font-label); letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.45); display: block; }
```

**Notes**: Title zh max ~6 chars at 48pt. Stats bar: 3-5 items. Image min 2480x3508 (A4 300dpi).

---

## 2. intro-page

Pull quote with gold rules, drop cap intro, optional geography box, fun facts strip.

### HTML

```html
<div class="page" style="--ch-color:{{ ch.color }};">
  <div class="page__pad">
    {% if ch.pullquote %}
    <div class="pull-v2">
      <p class="pull-v2__zh">{{ ch.pullquote.zh }}</p>
      <p class="pull-v2__en">{{ ch.pullquote.en }}</p>
    </div>
    {% endif %}
    <div class="intro-spread">
      <p class="intro-v2__zh">{{ ch.intro_zh }}</p>
      <p class="intro-v2__en">{{ ch.intro_en }}</p>
    </div>
    {% if ch.geography %}
    <div class="geography-box">
      <div class="geography-box__label">{{ ch.geography.label }}</div>
      <p class="geography-box__zh">{{ ch.geography.body_zh }}</p>
      <p class="geography-box__en">{{ ch.geography.body_en }}</p>
    </div>
    {% endif %}
    {% if ch.funfacts %}
    <div class="funfacts-strip">
      <div class="funfacts-strip__label">{{ ch.funfacts_label }}</div>
      {% for f in ch.funfacts %}
      <div class="funfact-pill">
        <span class="funfact-pill__zh">{{ f.zh }}</span>
        <span class="funfact-pill__en">{{ f.en }}</span>
      </div>
      {% endfor %}
    </div>
    {% endif %}
  </div>
</div>
```

### CSS

```css
.page__pad { padding: 12mm var(--margin-outer) 14mm var(--margin-inner); }
.pull-v2 { text-align: center; padding: 24px 20px; margin: 20px 0; }
.pull-v2::before, .pull-v2::after { content: ''; display: block; width: 48px; height: 1px; background: var(--color-gold); margin: 0 auto; opacity: .45; }
.pull-v2::before { margin-bottom: 20px; }
.pull-v2::after  { margin-top: 20px; }
.pull-v2__zh { font: 300 16px/1.85 var(--font-serif-zh); letter-spacing: 0.08em; color: var(--color-ink); }
.pull-v2__en { font: italic 11px/1.65 var(--font-serif-en); color: var(--color-ink-mid); margin-top: 6px; }
.intro-v2__zh { font: 11pt/2 var(--font-serif-zh); margin-bottom: 6px; }
.intro-v2__zh::first-letter { font-size: 3em; line-height: .85; margin: 3px 6px 0 0; initial-letter: 3; font-weight: 700; color: var(--ch-color, var(--color-gold)); }
.intro-v2__en { font: italic 9.5pt/1.7 var(--font-serif-en); color: var(--color-ink-mid); }
.geography-box { padding: 14pt 16pt; border-left: 3pt solid var(--ch-color, var(--color-gold)); background: rgba(0,0,0,0.025); border-radius: 0 6pt 6pt 0; margin: 16pt 0; break-inside: avoid; }
.geography-box__label { font: 500 7pt/1 var(--font-label); letter-spacing: 0.15em; text-transform: uppercase; color: var(--ch-color, var(--color-gold)); margin-bottom: 8pt; }
.geography-box__zh { font-size: 10pt; line-height: 1.85; margin-bottom: 4pt; }
.geography-box__en { font: italic 8.5pt/1.65 var(--font-serif-en); color: var(--color-ink-mid); }
.funfacts-strip { margin: 20pt 0; padding: 14pt 16pt; background: color-mix(in srgb, var(--ch-color) 6%, var(--color-paper)); border-radius: 8pt; }
.funfacts-strip__label { font: 500 7pt/1 var(--font-label); letter-spacing: 0.2em; text-transform: uppercase; color: var(--ch-color); margin-bottom: 10pt; }
.funfact-pill { padding: 6pt 0; border-bottom: 0.3pt solid rgba(0,0,0,0.08); }
.funfact-pill:last-child { border-bottom: none; }
.funfact-pill__zh { font-size: 9.5pt; line-height: 1.7; color: var(--color-ink); display: block; }
.funfact-pill__en { font: italic 8pt/1.5 var(--font-serif-en); color: var(--color-ink-mid); display: block; margin-top: 1pt; }
```

**Notes**: Pull quote max ~30 chars zh. `initial-letter` needs Chromium 110+. Fun facts: 3-5 items per page.

---

## 3. card-grid

Dense structured content. Image cards (dark overlay) + text-only cards (accent bar). Includes spot-bleed and spot-duo sub-patterns.

### HTML (card grid)

```html
<div class="page" style="--ch-color:{{ ch.color }};">
  <div class="page__pad">
    <div class="sec-div">
      <div class="sec-div__rule" style="background:var(--ch-color);"></div>
      <span class="sec-div__zh" style="color:var(--ch-color);">{{ label_zh }}</span>
      <span class="sec-div__en">{{ label_en }}</span>
      <div class="sec-div__rule" style="background:var(--ch-color);"></div>
    </div>
    <div class="card-grid">
      {% for item in items %}
      {% if item.image %}
      <div class="card-img{% if loop.index0 == 0 %} card-img--span2{% endif %}">
        <img class="card-img__photo" src="{{ item.image }}" alt="{{ item.zh }}">
        <div class="card-img__text">
          <div class="card-img__zh">{{ item.zh }}</div>
          <div class="card-img__en">{{ item.en }}</div>
        </div>
      </div>
      {% else %}
      <div class="card-text">
        <div class="card-text__zh">{{ item.zh }}</div>
        <div class="card-text__en">{{ item.en }}</div>
        <p class="card-text__body-zh">{{ item.body_zh }}</p>
        <p class="card-text__body-en">{{ item.body_en }}</p>
      </div>
      {% endif %}{% endfor %}
    </div>
  </div>
</div>
```

### HTML (spot-bleed)

```html
<div class="spot-bleed">
  <img class="spot-bleed__img" src="{{ spot.image }}" alt="{{ spot.zh }}">
  <div class="spot-bleed__grad"></div>
  <div class="spot-bleed__content">
    <div class="spot-bleed__left">
      <div class="spot-bleed__num">{{ spot.number }}</div>
      <h3 class="spot-bleed__name-zh">{{ spot.zh }}</h3>
      <p class="spot-bleed__name-en">{{ spot.en }}</p>
    </div>
    <div class="spot-bleed__right">
      <p class="spot-bleed__zh">{{ spot.body_zh }}</p>
      <p class="spot-bleed__en">{{ spot.body_en }}</p>
    </div>
  </div>
</div>
```

### HTML (spot-duo)

```html
<div class="spot-duo{% if reverse %} spot-duo--rev{% endif %}">
  <div class="spot-duo__img"><img src="{{ spot.image }}" alt="{{ spot.zh }}"></div>
  <div class="spot-duo__body">
    <span class="spot-duo__num">{{ spot.number }}</span>
    <h3 class="spot-duo__name-zh">{{ spot.zh }}</h3>
    <p class="spot-duo__name-en">{{ spot.en }}</p>
    <p class="spot-duo__zh">{{ spot.body_zh }}</p>
    <p class="spot-duo__en">{{ spot.body_en }}</p>
  </div>
</div>
```

### CSS

```css
.sec-div { display: flex; align-items: center; gap: 10pt; margin: 10pt 0; }
.sec-div__rule { flex: 1; height: 0.5pt; opacity: 0.3; }
.sec-div__zh { font: 600 11pt/1 var(--font-serif-zh); letter-spacing: 0.06em; }
.sec-div__en { font: 500 6.5pt/1 var(--font-label); letter-spacing: 0.18em; text-transform: uppercase; color: var(--color-ink-faint); }
.card-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 14px; }
.card-img { position: relative; border-radius: 5px; overflow: hidden; height: 310px; background: #2A2520; }
.card-img--span2 { grid-column: span 2; height: 280px; }
.card-img__photo { width: 100%; height: 100%; object-fit: cover; filter: brightness(.68) saturate(1.15); }
.card-img__text { position: absolute; bottom: 0; left: 0; right: 0; padding: 18px 16px 14px; background: linear-gradient(to top, rgba(20,18,16,.92) 30%, transparent); }
.card-img__zh { font: 600 16px/1.3 var(--font-serif-zh); color: #fff; }
.card-img__en { font: italic 9px/1.4 var(--font-serif-en); color: rgba(255,255,255,.55); margin-top: 2px; }
.card-text { break-inside: avoid; padding: 12pt 14pt; background: rgba(0,0,0,0.03); border-radius: 5px; border-left: 3pt solid var(--ch-color, var(--color-gold)); }
.card-text__zh { font: 600 13px/1.3 var(--font-serif-zh); color: var(--color-ink); }
.card-text__en { font: italic 8px/1.4 var(--font-serif-en); color: var(--color-ink-faint); display: block; margin-bottom: 6px; }
.card-text__body-zh { font: 10pt/1.85 var(--font-serif-zh); margin-bottom: 3pt; }
.card-text__body-en { font: italic 8.5pt/1.6 var(--font-serif-en); color: var(--color-ink-mid); }
.spot-bleed { position: relative; margin: 0 calc(-1 * var(--margin-outer)) 8pt calc(-1 * var(--margin-inner)); width: calc(100% + var(--margin-inner) + var(--margin-outer)); height: 350px; overflow: hidden; }
.spot-bleed__img { width: 100%; height: 350px; object-fit: cover; filter: brightness(.7) saturate(1.1); }
.spot-bleed__grad { position: absolute; bottom: 0; left: 0; right: 0; height: 60%; background: linear-gradient(to top, rgba(28,26,24,.92), transparent); }
.spot-bleed__content { position: absolute; bottom: 0; left: 0; right: 0; padding: 0 40px 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.spot-bleed__num { font: 600 9px/1 var(--font-label); color: var(--color-gold); letter-spacing: .2em; text-transform: uppercase; margin-bottom: 4px; }
.spot-bleed__name-zh { font: 600 20px/1.3 var(--font-serif-zh); color: #fff; }
.spot-bleed__name-en { font: italic 10px/1.4 var(--font-serif-en); color: rgba(255,255,255,.55); }
.spot-bleed__right { display: flex; flex-direction: column; justify-content: flex-end; }
.spot-bleed__zh { font: 10pt/1.8 var(--font-serif-zh); color: rgba(255,255,255,.88); }
.spot-bleed__en { font: italic 9pt/1.6 var(--font-serif-en); color: rgba(255,255,255,.5); margin-top: 3px; }
.spot-duo { display: grid; grid-template-columns: 1fr 1fr; gap: 0; break-inside: avoid; margin-left: calc(-1 * var(--margin-inner)); margin-right: calc(-1 * var(--margin-outer)); width: calc(100% + var(--margin-inner) + var(--margin-outer)); height: 350px; }
.spot-duo--rev { direction: rtl; }
.spot-duo--rev > * { direction: ltr; }
.spot-duo__img { position: relative; overflow: hidden; }
.spot-duo__img img { width: 100%; height: 350px; object-fit: cover; }
.spot-duo__body { padding: 20px 24px; display: flex; flex-direction: column; justify-content: center; background: var(--color-paper); }
.spot-duo__num { font: 600 9px/1 var(--font-label); color: var(--ch-color); letter-spacing: .2em; text-transform: uppercase; margin-bottom: 4px; opacity: .5; }
.spot-duo__name-zh { font: 600 16px/1.3 var(--font-serif-zh); margin-bottom: 2px; }
.spot-duo__name-en { font: italic 10px/1.4 var(--font-serif-en); color: var(--color-ink-faint); margin-bottom: 8px; }
.spot-duo__zh { font: 10pt/1.85 var(--font-serif-zh); margin-bottom: 4px; }
.spot-duo__en { font: italic 9pt/1.6 var(--font-serif-en); color: var(--color-ink-mid); }
```

**Notes**: `card-img--span2` for featured first item. Spot-bleed needs `page__pad` parent for negative margins. Alternate `spot-duo--rev` for visual rhythm. Dark backgrounds: `background:#161210`.

---

## 4. deep-block

Full-page dark gradient for timelines / process steps. Ghost watermark text via `data-era`.

### HTML

```html
<div class="page page--chapter" style="--ch-color:{{ ch.color }};--ch-color-dark:{{ ch.color_dark }};">
  <div class="deep-block">
    <div class="deep-block__header">
      <span class="deep-block__label">{{ section.label_zh }}</span>
      <span class="deep-block__label-en">{{ section.label_en }}</span>
    </div>
    <div class="deep-block__timeline">
      {% for p in periods %}
      <div class="deep-block__period" data-era="{{ p.era_en }}">
        <div class="deep-block__era">
          <span class="deep-block__era-zh">{{ p.era_zh }}</span>
          <span class="deep-block__era-en">{{ p.era_en }}</span>
          <span class="deep-block__years">{{ p.years }}</span>
        </div>
        <div class="deep-block__body">
          <p class="deep-block__zh">{{ p.body_zh }}</p>
          <p class="deep-block__en">{{ p.body_en }}</p>
        </div>
      </div>
      {% endfor %}
    </div>
  </div>
</div>
```

### CSS

```css
.deep-block { background: linear-gradient(135deg, color-mix(in srgb, var(--ch-color-dark) 90%, black), color-mix(in srgb, var(--ch-color) 85%, black)); color: rgba(255,255,255,0.9); padding: 24mm var(--margin-outer) 22mm var(--margin-inner); min-height: 297mm; }
.deep-block__header { margin-bottom: 24pt; }
.deep-block__label { font: 700 24pt/1.2 var(--font-serif-zh); color: rgba(255,255,255,0.95); letter-spacing: 0.06em; display: block; }
.deep-block__label-en { font: italic 11pt/1.4 var(--font-serif-en); color: rgba(255,255,255,0.45); display: block; margin-top: 4pt; }
.deep-block__timeline { margin-top: 16pt; }
.deep-block__period { display: flex; gap: 16pt; margin-bottom: 18pt; padding-bottom: 16pt; border-bottom: 0.5pt solid rgba(255,255,255,0.12); break-inside: avoid; position: relative; overflow: hidden; }
.deep-block__period:last-child { border-bottom: none; }
.deep-block__period::before { content: attr(data-era); position: absolute; right: -8px; top: -16px; font: 700 72px/1 var(--font-serif-en); color: rgba(255,255,255,.04); }
.deep-block__era { flex: 0 0 80pt; text-align: right; padding-right: 14pt; border-right: 2pt solid rgba(255,255,255,0.25); }
.deep-block__era-zh { font: 600 12pt/1.3 var(--font-serif-zh); color: rgba(255,255,255,0.9); display: block; }
.deep-block__era-en { font: italic 8pt/1.4 var(--font-serif-en); color: rgba(255,255,255,0.45); display: block; margin-top: 2pt; }
.deep-block__years { font: 500 7pt/1 var(--font-label); letter-spacing: 0.1em; color: var(--color-gold); display: block; margin-top: 4pt; }
.deep-block__body { flex: 1; }
.deep-block__zh { font-size: 10pt; line-height: 1.85; color: rgba(255,255,255,0.85); margin-bottom: 3pt; }
.deep-block__en { font: italic 8.5pt/1.65 var(--font-serif-en); color: rgba(255,255,255,0.5); }
```

**Notes**: 4-6 periods per A4. Ghost `data-era` 1-2 words max. `color-mix()` needs Chrome 111+ / Safari 16.4+.

---

## 5. feature-spread

Hero image top + themed card grid below. For visual showcases (flora, cuisine, ethnic groups).

### HTML

```html
<div class="page" style="--ch-color:{{ ch.color }};">
  <div class="page__pad" style="padding-top:0;">
    <div class="feature-hero">
      <img class="feature-hero__img" src="{{ feature.hero_image }}" alt="{{ feature.title_zh }}">
      <div class="feature-hero__overlay"></div>
      <div class="feature-hero__text">
        <div class="feature-hero__zh">{{ feature.title_zh }}</div>
        <div class="feature-hero__en">{{ feature.title_en }}</div>
      </div>
    </div>
    <div class="sec-div" style="margin-top:14pt;">
      <div class="sec-div__rule" style="background:var(--ch-color);"></div>
      <span class="sec-div__zh" style="color:var(--ch-color);">{{ label_zh }}</span>
      <span class="sec-div__en">{{ label_en }}</span>
      <div class="sec-div__rule" style="background:var(--ch-color);"></div>
    </div>
    <div class="feature-grid">
      {% for item in items %}
      <div class="feature-card">
        <img class="feature-card__img" src="{{ item.image }}" alt="{{ item.zh }}">
        <div class="feature-card__overlay">
          <div class="feature-card__zh">{{ item.zh }}</div>
          <div class="feature-card__en">{{ item.en }}</div>
          {% if item.tag %}<span class="feature-card__tag">{{ item.tag }}</span>{% endif %}
        </div>
      </div>
      {% endfor %}
    </div>
  </div>
</div>
```

### CSS

```css
.feature-hero { position: relative; height: 220px; overflow: hidden; margin: 0 calc(-1 * var(--margin-outer)) 0 calc(-1 * var(--margin-inner)); width: calc(100% + var(--margin-inner) + var(--margin-outer)); }
.feature-hero__img { width: 100%; height: 100%; object-fit: cover; filter: brightness(.72) saturate(1.3); }
.feature-hero__overlay { position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 40%, rgba(20,18,16,.85) 100%); }
.feature-hero__text { position: absolute; bottom: 16px; left: 16px; right: 16px; }
.feature-hero__zh { font: 700 22px/1.3 var(--font-serif-zh); color: #fff; }
.feature-hero__en { font: italic 11px/1.4 var(--font-serif-en); color: rgba(255,255,255,.6); margin-top: 3px; }
.feature-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 12px; }
.feature-card { position: relative; border-radius: 5px; overflow: hidden; aspect-ratio: 3/4; background: #1C1814; }
.feature-card__img { width: 100%; height: 100%; object-fit: cover; filter: brightness(.7) saturate(1.2); }
.feature-card__overlay { position: absolute; bottom: 0; left: 0; right: 0; padding: 8px; background: linear-gradient(to top, rgba(10,8,6,.9), transparent); }
.feature-card__zh { font: 600 11px/1.3 var(--font-serif-zh); color: #fff; }
.feature-card__en { font: italic 7px/1.4 var(--font-serif-en); color: rgba(255,255,255,.4); }
.feature-card__tag { display: inline-block; margin-top: 3px; font: 7px/1 var(--font-label); letter-spacing: .1em; text-transform: uppercase; color: var(--color-gold); background: rgba(196,154,32,.15); padding: 2px 6px; border-radius: 8px; }
```

**Notes**: Hero 200-260px. Grid: 3-col (6-9 items) or 2-col (4-6). Cards `aspect-ratio: 3/4` (portrait) or `4/3` (landscape). Tags optional.

---

## 6. reference-page

Multi-section reference data: stat grid, accent-bar items, tables, emergency callout.

### HTML

```html
<div class="page">
  <div class="page__pad ref-page">
    <div class="sec-div">
      <div class="sec-div__rule" style="background:var(--color-gold);"></div>
      <span class="sec-div__zh">{{ label_zh }}</span>
      <span class="sec-div__en">{{ label_en }}</span>
      <div class="sec-div__rule" style="background:var(--color-gold);"></div>
    </div>
    <div class="ref-stat-grid">
      {% for s in stats %}
      <div class="ref-stat">
        <span class="ref-stat__value">{{ s.value }}</span>
        <span class="ref-stat__label-zh">{{ s.label_zh }}</span>
        <span class="ref-stat__label-en">{{ s.label_en }}</span>
      </div>
      {% endfor %}
    </div>
    {% for sec in sections %}
    <h3 class="ref-h3">{{ sec.title_zh }} <em>{{ sec.title_en }}</em></h3>
    <div class="ref-items">
      {% for item in sec.items %}
      <div class="ref-item">
        <strong>{{ item.label_zh }} <em>{{ item.label_en }}</em></strong>
        <p class="ref-zh">{{ item.body_zh }}</p>
        <p class="ref-en">{{ item.body_en }}</p>
      </div>
      {% endfor %}
    </div>
    {% endfor %}
    {% if budget %}
    <h3 class="ref-h3">{{ budget.title_zh }} <em>{{ budget.title_en }}</em></h3>
    <table class="ref-table">
      <tr>{% for c in budget.columns %}<th>{{ c }}</th>{% endfor %}</tr>
      {% for row in budget.rows %}<tr>{% for cell in row %}<td>{{ cell }}</td>{% endfor %}</tr>{% endfor %}
    </table>
    {% endif %}
    {% if callout %}
    <div class="ref-callout">
      <div class="ref-callout__label">{{ callout.label }}</div>
      <p class="ref-callout__zh">{{ callout.body_zh }}</p>
      <p class="ref-callout__en">{{ callout.body_en }}</p>
    </div>
    {% endif %}
  </div>
</div>
```

### CSS

```css
.ref-page { font-family: var(--font-serif-zh); }
.ref-stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6pt; margin: 16pt 0; }
.ref-stat { background: rgba(0,0,0,0.04); border-radius: 6pt; padding: 8pt 10pt; text-align: center; border-left: 2.5pt solid var(--ch-color, var(--color-gold)); }
.ref-stat__value { font: 600 14pt/1.2 var(--font-serif-en); color: var(--ch-color, var(--color-gold)); display: block; }
.ref-stat__label-zh { font-size: 8pt; color: var(--color-ink-mid); display: block; margin-top: 2pt; }
.ref-stat__label-en { font: 500 6pt/1 var(--font-label); letter-spacing: 0.1em; text-transform: uppercase; color: var(--color-ink-faint); display: block; }
.ref-h3 { font: 600 12pt/1.3 var(--font-serif-zh); letter-spacing: 0.04em; margin: 12pt 0 4pt; color: var(--ch-color, var(--color-ink)); }
.ref-h3 em { font: italic 9pt/1.3 var(--font-serif-en); font-weight: 400; color: var(--color-ink-faint); }
.ref-items { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-bottom: 4pt; }
.ref-item { padding: 5pt 8pt; border-left: 2.5pt solid var(--color-gold); background: rgba(196,154,32,0.05); }
.ref-item strong { font-size: 10pt; font-weight: 600; display: block; margin-bottom: 2pt; }
.ref-item strong em { font: italic 9pt/1 var(--font-serif-en); font-weight: 400; color: var(--color-ink-faint); }
.ref-zh { font-size: 10pt; line-height: 1.7; color: var(--color-ink); margin: 0; }
.ref-en { font: italic 9pt/1.55 var(--font-serif-en); color: var(--color-ink-mid); margin: 0 0 4pt; }
.ref-table { width: 100%; border-collapse: collapse; font-size: 9pt; margin: 12pt 0; }
.ref-table th { font: 500 7pt/1 var(--font-label); letter-spacing: 0.1em; text-transform: uppercase; color: var(--color-ink-faint); text-align: left; padding: 4pt 6pt; border-bottom: 0.8pt solid var(--color-gold); }
.ref-table td { padding: 3pt 6pt; border-bottom: 0.3pt solid #E5E0D8; vertical-align: top; }
.ref-table td:last-child { font-family: var(--font-label); color: var(--ch-color, var(--color-gold)); font-weight: 500; white-space: nowrap; }
.ref-callout { margin-top: 12pt; padding: 10pt 14pt; background: rgba(184,49,30,0.06); border-left: 3pt solid #B8311E; border-radius: 0 6pt 6pt 0; }
.ref-callout__label { font: 500 7pt/1 var(--font-label); letter-spacing: 0.15em; text-transform: uppercase; color: #B8311E; margin-bottom: 6pt; }
.ref-callout__zh { font-size: 10pt; line-height: 1.7; margin: 0 0 3pt; }
.ref-callout__en { font: italic 8.5pt/1.55 var(--font-serif-en); color: var(--color-ink-mid); margin: 0; }
```

**Notes**: Stat grid 4-col (3-col for wide values). Ref-items 3-col (2-col for longer text). Last table column auto-styled as value. Callout red = critical; swap border color for other severities.

---

## 7. cover / backcover

Cover: full-bleed dark, centered type hierarchy. Backcover: minimal colophon with quote.

### Cover HTML

```html
<div class="page page--cover">
  <div class="cover-wrap">
    <div class="cover-bg"><div class="cover-grain"></div></div>
    <div class="cover-content">
      <span class="cover-vol">{{ cover.vol_label }}</span>
      <div class="cover-rule"></div>
      <div class="cover-titles">
        <span class="cover-title-zh">{{ cover.title_zh }}</span>
        <span class="cover-title-en">{{ cover.title_en }}</span>
      </div>
      <span class="cover-route">{{ cover.route }}</span>
      <span class="cover-date">{{ cover.date }}</span>
    </div>
  </div>
</div>
```

### Backcover HTML

```html
<div class="page page--cover backcover-page">
  <div class="backcover-page__bg"><div class="backcover-page__grain"></div></div>
  <div class="backcover-page__content">
    <div class="backcover-page__quote">
      <p class="backcover-page__quote-zh">{{ backcover.quote_zh }}</p>
      <p class="backcover-page__quote-en">{{ backcover.quote_en }}</p>
    </div>
    <div class="backcover-page__meta">
      <span class="backcover-page__date">{{ backcover.date }}</span>
      <span class="backcover-page__edition">{{ backcover.edition }}</span>
    </div>
  </div>
</div>
```

### CSS

```css
.cover-wrap { width: 210mm; height: 297mm; background: var(--color-ink); position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; color: #fff; }
.cover-bg, .backcover-page__bg { position: absolute; inset: 0; pointer-events: none; }
.cover-grain, .backcover-page__grain { position: absolute; inset: 0; opacity: 0.02; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); background-size: 128px; }
.cover-content { position: relative; z-index: 10; text-align: center; display: flex; flex-direction: column; align-items: center; padding: 0 24mm; }
.cover-vol { font: 500 7pt/1 var(--font-label); letter-spacing: 0.35em; text-transform: uppercase; color: rgba(255,255,255,0.4); margin-bottom: 12pt; }
.cover-rule { width: 36pt; height: 0.8pt; background: rgba(196,154,32,0.6); margin: 16pt 0; }
.cover-titles { margin-bottom: 28pt; }
.cover-title-zh { font: 700 60pt/1.05 var(--font-serif-zh); letter-spacing: 0.12em; color: #F2E8D4; display: block; }
.cover-title-en { font: italic 15pt/1.3 var(--font-serif-en); letter-spacing: 0.08em; color: rgba(196,154,32,0.85); display: block; margin-top: 10pt; }
.cover-route { font: 10pt/1.5 var(--font-serif-zh); letter-spacing: 0.12em; color: rgba(255,255,255,0.65); margin-bottom: 10pt; }
.cover-date { font: 500 8pt/1 var(--font-label); letter-spacing: 0.2em; color: rgba(255,255,255,0.35); }
.backcover-page { background: var(--color-ink); color: white; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 40mm; position: relative; overflow: hidden; }
.backcover-page__content { position: relative; z-index: 2; }
.backcover-page__quote { margin-bottom: 32pt; }
.backcover-page__quote-zh { font: 300 18pt/1.7 var(--font-serif-zh); letter-spacing: 0.08em; color: rgba(255,255,255,0.85); }
.backcover-page__quote-en { font: italic 11pt/1.5 var(--font-serif-en); color: rgba(255,255,255,0.45); margin-top: 8pt; }
.backcover-page__meta { line-height: 2.5; }
.backcover-page__date, .backcover-page__edition { font: 500 7pt/1 var(--font-label); letter-spacing: 0.15em; color: rgba(255,255,255,0.35); text-transform: uppercase; display: block; }
```

**Notes**: Cover title zh max 4-5 chars at 60pt. Title en max 25 chars. Grain is inline SVG data URI. Backcover quote 15-25 chars zh. Both use `page: cover` in Pagedjs to suppress folios.
