"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { useDarkMode } from "@/hooks/use-dark-mode";
import {
  RELATIONSHIP_LABEL,
  visibleTestimonials,
  type Testimonial,
} from "@/lib/testimonials-data";

/** Length of the whole tear, also handed to the CSS as --tm-dur. */
const TEAR_MS = 1200;
const SWIPE_MIN_PX = 44;

type Direction = 1 | -1;
type Side = "left" | "right";

interface Scrap {
  left: string;
  top: string;
  size: number;
  dx: number;
  dy: number;
  turn: number;
  delay: number;
  shape: string;
}

/** One rip through the sheet: where it runs and how the halves are cut. */
interface Tear {
  id: number;
  from: number;
  direction: Direction;
  pieces: Record<Side, string>;
  fibres: Record<Side, string>;
  originX: string;
  scraps: Scrap[];
}

const SIDES: Side[] = ["left", "right"];

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pct = (value: number) => `${value.toFixed(2)}%`;

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

/**
 * A new, irregular tear line each time. It runs the height of the sheet with
 * a lean, a slow wave and a random walk, so no two rips look the same. "Next"
 * tears right of centre from the top down, "previous" left of centre from the
 * bottom up.
 */
function buildTear(id: number, from: number, direction: Direction): Tear {
  const steps = 30;
  const centre = 50 + direction * rand(3, 8);
  const lean = rand(-8, 8);
  const waves = rand(1.2, 2.4);
  const phase = rand(0, Math.PI * 2);
  let drift = 0;

  const line: { x: number; y: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    drift = (drift + rand(-1.5, 1.5)) * 0.8;
    const x =
      centre +
      lean * (t - 0.5) +
      Math.sin(t * Math.PI * waves + phase) * 1.8 +
      drift +
      rand(-0.6, 0.6);
    const y = i === 0 ? -1 : i === steps ? 101 : t * 100 + rand(-1.1, 1.1);
    line.push({ x, y });
  }

  const edge = (offset: () => number) =>
    line.map((point) => `${pct(point.x + offset())} ${pct(point.y)}`).join(", ");
  const leftHalf = (points: string) => `polygon(-1% -1%, ${points}, -1% 101%)`;
  const rightHalf = (points: string) =>
    `polygon(101% -1%, ${points}, 101% 101%)`;

  const cut = edge(() => 0);
  const scraps: Scrap[] = Array.from({ length: 5 }, () => {
    const point = line[Math.floor(rand(4, steps - 4))];
    const corners = [
      [rand(0, 30), rand(0, 35)],
      [rand(55, 100), rand(0, 30)],
      [rand(70, 100), rand(55, 100)],
      [rand(30, 60), rand(75, 100)],
      [rand(0, 25), rand(50, 90)],
    ];
    return {
      left: pct(point.x),
      top: pct(point.y),
      size: rand(7, 15),
      dx: rand(-70, 70),
      dy: rand(60, 170),
      turn: rand(-260, 260),
      delay: rand(0.12, 0.34),
      shape: `polygon(${corners
        .map(([x, y]) => `${x.toFixed(0)}% ${y.toFixed(0)}%`)
        .join(", ")})`,
    };
  });

  return {
    id,
    from,
    direction,
    pieces: { left: leftHalf(cut), right: rightHalf(cut) },
    // The exposed paper core: wide on one half, a hairline on the other.
    fibres: {
      left: leftHalf(edge(() => rand(0.5, 2.1))),
      right: rightHalf(edge(() => -rand(0.12, 0.55))),
    },
    originX: pct(direction === 1 ? line[steps].x : line[0].x),
    scraps,
  };
}

