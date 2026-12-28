"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { OWNERSHIP, projects, type Project, type ProjectHotspot } from "@/lib/data";
import OwnershipBadge from "@/components/OwnershipBadge";
import { cn } from "@/lib/utils";
import { GlassButton } from "@/components/ui/glass-button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll-driven project storytelling.
 *
 * Desktop / tablet: one sticky browser frame on the left holds every project
 * screenshot. As the matching article scrolls past on the right, a scrubbed
 * GSAP timeline wipes the screenshot in, pans and zooms it onto each hotspot,
 * and finally pulls back out with every label visible.
 *
 * Mobile: each project gets its own inline frame with a light scrubbed zoom,
 * and the copy reveals once as it enters the viewport.
 *
 * Only projects marked `featured` in lib/data.ts appear here. Everything else
 * is one click away through the "Explore More" block, which links to /work.
 *
 * Nothing here re-renders on scroll: progress, the active project and the
 * hotspot counter-scale are all written straight to the DOM.
 *
 * Note on class names: globals.css redefines `.hidden` and `.flex` after the
 * Tailwind utilities, so `hidden md:block` and `flex md:hidden` do not work in
 * this project. Breakpoint visibility below uses `max-md:hidden` / `md:hidden`
 * on plain block wrappers instead.
 */

/** Aspect ratio of the screenshot window. Most screenshots are 1917 x 986. */
const FRAME_ASPECT = 1917 / 986;
/** Viewport line (from the top) an article crosses to drive its timeline. */
const TRIGGER_LINE = "62%";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const pad = (n: number) => String(n).padStart(2, "0");

interface Geometry {
  /** CSS aspect-ratio of the screenshot layer. */
  aspect: number;
  /** True when the layer is as wide as the window (and at least as tall). */
  fitWidth: boolean;
  /** Window width / layer width, and window height / layer height. */
  vw: number;
  vh: number;
}

function getGeometry(project: Project): Geometry {
  const { width, height } = project.imageSize ?? { width: 1917, height: 986 };
  const aspect = width / height;
  const fitWidth = aspect <= FRAME_ASPECT;
  return {
    aspect,
    fitWidth,
    vw: fitWidth ? 1 : FRAME_ASPECT / aspect,
    vh: fitWidth ? aspect / FRAME_ASPECT : 1,
  };
}

/**
 * Transform that centres the point (cx, cy) of the layer in the window at the
 * given zoom, clamped so the screenshot always covers the window. Everything is
 * in percentages of the layer, so it survives resizes without re-measuring.
 */
function focusOn(g: Geometry, cx: number, cy: number, zoom: number) {
  return {
    scale: zoom,
    xPercent: clamp(100 * (g.vw / 2 - cx * zoom), 100 * (g.vw - zoom), 0),
    yPercent: clamp(100 * (g.vh / 2 - cy * zoom), 100 * (g.vh - zoom), 0),
  };
}

function focusOnHotspot(g: Geometry, spot: ProjectHotspot) {
  const w = spot.w / 100;
  const h = spot.h / 100;
  const zoom = clamp(Math.min((0.6 * g.vw) / w, (0.6 * g.vh) / h), 1.3, 2.3);
  return focusOn(g, spot.x / 100 + w / 2, spot.y / 100 + h / 2, zoom);
}

const OVERVIEW = { scale: 1, xPercent: 0, yPercent: 0 };

function hostLabel(project: Project) {
  const url = project.liveLink ?? project.designLink;
  if (!url) return project.title.toLowerCase().replace(/\s+/g, "-");
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return project.title;
  }
}

/* -------------------------------------------------------------------------- */
/*  Screenshot layer                                                          */
/* -------------------------------------------------------------------------- */

