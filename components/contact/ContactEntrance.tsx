"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";
import { ARROW_HEAD_PATH, PATH_CONFIGS } from "@/components/SectionConnector";
import { simulateCollision, type SphereState } from "./sphere-physics";

gsap.registerPlugin(useGSAP);

const SPHERES = [
  { side: "left", tone: "neutral", label: "Us" },
  { side: "right", tone: "accent", label: "You" },
] as const;

/**
 * The arrow is the home page's section connector: same path, same head,
 * mirrored the same way. Only its first sweep is drawn, which ends pointing
 * right and slightly down, at the form.
 */
const ARROW_PATH = PATH_CONFIGS["center-to-center"].normal;
/** Share of the path's length that is drawn. */
const ARROW_END = 0.5;
/** Crop around the drawn part, in the path's own units. */
const ARROW_BOX = { x: 486, y: -8, width: 344, height: 348 };

/** Empty background before anything moves, seconds. */
const OPENING_PAUSE = 0.25;
/** From the first touch to the section starting to appear. */
const REVEAL_DELAY = 0.16;
const REVEAL_TIME = 1;
const ARROW_DRAW_TIME = 1;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

interface ContactEntranceProps {
  /** The contact section: one left and one right `ContactEntranceSide`. */
  children: ReactNode;
  /** Stacked phone layout: a shorter slide, since the sides sit above each other. */
  compact?: boolean;
  /**
   * Whether the entrance has already run. Owned by the page so that swapping
   * between the phone and desktop layouts does not play it a second time.
   */
  played: boolean;
  onPlayed: () => void;
}

/**
 * Entrance for the whole contact section. The page opens on its bare
 * background; two spheres roll in from outside the left and right edges and
 * collide in the middle; out of the collision the left content slides in
 * from the left and the form from the right.
 *
 * Both sides are in the layout from the first paint, hidden, so nothing
 * shifts when they appear. With reduced motion they simply fade in.
 */
