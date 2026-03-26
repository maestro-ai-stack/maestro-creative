/**
 * Particle System — Emitters, forces, and decay.
 *
 * Algorithm: Particles spawn at center, experience gravitational pull
 * toward the mouse cursor. Each particle has velocity, acceleration,
 * lifespan, and color from the palette. Trails fade with alpha.
 *
 * @palette {PALETTE} Injected by maestro-creative from art style
 */

const MAX_PARTICLES = 500;
const EMIT_RATE = 3;          // Particles per frame
const GRAVITY_STRENGTH = 0.4;
const INITIAL_SPEED = 3;
const DECAY_RATE = 1.2;

let particles = [];
let seed;

function setup() {
  createCanvas(windowWidth, windowHeight);
  seed = floor(random(99999));
  randomSeed(seed);
  background(PALETTE.paper);
}

function draw() {
  // Semi-transparent background for trails
  let bg = color(PALETTE.paper);
  background(red(bg), green(bg), blue(bg), 15);

  // Emit new particles
  if (particles.length < MAX_PARTICLES) {
    for (let i = 0; i < EMIT_RATE; i++) {
      particles.push(makeParticle(width / 2, height / 2));
    }
  }

  // Update and render
  for (let i = particles.length - 1; i >= 0; i--) {
    let p = particles[i];

    // Gravitational pull toward mouse
    let force = createVector(mouseX - p.pos.x, mouseY - p.pos.y);
    let d = max(force.mag(), 50); // clamp minimum distance
    force.normalize().mult(GRAVITY_STRENGTH * (1000 / (d * d + 100)));
    p.vel.add(force);

    // Slight orbital tendency (perpendicular nudge)
    let perp = createVector(-force.y, force.x).mult(0.05);
    p.vel.add(perp);

    p.vel.limit(6);
    p.pos.add(p.vel);
    p.life -= DECAY_RATE;

    // Size shrinks with life
    let sz = map(p.life, 0, 255, 1, p.maxSize);

    noStroke();
    let c = color(p.col);
    fill(red(c), green(c), blue(c), p.life);
    ellipse(p.pos.x, p.pos.y, sz);

    // Connecting lines to nearby particles
    if (i % 5 === 0) {
      for (let j = i + 1; j < min(i + 10, particles.length); j++) {
        let dist2 = p5.Vector.dist(p.pos, particles[j].pos);
        if (dist2 < 60) {
          stroke(red(c), green(c), blue(c), p.life * 0.2);
          strokeWeight(0.5);
          line(p.pos.x, p.pos.y, particles[j].pos.x, particles[j].pos.y);
        }
      }
    }

    if (p.life <= 0) particles.splice(i, 1);
  }

  // Draw attractor at mouse
  noStroke();
  fill(red(color(PALETTE.ink)), green(color(PALETTE.ink)), blue(color(PALETTE.ink)), 40);
  ellipse(mouseX, mouseY, 12);
}

function makeParticle(x, y) {
  let angle = random(TWO_PI);
  return {
    pos: createVector(x + random(-20, 20), y + random(-20, 20)),
    vel: p5.Vector.fromAngle(angle).mult(random(0.5, INITIAL_SPEED)),
    life: 255,
    maxSize: random(3, 10),
    col: random([PALETTE.accent, PALETTE.accentSecondary, PALETTE.accentLight]),
  };
}

// Click to create burst at cursor
function mousePressed() {
  for (let i = 0; i < 30; i++) {
    if (particles.length < MAX_PARTICLES + 50) {
      particles.push(makeParticle(mouseX, mouseY));
    }
  }
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveCanvas('particle-system-' + seed, 'png');
  }
  if (key === 'r' || key === 'R') {
    seed = floor(random(99999));
    randomSeed(seed);
    particles = [];
    background(PALETTE.paper);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(PALETTE.paper);
}
