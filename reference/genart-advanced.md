# Generative Art — Advanced Techniques (2025-2026)

Tools, algorithms, and patterns for computational art beyond basics.

## Framework Landscape

| Tool | Language | Best For | GPU? |
|------|----------|----------|------|
| **p5.js** (WEBGL) | JS | Web sketches, shader support, framebuffers | WebGL |
| **Three.js** | JS | 3D scenes, particle systems, custom shaders | WebGL/WebGPU |
| **Hydra** | JS | Live-coding visuals, performances | WebGL |
| **Cables.gl** | Visual/JS | Node-based browser generative, no-code | WebGL |
| **Paper.js** | JS | SVG vector generative, boolean ops | CPU |
| **Rough.js** | JS | Hand-drawn/sketchy aesthetic | CPU |
| **OGL** | JS | Minimal WebGL, closer to metal than Three.js | WebGL |
| **Nannou** | Rust | Performance-critical installations | GPU |
| **Motion Canvas** | TS | Code-driven animation/motion graphics | Canvas |
| **thi.ng/umbrella** | TS | 190+ composable creative coding packages | Both |
| **WebGPU** (native) | JS/WGSL | True compute shaders in browser (2025+) | GPU |

## p5.js Advanced

### WebGL Mode + Custom Shaders
```js
let myShader;
function setup() {
  createCanvas(800, 800, WEBGL);
  myShader = createFilterShader(/* only need frag shader */`
    precision highp float;
    uniform sampler2D tex0;
    uniform float time;
    varying vec2 vTexCoord;
    void main() {
      vec2 uv = vTexCoord;
      uv += 0.02 * sin(uv.yx * 10.0 + time);
      gl_FragColor = texture2D(tex0, uv);
    }
  `);
}
```

### Feedback Loops (render-to-texture)
```js
let fb;
function setup() {
  createCanvas(800, 800, WEBGL);
  fb = createFramebuffer();
}
function draw() {
  fb.begin();
  image(fb, 0, 0, width * 0.99, height * 0.99); // slight shrink = zoom
  // draw new elements on top
  circle(mouseX - width/2, mouseY - height/2, 20);
  fb.end();
  image(fb, -width/2, -height/2);
}
```

### Key Libraries
- **p5.grain** — film grain + halftone post-processing
- **p5.brush** — natural media brush strokes (watercolor, charcoal)
- **p5.Framebuffer** — built-in GPU render targets

## Shader Art (GLSL)

### Signed Distance Functions (SDF)
```glsl
float sdCircle(vec2 p, float r) { return length(p) - r; }
float sdBox(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
// Boolean ops: union = min(a,b), intersect = max(a,b), subtract = max(-a,b)
// Smooth union:
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5*(b-a)/k, 0.0, 1.0);
  return mix(b, a, h) - k*h*(1.0-h);
}
```

### Raymarching (Sphere Tracing)
```glsl
float march(vec3 ro, vec3 rd) {
  float t = 0.0;
  for (int i = 0; i < 128; i++) {
    float d = scene(ro + rd * t);
    if (d < 0.001) break;
    t += d;
  }
  return t;
}
```

### Domain Warping (Inigo Quilez)
```glsl
// Recursive — creates organic cloud/marble structures
float pattern(vec2 p) {
  vec2 q = vec2(fbm(p), fbm(p + vec2(5.2, 1.3)));
  vec2 r = vec2(fbm(p + 4.0*q + vec2(1.7, 9.2)),
                fbm(p + 4.0*q + vec2(8.3, 2.8)));
  return fbm(p + 4.0*r);
}
```

### Cosine Palette (Quilez)
```glsl
// Generate smooth color palettes from 4 parameters
vec3 palette(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
  return a + b * cos(6.28318 * (c * t + d));
}
// Example: rainbow
// a=vec3(0.5), b=vec3(0.5), c=vec3(1.0), d=vec3(0.0, 0.33, 0.67)
```

### Essential References
- **iquilezles.org/articles** — definitive SDF/shader reference
- **thebookofshaders.com** — interactive GLSL tutorial
- **shadertoy.com** — massive shader library with source

## Noise Function Libraries

### Ashima (webgl-noise)
Classic/Simplex 2D/3D/4D. Most widely used. `snoise(vec2)`, `cnoise(vec3)`.

### Lygia Shader Library
300+ functions across GLSL/HLSL/WGSL/Metal. Noise, SDF, color, lighting, math.
```glsl
#include "lygia/generative/snoise.glsl"
#include "lygia/sdf/circleSDF.glsl"
#include "lygia/color/palette/spectral.glsl"
```

### Curl Noise (Divergence-Free)
```glsl
// Great for fluid-like particle motion — particles never converge
vec2 curlNoise(vec2 p) {
  float eps = 0.001;
  float n1 = snoise(vec2(p.x, p.y + eps));
  float n2 = snoise(vec2(p.x, p.y - eps));
  float n3 = snoise(vec2(p.x + eps, p.y));
  float n4 = snoise(vec2(p.x - eps, p.y));
  return vec2((n1 - n2) / (2.0 * eps), -(n3 - n4) / (2.0 * eps));
}
```

