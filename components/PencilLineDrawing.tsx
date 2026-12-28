"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/** Line weight on screen, whatever size the drawing is shown at. */
const STROKE_PX = 1.5;
/** A beat after the drawing comes into view before the pencil touches down, seconds. */
const START_DELAY = 0.1;
/** Time to draw the whole line, unless the page asks for another. */
const DRAW_TIME = 6;
/** Share of the drawing that has to be on screen before the pencil starts. */
const START_VISIBLE = 0.2;
/** Longest straight piece a curve is cut into when it is flattened, path units. */
const FLATTEN_STEP = 2;
/** Distance between the points the line is traced at, in path units. */
const SAMPLE_STEP = 3;
/** Half-width, in samples, of the stretch the pace is averaged over. */
const PACE_WINDOW = 14;
/** Turning per sample, radians, that counts as fine detail. */
const TIGHT_TURN = 0.22;
/** How much longer fine detail takes than an open sweep. */
const DETAIL_SLOWDOWN = 1.7;
/** Lengths over which the pencil gathers speed and comes to rest. */
const EASE_IN_LENGTH = 420;
const EASE_OUT_LENGTH = 260;
/** How far the pencil leans with its direction of travel, degrees. */
const PENCIL_LEAN = 6;

interface Trace {
  length: number;
  step: number;
  count: number;
  xs: Float32Array;
  ys: Float32Array;
  /** Share of the drawing time elapsed at each sample, 0 to 1. */
  times: Float32Array;
}

/**
 * The path as a fine polyline, worked out from its own numbers.
 *
 * The browser can answer the same question through getPointAtLength, but on
 * a path this long each call takes over a millisecond: asking for thousands
 * of points froze the page for seconds. This takes about a millisecond in all.
 * The path uses absolute M, L, H, V and C commands only.
 */
function flattenPath(d: string) {
  const xs: number[] = [];
  const ys: number[] = [];
  let x = 0;
  let y = 0;
  const lineTo = (toX: number, toY: number) => {
    x = toX;
    y = toY;
    xs.push(x);
    ys.push(y);
  };

  for (const [, command, text] of d.matchAll(/([MLHVC])([^MLHVC]*)/g)) {
    const n = (text.match(/-?\d*\.?\d+/g) ?? []).map(Number);

    if (command === "M" || command === "L") {
      for (let k = 0; k + 1 < n.length; k += 2) lineTo(n[k], n[k + 1]);
    } else if (command === "H") {
      for (const value of n) lineTo(value, y);
    } else if (command === "V") {
      for (const value of n) lineTo(x, value);
    } else {
      for (let k = 0; k + 5 < n.length; k += 6) {
        const x0 = x;
        const y0 = y;
        const [x1, y1, x2, y2, x3, y3] = n.slice(k, k + 6);
        // The control polygon is never shorter than the curve.
        const reach =
          Math.hypot(x1 - x0, y1 - y0) +
          Math.hypot(x2 - x1, y2 - y1) +
          Math.hypot(x3 - x2, y3 - y2);
        const pieces = Math.max(4, Math.ceil(reach / FLATTEN_STEP));

        for (let j = 1; j <= pieces; j += 1) {
          const t = j / pieces;
          const u = 1 - t;
          const a = u * u * u;
          const b = 3 * u * u * t;
          const c = 3 * u * t * t;
          const e = t * t * t;
          lineTo(a * x0 + b * x1 + c * x2 + e * x3, a * y0 + b * y1 + c * y2 + e * y3);
        }
      }
    }
  }

  return { xs, ys };
}

const cachedTraces = new Map<string, Trace>();

/**
 * Samples the path once, at even steps along its length, and works out its
 * pacing, the way a hand draws: quick through the open sweeps, slower
 * through the tight detail, and eased at both ends.
 */