function Hotspot({
  spot,
  index,
  showLabel,
}: {
  spot: ProjectHotspot;
  index: number;
  showLabel: boolean;
}) {
  const alignRight = spot.x + spot.w / 2 > 58;
  const below = spot.labelSide ? spot.labelSide === "bottom" : spot.y < 16;

  return (
    <div
      data-spot
      className="pointer-events-none absolute"
      style={{
        left: `${spot.x}%`,
        top: `${spot.y}%`,
        width: `${spot.w}%`,
        height: `${spot.h}%`,
      }}
    >
      <div data-spot-box className="showcase-spot-box absolute inset-0 opacity-0" />
      {showLabel && (
        <div
          className={cn(
            "absolute",
            alignRight ? "right-0" : "left-0",
            below ? "top-full" : "bottom-full",
          )}
          style={{
            transform: "scale(calc(1 / var(--z, 1)))",
            transformOrigin: `${alignRight ? "right" : "left"} ${below ? "top" : "bottom"}`,
          }}
        >
          <div
            data-spot-label
            className={cn(
              "showcase-spot-label opacity-0",
              below ? "mt-2" : "mb-2",
            )}
          >
            <span className="showcase-spot-index">{index + 1}</span>
            {spot.label}
          </div>
        </div>
      )}
    </div>
  );
}

function ScreenshotLayer({
  project,
  showLabels,
  sizes,
}: {
  project: Project;
  showLabels: boolean;
  sizes: string;
}) {
  const g = getGeometry(project);

  return (
    <div
      data-layer
      className="absolute left-0 top-0 will-change-transform"
      style={{
        aspectRatio: String(g.aspect),
        transformOrigin: "0 0",
        ...(g.fitWidth ? { width: "100%" } : { height: "100%" }),
      }}
    >
      <Image
        src={project.image}
        alt={`${project.title} screenshot`}
        fill
        sizes={sizes}
        className="select-none object-cover"
        draggable={false}
      />
      {project.hotspots?.map((spot, k) => (
        <Hotspot key={spot.label} spot={spot} index={k} showLabel={showLabels} />
      ))}
    </div>
  );
}

function BrowserBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="showcase-browser-bar">
      <span className="showcase-browser-dot" />
      <span className="showcase-browser-dot" />
      <span className="showcase-browser-dot" />
      <span className="showcase-browser-url">{children}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Copy                                                                      */
/* -------------------------------------------------------------------------- */

function BlockLabel({ children }: { children: React.ReactNode }) {
  return (
    <p data-r="fade" className="showcase-eyebrow mb-5">
      {children}
    </p>
  );
}