function SheetContent({
  testimonial,
  position,
  total,
  active,
}: {
  testimonial: Testimonial;
  position: number;
  total: number;
  active: boolean;
}) {
  const { name, quote, relationship, title, approved } = testimonial;
  const twoDigits = (value: number) => String(value).padStart(2, "0");

  return (
    <figure
      className="tm-content"
      data-active={active ? "true" : undefined}
      aria-hidden={active ? undefined : true}
    >
      <div className="tm-content-top">
        <span className="tm-count">
          <span className="tm-count-current">{twoDigits(position + 1)}</span>
          <span aria-hidden="true"> / </span>
          <span className="tm-sr-only">of </span>
          {twoDigits(total)}
        </span>
        {!approved && (
          <span className="tm-draft">Draft · awaiting approval</span>
        )}
      </div>
      <blockquote className="tm-quote">
        <p>{quote}</p>
      </blockquote>
      <figcaption className="tm-author">
        <span className="tm-avatar" aria-hidden="true">
          {initialsOf(name)}
        </span>
        <span className="tm-author-text">
          <cite className="tm-name">{name}</cite>
          <span className="tm-role">
            {title ?? RELATIONSHIP_LABEL[relationship]}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/** The outgoing sheet, cut in two along the tear and thrown clear. */
function TearLayer({
  tear,
  testimonial,
  total,
}: {
  tear: Tear;
  testimonial: Testimonial;
  total: number;
}) {
  return (
    <div
      className="tm-tear"
      aria-hidden="true"
      data-direction={tear.direction === 1 ? "next" : "previous"}
      style={
        {
          "--tm-dur": `${TEAR_MS}ms`,
          "--tm-dir": tear.direction,
          "--tm-ox": tear.originX,
          "--tm-oy": tear.direction === 1 ? "100%" : "0%",
        } as CSSProperties
      }
    >
      {SIDES.map((side) => (
        <div key={side} className="tm-piece-shadow" data-side={side}>
          <div
            className="tm-piece-shadow-shape"
            style={{ clipPath: tear.pieces[side] }}
          />
        </div>
      ))}
      {SIDES.map((side) => (
        <div key={side} className="tm-piece" data-side={side}>
          <div className="tm-fibre-run">
            <div
              className="tm-fibre"
              style={{ clipPath: tear.fibres[side] }}
            />
          </div>
          <div
            className="tm-sheet tm-sheet-clone"
            style={{ clipPath: tear.pieces[side] }}
          >
            <SheetContent
              testimonial={testimonial}
              position={tear.from}
              total={total}
              active
            />
          </div>
        </div>
      ))}
      {tear.scraps.map((scrap, index) => (
        <span
          key={index}
          className="tm-scrap"
          style={
            {
              left: scrap.left,
              top: scrap.top,
              width: `${scrap.size.toFixed(1)}px`,
              height: `${scrap.size.toFixed(1)}px`,
              clipPath: scrap.shape,
              animationDelay: `${(scrap.delay * TEAR_MS).toFixed(0)}ms`,
              "--tm-scrap-x": `${scrap.dx.toFixed(0)}px`,
              "--tm-scrap-y": `${scrap.dy.toFixed(0)}px`,
              "--tm-scrap-turn": `${scrap.turn.toFixed(0)}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const inViewRef = useRef(false);
  const tearCount = useRef(0);
  const tearTimer = useRef<number | undefined>(undefined);
  const swipeStart = useRef<{ id: number; x: number; y: number } | null>(null);

  const isDark = useDarkMode();
  const items = visibleTestimonials;
  const total = items.length;
  const draftCount = items.filter((item) => !item.approved).length;

  const [index, setIndex] = useState(0);
  const [tear, setTear] = useState<Tear | null>(null);

  /** Ignored while a tear is running, so two can never overlap. */
  const goTo = useCallback(
    (target: number, direction: Direction) => {
      if (tear || total < 2) return;
      const next = ((target % total) + total) % total;
      if (next === index) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setIndex(next);
        return;
      }

      tearCount.current += 1;
      setTear(buildTear(tearCount.current, index, direction));
      setIndex(next);
      tearTimer.current = window.setTimeout(() => setTear(null), TEAR_MS + 60);
    },
    [index, tear, total]
  );

  const goNext = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const goPrevious = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  useEffect(() => () => window.clearTimeout(tearTimer.current), []);

  // Arrow keys, while the slider is on screen and the visitor is not typing.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!inViewRef.current) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
      ) {
        return;
      }
      event.preventDefault();
      if (event.key === "ArrowRight") goNext();
      else goPrevious();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrevious]);

  // Reveal on scroll, and note when the slider is on screen for the keys.
  // The hidden state only exists once this has run, so nothing is ever stuck
  // invisible if the observer is unavailable.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      inViewRef.current = true;
      return;
    }

    const visibility = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.5 }
    );
    if (stage) visibility.observe(stage);

    let reveal: IntersectionObserver | undefined;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.dataset.armed = "true";
      reveal = new IntersectionObserver(
        (entries, observer) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            (entry.target as HTMLElement).dataset.inview = "true";
            observer.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );
      section
        .querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach((target) => reveal?.observe(target));
    }

    return () => {
      visibility.disconnect();
      reveal?.disconnect();
    };
  }, []);

  // Swipe on touch screens. Vertical drags stay with the page scroll.
  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") return;
    swipeStart.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) < Math.abs(dy) * 1.4) {
      return;
    }
    if (dx < 0) goNext();
    else goPrevious();
  };

  const onPointerCancel = () => {
    swipeStart.current = null;
  };

  if (total === 0) return null;

  const busy = tear !== null;

  return (
    <section
      ref={sectionRef}
      className="tm-section"
      aria-labelledby="tm-heading"
    >
      <div className="tm-inner">
        <header className="tm-header" data-reveal>
          <span className="tm-eyebrow">
            <span className="tm-eyebrow-dot" aria-hidden="true" />
            Testimonials
          </span>
          <h2 id="tm-heading" className="tm-title">
            What it&apos;s like to{" "}
            <span className="tm-title-accent">
              <DiaTextReveal
                textColor={isDark ? "#EFBE8A" : "#C89258"}
                text="work with me"
              />
            </span>
          </h2>
          <p className="tm-lede">
            Feedback from clients I&apos;ve built for and senior professionals
            I&apos;ve worked alongside.
          </p>
        </header>

        <div
          className="tm-slider"
          data-reveal
          data-busy={busy ? "true" : undefined}
          data-single={total < 2 ? "true" : undefined}
          role="group"
          aria-roledescription="carousel"
          aria-label="Testimonials"
        >
          {total > 1 && (
            <button
              type="button"
              className="tm-nav tm-nav-previous"
              onClick={goPrevious}
              aria-label="Previous testimonial"
            >
              <ArrowLeft aria-hidden="true" />
            </button>
          )}

          <div
            ref={stageRef}
            className="tm-stage"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
          >
            <div
              className="tm-sheet"
              data-entering={busy ? "true" : undefined}
              aria-live="polite"
              style={{ "--tm-dur": `${TEAR_MS}ms` } as CSSProperties}
            >
              {items.map((testimonial, position) => (
                <SheetContent
                  key={testimonial.id}
                  testimonial={testimonial}
                  position={position}
                  total={total}
                  active={position === index}
                />
              ))}
            </div>

            {tear && (
              <TearLayer
                key={tear.id}
                tear={tear}
                testimonial={items[tear.from]}
                total={total}
              />
            )}
          </div>

          {total > 1 && (
            <button
              type="button"
              className="tm-nav tm-nav-next"
              onClick={goNext}
              aria-label="Next testimonial"
            >
              <ArrowRight aria-hidden="true" />
            </button>
          )}

          {total > 1 && (
            <div className="tm-dots">
              {items.map((testimonial, position) => (
                <button
                  key={testimonial.id}
                  type="button"
                  className="tm-dot"
                  aria-label={`Testimonial ${position + 1} of ${total}: ${testimonial.name}`}
                  aria-current={position === index ? "true" : undefined}
                  onClick={() => goTo(position, position > index ? 1 : -1)}
                />
              ))}
            </div>
          )}
        </div>

        {draftCount > 0 && (
          <p className="tm-preview-note" role="note">
            Preview only: {draftCount} of {total} quotes are draft wording
            awaiting approval. Drafts are hidden on the live site.
          </p>
        )}
      </div>
    </section>
  );
}
