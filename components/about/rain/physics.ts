/**
 * A small physics world for the site's technology rain: discs that fall,
 * roll, bounce off each other, off fixed boxes and off the ground, and can
 * be carried by the pointer. Written for a few dozen discs, where checking
 * every pair is cheaper than anything cleverer, so the site needs no physics
 * library.
 *
 * The world is as wide as the page and open at the top. Units are CSS
 * pixels and seconds, measured from the top left of the document. Angles
 * are radians, clockwise on screen.
 */

/** Something solid that does not move: a piece of the page. */
export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface Disc {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  radius: number;
  /** In the world. False while the disc is waiting to fall. */
  active: boolean;
  /** Passing behind the page: it goes through boxes, not through discs. */
  ghost: boolean;
  /** Touched a box during the last step. */
  onBox: boolean;
  /** Lying on top of a box: which way its surface carries the disc off. */
  slide: number;
  /** Carried by the pointer, which is pulling it towards (holdX, holdY). */
  held: boolean;
  holdX: number;
  holdY: number;
  /** Touched a wall or another disc during the last step. */
  touching: boolean;
  /** Where it was at the last stillness check. */
  seenX: number;
  seenY: number;
  seenAngle: number;
}

export interface World {
  width: number;
  /** The floor: nothing goes below it. */
  ground: number;
  boxes: Box[];
  discs: Disc[];
  /** Nothing is moving: stepping can stop until something disturbs it. */
  asleep: boolean;
  /** Time since the last stillness check, and how many in a row were still. */
  checkClock: number;
  stillChecks: number;
}

const GRAVITY = 2200;
/** How much speed survives a bounce. */
const BOUNCE = 0.42;
/** Impacts slower than this do not bounce, so resting discs stay at rest. */
const REST_SPEED = 90;
const FRICTION = 0.4;
/** Speed lost per second: through the air, and while touching something. */
const AIR_DRAG = 0.1;
const CONTACT_DRAG = 1.2;
const AIR_SPIN_DRAG = 0.5;
const ROLL_DRAG = 1.2;
/** Rolling resistance: spin lost per second on contact, whatever the speed,
    so that a rolling disc comes to a stop instead of creeping forever. */
const ROLL_STOP = 9;
const MAX_SPEED = 3000;
/** Fastest a disc falls on its own, so the rain stays easy to follow. */
const FALL_SPEED = 820;
/** The tops of boxes shed what lands on them, as if slightly crowned: the
    sideways pull on a disc lying there. */
const SHED = 1500;
/** A disc balanced squarely on another is pushed off it with this share of
    that force, towards the middle of the page: no neat towers by the walls. */
const TOPPLE = 0.3;
/** How far off centre still counts as squarely on top, as a share of the
    two radii together. */
const SQUARE = 0.12;
/** How hard a carried disc is pulled to the pointer, per second. */
const HOLD_PULL = 24;
/** A carried disc pushes others aside as if it were this much heavier. */
const HOLD_WEIGHT = 8;
/** Two things this close count as touching, so that discs lying against
    each other or on the floor stay in contact from one step to the next. */
const TOUCH = 0.5;
/** Overlap that is left alone, and the share of the rest undone per step. */
const SLOP = 0.25;
const CORRECTION = 0.35;
/** How much heavier a disc acts towards one resting right on top of it. */
const CARRY = 0.85;
/** Share of one step's gravity below which a disc in contact is at rest. */
const REST_SHARE = 0.3;
/** A disc at rest that turns slower than this does not turn at all. */
const SPIN_REST = 1.5;
/** Stillness: checked this often; still means moving less than this. */
const CHECK_EVERY = 0.2;
const STILL_DISTANCE = 0.7;
const STILL_TURN = 0.04;
const CHECKS_TO_SLEEP = 3;

export function createDisc(radius: number): Disc {
  return {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    spin: 0,
    radius,
    active: false,
    ghost: false,
    onBox: false,
    slide: 0,
    held: false,
    holdX: 0,
    holdY: 0,
    touching: false,
    seenX: 0,
    seenY: 0,
    seenAngle: 0,
  };
}

