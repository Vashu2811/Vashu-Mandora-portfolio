/**
 * Head-on collision for the contact page entrance: two spheres roll in from
 * opposite sides, meet in the middle, flatten against each other, rebound
 * with a small hop and roll to rest.
 *
 * The whole run is computed up front with a fixed time step and then played
 * back by time. That makes it identical on every device, immune to dropped
 * frames, and gives the caller the exact moment of impact.
 *
 * Everything is measured in radii, so a phone and a wide desktop play the
 * same collision at different sizes.
 */

export interface CollisionInput {
  /** Sphere radius, px. */
  radius: number;
  /** Where the spheres meet, px. */
  centerX: number;
  /** Distance from the meeting point to each sphere's starting centre, px. */
  reach: number;
}

export interface SphereState {
  /** Centre, px. */
  x: number;
  /** Height off the floor, px. */
  lift: number;
  angle: number;
  /** Shape: below 1 is flattened along that axis, above 1 is stretched. */
  scaleX: number;
  scaleY: number;
}

export interface CollisionSimulation {
  /** Seconds until both spheres are at rest. */
  duration: number;
  /** Second at which the spheres touch. */
  impactTime: number;
  /** Index 0 comes from the left, index 1 from the right. */
  sample(time: number, sphere: number, out: SphereState): SphereState;
}

// Speeds are radii per second.
const ENTRY_SPEED = 5;
const IMPACT_SPEED = 15;
/** Low: heavy bodies keep little of their speed. */
const RESTITUTION = 0.25;
/** The left sphere is a touch heavier, so the rebound is not a mirror image. */
const MASS = [1.06, 1];
/** Upward kick each sphere takes from the impact. */
const HOP = [2.6, 3.2];
const GRAVITY = 30;
/** Rolling resistance after the rebound, radii/s². */
const ROLL_DRAG = 22;

/** How long the spheres stay pressed together, and how far they flatten. */
const CONTACT_TIME = 0.075;
const CONTACT_SQUASH = 0.16;
const MAX_STRETCH = 0.05;
/** Share of the landing speed that goes into flattening on touchdown. */
const LANDING_KICK = 0.5;
/** Spring that rings the shape back to round. */
const SPRING = 1100;
const DAMPING = 25;

/** How quickly spin catches up with travel: on the floor, and in the air. */
const GRIP = 14;
const AIR_GRIP = 3;
/** Rotation each sphere comes to rest at, so its label ends up level. */
const REST_ANGLE = [-0.08, 0.06];

const STEP = 1 / 240;
const STRIDE = 2;
const FRAME_TIME = STEP * STRIDE;
const MAX_TIME = 6;
const SETTLE_TIME = 0.1;
const FIELDS = 5;

interface Body {
  /** Position in radii from the meeting point; negative is left of it. */
  u: number;
  v: number;
  lift: number;
  liftSpeed: number;
  angle: number;
  spin: number;
  /** Flattening along the line of travel, from the collision. */
  squash: number;
  squashSpeed: number;
  /** Flattening against the floor, from landing. */
  press: number;
  pressSpeed: number;
  stretch: number;
}