function ProjectArticle({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const caseStudyHref = `/work/${project.id}`;

  return (
    <article
      data-article
      aria-labelledby={`showcase-${project.id}`}
      className="showcase-article"
    >
      {/* Mobile-only inline screenshot */}
      <div className="md:hidden">
        <div data-mobile-frame className="showcase-frame mb-8">
          <BrowserBar>{hostLabel(project)}</BrowserBar>
          <div
            className="relative overflow-hidden bg-neutral-100 dark:bg-neutral-900"
            style={{ aspectRatio: String(FRAME_ASPECT) }}
          >
            <ScreenshotLayer project={project} showLabels={false} sizes="118vw" />
          </div>
        </div>
        {project.hotspots && (
          <ul data-mobile-spots className="mb-10 grid gap-2">
            {project.hotspots.map((spot, k) => (
              <li key={spot.label} className="showcase-spot-label w-fit">
                <span className="showcase-spot-index">{k + 1}</span>
                {spot.label}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 1. What it is */}
      <div data-block className="showcase-block">
        <p data-r="fade" className="showcase-eyebrow">
          <span className="showcase-accent">{pad(index + 1)}</span>
          <span className="showcase-rule" />
          {project.category}
        </p>
        <div data-r="fade" className="mt-4">
          <OwnershipBadge ownership={project.ownership} />
        </div>
        <h3
          id={`showcase-${project.id}`}
          className="mt-5 overflow-hidden pb-2 font-outfit text-[2.75rem] font-extrabold leading-[1.02] tracking-tight text-neutral-900 dark:text-white lg:text-6xl xl:text-7xl"
        >
          <span data-r="rise" className="block">
            {project.title}
          </span>
        </h3>
        {project.tagline && (
          <p
            data-r="fade"
            className="mt-3 font-outfit text-xl font-semibold leading-snug text-neutral-800 dark:text-neutral-100 lg:text-2xl"
          >
            {project.tagline}
          </p>
        )}
        <p data-r="fade" className="showcase-body mt-5">
          {project.description}
        </p>
      </div>

      {/* 2. What I did */}
      {project.contributions && (
        <div data-block className="showcase-block">
          <BlockLabel>
            {project.ownership === "own" ? "What I built" : "My contribution"}
          </BlockLabel>
          {project.role && (
            <p
              data-r="fade"
              className="mb-6 font-outfit text-xl font-semibold leading-snug text-neutral-900 dark:text-white lg:text-2xl"
            >
              {project.role}
            </p>
          )}
          <ul className="grid gap-3.5">
            {project.contributions.map((item) => (
              <li key={item} data-r="item" className="showcase-check-row">
                <span className="showcase-check">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span className="showcase-body">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 3. What the product does */}
      {project.highlights && (
        <div data-block className="showcase-block">
          <BlockLabel>Project highlights</BlockLabel>
          <ol>
            {project.highlights.map((item, k) => (
              <li key={item} data-r="item" className="showcase-highlight-row">
                <span className="showcase-accent font-mono text-xs">{pad(k + 1)}</span>
                <span className="showcase-body">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* 4. Built with */}
      <div data-block className="showcase-block">
        {project.technologies.length > 0 && (
          <>
            <BlockLabel>Technologies</BlockLabel>
            <ul className="mb-9 flex flex-wrap gap-2.5">
              {project.technologies.map((t) => (
                <li key={t.name} data-r="badge" className="showcase-tech-badge">
                  <span className="showcase-tech-icon">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        t.icon.startsWith("/")
                          ? t.icon
                          : `/assets/projects-tech-img/${project.id}/${t.icon}`
                      }
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  {t.name}
                </li>
              ))}
            </ul>
          </>
        )}
        {project.skills && project.skills.length > 0 && (
          <>
            <BlockLabel>Skills</BlockLabel>
            <ul className="flex flex-wrap gap-2.5">
              {project.skills.map((skill) => (
                <li key={skill} data-r="badge" className="showcase-skill-badge">
                  <span className="showcase-skill-dot" />
                  {skill}
                </li>
              ))}
            </ul>
          </>
        )}
        <div data-r="fade" className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link href={caseStudyHref} className="showcase-link">
            View case study <ArrowRight size={16} />
          </Link>
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="showcase-link showcase-link-muted"
            >
              Live site <ArrowUpRight size={16} />
            </a>
          )}
          {project.designLink && (
            <a
              href={project.designLink}
              target="_blank"
              rel="noopener noreferrer"
              className="showcase-link showcase-link-muted"
            >
              Figma design <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*  Explore more                                                              */
/* -------------------------------------------------------------------------- */

function ExploreMore({ rest }: { rest: Project[] }) {
  const own = rest.filter((p) => p.ownership === "own");
  const client = rest.filter((p) => p.ownership === "client");
  // Lead the preview with my own projects, then anything with a real screenshot.
  const preview = [...own, ...client]
    .filter((p) => p.imageSize)
    .slice(0, 4)
    .reverse();

  return (
    <div data-more className="showcase-more">
      <div className="showcase-more-copy">
        <p className="showcase-eyebrow">
          <span className="showcase-accent">+{pad(rest.length)}</span>
          <span className="showcase-rule" />
          More work
        </p>
        <h3 className="mt-5 font-outfit text-3xl font-extrabold leading-[1.05] tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-5xl">
          {rest.length} more {rest.length === 1 ? "project" : "projects"} in the archive
        </h3>
        <dl className="showcase-more-groups">
          {own.length > 0 && (
            <div>
              <dt>
                <OwnershipBadge ownership="own" compact />
              </dt>
              <dd className="showcase-body">{own.map((p) => p.title).join(" · ")}</dd>
            </div>
          )}
          {client.length > 0 && (
            <div>
              <dt>
                <OwnershipBadge ownership="client" compact />
              </dt>
              <dd className="showcase-body">{client.map((p) => p.title).join(" · ")}</dd>
            </div>
          )}
        </dl>
        <GlassButton
          asChild
          size="lg"
          className="mt-8"
          contentClassName="showcase-more-btn-text"
        >
          <Link href="/work" className="showcase-more-btn">
            Explore More
            <ArrowRight size={18} />
          </Link>
        </GlassButton>
      </div>

      {/* Decorative: the button above is the accessible link. */}
      <Link
        href="/work"
        aria-hidden="true"
        tabIndex={-1}
        className="showcase-more-stack"
        style={{ "--n": preview.length } as React.CSSProperties}
      >
        {preview.map((project, i) => (
          <span key={project.id} data-more-card className="showcase-more-slot">
            <span
              className="showcase-more-card"
              style={{ "--i": i } as React.CSSProperties}
            >
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(min-width: 768px) 30vw, 60vw"
                className="object-cover object-top"
              />
              <span className="showcase-more-card-name">{project.title}</span>
            </span>
          </span>
        ))}
      </Link>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Showcase                                                                  */
/* -------------------------------------------------------------------------- */

export default function ProjectShowcase() {
  const featured = useMemo(
    () => projects.filter((p) => p.featured && p.hotspots?.length),
    [],
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  // Timeline positions are measured from the layout, so rebuild when the
  // layout width changes or web fonts settle. This never fires on scroll.
  const [layoutKey, setLayoutKey] = useState(0);
  useEffect(() => {
    let width = window.innerWidth;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      clearTimeout(timer);
      timer = setTimeout(() => setLayoutKey((k) => k + 1), 200);
    };
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => setLayoutKey((k) => k + 1)).catch(() => {});
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(timer);
    };
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || !featured.length) return;

      const q = <T extends Element = HTMLElement>(selector: string, scope: Element = root) =>
        Array.from(scope.querySelectorAll<T>(selector));

      const articles = q("[data-article]");
      const slides = q("[data-slide]");
      const fills = q("[data-progress-fill]");
      const steps = q("[data-progress-step]");
      const counter = root.querySelector<HTMLElement>("[data-counter]");
      const nameEl = root.querySelector<HTMLElement>("[data-active-name]");
      const urlEl = root.querySelector<HTMLElement>("[data-active-url]");
      const geometries = featured.map(getGeometry);

      const setActive = (i: number) => {
        const project = featured[i];
        if (counter) counter.textContent = pad(i + 1);
        if (nameEl) nameEl.textContent = project.title;
        if (urlEl) urlEl.textContent = hostLabel(project);
        steps.forEach((step, k) => {
          if (k === i) step.setAttribute("aria-current", "step");
          else step.removeAttribute("aria-current");
        });
      };

      /** The closing "Explore More" block: rises in, then its cards fan out. */
      const animateMore = () => {
        const more = root.querySelector<HTMLElement>("[data-more]");
        if (!more) return;
        gsap.from(more, {
          autoAlpha: 0,
          y: 70,
          scale: 0.95,
          ease: "none",
          scrollTrigger: { trigger: more, start: "top 98%", end: "top 62%", scrub: 0.6 },
        });
        gsap.from(q("[data-more-card]", more), {
          yPercent: 55,
          rotation: -10,
          autoAlpha: 0,
          stagger: 0.14,
          ease: "none",
          scrollTrigger: { trigger: more, start: "top 86%", end: "top 34%", scrub: 0.6 },
        });
      };

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 768px)",
          mobile: "(max-width: 767px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { desktop, reduce } = context.conditions as {
            desktop: boolean;
            reduce: boolean;
          };

          /* ---------- Reduced motion: no scrubbing, just state changes ---------- */
          if (reduce) {
            gsap.set(q("[data-spot-box], [data-spot-label]"), { autoAlpha: 1 });
            if (!desktop) return;
            gsap.set(slides, { clipPath: "none", autoAlpha: 0 });
            gsap.set(slides[0], { autoAlpha: 1 });
            articles.forEach((article, i) => {
              ScrollTrigger.create({
                trigger: article,
                start: `top ${TRIGGER_LINE}`,
                end: `bottom ${TRIGGER_LINE}`,
                onToggle: (self) => {
                  if (!self.isActive) return;
                  gsap.set(slides, { autoAlpha: 0 });
                  gsap.set(slides[i], { autoAlpha: 1 });
                  setActive(i);
                },
                onUpdate: (self) => gsap.set(fills[i], { scaleX: self.progress }),
              });
            });
            return;
          }

          /* ---------- Mobile: light, per-project animation ---------- */
          if (!desktop) {
            articles.forEach((article) => {
              const frame = article.querySelector<HTMLElement>("[data-mobile-frame]");
              const layer = frame?.querySelector<HTMLElement>("[data-layer]");
              const g = geometries[articles.indexOf(article)];
              if (frame && layer) {
                gsap
                  .timeline({
                    defaults: { ease: "none" },
                    scrollTrigger: {
                      trigger: frame,
                      start: "top 92%",
                      end: "bottom 25%",
                      scrub: 0.5,
                    },
                  })
                  .fromTo(
                    layer,
                    focusOn(g, g.vw / 2, g.vh / 2, 1.18),
                    { ...OVERVIEW, duration: 0.6 },
                    0,
                  )
                  .fromTo(
                    q("[data-spot-box]", frame),
                    { autoAlpha: 0 },
                    { autoAlpha: 1, stagger: 0.12, duration: 0.25 },
                    0.35,
                  )
                  .set({}, {}, 1);
              }

              const chips = q("[data-mobile-spots] li", article);
              if (chips.length) {
                gsap.from(chips, {
                  autoAlpha: 0,
                  x: -14,
                  stagger: 0.08,
                  duration: 0.5,
                  ease: "power2.out",
                  scrollTrigger: { trigger: chips[0], start: "top 90%", once: true },
                });
              }

              q("[data-block]", article).forEach((block) => {
                const rise = q("[data-r='rise']", block);
                const rest = q("[data-r='fade'], [data-r='item'], [data-r='badge']", block);
                const tl = gsap.timeline({
                  defaults: { ease: "power3.out" },
                  scrollTrigger: { trigger: block, start: "top 86%", once: true },
                });
                if (rise.length) tl.from(rise, { yPercent: 110, duration: 0.7 }, 0);
                if (rest.length)
                  tl.from(rest, { autoAlpha: 0, y: 18, stagger: 0.05, duration: 0.55 }, 0.05);
              });
            });
            animateMore();
            return;
          }

          /* ---------- Desktop / tablet: scrubbed storytelling ---------- */
          const viewportH = window.innerHeight;
          const frame = root.querySelector<HTMLElement>("[data-frame]");
          const grid = root.querySelector<HTMLElement>("[data-grid]");

          // The frame starts slightly zoomed out and settles as the section arrives.
          if (frame && grid) {
            gsap.fromTo(
              frame,
              { scale: 0.88, y: 48, autoAlpha: 0 },
              {
                scale: 1,
                y: 0,
                autoAlpha: 1,
                ease: "none",
                scrollTrigger: { trigger: grid, start: "top 88%", end: "top 28%", scrub: 0.6 },
              },
            );
          }

          // The frame leans a few degrees towards the cursor (mouse only).
          let removeTilt = () => {};
          if (frame && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            gsap.set(frame, { transformPerspective: 1400 });
            const tiltX = gsap.quickTo(frame, "rotationX", { duration: 0.7, ease: "power3.out" });
            const tiltY = gsap.quickTo(frame, "rotationY", { duration: 0.7, ease: "power3.out" });
            const onMove = (event: PointerEvent) => {
              const rect = frame.getBoundingClientRect();
              tiltY((clamp((event.clientX - rect.left) / rect.width, 0, 1) - 0.5) * 5);
              tiltX((0.5 - clamp((event.clientY - rect.top) / rect.height, 0, 1)) * 4);
            };
            const onLeave = () => {
              tiltX(0);
              tiltY(0);
            };
            frame.addEventListener("pointermove", onMove);
            frame.addEventListener("pointerleave", onLeave);
            removeTilt = () => {
              frame.removeEventListener("pointermove", onMove);
              frame.removeEventListener("pointerleave", onLeave);
            };
          }

          articles.forEach((article, i) => {
            const slide = slides[i];
            const layer = slide?.querySelector<HTMLElement>("[data-layer]");
            if (!slide || !layer) return;

            const g = geometries[i];
            const spots = featured[i].hotspots ?? [];
            const spotEls = q("[data-spot]", slide);
            const blocks = q("[data-block]", article);

            const articleH = article.offsetHeight;
            const articleTop = article.getBoundingClientRect().top;
            /** Timeline position (0-1) at which `el` crosses the trigger line. */
            const at = (el: Element) =>
              clamp((el.getBoundingClientRect().top - articleTop) / articleH, 0, 1);

            const tl = gsap.timeline({
              defaults: { ease: "power1.inOut" },
              scrollTrigger: {
                trigger: article,
                start: `top ${TRIGGER_LINE}`,
                end: `bottom ${TRIGGER_LINE}`,
                scrub: 0.8,
                onToggle: (self) => self.isActive && setActive(i),
                onUpdate: (self) => gsap.set(fills[i], { scaleX: self.progress }),
              },
              // Keeps hotspot outlines and labels a constant size while zoomed.
              onUpdate: () =>
                layer.style.setProperty("--z", String(gsap.getProperty(layer, "scale"))),
            });

            // 1. Wipe in over the previous screenshot, with parallax on both.
            const wipe = Math.min(0.2, (0.34 * viewportH) / articleH);
            if (i > 0) {
              tl.fromTo(
                slide,
                { clipPath: "inset(100% 0% 0% 0%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: wipe, ease: "none" },
                0,
              );
              const previousPan = slides[i - 1]?.querySelector<HTMLElement>("[data-pan]");
              if (previousPan) {
                tl.fromTo(
                  previousPan,
                  { yPercent: 0 },
                  { yPercent: -9, duration: wipe, ease: "none" },
                  0,
                );
              }
            }
            tl.fromTo(
              layer,
              focusOn(g, g.vw / 2, g.vh / 2, 1.14),
              { ...OVERVIEW, duration: wipe * 1.3, ease: "power2.out" },
              0,
            );

            // 2. Move onto each hotspot as its block of copy arrives.
            const half = Math.min(0.08, (0.15 * viewportH) / articleH);
            let cursor = wipe * 1.3;
            spots.forEach((spot, k) => {
              const block = blocks[k + 1];
              const spotEl = spotEls[k];
              if (!block || !spotEl) return;
              const duration = half * 2;
              const start = clamp(at(block) - half, cursor + 0.01, 0.86 - duration);
              const box = spotEl.querySelector("[data-spot-box]");
              const label = spotEl.querySelector("[data-spot-label]");

              tl.to(layer, { ...focusOnHotspot(g, spot), duration }, start);
              if (k > 0) {
                tl.to(spotEls[k - 1], { autoAlpha: 0, duration: duration * 0.4 }, start);
              }
              if (box) {
                tl.fromTo(
                  box,
                  { autoAlpha: 0, scale: 1.08 },
                  { autoAlpha: 1, scale: 1, duration: duration * 0.5, ease: "power2.out" },
                  start + duration * 0.5,
                );
              }
              if (label) {
                tl.fromTo(
                  label,
                  { autoAlpha: 0, y: 10 },
                  { autoAlpha: 1, y: 0, duration: duration * 0.45, ease: "power2.out" },
                  start + duration * 0.62,
                );
              }
              cursor = start + duration;
            });

            // 3. Pull back out and bring every label back, one by one.
            const outStart = clamp(Math.max(cursor + 0.03, 0.84), 0, 0.92);
            const outDuration = 0.97 - outStart;
            tl.to(layer, { ...OVERVIEW, duration: outDuration }, outStart);
            if (spotEls.length > 1) {
              tl.to(
                spotEls.slice(0, -1),
                { autoAlpha: 1, duration: outDuration * 0.4, stagger: outDuration * 0.15 },
                outStart + outDuration * 0.35,
              );
            }
            tl.set({}, {}, 1);
          });

          // Copy: each block scrubs in as it enters and dims as it leaves.
          q("[data-block]").forEach((block) => {
            const tl = gsap.timeline({
              defaults: { ease: "power2.out" },
              scrollTrigger: { trigger: block, start: "top 88%", end: "top 46%", scrub: 0.6 },
            });
            const rise = q("[data-r='rise']", block);
            const fade = q("[data-r='fade']", block);
            const items = q("[data-r='item']", block);
            const badges = q("[data-r='badge']", block);
            if (rise.length) tl.from(rise, { yPercent: 110, duration: 0.5 }, 0);
            if (fade.length)
              tl.from(fade, { autoAlpha: 0, y: 26, duration: 0.45, stagger: 0.1 }, 0.05);
            if (items.length)
              tl.from(items, { autoAlpha: 0, x: 28, duration: 0.4, stagger: 0.09 }, 0.15);
            if (badges.length)
              tl.from(
                badges,
                { autoAlpha: 0, y: 14, scale: 0.86, duration: 0.3, stagger: 0.05 },
                0.12,
              );
            tl.set({}, {}, 1);

            gsap.to(block, {
              opacity: 0.22,
              ease: "none",
              scrollTrigger: { trigger: block, start: "bottom 30%", end: "bottom 6%", scrub: true },
            });
          });

          animateMore();
          return removeTilt;
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [layoutKey, featured], revertOnUpdate: true },
  );

  const jumpTo = (i: number) => {
    const article = rootRef.current?.querySelectorAll<HTMLElement>("[data-article]")[i];
    if (!article) return;
    const top =
      article.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3;
    if (lenis) lenis.scrollTo(top, { duration: 1.2 });
    else window.scrollTo({ top, behavior: "smooth" });
  };

  if (!featured.length) return null;
  const rest = projects.filter((p) => !featured.includes(p));
  const allClient = featured.every((p) => p.ownership === "client");
  const ownTitles = rest.filter((p) => p.ownership === "own").map((p) => p.title);

  return (
    <div ref={rootRef} className="showcase">
      {allClient && (
        <p className="showcase-intro">
          <span className="showcase-intro-mark">{OWNERSHIP.client.short}s</span>
          These {featured.length} are client products that I contributed to; I do not own
          them, and each one lists exactly what I worked on.
          {ownTitles.length > 0 && (
            <>
              {" "}
              My own projects ({ownTitles.join(", ")}) are in the{" "}
              <Link href="/work" className="showcase-intro-link">
                full archive
              </Link>
              .
            </>
          )}
        </p>
      )}
      <div data-grid className="showcase-grid">
        {/* LEFT: sticky visual (tablet and up) */}
        <div className="max-md:hidden">
          <div className="showcase-stage">
            <div data-frame className="showcase-frame will-change-transform">
              <BrowserBar>
                <span data-active-url>{hostLabel(featured[0])}</span>
              </BrowserBar>
              <div
                className="relative overflow-hidden bg-neutral-100 dark:bg-neutral-900"
                style={{ aspectRatio: String(FRAME_ASPECT) }}
              >
                {featured.map((project, i) => (
                  <div
                    key={project.id}
                    data-slide
                    className="absolute inset-0 overflow-hidden bg-neutral-100 dark:bg-neutral-900"
                    style={{
                      zIndex: i + 1,
                      clipPath: i === 0 ? undefined : "inset(100% 0% 0% 0%)",
                    }}
                  >
                    <div data-pan className="absolute inset-0 will-change-transform">
                      <ScreenshotLayer
                        project={project}
                        showLabels
                        sizes="(min-width: 1024px) 125vw, 115vw"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Progress: current project and how far through it you are */}
            <div className="showcase-progress">
              <p className="showcase-progress-count" aria-live="polite">
                <span data-counter className="showcase-accent">
                  {pad(1)}
                </span>
                <span className="mx-1.5 opacity-40">/</span>
                <span className="opacity-40">{pad(featured.length)}</span>
                <span data-active-name className="showcase-progress-name">
                  {featured[0].title}
                </span>
              </p>
              <div className="showcase-progress-steps">
                {featured.map((project, i) => (
                  <button
                    key={project.id}
                    type="button"
                    data-progress-step
                    aria-current={i === 0 ? "step" : undefined}
                    aria-label={`Go to project ${i + 1}: ${project.title}`}
                    title={project.title}
                    onClick={() => jumpTo(i)}
                    className="showcase-progress-step"
                  >
                    <span className="showcase-progress-track">
                      <span data-progress-fill className="showcase-progress-fill" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: project copy */}
        <div>
          {featured.map((project, i) => (
            <ProjectArticle key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>

      {rest.length > 0 && <ExploreMore rest={rest} />}
    </div>
  );
}