export function createWorld(width: number, ground: number, discs: Disc[]): World {
  return { width, ground, boxes: [], discs, asleep: false, checkClock: 0, stillChecks: 0 };
}

/** Something changed: start moving again. */
export function wake(world: World) {
  world.asleep = false;
  world.checkClock = 0;
  world.stillChecks = 0;
}

/** Contacts found in the current step, as parallel lists. */
const MAX_CONTACTS = 1024;
const contactA = new Int16Array(MAX_CONTACTS);
const contactB = new Int16Array(MAX_CONTACTS);
const contactNx = new Float32Array(MAX_CONTACTS);
const contactNy = new Float32Array(MAX_CONTACTS);
const contactDepth = new Float32Array(MAX_CONTACTS);
let contactCount = 0;

/**
 * Notes that disc `a` touches something along the unit normal (nx, ny),
 * which points from the disc towards it, overlapping it by `depth` (below
 * zero when they are only close). `b` is the other disc, or -1 for a wall.
 */
function addContact(discs: Disc[], a: number, b: number, nx: number, ny: number, depth: number) {
  discs[a].touching = true;
  if (b >= 0) discs[b].touching = true;
  if (contactCount >= MAX_CONTACTS) return;
  contactA[contactCount] = a;
  contactB[contactCount] = b;
  contactNx[contactCount] = nx;
  contactNy[contactCount] = ny;
  contactDepth[contactCount] = depth;
  contactCount += 1;
}

/**
 * How much of a contact's correction a disc takes, against the other's.
 * `towardsY` is the vertical part of the direction from this disc to the
 * other: negative when the other lies on top of it. A disc that is carrying
 * another takes less, as if it were heavier, which is what lets a pile stand
 * instead of slowly sinking into itself.
 */
function shareOf(disc: Disc, other: Disc | null, towardsY: number) {
  if (disc.held) return 1 / HOLD_WEIGHT;
  if (!other || other.held || towardsY >= 0) return 1;
  return 1 + CARRY * towardsY;
}

/** Settles one contact: stops the two closing in, bounces them, grips. */
function solveContact(discs: Disc[], index: number) {
  const a = discs[contactA[index]];
  const b = contactB[index] >= 0 ? discs[contactB[index]] : null;
  const nx = contactNx[index];
  const ny = contactNy[index];
  const tx = -ny;
  const ty = nx;
  const rvx = a.vx - (b ? b.vx : 0);
  const rvy = a.vy - (b ? b.vy : 0);
  const closing = rvx * nx + rvy * ny;
  if (closing <= 0) return;

  const resting = closing <= REST_SPEED;
  const bounce = resting ? 0 : BOUNCE;
  const weightA = shareOf(a, b, resting ? ny : 0);
  const weightB = b ? shareOf(b, a, resting ? -ny : 0) : 0;
  const weight = weightA + weightB;

  const hit = ((1 + bounce) * closing) / weight;
  a.vx -= hit * weightA * nx;
  a.vy -= hit * weightA * ny;
  if (b) {
    b.vx += hit * weightB * nx;
    b.vy += hit * weightB * ny;
  }

  // Friction at the point of contact, which also turns sliding into rolling.
  // A solid disc: turning it takes half as much as moving it, which is the
  // 3 here. Grip is limited by how hard the two are pressed together.
  const sliding =
    rvx * tx + rvy * ty + a.spin * a.radius + (b ? b.spin * b.radius : 0);
  const limit = FRICTION * hit;
  const grip = Math.max(-limit, Math.min(limit, -sliding / (3 * weight)));
  a.vx += grip * weightA * tx;
  a.vy += grip * weightA * ty;
  a.spin += (2 * grip * weightA) / a.radius;
  if (b) {
    b.vx -= grip * weightB * tx;
    b.vy -= grip * weightB * ty;
    b.spin += (2 * grip * weightB) / b.radius;
  }
}

