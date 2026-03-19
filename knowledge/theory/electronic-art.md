# Electronic Art & Creative Coding

History, theory, and algorithms for computational aesthetics.

## Lineage

### 1950s–60s: Machine Aesthetics
- **Ben Laposky** (1952): Oscilloscope photographs ("Oscillons") — first electronic art
- **Georg Nees** (1965): First computer art exhibition, Stuttgart — plotter drawings from algorithms
- **Frieder Nake** (1965): "Hommage à Paul Klee" — algorithmic interpretation of painting rules
- **Vera Molnár** (1968): Machine Imaginaire — systematic variation of geometric forms, disorder within order
- **Harold Cohen** (1973): AARON — AI painting system, ran for 40+ years. First art-making AI

### 1970s–80s: Interactive & Video
- **Myron Krueger** (1975): Videoplace — audience body as input, real-time video processing
- **Nam June Paik** (1974): TV sculptures, video synthesis — television as art medium
- **Manfred Mohr** (1971–): Hypercube projections — 4D→2D mapping as aesthetic practice

### 1990s–2000s: Software Art
- **JODI** (1995): jodi.org — browser as art medium, glitch aesthetics
- **Olia Lialina** (1996): "My Boyfriend Came Back from the War" — hyperlink narrative
- **Casey Reas** (2001): Processing — democratized creative coding
- **rafaël rozendaal**: Website as artwork, single-page visual experiences

### 2010s–Present: Generative Renaissance
- **Tyler Hobbs** (2021): Fidenza — flow field as fine art (Art Blocks)
- **Dmitri Cherniak** (2021): Ringers — combinatorial aesthetics from hash
- **Matt DesLauriers** (2019): Generative collage, watercolor simulation
- **Zach Lieberman**: openFrameworks, real-time interactive installations

## Algorithmic Aesthetics

### Order ↔ Chaos Spectrum

```
Full Order ────────────── Balance ────────────── Full Chaos
Geometric grid          Flow field              Pure random
Swiss style             Organic growth          Noise art
Predictable             Emergent                Unpredictable
Bauhaus                 Art Nouveau             Abstract Expressionism
```

**The sweet spot**: Most compelling generative art lives at 60-70% order. Enough structure to be legible, enough chaos to be surprising.

### The Randomness Budget
- **Seed everything**: `randomSeed(42)` for reproducibility
- **Constrained randomness**: random within bounds, not random everything
- **Gaussian > Uniform**: `randomGaussian()` clusters around mean — more natural than flat random
- **Perlin noise > random()**: Smooth variation > sudden jumps. `noise()` creates organic flow

## Core Algorithms

### Flow Field
```
1. Create vector grid (each cell holds an angle)
2. Populate angles with Perlin noise: angle = noise(x * scale, y * scale) * TWO_PI
3. Release particles at random positions
4. Each frame: particle looks up grid cell → moves in that direction
5. Draw particle trail as line/curve
```
- **Parameters**: noise scale (detail), particle count, stroke weight, color mapping
- **Variations**: curl noise (divergence-free, no sinks), multi-layer noise, time-varying field

### Voronoi / Delaunay
```
1. Scatter seed points (random, grid-jitter, or Poisson disc)
2. Voronoi: each cell = region closest to a seed → organic tessellation
3. Delaunay: triangulation connecting seeds → crystalline structure
4. Color by: distance to edge, cell area, seed property, noise
```
- **Poisson disc sampling**: minimum distance between points → even distribution without grid rigidity

### Reaction-Diffusion (Turing Patterns)
```
Gray-Scott model:
  dU/dt = Du * ∇²U - U*V² + f*(1-U)
  dV/dt = Dv * ∇²V + U*V² - (f+k)*V

Parameters f (feed) and k (kill) control pattern type:
  f=0.055, k=0.062 → spots (leopard)
  f=0.035, k=0.065 → stripes (zebra)
  f=0.012, k=0.050 → coral/maze
```