export default function ContactEntrance({
  children,
  compact = false,
  played,
  onPlayed,
}: ContactEntranceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Runs once per mount: re-renders of the page (typing, sending, toasts)
  // never restart it.
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const sides = gsap.utils.toArray<HTMLElement>(".contact-entrance-side", root);
      const leftSide = sides.find((side) => side.dataset.side === "left");
      const rightSide = sides.find((side) => side.dataset.side === "right");
      const path = root.querySelector<SVGPathElement>(".contact-entrance-arrow path");
      const head = root.querySelector<SVGGElement>(".contact-entrance-arrow g");
      let pathLength = 0;

      const drawArrow = (progress: number) => {
        if (!path || !head) return;
        pathLength ||= path.getTotalLength();
        const length = pathLength * ARROW_END * progress;

        path.style.strokeDasharray = `${length} ${pathLength}`;
        path.style.opacity = progress > 0 ? "1" : "0";

        // The head rides the end of the line, turned along the curve.
        const tip = path.getPointAtLength(length);
        const before = path.getPointAtLength(Math.max(0, length - 1.5));
        const after = path.getPointAtLength(length + 1.5);
        const angle =
          (Math.atan2(after.y - before.y, after.x - before.x) * 180) / Math.PI - 90;
        head.setAttribute(
          "transform",
          `translate(${tip.x.toFixed(2)} ${tip.y.toFixed(2)}) rotate(${angle.toFixed(2)})`
        );
        head.style.opacity = progress > 0.03 ? "1" : "0";
      };

      if (played) {
        drawArrow(1);
        return;
      }

      const finish = () => {
        // Set here as well as through React, so the content cannot blink out
        // between the inline styles being cleared and the next render.
        root.dataset.state = "done";
        // Only what the entrance set: the sides may carry styles of their own.
        gsap.set(sides, { clearProps: "opacity,visibility,transform,transformOrigin" });
        drawArrow(1);
        onPlayed();
      };

      // --- Where the collision happens --------------------------------------
      const rootBox = root.getBoundingClientRect();
      const viewWidth = document.documentElement.clientWidth;
      const viewHeight = window.innerHeight;
      const r = clamp(viewWidth * 0.052, 44, 96);

      // Centre of the part of the section that is on screen, below the header.
      const visibleTop = Math.max(rootBox.top, 96);
      const visibleBottom = Math.min(rootBox.bottom, viewHeight);
      const centerX = viewWidth / 2;
      const centerY = (visibleTop + visibleBottom) / 2 - rootBox.top;
      const floor = centerY + r;

      const stage = stageRef.current;
      const roomToPlay = visibleBottom - visibleTop >= r * 4 + 40;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reducedMotion || !roomToPlay || !stage || !leftSide || !rightSide) {
        // No moving objects: the section fades in where it stands.
        drawArrow(1);
        gsap.fromTo(
          sides,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.45, ease: "power1.out", onComplete: finish }
        );
        return;
      }

      // The spheres start fully outside the left and right edges.
      const sim = simulateCollision({ radius: r, centerX, reach: centerX + r + 24 });

      // The stage spans the viewport and clips at its sides, so spheres
      // waiting off screen never make the page wider.
      stage.style.left = `${-rootBox.left}px`;
      stage.style.width = `${viewWidth}px`;
      stage.style.fontSize = `${r}px`;

      const spheres = gsap.utils.toArray<HTMLElement>(".contact-sphere", stage);
      const bodies = gsap.utils.toArray<HTMLElement>(".contact-sphere-body", stage);
      const skins = gsap.utils.toArray<HTMLElement>(".contact-sphere-skin", stage);
      const shadows = gsap.utils.toArray<HTMLElement>(".contact-sphere-shadow", stage);
      const ring = stage.querySelector<HTMLElement>(".contact-impact-ring");
      const glow = stage.querySelector<HTMLElement>(".contact-impact-glow");

      // --- Sphere playback -------------------------------------------------
      const state: SphereState = { x: 0, lift: 0, angle: 0, scaleX: 1, scaleY: 1 };
      const clock = { time: 0 };
      /** 0 while the spheres are solid, 1 once they have dissolved. */
      const melt = { amount: 0 };

      const renderSpheres = () => {
        const solid = 1 - melt.amount;

        for (let index = 0; index < spheres.length; index += 1) {
          sim.sample(clock.time, index, state);

          const sphere = spheres[index];
          sphere.style.translate = `${(state.x - r).toFixed(2)}px ${(floor - r * 2 - state.lift).toFixed(2)}px`;
          sphere.style.scale = (1 + melt.amount * 0.22).toFixed(4);
          sphere.style.opacity = solid.toFixed(3);
          sphere.style.filter = melt.amount > 0 ? `blur(${(melt.amount * r * 0.12).toFixed(2)}px)` : "";
          bodies[index].style.transform = `scale(${state.scaleX.toFixed(4)}, ${state.scaleY.toFixed(4)})`;
          skins[index].style.transform = `rotate(${state.angle.toFixed(4)}rad)`;

          // The shadow loosens and fades a little while the sphere is in the air.
          const height = clamp(state.lift / (r * 0.6), 0, 1);
          const shadow = shadows[index];
          shadow.style.transform = `translate3d(${(state.x + r * 0.14).toFixed(2)}px, ${floor.toFixed(2)}px, 0) translate(-50%, -50%) scale(${(1 + height * 0.3).toFixed(3)})`;
          shadow.style.opacity = (solid * (1 - height * 0.45)).toFixed(3);
        }
      };

      renderSpheres();
      drawArrow(0);
      stage.style.visibility = "visible";

      // --- Sequence --------------------------------------------------------
      const timeline = gsap.timeline({ onComplete: finish });

      timeline.to(
        clock,
        { time: sim.duration, duration: sim.duration, ease: "none", onUpdate: renderSpheres },
        OPENING_PAUSE
      );

      // Impact: one ring and a brief bloom of light from the point of contact.
      const impactAt = OPENING_PAUSE + sim.impactTime;
      const atContact = { x: centerX, y: centerY, xPercent: -50, yPercent: -50 };
      if (ring) {
        timeline.fromTo(
          ring,
          { ...atContact, scale: 0.3, opacity: 0.6 },
          { scale: 2.7, opacity: 0, duration: 0.75, ease: "power2.out", immediateRender: false },
          impactAt
        );
      }
      if (glow) {
        timeline.fromTo(
          glow,
          { ...atContact, scale: 0.3, opacity: 1 },
          { scale: 1.5, opacity: 0, duration: 0.6, ease: "power2.out", immediateRender: false },
          impactAt
        );
      }

      // Out of the collision the two halves of the section arrive together:
      // the left content from the left, the form from the right.
      const revealAt = impactAt + REVEAL_DELAY;
      const slide = compact ? 44 : clamp(viewWidth * 0.06, 56, 120);
      // A fresh object per tween: GSAP writes each tween's start values into it.
      const arrive = () => ({
        autoAlpha: 1,
        x: 0,
        scale: 1,
        duration: REVEAL_TIME,
        ease: "power3.out",
      });

      timeline.fromTo(
        leftSide,
        { autoAlpha: 0, x: -slide, scale: 0.97, transformOrigin: "100% 50%" },
        arrive(),
        revealAt
      );
      timeline.fromTo(
        rightSide,
        { autoAlpha: 0, x: slide, scale: 0.97, transformOrigin: "0% 50%" },
        arrive(),
        revealAt
      );

      // Meanwhile the spheres, still rolling apart, swell, soften and dissolve.
      timeline.to(
        melt,
        { amount: 1, duration: 0.6, ease: "power2.out", onUpdate: renderSpheres },
        revealAt + 0.12
      );

      // The arrow draws itself once the left side is mostly in place.
      const arrowDraw = { progress: 0 };
      timeline.to(
        arrowDraw,
        {
          progress: 1,
          duration: ARROW_DRAW_TIME,
          ease: "power2.inOut",
          onUpdate: () => drawArrow(arrowDraw.progress),
        },
        revealAt + 0.3
      );

      // --- Skipping --------------------------------------------------------
      // Anyone who would rather get to the content can: a click or tap, Tab
      // or Escape, or a resize that changes the layout, jumps to the end.
      const skip = () => timeline.progress(1);
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Tab" || event.key === "Escape") skip();
      };
      const startWidth = window.innerWidth;
      const onResize = () => {
        if (window.innerWidth !== startWidth) skip();
      };

      root.addEventListener("pointerdown", skip);
      window.addEventListener("keydown", onKeyDown);
      window.addEventListener("resize", onResize);

      return () => {
        root.removeEventListener("pointerdown", skip);
        window.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("resize", onResize);
      };
    },
    { dependencies: [] }
  );

  return (
    <div
      ref={rootRef}
      className="contact-entrance"
      data-state={played ? "done" : "pending"}
    >
      {children}

      {/* Without scripts there is no entrance to wait for. */}
      <noscript>
        <style>{`.contact-entrance-side{opacity:1!important;visibility:visible!important}`}</style>
      </noscript>

      {!played && (
        <div ref={stageRef} className="contact-entrance-stage" aria-hidden="true">
          {SPHERES.map((sphere) => (
            <div key={`shadow-${sphere.side}`} className="contact-sphere-shadow" />
          ))}
          <div className="contact-impact-glow" />
          <div className="contact-impact-ring" />
          {SPHERES.map((sphere) => (
            <div
              key={sphere.side}
              className="contact-sphere"
              data-side={sphere.side}
              data-tone={sphere.tone}
            >
              <div className="contact-sphere-body">
                <div className="contact-sphere-skin">
                  <span>{sphere.label}</span>
                </div>
                <div className="contact-sphere-gloss" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface ContactEntranceSideProps {
  side: "left" | "right";
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/** One half of the section. Hidden until the entrance brings it in. */
export function ContactEntranceSide({
  side,
  children,
  className,
  style,
}: ContactEntranceSideProps) {
  return (
    <div
      className={cn("contact-entrance-side", className)}
      style={style}
      data-side={side}
    >
      {children}
    </div>
  );
}

/**
 * The curved arrow beside the headline, pointing at the form. It belongs to
 * the left side and arrives with it; the entrance then draws it.
 */
export function ContactEntranceArrow() {
  return (
    <div className="contact-entrance-arrow -scale-x-100" aria-hidden="true">
      <svg
        width="100%"
        height="100%"
        viewBox={`${ARROW_BOX.x} ${ARROW_BOX.y} ${ARROW_BOX.width} ${ARROW_BOX.height}`}
        fill="none"
        className="overflow-visible"
      >
        <path
          d={ARROW_PATH}
          strokeWidth="3.5"
          strokeLinecap="round"
          className="stroke-black dark:stroke-[#dedbd7]"
          style={{ strokeDasharray: "0 2000", opacity: 0 }}
        />
        <g
          className="fill-black dark:fill-[#dedbd7] stroke-black dark:stroke-[#dedbd7]"
          style={{ opacity: 0 }}
        >
          <path d={ARROW_HEAD_PATH} strokeWidth="2" strokeLinejoin="miter" />
        </g>
      </svg>
    </div>
  );
}
