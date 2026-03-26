/**
 * Wave — Multi-source wave interference pattern.
 *
 * Algorithm: Multiple sine waves with different frequencies and phases
 * are superimposed. The resulting height field is rendered as layered
 * horizontal lines. Mouse position controls wave source, creating
 * interference ripples. Amplitude decay from each source creates
 * natural circular wave patterns.
 *
 * @palette {PALETTE} Injected by maestro-creative from art style
 */

const NUM_LAYERS = 80;       // Number of horizontal scan lines
const WAVE_SOURCES = 3;      // Fixed background wave sources
const RESOLUTION = 3;        // Pixel step along x-axis

let sources = [];
let seed;
let t = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  seed = floor(random(99999));
  randomSeed(seed);
  noiseSeed(seed);

  // Initialize fixed wave sources
  for (let i = 0; i < WAVE_SOURCES; i++) {
    sources.push({
      x: random(width * 0.2, width * 0.8),
      y: random(height * 0.2, height * 0.8),
      freq: random(0.01, 0.04),
      amp: random(20, 50),
      phase: random(TWO_PI),
    });
  }
}

function draw() {
  background(PALETTE.paper);
  t += 0.02;

  let colors = [
    color(PALETTE.accent),
    color(PALETTE.accentSecondary),
    color(PALETTE.accentLight),
  ];

  // Draw wave layers (horizontal scan lines displaced by wave function)
  for (let layer = 0; layer < NUM_LAYERS; layer++) {
    let baseY = map(layer, 0, NUM_LAYERS - 1, 50, height - 50);
    let layerColor = lerpColor(colors[0], colors[2], layer / NUM_LAYERS);

    // Layer alpha: center layers more opaque
    let centerDist = abs(layer - NUM_LAYERS / 2) / (NUM_LAYERS / 2);
    let alpha = map(centerDist, 0, 1, 200, 60);

    stroke(red(layerColor), green(layerColor), blue(layerColor), alpha);
    strokeWeight(1.5);
    noFill();

    beginShape();
    for (let x = 0; x < width; x += RESOLUTION) {
      let displacement = 0;

      // Sum contributions from fixed sources
      for (let s of sources) {
        let d = dist(x, baseY, s.x, s.y);
        displacement += sin(d * s.freq - t * 3 + s.phase) * s.amp * exp(-d * 0.001);
      }

      // Mouse as dynamic wave source
      let dm = dist(x, baseY, mouseX, mouseY);
      displacement += sin(dm * 0.03 - t * 4) * 40 * exp(-dm * 0.002);

      // Perlin noise for organic irregularity
      displacement += noise(x * 0.003, layer * 0.1, t * 0.5) * 15 - 7.5;

      vertex(x, baseY + displacement);
    }
    endShape();
  }

  // Draw wave source indicators
  noStroke();
  for (let i = 0; i < sources.length; i++) {
    let c = colors[i % colors.length];
    fill(red(c), green(c), blue(c), 80);
    let pulse = sin(t * 3 + i) * 4;
    ellipse(sources[i].x, sources[i].y, 10 + pulse, 10 + pulse);
  }

  // Mouse source indicator
  fill(red(color(PALETTE.ink)), green(color(PALETTE.ink)), blue(color(PALETTE.ink)), 50);
  let pulse = sin(t * 4) * 3;
  ellipse(mouseX, mouseY, 8 + pulse, 8 + pulse);
}

// Click to place a new permanent wave source
function mousePressed() {
  sources.push({
    x: mouseX,
    y: mouseY,
    freq: random(0.01, 0.04),
    amp: random(20, 50),
    phase: random(TWO_PI),
  });
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveCanvas('wave-' + seed, 'png');
  }
  if (key === 'r' || key === 'R') {
    seed = floor(random(99999));
    randomSeed(seed);
    noiseSeed(seed);
    sources = [];
    for (let i = 0; i < WAVE_SOURCES; i++) {
      sources.push({
        x: random(width * 0.2, width * 0.8),
        y: random(height * 0.2, height * 0.8),
        freq: random(0.01, 0.04),
        amp: random(20, 50),
        phase: random(TWO_PI),
      });
    }
    t = 0;
  }
  // 'u' to undo last source
  if ((key === 'u' || key === 'U') && sources.length > WAVE_SOURCES) {
    sources.pop();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