function tracePath(d: string): Trace {
  const cached = cachedTraces.get(d);
  if (cached) return cached;

  const line = flattenPath(d);
  const pieces = line.xs.length - 1;
  const along = new Float64Array(pieces + 1);
  for (let i = 1; i <= pieces; i += 1) {
    along[i] =
      along[i - 1] + Math.hypot(line.xs[i] - line.xs[i - 1], line.ys[i] - line.ys[i - 1]);
  }

  const length = along[pieces];
  const count = Math.ceil(length / SAMPLE_STEP);
  const step = length / count;
  const xs = new Float32Array(count + 1);
  const ys = new Float32Array(count + 1);

  for (let i = 0, piece = 1; i <= count; i += 1) {
    const target = Math.min(length, i * step);
    while (piece < pieces && along[piece] < target) piece += 1;
    const span = along[piece] - along[piece - 1];
    const f = span > 0 ? (target - along[piece - 1]) / span : 0;
    xs[i] = line.xs[piece - 1] + (line.xs[piece] - line.xs[piece - 1]) * f;
    ys[i] = line.ys[piece - 1] + (line.ys[piece] - line.ys[piece - 1]) * f;
  }

  // Running total of how much the line turns, for windowed averages.
  const turned = new Float32Array(count + 2);
  for (let i = 1; i < count; i += 1) {
    const before = Math.atan2(ys[i] - ys[i - 1], xs[i] - xs[i - 1]);
    const after = Math.atan2(ys[i + 1] - ys[i], xs[i + 1] - xs[i]);
    let turn = Math.abs(after - before);
    if (turn > Math.PI) turn = 2 * Math.PI - turn;
    turned[i + 1] = turned[i] + turn;
  }
  turned[count + 1] = turned[count];

  const times = new Float32Array(count + 1);
  for (let i = 1; i <= count; i += 1) {
    const from = Math.max(0, i - PACE_WINDOW);
    const to = Math.min(count + 1, i + PACE_WINDOW);
    const turning = (turned[to] - turned[from]) / (to - from);
    let cost = 1 + DETAIL_SLOWDOWN * Math.min(1, turning / TIGHT_TURN);

    const drawn = i * step;
    const starting = 1 - Math.min(1, drawn / EASE_IN_LENGTH);
    const stopping = 1 - Math.min(1, (length - drawn) / EASE_OUT_LENGTH);
    cost *= 1 + 2.5 * starting * starting + 3 * stopping * stopping;

    times[i] = times[i - 1] + cost;
  }
  for (let i = 1; i <= count; i += 1) times[i] /= times[count];

  const trace = { length, step, count, xs, ys, times };
  cachedTraces.set(d, trace);
  return trace;
}

/** Position along the samples, as a fractional index, at a share of the time. */
function sampleAt(trace: Trace, time: number) {
  const { times, count } = trace;
  if (time <= 0) return 0;
  if (time >= 1) return count;

  let low = 0;
  let high = count;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (times[middle] <= time) low = middle;
    else high = middle;
  }
  const span = times[high] - times[low];
  return low + (span > 0 ? (time - times[low]) / span : 0);
}

interface PencilLineDrawingProps {
  /** One continuous line, as an SVG path of absolute M, L, H, V and C commands. */
  path: string;
  /** The path's own coordinate space. */
  width: number;
  height: number;
  /** Seconds to draw the whole line. */
  duration?: number;
  /** Class for the page's own placement of the drawing. */
  className?: string;
}

/**
 * A line drawing that a pencil draws in front of the visitor: it touches
 * down at the start of the line, follows it to the end and lifts away. It
 * starts once the drawing is on screen, so it also plays when it is reached
 * by scrolling or by moving between pages.
 *
 * Decorative: hidden from assistive technology, and with reduced motion it
 * is simply shown complete.
 */
