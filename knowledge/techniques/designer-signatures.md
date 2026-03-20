# Designer Visual Signatures -- CSS Reference

Abbreviated signatures of key designers/artists. Each entry: visual DNA, palette, key CSS.
For full implementation details, see source doc: `designer_visual_signatures_css.md`.

## Table of Contents

- [Saul Bass](#saul-bass)
- [Massimo Vignelli](#massimo-vignelli)
- [David Carson](#david-carson)
- [Neville Brody](#neville-brody)
- [Paula Scher](#paula-scher)
- [Alexey Brodovitch](#alexey-brodovitch)
- [Herb Lubalin](#herb-lubalin)
- [Alphonse Mucha](#alphonse-mucha)
- [El Lissitzky](#el-lissitzky)
- [Kandinsky](#kandinsky)
- [Hokusai](#hokusai)
- [Gustav Klimt](#gustav-klimt)
- [Yayoi Kusama](#yayoi-kusama)

---

## Saul Bass

**DNA**: Geometric cutouts, 2-3 flat colors, kinetic offset (mid-motion freeze-frame).

**Palette**: `#E85D26` `#1A1A1A` `#F5F0E8` `#C41E3A` `#D4A843`

```css
.bass-cutout {
  background: #E85D26;
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}
.bass-title {
  font-family: 'DM Sans', sans-serif;
  font-weight: 700;
  font-size: clamp(3rem, 8vw, 7rem);
  transform: rotate(-8deg) translateX(-5%);
  letter-spacing: -0.03em;
  line-height: 0.9;
}
```

**Aliveness**: Asymmetry and imbalance. Compositions are never centered -- something is falling or spinning. Static = dead.

---

## Massimo Vignelli

**DNA**: Helvetica only, visible mathematical grid, primary color blocks as wayfinding.

**Palette**: `#E42313` `#0054A6` `#1C1C1C` `#FFFFFF` `#808080`

```css
.vignelli-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 20px;
  padding: 40px;
}
.vignelli-system {
  font-family: 'Helvetica Neue', Helvetica, sans-serif;
}
.vignelli-system h1 {
  font-weight: 700; text-transform: uppercase; letter-spacing: -0.02em;
}
.vignelli-system h2 {
  font-weight: 300; letter-spacing: 0.15em; text-transform: uppercase;
}
```

**Aliveness**: Perfection of alignment. Every element locks to the grid. Break it once and the system collapses.

---

## David Carson

**DNA**: Anti-grid, text collision, overlapping layers, chaos with hidden visual rhythm.

**Palette**: `#0A0A0A` `#E8E8E8` `#C81E1E` `#3A6B8C` `#D4C5A0`

```css
.carson-layout {
  position: relative; min-height: 100vh; overflow: hidden; background: #0A0A0A;
}
.carson-layout > * { position: absolute; }
.carson-layout .headline {
  top: 12%; left: -3%;
  font-size: 8vw; transform: rotate(-6deg); color: #E8E8E8;
}
/* Misregistered CMYK text */
.carson-misregistered { position: relative; color: transparent; }
.carson-misregistered::before {
  content: attr(data-text); position: absolute; color: cyan;
  transform: translate(-2px, 1px); mix-blend-mode: multiply;
}
.carson-misregistered::after {
  content: attr(data-text); position: absolute; color: magenta;
  transform: translate(1px, -1px); mix-blend-mode: multiply;
}
```

**Aliveness**: Controlled chaos. The randomness is deliberate -- your eye moves through the page by a path Carson chose.

---

## Neville Brody

**DNA**: Custom geometric letterforms, black + one signal color, structural left-heavy asymmetry.

**Palette**: `#111111` `#F2F2F2` `#FF2D00` (signal color rotates per section)

```css
.brody-title-bar { display: flex; align-items: flex-start; gap: 16px; }
.brody-title-bar::before {
  content: ''; width: 6px; min-height: 60px;
  background: #FF2D00; flex-shrink: 0;
}
.brody-spread {
  display: grid; grid-template-columns: 2fr 3fr; min-height: 100vh;
}
```

**Aliveness**: The custom letterform. Typography as unique artifact, not commodity.

---

## Paula Scher

**DNA**: Type IS the image (words at architectural scale), saturated clashing colors, dense horror vacui.

**Palette**: `#E4002B` `#00A86B` `#FF6B00` `#003DA5` `#FF69B4`

```css
.scher-type-wall {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(5rem, 15vw, 12rem);
  text-transform: uppercase;
  line-height: 0.85;
  letter-spacing: -0.02em;
}
.scher-color-clash {
  background: #FF6B00; color: #00A86B; /* intentional discord */
}
```

**Aliveness**: Fearless scale contrast. 200pt next to 8pt. The page becomes topographic.

---

## Alexey Brodovitch

**DNA**: Radical cropping (30% of subject), dramatic white space (60-70%), rhythmic page sequencing.

**Palette**: `#FFFFFF` `#1A1A1A` `#C8B8A4` `#8B7355` `#E8E0D4`

```css
.brodovitch-crop img {
  width: 180%; height: 180%; object-fit: cover;
  object-position: 70% 20%; transform: translate(10%, -15%);
}
.brodovitch-spread {
  display: grid; grid-template-columns: 1fr 1fr;
  padding: 15vh 10vw;
}
.brodovitch-spread .image-side img {
  max-width: 50%; max-height: 50vh; object-fit: contain;
}
```

**Aliveness**: Negative space as tension. The small image in vast white is not resting -- it is suspended.

---

## Herb Lubalin

**DNA**: Extreme negative letter-spacing (letters touch/interlock), type as image, centered classical composition.

**Palette**: `#1A1A1A` `#FFFFFF` `#D4343F` `#2C5F7C` `#E8DCC8`

```css
.lubalin-tight {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 700;
  font-size: clamp(3rem, 10vw, 8rem);
  letter-spacing: -0.08em;
  line-height: 0.85;
  text-transform: uppercase;
}
```

**Aliveness**: The visual pun. Every word hides a picture, every letterform contains a second meaning.

---

## Alphonse Mucha

**DNA**: Central figure + circular halo/nimbus, warm brown outlines (NOT black), botanical frame, opalescent muted palette.

**Palette**: `#8FA682` `#C4868B` `#C89640` `#9B8DB7` `#F5ECD7` `#4A3728`

```css
.mucha-halo::before {
  content: ''; position: absolute;
  top: 50%; left: 50%; transform: translate(-50%, -50%);
  width: 120%; aspect-ratio: 1; border-radius: 50%;
  border: 2px solid #C89640;
  box-shadow: 0 0 0 6px rgba(200,150,64,0.1), 0 0 0 12px rgba(200,150,64,0.05);
}
.mucha-panel {
  border: 2px solid #4A3728;
  border-radius: 8px 8px 40% 40% / 8px 8px 20% 20%;
  background: #F5ECD7;
}
```

**Aliveness**: The whiplash line dynamics -- slow tight start, accelerating arc, snap-back curl. Every curve derives from plant morphology.

---

## El Lissitzky

**DNA**: Diagonal axis, red-black-white only, constructivist dynamic tension, overlapping geometric planes.

**Palette**: `#CC2936` `#1A1A1A` `#F5F5F0`

```css
.lissitzky-composition {
  background: #F5F5F0; position: relative; overflow: hidden;
}
.lissitzky-diagonal {
  transform: rotate(-30deg); transform-origin: center;
  background: #CC2936;
}
.lissitzky-text {
  font-family: 'Futura', sans-serif; font-weight: 900;
  text-transform: lowercase; letter-spacing: 0.05em;
  transform: rotate(-15deg);
}
```

**Aliveness**: Dynamic diagonal energy. Nothing is horizontal or vertical -- everything tilts and thrusts.

---

## Kandinsky

**DNA**: Red = Square, Blue = Circle, Yellow = Triangle. Color-shape theory as systematic composition.

**Palette**: `#CC2936` `#264F8C` `#EDB230` `#1A1A1A` `#F5F5F0`

```css
.kandinsky-triangle { /* yellow */
  width: 0; height: 0;
  border-left: 50px solid transparent;
  border-right: 50px solid transparent;
  border-bottom: 86px solid #EDB230;
}
.kandinsky-circle { /* blue */
  width: 80px; height: 80px; border-radius: 50%; background: #264F8C;
}
.kandinsky-square { /* red */
  width: 80px; height: 80px; background: #CC2936;
}
```

**Aliveness**: The color-shape correspondence is not decorative -- it creates structural meaning.

---

## Hokusai

**DNA**: Extreme scale contrast (tiny figures vs massive wave), dynamic asymmetric composition, flat color without shadows.

**Palette**: `#1B3A5C` `#2B4570` `#C23B40` `#C4A556` `#E8DCC8` `#1A1815`

```css
.hokusai-wave {
  background: #1B3A5C;
  clip-path: polygon(
    0% 60%, 5% 50%, 15% 55%, 25% 35%, 35% 45%, 45% 25%,
    55% 40%, 65% 20%, 75% 35%, 85% 30%, 100% 40%, 100% 100%, 0% 100%
  );
}
/* Scale contrast: hero element vs tiny detail */
.hokusai-scale-hero { font-size: clamp(8rem, 25vw, 20rem); }
.hokusai-scale-detail { font-size: 0.7rem; letter-spacing: 0.1em; }
```

**Aliveness**: The dynamic composition where massive forms threaten to overwhelm tiny ones. Tension between power and vulnerability.

---

## Gustav Klimt

**DNA**: Gold leaf shimmer, ornamental patterns filling every surface, organic figure emerging from geometric field.

**Palette**: `#C5973E` `#E8C55A` `#8B6914` `#1A1A2E` `#F0E6D3`

```css
.klimt-gold {
  background: linear-gradient(135deg,
    #8B6914 0%, #C5973E 25%, #E8C55A 45%,
    #C5973E 55%, #8B6914 75%, #A07828 100%);
  animation: klimt-shimmer 6s ease-in-out infinite alternate;
}
@keyframes klimt-shimmer {
  from { background-position: 0% 0%; }
  to   { background-position: 100% 100%; }
}
.klimt-pattern {
  background-image:
    radial-gradient(circle 6px, #E8C55A 4px, transparent 5px),
    radial-gradient(circle 4px, #C5973E 3px, transparent 4px);
  background-size: 24px 24px;
  background-position: 0 0, 12px 12px;
}
```

**Aliveness**: The shimmer. Gold that catches light from different angles, creating a flickering quality. Ornamental patterns dense enough to dissolve the boundary between figure and ground.

---

## Yayoi Kusama

**DNA**: Obsessive dot repetition (philosophy, not decoration), infinity extension, saturated primary contrast.

**Palette**: `#E30B20` `#FFD700` `#FF69B4` `#0D0D0D` `#FFFFFF`

```css
.kusama-dots {
  background:
    radial-gradient(circle, #E30B20 8px, transparent 8px),
    radial-gradient(circle, #E30B20 8px, transparent 8px);
  background-size: 40px 40px;
  background-position: 0 0, 20px 20px;
  background-color: #FFD700;
}
```

**Aliveness**: The dots are about dissolution of boundaries. They cover everything until object and space become one.
