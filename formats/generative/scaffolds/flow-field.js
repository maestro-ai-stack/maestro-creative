/**
 * Flow Field — Perlin noise drives a vector field; particles trace streamlines.
 *
 * Algorithm: Sample Perlin noise at each grid cell to get an angle.
 * Particles follow the angle at their position, creating organic streaks.
 * Mouse position warps the noise offset, bending the field in real time.
 *
 * @palette {PALETTE} Injected by maestro-creative from art style
 */

const FLOW_SCALE = 20;       // Grid cell size in pixels
const NUM_PARTICLES = 1000;
const NOISE_SPEED = 0.003;   // How fast the field evolves
const PARTICLE_SPEED = 2;
const TRAIL_ALPHA = 25;       // Lower = longer trails

let cols, rows;
let particles = [];
let zOff = 0;
let seed;

function setup() {
  createCanvas(windowWidth, windowHeight);
  seed = floor(random(99999));
  randomSeed(seed);
  noiseSeed(seed);

  cols = floor(width / FLOW_SCALE) + 1;
  rows = floor(height / FLOW_SCALE) + 1;
  background(PALETTE.paper);

  for (let i = 0; i < NUM_PARTICLES; i++) {
    particles.push(createVector(random(width), random(height)));
  }
}

function draw() {
  // Mouse influence: warp noise space toward cursor
  let mx = mouseX / width;
  let my = mouseY / height;

  for (let p of particles) {
    // Sample noise at particle position
    let xIdx = p.x / FLOW_SCALE;
    let yIdx = p.y / FLOW_SCALE;
    let angle = noise(xIdx * 0.15 + mx * 0.5, yIdx * 0.15 + my * 0.5, zOff) * TWO_PI * 2;
    let v = p5.Vector.fromAngle(angle).mult(PARTICLE_SPEED);

    // Color by position in noise space
    let t = noise(p.x * 0.005, p.y * 0.005);
    let col;
    if (t < 0.33) {
      col = lerpColor(color(PALETTE.accent), color(PALETTE.accentSecondary), t * 3);
    } else if (t < 0.66) {
      col = lerpColor(color(PALETTE.accentSecondary), color(PALETTE.accentLight), (t - 0.33) * 3);
    } else {
      col = lerpColor(color(PALETTE.accentLight), color(PALETTE.accent), (t - 0.66) * 3);
    }

    stroke(red(col), green(col), blue(col), TRAIL_ALPHA);
    strokeWeight(1);
    point(p.x, p.y);

    p.add(v);

    // Wrap around edges
    if (p.x < 0) p.x = width;
    if (p.x > width) p.x = 0;
    if (p.y < 0) p.y = height;
    if (p.y > height) p.y = 0;
  }
  zOff += NOISE_SPEED;
}

// Click to scatter particles from cursor
function mousePressed() {
  for (let i = 0; i < 50; i++) {
    let idx = floor(random(particles.length));
    particles[idx].set(mouseX + random(-50, 50), mouseY + random(-50, 50));
  }
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveCanvas('flow-field-' + seed, 'png');
  }
  // 'r' to reset with new seed
  if (key === 'r' || key === 'R') {
    seed = floor(random(99999));
    randomSeed(seed);
    noiseSeed(seed);
    background(PALETTE.paper);
    zOff = 0;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(PALETTE.paper);
}