export default function PencilLineDrawing({
  path: d,
  width,
  height,
  duration = DRAW_TIME,
  className,
}: PencilLineDrawingProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const canvas = root?.querySelector<HTMLElement>(".line-drawing-canvas");
      const path = root?.querySelector<SVGPathElement>(".line-drawing-line");
      const pencil = root?.querySelector<HTMLElement>(".line-drawing-pencil");
      const glyph = pencil?.querySelector<SVGSVGElement>("svg");
      if (!root || !canvas || !path || !pencil || !glyph) return;

      const trace = tracePath(d);
      // Dashes are measured against the same length as the pencil's position.
      path.setAttribute("pathLength", trace.length.toFixed(2));
      const state = { time: 0 };
      let scale = canvas.clientWidth / width;
      let finished = false;

      const render = () => {
        const at = sampleAt(trace, state.time);
        const i = Math.min(trace.count - 1, Math.floor(at));
        const f = at - i;
        const x = trace.xs[i] + (trace.xs[i + 1] - trace.xs[i]) * f;
        const y = trace.ys[i] + (trace.ys[i + 1] - trace.ys[i]) * f;

        path.style.strokeDasharray = `${(at * trace.step).toFixed(2)} ${trace.length + 10}`;

        // The pencil leans a little into whichever way it is heading.
        const back = Math.max(0, i - 5);
        const ahead = Math.min(trace.count, i + 6);
        const dx = trace.xs[ahead] - trace.xs[back];
        const dy = trace.ys[ahead] - trace.ys[back];
        const lean = (dx / (Math.hypot(dx, dy) || 1)) * PENCIL_LEAN;

        pencil.style.transform = `translate3d(${(x * scale).toFixed(2)}px, ${(y * scale).toFixed(2)}px, 0) rotate(${lean.toFixed(2)}deg)`;
      };

      const fit = () => {
        scale = canvas.clientWidth / width || 1;
        path.style.strokeWidth = (STROKE_PX / scale).toFixed(3);
        if (!finished) render();
      };
      const resizeObserver = new ResizeObserver(fit);
      resizeObserver.observe(canvas);
      fit();

      const showComplete = () => {
        finished = true;
        path.style.strokeDasharray = "none";
        path.style.opacity = "1";
        // Out of the layout, so it cannot widen the page from the right edge.
        pencil.style.display = "none";
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        showComplete();
        return () => resizeObserver.disconnect();
      }

      // Where the drawing is shown larger than the screen, its start lies off
      // the left edge: begin where the line comes into view instead of
      // drawing where nobody can see.
      const canvasLeft = canvas.getBoundingClientRect().left;
      let entry = 0;
      for (let i = trace.count; i > 0; i -= 1) {
        if (canvasLeft + trace.xs[i] * scale < -2) {
          entry = i;
          break;
        }
      }
      state.time = trace.times[entry];
      render();

      const timeline = gsap.timeline({ paused: true, onComplete: showComplete });

      // Touch down, draw, lift away.
      timeline.fromTo(
        glyph,
        { autoAlpha: 0, x: 12, y: -18 },
        { autoAlpha: 1, x: 0, y: 0, duration: 0.3, ease: "power2.out" },
        START_DELAY
      );
      timeline.set(path, { opacity: 1 }, ">-0.08");
      timeline.to(
        state,
        {
          time: 1,
          duration: duration * (1 - state.time),
          ease: "none",
          onUpdate: render,
        },
        "<"
      );
      timeline.to(
        glyph,
        { autoAlpha: 0, x: 4, y: -24, duration: 0.55, ease: "power2.in" },
        ">+0.15"
      );

      // Start when the drawing is in front of the visitor, not before.
      const viewObserver = new IntersectionObserver(
        (entries) => {
          if (!entries.some((item) => item.isIntersecting)) return;
          viewObserver.disconnect();
          timeline.play();
        },
        { threshold: START_VISIBLE }
      );
      viewObserver.observe(root);

      return () => {
        resizeObserver.disconnect();
        viewObserver.disconnect();
      };
    },
    { dependencies: [d, width, duration] }
  );

  return (
    <div
      ref={rootRef}
      className={className ? `line-drawing ${className}` : "line-drawing"}
      aria-hidden="true"
    >
      <div className="line-drawing-canvas" style={{ aspectRatio: `${width} / ${height}` }}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          fill="none"
          preserveAspectRatio="xMinYMin meet"
        >
          <path
            className="line-drawing-line"
            d={d}
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ strokeDasharray: "0 99999", opacity: 0 }}
          />
        </svg>

        {/* The pencil: its tip sits on the end of the line. */}
        <div className="line-drawing-pencil">
          <svg viewBox="-8 -56 64 64" style={{ visibility: "hidden" }}>
            <g transform="rotate(-57)">
              <rect x="46" y="-4.5" width="5.5" height="9" rx="2.2" fill="#e2a69b" />
              <rect x="42" y="-4.5" width="4" height="9" fill="#c9ccd1" />
              <rect x="14" y="-4.5" width="28" height="9" style={{ fill: "var(--brand-accent)" }} />
              <rect x="14" y="-4.5" width="28" height="3" style={{ fill: "var(--brand-accent-light)" }} />
              <rect x="14" y="1.5" width="28" height="3" style={{ fill: "var(--brand-accent-dark)" }} />
              <path d="M4.2 -1.35 14 -4.5 V4.5 L4.2 1.35 Z" fill="#f6e3c8" />
              <path d="M0 0 4.2 -1.35 V1.35 Z" fill="currentColor" />
              <path
                d="M0 0 14 -4.5 H49.3 A2.2 2.2 0 0 1 51.5 -2.3 V2.3 A2.2 2.2 0 0 1 49.3 4.5 H14 Z M14 -4.5 V4.5 M42 -4.5 V4.5 M46 -4.5 V4.5"
                fill="none"
                stroke="#17191b"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Without scripts there is nothing to draw it: show it complete. */}
      <noscript>
        <style>{`.line-drawing-line{opacity:1!important;stroke-dasharray:none!important}`}</style>
      </noscript>
    </div>
  );
}
