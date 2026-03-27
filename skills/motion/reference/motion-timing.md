# Motion Timing — Deep Reference

Progressive-load reference for motion design. Read when making timing, encoding, or animation decisions.

## Timing Charts by Template Type

### Intro (5-10s)
```
Frame:  0%   10%   20%   30%   50%   70%   80%   90%   100%
        |    |     |     |     |     |     |     |     |
Phase:  [-- build --------][--- reveal -------][- settle -]
        Background fades    Main content       Elements find
        in, grid/pattern    animates in,       final position,
        establishes         hero text lands    secondary settles

Easing: ease-in (build) → ease-out (reveal) → spring (settle)
```

### Outro (3-5s)
```
Frame:  0%   20%   40%   60%   80%   100%
        |    |     |     |     |     |
Phase:  [hold][---- exit --------][end]
        Last   Content fades/     Logo/brand
        frame  slides out,        mark holds,
        holds  reverse of intro   fade to black

Easing: linear (hold) → ease-in (exit) → ease-out (end card)
```

### Title Card (3-5s)
```
Frame:  0%   20%   40%   60%   80%   100%
        |    |     |     |     |     |
Phase:  [- enter --][--- hold -----][exit]
        Text slides  Full text      Text exits
        in or fades  visible,       or crossfades
        with style   subtle motion  to next scene

Easing: ease-out (enter) → linear (hold) → ease-in (exit)
```

### Social (15-30s)
```
Frame:  0%  5%   10%   50%   80%   90%   100%
        |   |    |     |     |     |     |
Phase:  [hook][------- content -----------][CTA]
        Bold    Main message,              Call to
        visual  can have multiple          action,
        grab    sub-scenes                 brand

Easing: sharp (hook) → ease-in-out (content transitions) → ease-out (CTA)
```

## Easing Functions — CSS Definitions

```css
/* Confident entrance */
--ease-out: cubic-bezier(0, 0, 0.2, 1);

/* Hesitant exit */
--ease-in: cubic-bezier(0.4, 0, 1, 1);

/* Smooth transition */
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);

/* Playful bounce */
--spring: cubic-bezier(0.34, 1.56, 0.64, 1);

/* Mechanical progress */
--linear: linear;

/* Urgent/technical */
--sharp: cubic-bezier(0.4, 0, 0.6, 1);

/* Calm ambient */
--gentle: cubic-bezier(0.25, 0.1, 0.25, 1);
```

## Disney Principles Applied to Motion Graphics

### Anticipation
Before a main action, add a small preparatory motion in the opposite direction.
- Text entrance: shift 5px in opposite direction, then slide in
- Scale reveal: shrink to 0.95, then scale to 1.0
- Duration: anticipation = 15-20% of main action duration

### Follow-Through
After stopping, elements slightly overshoot then settle back.
- Text lands: slides 3-5px past target, then eases back
- Scale: grows to 1.03, then settles to 1.0
- Duration: follow-through = 20-30% of main action duration

### Secondary Action
Supporting elements react to the main action, slightly delayed.
- Main text enters → background pattern shifts subtly (50-100ms delay)
- Hero image reveals → border/accent elements fade in (100-200ms delay)

### Timing (Spacing)
The number of frames between positions determines perceived weight.
- Light/fast: fewer frames, larger jumps (text, UI elements)
- Heavy/slow: more frames, smaller jumps (backgrounds, large images)

## ffmpeg Encoding Recipes

### MP4 (H.264) — Universal Playback
```bash
# From PNG frame sequence (frame_0001.png, frame_0002.png, ...)
ffmpeg -framerate 30 -i frame_%04d.png \
  -c:v libx264 -preset slow -crf 18 \
  -pix_fmt yuv420p \
  -movflags +faststart \
  output.mp4

# CRF guide: 18 = visually lossless, 23 = default, 28 = smaller/lower quality
```

### GIF — Social/Chat
```bash
# Step 1: Generate palette from source
ffmpeg -i source.mp4 -vf "fps=15,scale=800:-1:flags=lanczos,palettegen=max_colors=128" palette.png

# Step 2: Encode with palette
ffmpeg -i source.mp4 -i palette.png \
  -filter_complex "fps=15,scale=800:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=3" \
  -loop 0 output.gif

# Key: 15fps + 800px width + 128 colors keeps GIF under 10MB for ~10s
```

### WebM (VP9) — Web Embedding
```bash
# Two-pass encoding for best quality/size ratio
ffmpeg -framerate 30 -i frame_%04d.png \
  -c:v libvpx-vp9 -b:v 2M -pass 1 -an -f null /dev/null && \
ffmpeg -framerate 30 -i frame_%04d.png \
  -c:v libvpx-vp9 -b:v 2M -pass 2 \
  output.webm
```

### Frame Capture from HTML
```bash
# Puppeteer captures frames, ffmpeg stitches
# Frame naming: frame_0001.png through frame_NNNN.png
# Duration = frame_count / fps
# Example: 300 frames at 30fps = 10 seconds

# Resize for different outputs
ffmpeg -i input.mp4 -vf "scale=1920:1080" output_1080p.mp4
ffmpeg -i input.mp4 -vf "scale=1280:720" output_720p.mp4
```

## Frame Rate Strategies

| FPS | File Size | Quality | Best For |
|-----|-----------|---------|----------|
| 15 | 0.5x | Choppy but stylized | GIFs, stop-motion effect, retro feel |
| 24 | 0.8x | Cinematic | Film look, slow pans, narrative |
| 30 | 1.0x (baseline) | Smooth | Default for most motion graphics |
| 60 | 2.0x | Very smooth | Fast motion, gaming, technical demo |

**Rule**: Start at 30fps. Drop to 15 for GIFs. Use 24 for cinematic feel. Only use 60 if motion is genuinely fast enough to benefit.

## Style-Specific Motion Vocabulary

### Geometric Styles (Art Deco, Bauhaus, Constructivism)
- Movements: slide, rotate (45/90 snaps), scale
- Easing: sharp, ease-out
- Transitions: wipe (geometric shape), grid reveal
- Constraint: elements align to grid, no organic curves

### Organic Styles (Art Nouveau, Ink Wash, Wabi-Sabi)
- Movements: flow, drift, dissolve
- Easing: gentle, ease-in-out
- Transitions: fade, blur, ink bleed
- Constraint: minimal motion, stillness is default

### Digital Styles (Cyberpunk, Vaporwave, Glitch Art)
- Movements: glitch, strobe, data stream, pixel sort
- Easing: sharp, linear (mechanical)
- Transitions: hard cut, chromatic aberration, scan lines
- Constraint: fast, chaotic, but with underlying grid

### Minimal Styles (Swiss Modern, Minimalism, Flat Design)
- Movements: slide, fade, scale
- Easing: ease-out, ease-in-out
- Transitions: simple crossfade, slide
- Constraint: fewer elements, longer holds, precision