/** Advances the world by `dt` seconds, a small fixed step. */
export function step(world: World, dt: number, passes: number) {
  if (world.asleep) return;
  const { discs, boxes, width, ground } = world;
  const count = discs.length;

  for (let i = 0; i < count; i += 1) {
    const d = discs[i];
    if (!d.active) continue;

    if (d.held) {
      d.vx = (d.holdX - d.x) * HOLD_PULL;
      d.vy = (d.holdY - d.y) * HOLD_PULL;
      d.spin *= 1 - Math.min(1, 6 * dt);
    } else {
      d.vy += GRAVITY * dt;
      d.vx += d.slide * SHED * dt;
      if (d.vy > FALL_SPEED) d.vy = FALL_SPEED;
      if (d.touching) {
        d.vx *= 1 - CONTACT_DRAG * dt;
        d.vy *= 1 - CONTACT_DRAG * dt;
        d.spin *= 1 - ROLL_DRAG * dt;
        const lost = ROLL_STOP * dt;
        d.spin = d.spin > lost ? d.spin - lost : d.spin < -lost ? d.spin + lost : 0;
      } else {
        d.vx *= 1 - AIR_DRAG * dt;
        d.vy *= 1 - AIR_DRAG * dt;
        d.spin *= 1 - AIR_SPIN_DRAG * dt;
      }
    }

    const speed = Math.hypot(d.vx, d.vy);
    if (speed > MAX_SPEED) {
      d.vx *= MAX_SPEED / speed;
      d.vy *= MAX_SPEED / speed;
    }
    d.touching = false;
    d.onBox = false;
    d.slide = 0;
  }

  // Find what touches what, once, before anything moves: a disc at rest
  // then has its share of gravity taken back out before it can sink.
  contactCount = 0;
  for (let i = 0; i < count; i += 1) {
    const a = discs[i];
    if (!a.active) continue;
    const r = a.radius;

    if (a.y + r > ground - TOUCH) addContact(discs, i, -1, 0, 1, a.y + r - ground);
    if (a.x - r < TOUCH) addContact(discs, i, -1, -1, 0, r - a.x);
    if (a.x + r > width - TOUCH) addContact(discs, i, -1, 1, 0, a.x + r - width);

    // The page. A disc in the hand, or passing behind, goes through it.
    if (!a.held && !a.ghost) {
      const near = r + TOUCH;
      for (let k = 0; k < boxes.length; k += 1) {
        const box = boxes[k];
        if (
          a.y + near < box.top ||
          a.y - near > box.bottom ||
          a.x + near < box.left ||
          a.x - near > box.right
        ) {
          continue;
        }

        // From the disc's centre to the nearest point of the box.
        const dx = Math.min(box.right, Math.max(box.left, a.x)) - a.x;
        const dy = Math.min(box.bottom, Math.max(box.top, a.y)) - a.y;
        const gap = dx * dx + dy * dy;

        if (gap > 0.0001) {
          if (gap >= near * near) continue;
          const distance = Math.sqrt(gap);
          addContact(discs, i, -1, dx / distance, dy / distance, r - distance);
          // On the box only if the box holds it up: one that merely leans
          // against a side is lying on whatever is under it.
          if (dy > r * 0.2) a.onBox = true;

          // Lying on the top: carried towards the nearer end, if there is
          // room to fall off there.
          if (dx === 0 && dy > 0) {
            const room = 2 * r + 6;
            const leftOpen = box.left > room;
            const rightOpen = width - box.right > room;
            const nearer = a.x < (box.left + box.right) / 2 ? -1 : 1;
            a.slide =
              nearer < 0 ? (leftOpen ? -1 : rightOpen ? 1 : 0) : rightOpen ? 1 : leftOpen ? -1 : 0;
          }
        } else {
          // The centre is inside: out through the nearest side.
          const toLeft = a.x - box.left;
          const toRight = box.right - a.x;
          const toTop = a.y - box.top;
          const toBottom = box.bottom - a.y;
          const least = Math.min(toLeft, toRight, toTop, toBottom);
          a.onBox = true;
          if (least === toTop) addContact(discs, i, -1, 0, 1, r + toTop);
          else if (least === toLeft) addContact(discs, i, -1, 1, 0, r + toLeft);
          else if (least === toRight) addContact(discs, i, -1, -1, 0, r + toRight);
          else addContact(discs, i, -1, 0, -1, r + toBottom);
        }
      }
    }

    for (let j = i + 1; j < count; j += 1) {
      const b = discs[j];
      if (!b.active) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const reach = r + b.radius;
      const near = reach + TOUCH;
      if (dx > near || dx < -near || dy > near || dy < -near) continue;
      const gap = dx * dx + dy * dy;
      if (gap >= near * near) continue;
      const distance = Math.sqrt(gap);
      // Exactly on top of each other: any direction will do.
      if (distance < 0.0001) addContact(discs, i, j, 1, 0, reach);
      else addContact(discs, i, j, dx / distance, dy / distance, reach - distance);

      if (dx < reach * SQUARE && dx > -reach * SQUARE) {
        const upper = dy > 0 ? a : b;
        if (upper.slide === 0 && !upper.held) upper.slide = upper.x < width / 2 ? TOPPLE : -TOPPLE;
      }
    }
  }

  // Then settle the contacts against each other, a few times over.
  for (let pass = 0; pass < passes; pass += 1) {
    for (let k = 0; k < contactCount; k += 1) solveContact(discs, k);
  }

  // Static friction. A disc in contact that the step left barely moving,
  // slower than part of what gravity alone adds in one step, is at rest: it
  // stays put instead of creeping, and does not turn on the spot. One with
  // nothing under it gains the full step's worth and falls as usual.
  const atRest = REST_SHARE * GRAVITY * dt;
  for (let i = 0; i < count; i += 1) {
    const d = discs[i];
    if (!d.touching || d.held) continue;
    if (d.vx * d.vx + d.vy * d.vy < atRest * atRest) {
      d.vx = 0;
      d.vy = 0;
      if (d.spin < SPIN_REST && d.spin > -SPIN_REST) d.spin = 0;
    }
  }

  // Move.
  for (let i = 0; i < count; i += 1) {
    const d = discs[i];
    if (!d.active) continue;
    d.x += d.vx * dt;
    d.y += d.vy * dt;
    d.angle += d.spin * dt;
  }

  // Whatever overlap is left is eased apart directly. Speeds are not
  // touched, so a pile at rest reads as at rest.
  for (let k = 0; k < contactCount; k += 1) {
    const depth = contactDepth[k];
    if (depth <= SLOP) continue;
    const a = discs[contactA[k]];
    const b = contactB[k] >= 0 ? discs[contactB[k]] : null;
    const weightA = shareOf(a, b, contactNy[k]);
    const weightB = b ? shareOf(b, a, -contactNy[k]) : 0;
    const move = (CORRECTION * (depth - SLOP)) / (weightA + weightB);
    a.x -= contactNx[k] * move * weightA;
    a.y -= contactNy[k] * move * weightA;
    if (b) {
      b.x += contactNx[k] * move * weightB;
      b.y += contactNy[k] * move * weightB;
    }
  }

  // That can leave a disc a hair outside: the walls have the last word.
  for (let i = 0; i < count; i += 1) {
    const d = discs[i];
    if (!d.active) continue;
    d.x = Math.min(width - d.radius, Math.max(d.radius, d.x));
    if (d.y > ground - d.radius) d.y = ground - d.radius;
  }

  // Has everything come to rest? Judged by how far things actually moved,
  // which ignores the small speeds that gravity and contact trade each step.
  world.checkClock += dt;
  if (world.checkClock < CHECK_EVERY) return;
  world.checkClock = 0;

  let still = true;
  for (let i = 0; i < count; i += 1) {
    const d = discs[i];
    if (!d.active) continue;
    if (
      d.held ||
      // Lying on the page is a pause, not a resting place.
      (d.onBox && !d.ghost) ||
      Math.abs(d.x - d.seenX) > STILL_DISTANCE ||
      Math.abs(d.y - d.seenY) > STILL_DISTANCE ||
      Math.abs(d.angle - d.seenAngle) > STILL_TURN
    ) {
      still = false;
    }
    d.seenX = d.x;
    d.seenY = d.y;
    d.seenAngle = d.angle;
  }

  world.stillChecks = still ? world.stillChecks + 1 : 0;
  if (world.stillChecks >= CHECKS_TO_SLEEP) {
    world.asleep = true;
    for (let i = 0; i < count; i += 1) {
      discs[i].vx = 0;
      discs[i].vy = 0;
      discs[i].spin = 0;
    }
  }
}
