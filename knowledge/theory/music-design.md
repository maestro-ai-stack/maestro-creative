# Music-Design Synesthesia

How musical concepts map to visual design — rhythm, harmony, dynamics, and texture as design tools.

## Rhythm → Layout

Musical time signatures create spatial rhythm patterns:

| Time Signature | Feel | Layout Equivalent |
|---------------|------|-------------------|
| **4/4** (common time) | Steady, reliable | Regular grid, 4-column, even spacing |
| **3/4** (waltz) | Elegant, flowing | 3-column, asymmetric emphasis on beat 1 |
| **6/8** (compound) | Rolling, organic | Grouped pairs, card clusters of 2-3 |
| **5/4** (odd meter) | Unsettling, progressive | Asymmetric layout (3+2 column split) |
| **7/8** (complex) | Restless, avant-garde | Irregular grid, intentional imbalance |
| **Free time** | Organic, unpredictable | Masonry layout, scattered positioning |

### Rhythmic Patterns in Spacing
```css
/* 4/4 steady rhythm — equal sections */
.rhythm-44 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-md);
}

/* 3/4 waltz rhythm — emphasis on first beat */
.rhythm-34 {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: var(--space-md);
}

/* 5/4 progressive — asymmetric tension */
.rhythm-54 {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: var(--space-lg);
}

/* Syncopation — unexpected emphasis (accent off-grid) */
.syncopated {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  & > :nth-child(2) { grid-column: span 2; } /* unexpected wide element */
}
```

## Tempo → Animation

BPM (beats per minute) maps to animation duration:

| Tempo | BPM | Frame Duration (30fps) | Feel | Use For |
|-------|-----|----------------------|------|---------|
| **Grave** | 20–40 | 45–90 frames | Solemn, monumental | Epic reveal, dramatic entrance |
| **Largo** | 40–60 | 30–45 frames | Slow, contemplative | Page transitions, fade-in |
| **Adagio** | 60–80 | 22–30 frames | Relaxed, graceful | Scroll animations, gallery |
| **Andante** | 80–100 | 18–22 frames | Walking pace | Standard UI transitions |
| **Moderato** | 100–120 | 15–18 frames | Medium energy | Navigation, state changes |
| **Allegro** | 120–156 | 12–15 frames | Fast, bright | Micro-interactions, hover |
| **Presto** | 156–200 | 9–12 frames | Very fast, urgent | Loading spinners, quick feedback |

### Conversion Formula
```
duration_ms = (60 / BPM) * 1000
duration_frames = (60 / BPM) * fps

/* At 120 BPM (Allegro): */
duration = 60/120 * 1000 = 500ms  /* one beat */
half_beat = 250ms                  /* common micro-interaction */
```

### Musical Phrasing in Animation
- **4-bar phrase** (most pop music): group animations in sets of 4 beats
- **Stagger delay**: 1/16 note = BPM-relative stagger → `60 / BPM / 4 * 1000` ms
- At 120 BPM: stagger = 125ms per element (1/16 note)
- At 80 BPM: stagger = 187ms per element (slower, more contemplative)

```css
/* Musical stagger at 120 BPM (125ms per 1/16 note) */
.stagger > :nth-child(1) { animation-delay: 0ms; }
.stagger > :nth-child(2) { animation-delay: 125ms; }
.stagger > :nth-child(3) { animation-delay: 250ms; }
.stagger > :nth-child(4) { animation-delay: 375ms; }

/* Musical stagger at 80 BPM (Adagio, 187ms) */
.stagger--adagio > :nth-child(1) { animation-delay: 0ms; }
.stagger--adagio > :nth-child(2) { animation-delay: 187ms; }
.stagger--adagio > :nth-child(3) { animation-delay: 374ms; }
.stagger--adagio > :nth-child(4) { animation-delay: 561ms; }
```

## Harmony → Color

Musical intervals map to color relationships on the color wheel:

| Musical Interval | Ratio | Color Equivalent | Feeling |
|-----------------|-------|-----------------|---------|
| **Unison** (1:1) | Same | Monochrome | Unity, simplicity |
| **Octave** (2:1) | Same hue, different value | Tint/shade of same color | Depth |
| **Perfect Fifth** (3:2) | 180° complement | Complementary colors | Strong resolution, contrast |
| **Perfect Fourth** (4:3) | 120° | Triadic split | Balanced tension |
| **Major Third** (5:4) | 90° | Tetradic corner | Bright, optimistic |
| **Minor Third** (6:5) | 72° | Analogous+ | Warm, close harmony |
| **Minor Second** (16:15) | 15–30° | Near-clash | Tension, dissonance |
| **Tritone** (45:32) | 150° | Split-complement | Restless, ambiguous |