export function simulateCollision({
  radius,
  centerX,
  reach,
}: CollisionInput): CollisionSimulation {
  const start = Math.max(reach / radius, 1.5);
  // Constant push towards the centre, sized so impact happens at full speed.
  const push = (IMPACT_SPEED ** 2 - ENTRY_SPEED ** 2) / (2 * (start - 1));

  const bodies: Body[] = [-1, 1].map((side) => ({
    u: side * start,
    v: -side * ENTRY_SPEED,
    lift: 0,
    liftSpeed: 0,
    angle: 0,
    spin: -side * ENTRY_SPEED,
    squash: 0,
    squashSpeed: 0,
    press: 0,
    pressSpeed: 0,
    stretch: 0,
  }));

  const frames: number[] = [];
  const record = () => {
    for (const body of bodies) {
      frames.push(
        centerX + body.u * radius,
        body.lift * radius,
        body.angle,
        1 - body.squash + body.press * 0.5 + body.stretch,
        1 + body.squash * 0.55 - body.press - body.stretch * 0.5
      );
    }
  };

  let phase: "approach" | "contact" | "free" = "approach";
  let time = 0;
  let impactTime = 0;
  let contactClock = 0;
  let quiet = 0;

  for (let step = 0; time < MAX_TIME && quiet < SETTLE_TIME; step += 1) {
    if (step % STRIDE === 0) record();

    if (phase === "approach") {
      bodies.forEach((body, index) => {
        const inward = index === 0 ? 1 : -1;
        body.v += inward * push * STEP;
        body.u += body.v * STEP;
        body.stretch = Math.min(Math.abs(body.v) / IMPACT_SPEED, 1) * MAX_STRETCH;
      });

      if (bodies[1].u - bodies[0].u <= 2) {
        bodies[0].u = -1;
        bodies[1].u = 1;
        for (const body of bodies) body.stretch = 0;
        impactTime = time;
        phase = "contact";
      }
    } else if (phase === "contact") {
      // Pressed together: both flatten, recover, then part.
      contactClock += STEP;
      const progress = Math.min(contactClock / CONTACT_TIME, 1);
      for (const body of bodies) {
        body.squash = CONTACT_SQUASH * Math.sin(Math.PI * progress);
      }

      if (progress >= 1) {
        const [a, b] = bodies;
        const [massA, massB] = MASS;
        const momentum = massA * a.v + massB * b.v;
        const closing = a.v - b.v;
        a.v = (momentum - massB * RESTITUTION * closing) / (massA + massB);
        b.v = (momentum + massA * RESTITUTION * closing) / (massA + massB);

        bodies.forEach((body, index) => {
          body.squash = 0;
          // They part still expanding, so the shape rings briefly.
          body.squashSpeed = (-CONTACT_SQUASH * Math.PI * 0.45) / CONTACT_TIME;
          body.liftSpeed = HOP[index];
        });
        phase = "free";
      }
    } else {
      for (const body of bodies) {
        if (body.lift > 0 || body.liftSpeed > 0) {
          body.liftSpeed -= GRAVITY * STEP;
          body.lift += body.liftSpeed * STEP;
          if (body.lift <= 0) {
            body.lift = 0;
            body.pressSpeed += -body.liftSpeed * LANDING_KICK;
            body.liftSpeed = 0;
          }
        } else {
          const drag = ROLL_DRAG * STEP;
          body.v = Math.abs(body.v) <= drag ? 0 : body.v - Math.sign(body.v) * drag;
        }
        body.u += body.v * STEP;

        body.squashSpeed += (-SPRING * body.squash - DAMPING * body.squashSpeed) * STEP;
        body.squash += body.squashSpeed * STEP;
        body.pressSpeed += (-SPRING * body.press - DAMPING * body.pressSpeed) * STEP;
        body.press += body.pressSpeed * STEP;
      }
    }

    // Rolling: spin follows travel, loosely while airborne.
    for (const body of bodies) {
      const grip = body.lift > 0 ? AIR_GRIP : GRIP;
      body.spin += (body.v - body.spin) * Math.min(1, grip * STEP);
      body.angle += body.spin * STEP;
    }

    time += STEP;

    const still =
      phase === "free" &&
      bodies.every(
        (body) =>
          body.v === 0 &&
          body.lift === 0 &&
          Math.abs(body.squash) < 0.003 &&
          Math.abs(body.squashSpeed) < 0.05 &&
          Math.abs(body.press) < 0.003 &&
          Math.abs(body.pressSpeed) < 0.05
      );
    quiet = still ? quiet + STEP : 0;
  }

  for (const body of bodies) {
    body.squash = 0;
    body.press = 0;
  }
  record();

  const count = bodies.length;
  const frameCount = frames.length / (count * FIELDS);
  const data = Float32Array.from(frames);
  const turn = bodies.map((body, index) => REST_ANGLE[index] - body.angle);

  return {
    duration: (frameCount - 1) * FRAME_TIME,
    impactTime,
    sample(sampleTime, sphere, out) {
      const position = Math.min(Math.max(sampleTime / FRAME_TIME, 0), frameCount - 1);
      const frame = Math.floor(position);
      const blend = position - frame;
      const from = (frame * count + sphere) * FIELDS;
      const to = (Math.min(frame + 1, frameCount - 1) * count + sphere) * FIELDS;
      const mix = (field: number) =>
        data[from + field] + (data[to + field] - data[from + field]) * blend;

      out.x = mix(0);
      out.lift = mix(1);
      out.angle = mix(2) + turn[sphere];
      out.scaleX = mix(3);
      out.scaleY = mix(4);
      return out;
    },
  };
}
