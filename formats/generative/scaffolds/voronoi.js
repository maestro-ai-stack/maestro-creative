/**
 * Voronoi — Fortune's algorithm approximation via brute-force pixel assignment.
 *
 * Algorithm: N seed points partition the plane. Each pixel belongs to its
 * nearest seed. Seeds drift with velocity, bouncing off walls.
 * Mouse acts as an additional high-gravity seed that repels neighbors.
 * Rendered at reduced resolution (4x4 blocks) for real-time performance.
 *
 * @palette {PALETTE} Injected by maestro-creative from art style
 */

const NUM_SEEDS = 30;
const CELL_SIZE = 4;          // Pixel block size (lower = sharper but slower)
const EDGE_THRESHOLD = 8;    // Distance delta to detect cell borders

let seeds = [];
let seed;
let showEdges = true;

function setup() {
  createCanvas(windowWidth, windowHeight);
  seed = floor(random(99999));
  randomSeed(seed);

  let colors = [
    PALETTE.accent, PALETTE.accentSecondary, PALETTE.accentLight,
    PALETTE.paper, PALETTE.accent, PALETTE.accentSecondary,
  ];

  for (let i = 0; i < NUM_SEEDS; i++) {
    seeds.push({
      x: random(width),
      y: random(height),
      vx: random(-0.8, 0.8),
      vy: random(-0.8, 0.8),
      col: colors[i % colors.length],
    });
  }
}

function draw() {
  loadPixels();

  for (let x = 0; x < width; x += CELL_SIZE) {
    for (let y = 0; y < height; y += CELL_SIZE) {
      let minDist = Infinity;
      let secondDist = Infinity;
      let closestIdx = 0;

      // Include mouse as virtual seed
      let dm = dist(x, y, mouseX, mouseY);
      if (dm < minDist) {
        secondDist = minDist;
        minDist = dm;
        closestIdx = -1; // mouse seed
      }

      for (let i = 0; i < seeds.length; i++) {
        let d = dist(x, y, seeds[i].x, seeds[i].y);
        if (d < minDist) {
          secondDist = minDist;
          minDist = d;
          closestIdx = i;
        } else if (d < secondDist) {
          secondDist = d;
        }
      }

      // Cell color
      let c;
      if (closestIdx === -1) {
        c = color(PALETTE.ink); // mouse cell
      } else {
        c = color(seeds[closestIdx].col);
      }

      // Darken edges between cells
      let isEdge = showEdges && (secondDist - minDist) < EDGE_THRESHOLD;
      let r = red(c), g = green(c), b = blue(c);
      if (isEdge) {
        r *= 0.6; g *= 0.6; b *= 0.6;
      }

      // Fill the block
      for (let dx = 0; dx < CELL_SIZE && (x + dx) < width; dx++) {
        for (let dy = 0; dy < CELL_SIZE && (y + dy) < height; dy++) {
          let idx = 4 * ((y + dy) * width + (x + dx));
          pixels[idx] = r;
          pixels[idx + 1] = g;
          pixels[idx + 2] = b;
          pixels[idx + 3] = 255;
        }
      }
    }
  }
  updatePixels();

  // Move seeds
  for (let s of seeds) {
    s.x += s.vx;
    s.y += s.vy;
    if (s.x < 0 || s.x > width) s.vx *= -1;
    if (s.y < 0 || s.y > height) s.vy *= -1;
    s.x = constrain(s.x, 0, width);
    s.y = constrain(s.y, 0, height);
  }

  // Draw seed points
  noStroke();
  fill(PALETTE.ink);
  for (let s of seeds) {
    ellipse(s.x, s.y, 5, 5);
  }
}

// Click to add a new seed
function mousePressed() {
  let colors = [PALETTE.accent, PALETTE.accentSecondary, PALETTE.accentLight];
  seeds.push({
    x: mouseX, y: mouseY,
    vx: random(-0.8, 0.8), vy: random(-0.8, 0.8),
    col: random(colors),
  });
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveCanvas('voronoi-' + seed, 'png');
  }
  if (key === 'e' || key === 'E') {
    showEdges = !showEdges;
  }
  if (key === 'r' || key === 'R') {
    seed = floor(random(99999));
    randomSeed(seed);
    seeds = [];
    setup();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