### Chord → Palette
- **Major chord (1-3-5)**: Bright, resolved → Primary + 90° + 210° = warm, confident palette
- **Minor chord (1-♭3-5)**: Melancholic, introspective → Primary + 72° + 210° = muted, emotional
- **Dominant 7th (1-3-5-♭7)**: Tension seeking resolution → 4-color palette with one "pull" color
- **Diminished (1-♭3-♭5)**: Unsettling → Equally-spaced muted hues (no anchor)
- **Augmented (1-3-#5)**: Dreamlike, floating → Wide triadic with raised saturation

## Dynamics → Visual Weight

| Dynamic | Meaning | Visual Translation |
|---------|---------|-------------------|
| **ppp** (pianississimo) | As soft as possible | Whisper-thin type (200 weight), near-white, max whitespace |
| **pp** (pianissimo) | Very soft | Light type (300), pastel accents, generous margins |
| **p** (piano) | Soft | Regular weight (400), low saturation |
| **mp** (mezzo-piano) | Moderately soft | Medium weight, mid saturation, standard spacing |
| **mf** (mezzo-forte) | Moderately loud | Semi-bold (600), increased saturation |
| **f** (forte) | Loud | Bold (700), full saturation, tighter spacing |
| **ff** (fortissimo) | Very loud | Extra-bold (800), oversized elements, minimal whitespace |
| **fff** (fortississimo) | Maximum | Black (900), full-bleed images, scale contrast 5×+ |

### Crescendo / Diminuendo in Scroll
```css
/* Crescendo: elements grow bolder as you scroll down */
.section:nth-child(1) { --weight: 300; --size: 0.875rem; --chroma: 0.05; }
.section:nth-child(2) { --weight: 400; --size: 1rem;     --chroma: 0.10; }
.section:nth-child(3) { --weight: 600; --size: 1.25rem;  --chroma: 0.18; }
.section:nth-child(4) { --weight: 800; --size: 1.75rem;  --chroma: 0.28; }
```

## Counterpoint → Visual Layers

Musical counterpoint = independent but harmonious voices. Visual equivalent:

| Voice | Musical Role | Visual Layer |
|-------|-------------|-------------|
| **Bass** | Foundation, grounding | Background (color, texture, gradient) |
| **Tenor** | Harmonic support | Supporting elements (cards, containers) |
| **Alto** | Inner voice, texture | Secondary content, metadata, captions |
| **Soprano** | Melody, focal point | Headlines, hero images, CTAs |

### Independence with Cohesion
- Each layer should work independently (remove one, the rest still makes sense)
- Layers interact through transparency, overlap, and z-depth
- Like counterpoint: when soprano moves up, bass often moves down (visual: when hero scales up, surrounding text shrinks)

## Timbre → Visual Texture

| Instrument Family | Sonic Quality | Visual Equivalent |
|------------------|--------------|-------------------|
| **Strings** | Smooth, sustained, warm | Gradients, flowing curves, soft shadows |
| **Brass** | Bold, bright, cutting | Sharp edges, saturated colors, high contrast |
| **Woodwinds** | Organic, breathy, nuanced | Organic shapes, SVG curves, earthy tones |
| **Percussion** | Sharp, rhythmic, punctual | Grid patterns, staccato spacing, dot/dash motifs |
| **Piano** | Clear, articulate, wide range | Clean typography, full-range value scale |
| **Synth** | Electronic, precise, otherworldly | Geometric shapes, neon/unusual colors, grid precision |
| **Choir** | Ethereal, layered, expansive | Layered transparency, full-width sections, gradient overlays |

## Cadence → Section Endings

| Musical Cadence | Resolution | Visual Section Ending |
|----------------|-----------|----------------------|
| **Perfect (V→I)** | Strong resolution | Clear CTA, definitive divider, full stop |
| **Plagal (IV→I)** | Gentle close ("Amen") | Soft fade, gradient to next section |
| **Half (→V)** | Incomplete, prompts continuation | "Learn more" link, downward arrow |
| **Deceptive (V→vi)** | Unexpected turn | Twist in content, color change, perspective shift |
| **Interrupted** | Cut off mid-phrase | Scroll-triggered reveal, cliffhanger layout |

## Key Figures

### John Whitney (1917–1995)
- Father of computer animation. "Digital Harmony" (1980)
- Mapped musical harmony ratios to visual motion: oscillating shapes at harmonic frequency ratios create visual "chords"
- Slit-scan technique (used in 2001: A Space Odyssey) = visual time-stretching

### Brian Eno (b. 1948)
- Ambient music = "as ignorable as it is interesting"
- **Design parallel**: Background textures and subtle animations should function the same way — enhance without demanding attention
- Generative music systems → generative visual systems (parameter-driven, seeded randomness)

### Ryoji Ikeda (b. 1966)
- Data as aesthetic material — raw binary, spectral frequencies
- Extreme minimalism: black/white/noise
- **Design parallel**: When data itself is beautiful, minimal decoration lets it speak