## Reaction-Diffusion (Turing Patterns)

Gray-Scott model on GPU:
```
U' = Du * laplacian(U) - U*V² + f*(1-U)
V' = Dv * laplacian(V) + U*V² - (f+k)*V
```

| f | k | Pattern |
|---|---|---------|
| 0.055 | 0.062 | Spots (leopard) |
| 0.035 | 0.065 | Stripes (zebra) |
| 0.012 | 0.050 | Coral/maze |
| 0.025 | 0.060 | Worms |
| 0.078 | 0.061 | Soliton dots |

GPU implementation: encode U,V as RG channels in texture, ping-pong between framebuffers.

## Cosmic Web Visualization

### Approaches
1. **Voronoi-based**: Cell edges approximate filaments. Vertices = cluster positions
2. **Perlin noise density**: 3D noise field with threshold → fog/density
3. **Delaunay + alpha shapes**: Point set → triangulation → filter by edge length → filaments
4. **Domain-warped noise**: `fbm(p + fbm(p))` → organic structure

### GPU Rendering
```glsl
float cosmicDensity(vec3 p) {
  float n1 = fbm(p * 0.5);
  float n2 = fbm(p * 0.5 + n1 * 2.0);  // domain warp
  return pow(max(n2 - 0.3, 0.0), 2.0);  // threshold + sharpen
}
```

### CSS/SVG Approximation
- Scatter 40-80 nodes, connect nearby ones with thin lines (opacity 0.03-0.08)
- Larger nodes = galaxy clusters (gold glow), smaller = individual galaxies
- Multiple layers at different opacities for depth

## Audio-Reactive Visuals

```js
const ctx = new AudioContext();
const analyser = ctx.createAnalyser();
analyser.fftSize = 2048;
const freqData = new Uint8Array(analyser.frequencyBinCount);

function animate() {
  analyser.getByteFrequencyData(freqData);
  const bass = avg(freqData.slice(0, 10));     // → scale/pulse
  const mids = avg(freqData.slice(10, 100));    // → color/rotation
  const highs = avg(freqData.slice(100, 512));  // → particle spawn rate
  requestAnimationFrame(animate);
}
```

### Libraries
- **Meyda.js** — audio features: RMS, spectral centroid, chroma, MFCC
- **Tone.js** — synthesis + analysis (generative music + visuals)

### Mapping Rules
| Audio Feature | Visual Parameter |
|--------------|-----------------|
| Bass energy | Global scale, pulse, bloom |
| Spectral centroid | Hue shift |
| RMS (loudness) | Brightness, particle count |
| Onset (beat) | Spawn burst, color flash |
| Chroma | Per-note color mapping |

## Generative Typography

```js
// p5.js text-to-particles
let points = font.textToPoints('SHIYU', 0, 0, 200, { sampleFactor: 0.15 });
// Each point → particle with velocity, noise displacement, attraction
```

### Techniques
- **Text-to-particles**: glyph outlines → scatter → physics
- **Path deformation**: opentype.js bezier paths + noise per control point
- **Variable font animation**: `font-variation-settings` interpolated per char
- **Text masking**: `background-clip: text` over video/noise/generative
- **Kinetic type**: GSAP SplitText + per-character stagger

## SVG Generative

| Library | Strength |
|---------|----------|
| **Paper.js** | Boolean ops (unite/subtract/intersect), path smoothing |
| **Two.js** | Renderer-agnostic (SVG/Canvas/WebGL) |
| **D3.js** | Voronoi, Delaunay, force simulations |
| **Rough.js** | Hand-drawn/sketchy rendering |
| **SVG.js** | Lightweight SVG manipulation |

### Key Patterns
- **Voronoi stippling**: random points → Lloyd's relaxation → organic dot art
- **Space-filling curves**: Hilbert, Gosper → continuous paths filling 2D
- **L-systems**: `F → F[+F]F[-F]F` → fractal branching
- **SVG filter compositing**: `feTurbulence` + `feDisplacementMap` for procedural warp

## Hydra Live Coding

```js
osc(10, 0.1, 1.5)
  .rotate(0.5, 0.1)
  .kaleid(4)
  .color(0.5, 0.3, 0.8)
  .modulate(noise(3), 0.3)
  .out()
```

Key ops: `modulate()` (displacement), `diff/blend/mult` (compositing), `kaleid(n)` (kaleidoscope), feedback: `src(o0).modulate(osc(3)).out(o0)`.

## Quality Criteria for Generative Art

1. **Coherence** — consistently interesting across seeds
2. **Range** — outputs differ meaningfully from each other
3. **Surprise** — output transcends the rules
4. **Intentionality** — rules chosen with aesthetic purpose
5. **Craftsmanship** — anti-aliasing, color precision, detail
6. **Resonance** — evokes feeling beyond pattern recognition

## Anti-Patterns

- Random everything → noise, not art
- Over-parameterized → no aesthetic point of view
- Screenshot-optimized → boring in motion
- Complexity for complexity's sake
- Neglecting color → beautiful structure in ugly palette
- Copying algorithms without variation → derivative
