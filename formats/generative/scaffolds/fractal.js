/**
 * Fractal — Mandelbrot set with palette-mapped iteration counts.
 *
 * Algorithm: For each pixel, iterate z = z^2 + c where c is the complex
 * coordinate. Color based on escape iteration count, mapped through
 * the art style palette. Mouse controls the viewport:
 * - Scroll/click to zoom into region
 * - Drag to pan
 *
 * @palette {PALETTE} Injected by maestro-creative from art style
 */

let seed;
let centerX = -0.5;
let centerY = 0;
let zoom = 2.5;             // Width of the view in complex plane units
let maxIter = 100;
let needsRedraw = true;

// Palette colors extracted at setup
let paletteColors = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  seed = floor(random(99999));
  randomSeed(seed);
  pixelDensity(1);

  // Build gradient palette array (256 entries)
  let c0 = color(PALETTE.paper);
  let c1 = color(PALETTE.accent);
  let c2 = color(PALETTE.accentSecondary);
  let c3 = color(PALETTE.accentLight);
  let c4 = color(PALETTE.ink);

  for (let i = 0; i < 256; i++) {
    let t = i / 255;
    let c;
    if (t < 0.25) c = lerpColor(c0, c1, t * 4);
    else if (t < 0.5) c = lerpColor(c1, c2, (t - 0.25) * 4);
    else if (t < 0.75) c = lerpColor(c2, c3, (t - 0.5) * 4);
    else c = lerpColor(c3, c4, (t - 0.75) * 4);
    paletteColors.push(c);
  }

  needsRedraw = true;
}

function draw() {
  if (!needsRedraw) return;
  needsRedraw = false;

  loadPixels();

  let aspect = width / height;
  let xMin = centerX - zoom / 2;
  let xMax = centerX + zoom / 2;
  let yMin = centerY - (zoom / aspect) / 2;
  let yMax = centerY + (zoom / aspect) / 2;

  for (let px = 0; px < width; px++) {
    for (let py = 0; py < height; py++) {
      // Map pixel to complex plane
      let x0 = map(px, 0, width, xMin, xMax);
      let y0 = map(py, 0, height, yMin, yMax);

      let x = 0, y = 0;
      let iter = 0;

      // Mandelbrot iteration: z = z^2 + c
      while (x * x + y * y <= 4 && iter < maxIter) {
        let xTemp = x * x - y * y + x0;
        y = 2 * x * y + y0;
        x = xTemp;
        iter++;
      }

      let idx = 4 * (py * width + px);
      if (iter === maxIter) {
        // Inside the set: use ink color
        let c = color(PALETTE.ink);
        pixels[idx] = red(c);
        pixels[idx + 1] = green(c);
        pixels[idx + 2] = blue(c);
      } else {
        // Smooth coloring using log escape
        let smoothVal = iter + 1 - log(log(sqrt(x * x + y * y))) / log(2);
        let colorIdx = floor(((smoothVal / maxIter) * 255) % 255);
        colorIdx = constrain(colorIdx, 0, 255);
        let c = paletteColors[colorIdx];
        pixels[idx] = red(c);
        pixels[idx + 1] = green(c);
        pixels[idx + 2] = blue(c);
      }
      pixels[idx + 3] = 255;
    }
  }
  updatePixels();

  // Info overlay
  noStroke();
  fill(red(color(PALETTE.paper)), green(color(PALETTE.paper)), blue(color(PALETTE.paper)), 180);
  rect(10, height - 35, 280, 25, 4);
  fill(PALETTE.ink);
  textSize(11);
  textAlign(LEFT, CENTER);
  text(`zoom: ${(1 / zoom).toFixed(1)}x  |  iter: ${maxIter}  |  center: (${centerX.toFixed(4)}, ${centerY.toFixed(4)})`, 16, height - 22);
}

// Click to zoom into that point
function mousePressed() {
  let aspect = width / height;
  centerX = map(mouseX, 0, width, centerX - zoom / 2, centerX + zoom / 2);
  centerY = map(mouseY, 0, height, centerY - (zoom / aspect) / 2, centerY + (zoom / aspect) / 2);
  zoom *= 0.5;  // 2x zoom in
  maxIter = min(maxIter + 20, 500); // increase detail at deeper zoom
  needsRedraw = true;
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveCanvas('mandelbrot-' + seed, 'png');
  }
  // Zoom out
  if (key === '-' || key === '_') {
    zoom *= 2;
    maxIter = max(maxIter - 20, 50);
    needsRedraw = true;
  }
  // Zoom in
  if (key === '=' || key === '+') {
    zoom *= 0.5;
    maxIter = min(maxIter + 20, 500);
    needsRedraw = true;
  }
  // Reset
  if (key === 'r' || key === 'R') {
    centerX = -0.5;
    centerY = 0;
    zoom = 2.5;
    maxIter = 100;
    needsRedraw = true;
  }
  // Arrow keys to pan
  if (keyCode === LEFT_ARROW) { centerX -= zoom * 0.1; needsRedraw = true; }
  if (keyCode === RIGHT_ARROW) { centerX += zoom * 0.1; needsRedraw = true; }
  if (keyCode === UP_ARROW) { centerY -= zoom * 0.1; needsRedraw = true; }
  if (keyCode === DOWN_ARROW) { centerY += zoom * 0.1; needsRedraw = true; }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  needsRedraw = true;
}