### L-Systems (Lindenmayer)
```
Axiom: F
Rules: F → F[+F]F[-F]F
Interpretation: F=forward, +=turn left, -=turn right, [=save, ]=restore

Iterations → self-similar fractal structures (trees, ferns, branching)
```
- **Stochastic L-systems**: multiple rules per symbol with probabilities → natural variation
- **Parametric L-systems**: symbols carry values (length, angle) → growth simulation

### Cellular Automata
```
Grid of cells, each ON or OFF
Each generation: new state based on neighbor count
Conway's Life: B3/S23 (born if 3 neighbors, survive if 2-3)
Wolfram 1D: Rule 30 (chaos), Rule 110 (computation), Rule 90 (Sierpinski)
```

### Strange Attractors
```
Lorenz: dx = σ(y-x), dy = x(ρ-z)-y, dz = xy-βz
  σ=10, ρ=28, β=8/3 → butterfly shape

Rössler: dx = -y-z, dy = x+ay, dz = b+z(x-c)
  a=0.2, b=0.2, c=5.7 → folded band

Plot thousands of iterations → emergent structure from simple equations
```

## Shader Art

### Fragment Shader Patterns
GLSL as artistic medium — every pixel computed independently:

```glsl
/* Signed Distance Function (SDF) circle */
float sdCircle(vec2 p, float r) {
  return length(p) - r;
}

/* Smooth union of two SDFs */
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5*(b-a)/k, 0.0, 1.0);
  return mix(b, a, h) - k*h*(1.0-h);
}

/* Domain repetition (infinite tiling) */
vec2 repeat(vec2 p, vec2 c) {
  return mod(p + 0.5*c, c) - 0.5*c;
}
```

### Key Techniques
- **Raymarching**: step along ray, test SDF, repeat → 3D scenes from math
- **Domain warping**: `noise(p + noise(p + noise(p)))` → organic distortion
- **Feedback loops**: previous frame as input → evolving textures
- **UV manipulation**: polar coordinates, kaleidoscope, fisheye

## Creative Coding Frameworks

| Framework | Language | Strength | Best For |
|-----------|----------|----------|----------|
| **p5.js** | JavaScript | Accessible, huge community | Web sketches, education |
| **Processing** | Java | Battle-tested, print-quality | Print output, exhibitions |
| **openFrameworks** | C++ | Performance, hardware | Installations, real-time |
| **TouchDesigner** | Visual/Python | Real-time VFX, node-based | Live performance, VJing |
| **Hydra** | JavaScript | Live coding, minimal | Performances, visuals |
| **ShaderToy** | GLSL | GPU-native, pure math | Shader experiments |
| **Cables.gl** | Visual/JS | Node-based, WebGL | Interactive web experiences |
| **nannou** | Rust | Type-safe, fast | Performance-critical art |
| **three.js** | JavaScript | 3D web standard | 3D web installations |

## Data as Aesthetic Material

- **Ryoji Ikeda**: Binary data → monumental projections. Data itself is the aesthetic
- **Aaron Koblin**: "Flight Patterns" — FAA flight data → illuminated map
- **Jer Thorp**: NYT data → spatial narratives
- **Nicholas Felton**: Personal data → annual reports (Feltron Reports)

### Data Sonification ↔ Visualization
- Same dataset can be both heard and seen
- Map data dimensions to: pitch, volume, timbre (sound) OR position, size, color (visual)
- Cross-modal mapping creates richer understanding

## Generative Art Quality Criteria

1. **Coherence**: Does the system produce consistently interesting results across seeds?
2. **Range**: How different are outputs from each other? (Too similar = boring algorithm)
3. **Surprise**: Does the output reveal something not obvious from the rules?
4. **Intentionality**: Are the rules chosen with aesthetic purpose, not arbitrarily?
5. **Craftsmanship**: Is the rendering quality high? (Anti-aliasing, color precision, detail)
6. **Resonance**: Does it evoke feeling beyond mere pattern recognition?

## Anti-Patterns

- Random everything → visual noise, not art
- Over-parameterized → no coherent aesthetic point of view
- Screenshot-optimized → looks good still but boring in motion
- Complexity for complexity's sake → impressive but meaningless
- Copying established algorithms without variation → derivative
- Neglecting color → beautiful structure in ugly palette
