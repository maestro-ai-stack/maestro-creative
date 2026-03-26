/**
 * Cellular Automata — Conway's Game of Life with colored age tracking.
 *
 * Algorithm: 2D grid of cells, each alive or dead. Standard B3/S23 rules:
 * - A live cell with 2 or 3 neighbors survives
 * - A dead cell with exactly 3 neighbors is born
 * - All others die
 * Cells track their age; older cells shift through the palette.
 * Mouse draws live cells. Press space to pause/resume.
 *
 * @palette {PALETTE} Injected by maestro-creative from art style
 */

const RES = 6;                // Cell size in pixels
const INITIAL_DENSITY = 0.3;  // Probability cell starts alive

let grid, next;
let cols, rows;
let seed;
let paused = false;
let generation = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  seed = floor(random(99999));
  randomSeed(seed);

  cols = floor(width / RES);
  rows = floor(height / RES);
  grid = make2DArray(cols, rows);
  next = make2DArray(cols, rows);

  // Random initial state
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      grid[i][j] = random() < INITIAL_DENSITY ? 1 : 0;
    }
  }
}

function make2DArray(c, r) {
  return Array.from({ length: c }, () => Array(r).fill(0));
}

function countNeighbors(g, x, y) {
  let sum = 0;
  for (let di = -1; di <= 1; di++) {
    for (let dj = -1; dj <= 1; dj++) {
      if (di === 0 && dj === 0) continue;
      let ni = (x + di + cols) % cols;
      let nj = (y + dj + rows) % rows;
      sum += g[ni][nj] > 0 ? 1 : 0;
    }
  }
  return sum;
}

function draw() {
  background(PALETTE.paper);

  // Render grid
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      if (grid[i][j] > 0) {
        // Age determines color: young=accent, mid=secondary, old=light
        let age = min(grid[i][j], 50);
        let t = age / 50;
        let col;
        if (t < 0.5) {
          col = lerpColor(color(PALETTE.accent), color(PALETTE.accentSecondary), t * 2);
        } else {
          col = lerpColor(color(PALETTE.accentSecondary), color(PALETTE.accentLight), (t - 0.5) * 2);
        }
        noStroke();
        fill(col);
        rect(i * RES, j * RES, RES - 1, RES - 1);
      }
    }
  }

  if (paused) {
    // Draw mouse cursor cell highlight
    let ci = floor(mouseX / RES);
    let cj = floor(mouseY / RES);
    if (ci >= 0 && ci < cols && cj >= 0 && cj < rows) {
      noFill();
      stroke(PALETTE.accent);
      strokeWeight(1);
      rect(ci * RES, cj * RES, RES - 1, RES - 1);
    }
    return;
  }

  // Compute next generation
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let n = countNeighbors(grid, i, j);
      if (grid[i][j] > 0) {
        // Alive: survive with 2 or 3 neighbors, age increments
        next[i][j] = (n === 2 || n === 3) ? grid[i][j] + 1 : 0;
      } else {
        // Dead: born with exactly 3 neighbors
        next[i][j] = (n === 3) ? 1 : 0;
      }
    }
  }
  [grid, next] = [next, grid];
  generation++;
}

// Draw cells with mouse (works best when paused)
function mouseDragged() {
  let ci = floor(mouseX / RES);
  let cj = floor(mouseY / RES);
  let brush = 2; // brush radius in cells
  for (let di = -brush; di <= brush; di++) {
    for (let dj = -brush; dj <= brush; dj++) {
      let ni = ci + di, nj = cj + dj;
      if (ni >= 0 && ni < cols && nj >= 0 && nj < rows) {
        grid[ni][nj] = 1;
      }
    }
  }
}

function mousePressed() {
  let ci = floor(mouseX / RES);
  let cj = floor(mouseY / RES);
  if (ci >= 0 && ci < cols && cj >= 0 && cj < rows) {
    grid[ci][cj] = grid[ci][cj] > 0 ? 0 : 1;
  }
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveCanvas('cellular-automata-' + seed + '-gen' + generation, 'png');
  }
  if (key === ' ') {
    paused = !paused;
  }
  if (key === 'r' || key === 'R') {
    seed = floor(random(99999));
    randomSeed(seed);
    generation = 0;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        grid[i][j] = random() < INITIAL_DENSITY ? 1 : 0;
      }
    }
  }
  // 'c' to clear
  if (key === 'c' || key === 'C') {
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        grid[i][j] = 0;
      }
    }
    generation = 0;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  cols = floor(width / RES);
  rows = floor(height / RES);
  grid = make2DArray(cols, rows);
  next = make2DArray(cols, rows);
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      grid[i][j] = random() < INITIAL_DENSITY ? 1 : 0;
    }
  }
}
