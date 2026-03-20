# SVG Decorative Elements Library

Inline SVG elements organized by art style. All use CSS custom properties for theming.
Every element: `viewBox`-based (scalable), under 1KB, copy-paste ready.

## Table of Contents

- [Egyptian](#egyptian)
- [Gothic](#gothic)
- [Islamic](#islamic)
- [Renaissance](#renaissance)
- [Art Nouveau](#art-nouveau)
- [Art Deco](#art-deco)
- [Ukiyo-e](#ukiyo-e)
- [Ink Wash](#ink-wash)

---

## Egyptian

### Winged Sun Disk

```html
<svg viewBox="0 0 200 60" width="200" height="60">
  <g fill="var(--deco-fill, #c9a84c)" stroke="var(--deco-stroke, #8b6914)" stroke-width="0.8">
    <circle cx="100" cy="30" r="12"/>
    <path d="M88,30 Q70,15 30,18 Q50,25 60,28 Q50,30 30,35 Q70,38 88,30Z" opacity="0.85"/>
    <path d="M112,30 Q130,15 170,18 Q150,25 140,28 Q150,30 170,35 Q130,38 112,30Z" opacity="0.85"/>
    <path d="M88,30 Q82,20 85,12 Q87,18 88,25" fill="none" stroke-width="1.5"/>
    <path d="M112,30 Q118,20 115,12 Q113,18 112,25" fill="none" stroke-width="1.5"/>
  </g>
</svg>
```

### Cartouche Frame

```html
<svg viewBox="0 0 120 50" width="120" height="50">
  <rect x="15" y="5" width="90" height="40" rx="20" ry="20"
        fill="none" stroke="var(--deco-stroke, #c9a84c)" stroke-width="2"/>
  <line x1="15" y1="45" x2="15" y2="5" stroke="var(--deco-stroke, #c9a84c)" stroke-width="3"/>
  <line x1="10" y1="48" x2="20" y2="48" stroke="var(--deco-stroke, #c9a84c)" stroke-width="2"/>
</svg>
```

### Lotus Capital

```html
<svg viewBox="0 0 80 100" width="48" height="60">
  <g fill="var(--deco-fill, #c9a84c)" stroke="var(--deco-stroke, #8b6914)" stroke-width="0.6">
    <path d="M40,10 Q30,25 15,40 Q30,35 40,45 Q50,35 65,40 Q50,25 40,10Z"/>
    <path d="M40,45 Q35,55 20,60 Q35,58 40,70 Q45,58 60,60 Q45,55 40,45Z" opacity="0.7"/>
    <line x1="40" y1="70" x2="40" y2="95" stroke-width="2"/>
  </g>
</svg>
```

---

## Gothic

### Pointed Arch

```html
<svg viewBox="0 0 100 140" width="80" height="112">
  <path d="M10,130 V60 Q10,20 50,5 Q90,20 90,60 V130"
        fill="none" stroke="var(--deco-stroke, #4a4a4a)" stroke-width="2"/>
  <path d="M20,130 V65 Q20,30 50,15 Q80,30 80,65 V130"
        fill="none" stroke="var(--deco-stroke, #4a4a4a)" stroke-width="1" opacity="0.5"/>
  <circle cx="50" cy="12" r="4" fill="var(--deco-fill, #4a4a4a)" opacity="0.3"/>
</svg>
```

### Rose Window

```html
<svg viewBox="0 0 100 100" width="80" height="80">
  <g fill="none" stroke="var(--deco-stroke, #4a4a4a)" stroke-width="0.8" transform="translate(50,50)">
    <circle r="42"/><circle r="35"/><circle r="15"/>
    <g id="petal"><ellipse cx="0" cy="-25" rx="8" ry="12"/></g>
    <use href="#petal" transform="rotate(45)"/>
    <use href="#petal" transform="rotate(90)"/>
    <use href="#petal" transform="rotate(135)"/>
    <use href="#petal" transform="rotate(180)"/>
    <use href="#petal" transform="rotate(225)"/>
    <use href="#petal" transform="rotate(270)"/>
    <use href="#petal" transform="rotate(315)"/>
  </g>
</svg>
```

### Trefoil

```html
<svg viewBox="0 0 60 60" width="40" height="40">
  <g fill="none" stroke="var(--deco-stroke, #4a4a4a)" stroke-width="1.2" transform="translate(30,33)">
    <circle cy="-16" r="11"/>
    <circle cx="-14" cy="8" r="11"/>
    <circle cx="14" cy="8" r="11"/>
  </g>
</svg>
```

---

## Islamic

### 8-Point Star

```html
<svg viewBox="0 0 100 100" width="100" height="100">
  <g fill="none" stroke="var(--deco-stroke, #c9a84c)" stroke-width="0.8">
    <polygon points="50,5 61,29 87,20 71,39 95,50 71,61 87,80 61,71 50,95 39,71 13,80 29,61 5,50 29,39 13,20 39,29"/>
    <polygon points="50,20 58,38 76,33 65,45 80,50 65,55 76,67 58,62 50,80 42,62 24,67 35,55 20,50 35,45 24,33 42,38" opacity="0.4"/>
  </g>
</svg>
```

### 8-Point Star Tessellation (Pattern)

```html
<svg width="0" height="0">
  <defs>
    <pattern id="islamic-star" width="60" height="60" patternUnits="userSpaceOnUse">
      <rect width="60" height="60" fill="var(--pat-bg, #1a1a2e)"/>
      <path d="M30 5L38.66 15H51.96L45 25L51.96 35H38.66L30 45L21.34 35H8.04L15 25L8.04 15H21.34Z"
            fill="none" stroke="var(--pat-stroke, #c9a84c)" stroke-width="1"/>
      <circle cx="30" cy="25" r="3" fill="var(--pat-stroke, #c9a84c)" opacity="0.3"/>
    </pattern>
  </defs>
</svg>
```

### Arabesque Vine

```html
<svg viewBox="0 0 200 40" width="200" height="40">
  <g fill="none" stroke="var(--deco-stroke, #2d6a4f)" stroke-width="1">
    <path d="M0,20 Q25,5 50,20 T100,20 T150,20 T200,20"/>
    <path d="M25,12 Q30,5 35,10" stroke-width="0.6"/>
    <path d="M75,28 Q80,35 85,30" stroke-width="0.6"/>
    <path d="M125,12 Q130,5 135,10" stroke-width="0.6"/>
    <path d="M175,28 Q180,35 185,30" stroke-width="0.6"/>
    <circle cx="50" cy="20" r="2" fill="var(--deco-fill, #2d6a4f)" opacity="0.3"/>
    <circle cx="100" cy="20" r="2" fill="var(--deco-fill, #2d6a4f)" opacity="0.3"/>
    <circle cx="150" cy="20" r="2" fill="var(--deco-fill, #2d6a4f)" opacity="0.3"/>
  </g>
</svg>
```

### Muqarnas (Shadow Cascade)

CSS-only approximation of muqarnas niche layering:

```css
.muqarnas-header {
  box-shadow:
    0 4px 0 -2px #B8862B,
    0 8px 0 -4px rgba(184,134,43,0.7),
    0 12px 0 -6px rgba(184,134,43,0.4),
    0 16px 0 -8px rgba(184,134,43,0.2);
}
```

---

## Renaissance

### Scroll Cartouche

```html
<svg viewBox="0 0 200 80" width="200" height="80">
  <g fill="none" stroke="var(--deco-stroke, #8b6914)" stroke-width="1.2">
    <rect x="30" y="10" width="140" height="60" rx="5"/>
    <path d="M30,15 Q10,15 10,30 Q10,45 25,40"/>
    <path d="M30,65 Q10,65 10,50 Q10,35 25,40"/>
    <circle cx="12" cy="30" r="4" opacity="0.3"/>
    <path d="M170,15 Q190,15 190,30 Q190,45 175,40"/>
    <path d="M170,65 Q190,65 190,50 Q190,35 175,40"/>
    <circle cx="188" cy="30" r="4" opacity="0.3"/>
  </g>
</svg>
```

### Acanthus Leaf

```html
<svg viewBox="0 0 60 100" width="36" height="60">
  <g fill="var(--deco-fill, #4a7c59)" stroke="var(--deco-stroke, #2d5a37)" stroke-width="0.6">
    <path d="M30,95 Q28,70 20,55 Q10,50 5,35 Q15,40 25,38 Q15,25 12,10 Q22,20 30,18 Q38,20 48,10 Q45,25 35,38 Q45,40 55,35 Q50,50 40,55 Q32,70 30,95Z"/>
    <line x1="30" y1="95" x2="30" y2="15" stroke-width="0.8" fill="none"/>
    <path d="M30,75 Q22,65 18,55" fill="none" stroke-width="0.5"/>
    <path d="M30,75 Q38,65 42,55" fill="none" stroke-width="0.5"/>
    <path d="M30,50 Q22,40 15,35" fill="none" stroke-width="0.5"/>
    <path d="M30,50 Q38,40 45,35" fill="none" stroke-width="0.5"/>
  </g>
</svg>
```

---

## Art Nouveau

### Whiplash Vine Border

```html
<svg viewBox="0 0 300 50" width="300" height="50">
  <g fill="none" stroke="var(--deco-stroke, #5e4b3b)" stroke-width="1.2" stroke-linecap="round">
    <path d="M0,25 C30,10 60,40 100,20 S160,40 200,25 S260,10 300,25"/>
    <path d="M50,18 Q55,8 65,12" stroke-width="0.7"/>
    <path d="M130,35 Q140,45 150,38" stroke-width="0.7"/>
    <path d="M230,18 Q240,8 250,15" stroke-width="0.7"/>
    <ellipse cx="100" cy="18" rx="4" ry="6" fill="var(--deco-fill, #c4856e)" opacity="0.5" transform="rotate(-15,100,18)"/>
    <ellipse cx="200" cy="27" rx="4" ry="6" fill="var(--deco-fill, #c4856e)" opacity="0.5" transform="rotate(10,200,27)"/>
  </g>
</svg>
```

### Iris Flower

```html
<svg viewBox="0 0 60 80" width="42" height="56">
  <g fill="var(--deco-fill, #7b68ae)" stroke="var(--deco-stroke, #5a4a8a)" stroke-width="0.6">
    <path d="M30,10 Q20,20 18,35 Q25,30 30,25 Q35,30 42,35 Q40,20 30,10Z" opacity="0.8"/>
    <path d="M18,35 Q5,40 8,50 Q15,45 22,40Z" opacity="0.6"/>
    <path d="M42,35 Q55,40 52,50 Q45,45 38,40Z" opacity="0.6"/>
    <path d="M22,40 Q18,55 25,65 Q28,55 30,45Z" opacity="0.5"/>
    <path d="M38,40 Q42,55 35,65 Q32,55 30,45Z" opacity="0.5"/>
    <line x1="30" y1="50" x2="30" y2="78" stroke-width="1" stroke="var(--deco-stroke, #3a6b35)"/>
    <path d="M30,60 Q22,55 18,60" fill="none" stroke="var(--deco-stroke, #3a6b35)" stroke-width="0.6"/>
  </g>
</svg>
```

### Mucha Halo / Nimbus

CSS-only approximation:

```css
.nouveau-halo::before {
  content: ''; position: absolute;
  top: 50%; left: 50%; transform: translate(-50%, -50%);
  width: 120%; aspect-ratio: 1; border-radius: 50%;
  border: 2px solid #C89640;
  box-shadow: 0 0 0 6px rgba(200,150,64,0.1), 0 0 0 12px rgba(200,150,64,0.05);
  z-index: -1;
}
```

---

## Art Deco

### Sunburst Fan

```html
<svg viewBox="0 0 120 70" width="120" height="70">
  <g fill="none" stroke="var(--deco-stroke, #c9a84c)" stroke-width="0.8" transform="translate(60,65)">
    <line x1="0" y1="0" x2="-50" y2="-55"/>
    <line x1="0" y1="0" x2="-38" y2="-58"/>
    <line x1="0" y1="0" x2="-24" y2="-60"/>
    <line x1="0" y1="0" x2="-10" y2="-62"/>
    <line x1="0" y1="0" x2="0" y2="-63"/>
    <line x1="0" y1="0" x2="10" y2="-62"/>
    <line x1="0" y1="0" x2="24" y2="-60"/>
    <line x1="0" y1="0" x2="38" y2="-58"/>
    <line x1="0" y1="0" x2="50" y2="-55"/>
    <path d="M-35,-38 A45,45 0 0,1 35,-38" stroke-width="1"/>
    <path d="M-25,-27 A32,32 0 0,1 25,-27" stroke-width="0.6"/>
    <line x1="-55" y1="0" x2="55" y2="0" stroke-width="1.5"/>
  </g>
</svg>
```

### Stepped Chevron

```html
<svg viewBox="0 0 200 40" width="200" height="40">
  <g fill="none" stroke="var(--deco-stroke, #c9a84c)" stroke-width="1">
    <path d="M0,35 L20,35 L20,28 L40,28 L40,21 L60,21 L60,14 L80,14 L80,7 L100,7
             L120,7 L120,14 L140,14 L140,21 L160,21 L160,28 L180,28 L180,35 L200,35"/>
    <path d="M30,35 L40,35 L40,28 L55,28 L55,21 L70,21 L70,14 L85,14 L85,10 L100,10
             L115,10 L115,14 L130,14 L130,21 L145,21 L145,28 L160,28 L160,35 L170,35" opacity="0.4"/>
  </g>
</svg>
```

### Ziggurat / Setback Silhouette

```css
.deco-setback {
  clip-path: polygon(
    0% 100%, 0% 40%, 10% 40%, 10% 25%, 25% 25%,
    25% 12%, 40% 12%, 40% 0%, 60% 0%, 60% 12%,
    75% 12%, 75% 25%, 90% 25%, 90% 40%, 100% 40%, 100% 100%
  );
}
```

---

## Ukiyo-e

### Seigaiha Wave

```html
<svg viewBox="0 0 200 60" width="200" height="60">
  <defs>
    <g id="wave-unit" fill="none" stroke="var(--deco-stroke, #2563eb)" stroke-width="0.6">
      <path d="M0,0 A14,14 0 0,1 28,0"/>
      <path d="M2,0 A12,12 0 0,1 26,0" opacity="0.6"/>
      <path d="M4,0 A10,10 0 0,1 24,0" opacity="0.3"/>
    </g>
  </defs>
  <g transform="translate(0,30)">
    <use href="#wave-unit" x="0"/><use href="#wave-unit" x="28"/><use href="#wave-unit" x="56"/>
    <use href="#wave-unit" x="84"/><use href="#wave-unit" x="112"/><use href="#wave-unit" x="140"/>
    <use href="#wave-unit" x="168"/>
  </g>
  <g transform="translate(14,44)">
    <use href="#wave-unit" x="0"/><use href="#wave-unit" x="28"/><use href="#wave-unit" x="56"/>
    <use href="#wave-unit" x="84"/><use href="#wave-unit" x="112"/><use href="#wave-unit" x="140"/>
  </g>
</svg>
```

### Cloud Band (Suyehiro)

```html
<svg viewBox="0 0 200 40" width="200" height="40">
  <path d="M0,30 Q15,15 35,20 Q50,10 70,18 Q85,5 105,15 Q120,8 140,18 Q155,12 175,20 Q190,15 200,25"
        fill="none" stroke="var(--deco-stroke, #666)" stroke-width="1" opacity="0.6"/>
  <path d="M0,35 Q20,20 40,25 Q55,15 75,22 Q90,10 110,20 Q125,12 145,22 Q160,16 180,24 Q195,18 200,30"
        fill="none" stroke="var(--deco-stroke, #666)" stroke-width="0.6" opacity="0.3"/>
</svg>
```

### Cartouche Frame (Ukiyo-e Title Box)

```html
<svg viewBox="0 0 80 120" width="60" height="90">
  <rect x="5" y="5" width="70" height="110" rx="4"
        fill="var(--pat-bg, #f5f0e8)" stroke="var(--deco-stroke, #333)" stroke-width="1.5"/>
  <rect x="9" y="9" width="62" height="102" rx="2"
        fill="none" stroke="var(--deco-stroke, #333)" stroke-width="0.5"/>
</svg>
```

---

## Ink Wash

### Seal Stamp (Hanko / Zhuyin)

```html
<svg viewBox="0 0 50 50" width="36" height="36">
  <defs>
    <filter id="seal-worn" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="4" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="2"/>
    </filter>
  </defs>
  <g filter="url(#seal-worn)">
    <rect x="3" y="3" width="44" height="44" rx="3"
          fill="var(--seal-bg, #c23b22)"/>
    <text x="25" y="35" text-anchor="middle" fill="var(--seal-text, #f5f0e8)"
          font-size="26" font-family="serif" font-weight="900">游</text>
  </g>
</svg>
```

Replace the character for different seals. The displacement filter creates worn-ink authenticity.

### Bamboo Branch

```html
<svg viewBox="0 0 80 120" width="56" height="84">
  <g fill="none" stroke="var(--deco-stroke, #2d2d2d)" stroke-linecap="round">
    <line x1="40" y1="115" x2="38" y2="10" stroke-width="2.5"/>
    <line x1="35" y1="30" x2="43" y2="30" stroke-width="3"/>
    <line x1="35" y1="60" x2="43" y2="60" stroke-width="3"/>
    <line x1="36" y1="85" x2="42" y2="85" stroke-width="3"/>
    <path d="M38,28 Q25,15 15,18" stroke-width="1.5"/>
    <path d="M38,25 Q20,10 10,15" stroke-width="1"/>
    <path d="M39,58 Q55,45 65,50" stroke-width="1.5"/>
    <path d="M39,55 Q58,40 68,42" stroke-width="1"/>
    <path d="M38,83 Q22,75 15,78" stroke-width="1.2"/>
  </g>
</svg>
```

### Ink Gradient (Wash Background)

CSS-only sumi-e wash effect:

```css
.ink-wash {
  background: linear-gradient(
    180deg,
    rgba(30,30,30,0) 0%,
    rgba(30,30,30,0.02) 30%,
    rgba(30,30,30,0.08) 60%,
    rgba(30,30,30,0.20) 85%,
    rgba(30,30,30,0.35) 100%
  );
}
```

---

## Theming

All elements respond to CSS custom properties:

```css
:root {
  --deco-fill: #c9a84c;
  --deco-stroke: #8b6914;
  --pat-bg: #1a1a2e;
  --pat-stroke: #c9a84c;
  --seal-bg: #c23b22;
  --seal-text: #f5f0e8;
}
.dark-theme {
  --deco-fill: #f0d68a;
  --deco-stroke: #c9a84c;
  --pat-bg: #0a0a14;
}
```
