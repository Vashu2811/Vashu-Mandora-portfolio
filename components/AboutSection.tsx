"use client";

import { useRef, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  BrainCircuit,
  CalendarClock,
  Cloud,
  CornerDownRight,
  Download,
  FolderGit2,
  Play,
  X,
} from "lucide-react";
import { projects } from "@/lib/data";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { GlassButton } from "@/components/ui/glass-button";
import Strands from "./Strands";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SectionLabel = dynamic(() => import("./SectionLabel"));

/**
 * About: a typography-led stage.
 *
 * Behind everything, "FULL-STACK / DEVELOPER" is set very large and very faint.
 * On the left the profile image sits inside slow rings. Around it drift the
 * advanced integration skills, set large, with the core stack as small
 * captions between them. On the right is the introduction, which names the
 * same skills as badges. A bar of facts closes the stage.
 *
 * Motion is split by who owns it, so nothing fights over a transform:
 *  - GSAP plays each block's reveal once as it enters the viewport, scrubs the
 *    background words sideways, and (with a mouse) leans the layers towards
 *    the cursor.
 *  - CSS keyframes run the endless parts (ring rotation, label drift) and are
 *    paused while the stage is off screen.
 *
 * The layout is responsive in CSS only, so server and client render the same
 * markup. Reduced motion: no animation; the CSS defaults are the final state.
 */

const PROFILE_IMAGE = "/new-photo.jpg";

/**
 * Path of an intro video, for example "/assets/intro.mp4". The play button and
 * its "Watch Intro" label are only rendered when this is set, so the portrait
 * never shows a button that plays nothing.
 */
const INTRO_VIDEO = "";

interface TechLabel {
  /** The large keyword, or the whole caption for a "stack" label. */
  label: string;
  /** Small qualifier set under a headline keyword. */
  sub?: string;
  /** What screen readers get in place of the split letters. */
  name: string;
  /**
   * headline: the advanced, in-demand skills, set large.
   * stack: the core technologies behind them, as small captions (split layout only).
   */
  tier: "headline" | "stack";
  /** Position inside the visual box, in percent. */
  at: CSSProperties;
  /** How far the label leans towards the cursor, in px. */
  depth: number;
  /** Idle drift: x and y distance in px, duration and delay in seconds. */
  drift: [number, number, number, number];
  /** Axis the letters arrive along. */
  from: "x" | "y";
  size?: number;
  vertical?: boolean;
  accent?: boolean;
}

const TECH_LABELS: TechLabel[] = [
  // Advanced integrations
  { label: "AI", sub: "INTEGRATIONS", name: "AI integrations", tier: "headline", at: { left: "2%", top: "5%" }, depth: 18, drift: [6, -10, 5.2, 0], from: "y", size: 1.4, accent: true },
  { label: "LLM", sub: "INTEGRATIONS", name: "LLM integrations", tier: "headline", at: { right: "1%", top: "6%" }, depth: 12, drift: [-8, 6, 6.4, 0.8], from: "x", size: 1.15 },
  { label: "WHATSAPP", sub: "CLOUD API", name: "WhatsApp Cloud API", tier: "headline", at: { left: "0%", top: "26%" }, depth: 22, drift: [7, 8, 5.6, 1.2], from: "x", size: 0.9 },
  { label: "VOICE AI", sub: "STT Â· TTS", name: "Voice AI: speech-to-text and text-to-speech", tier: "headline", at: { right: "0%", top: "59%" }, depth: 20, drift: [7, 8, 5.4, 0.2], from: "x", accent: true },
  { label: "CHATBOT", sub: "SERVICE INTEGRATIONS", name: "Chatbot service integrations", tier: "headline", at: { left: "1%", top: "79%" }, depth: 16, drift: [9, -7, 4.9, 0.7], from: "y" },
  { label: "TWILIO", sub: "INTEGRATIONS", name: "Twilio integrations", tier: "headline", at: { right: "2%", top: "85%" }, depth: 14, drift: [-6, -8, 5.9, 0.4], from: "y" },
  // Core stack
  { label: "NEXT.JS", name: "Next.js", tier: "stack", at: { left: "37%", top: "0.5%" }, depth: 7, drift: [8, 5, 7, 0.3], from: "x" },
  { label: "PYTHON", name: "Python", tier: "stack", at: { right: "3%", top: "25%" }, depth: 9, drift: [-6, -6, 6.2, 1], from: "x" },
  { label: "NODE.JS", name: "Node.js", tier: "stack", at: { left: "0%", top: "45%" }, depth: 6, drift: [0, 10, 6.8, 0.5], from: "y", vertical: true },
  { label: "FASTAPI", name: "FastAPI", tier: "stack", at: { right: "5%", top: "74%" }, depth: 8, drift: [6, -6, 7.4, 0.9], from: "x" },
  { label: "AWS", name: "AWS", tier: "stack", at: { left: "41%", top: "96.5%" }, depth: 7, drift: [-7, -5, 6.6, 0.6], from: "x" },
];

/** The skills the introduction calls out. Every one is on the CV. */
const EXPERTISE = [
  "AI Integrations",
  "LLM Integrations",
  "Twilio Integrations",
  "Chatbot Service Integrations",
  "Voice AI (STT / TTS)",
  "WhatsApp Cloud API",
  "AI Document Extraction",
  "Vector Databases",
];

const STATS = [
  // Counted from lib/data.ts, so it stays true as projects are added.
  { icon: FolderGit2, value: String(projects.length), count: projects.length, label: "Projects Completed" },
  { icon: CalendarClock, value: "2+", label: "Years Development Experience" },
  { icon: BrainCircuit, value: "AI & Web", label: "Specialist" },
  { icon: Cloud, value: "AWS Cloud", label: "Enthusiast" },
];

function IntroVideo({ src }: { src: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const open = () => {
    dialogRef.current?.showModal();
    videoRef.current?.play().catch(() => {});
  };

  return (
    <>
      <div data-play className="about-play">
        <GlassButton
          type="button"
          size="icon-lg"
          intensity="intense"
          aria-label="Watch intro video"
          onClick={open}
        >
          <Play size={22} fill="currentColor" />
        </GlassButton>
        <span className="about-play-label">Watch Intro</span>
      </div>

      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-label="Intro video"
        className="about-video-dialog"
        onClose={() => videoRef.current?.pause()}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <video ref={videoRef} src={src} controls playsInline preload="none" />
        <button
          type="button"
          aria-label="Close video"
          className="about-video-close"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={18} />
        </button>
      </dialog>
    </>
  );
}

const AboutSection = () => {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const stage = root?.querySelector<HTMLElement>("[data-stage]");
      if (!root || !stage) return;

      const q = (selector: string, scope: Element = root) =>
        Array.from(scope.querySelectorAll<HTMLElement>(selector));

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 768px)",
          mobile: "(max-width: 767px)",
          reduce: "(prefers-reduced-motion: reduce)",
          mouse: "(hover: hover) and (pointer: fine)",
        },
        (context) => {
          const { desktop, reduce, mouse } = context.conditions as {
            desktop: boolean;
            reduce: boolean;
            mouse: boolean;
          };
          if (reduce) return;

          // The endless CSS animations only run while the stage is on screen.
          ScrollTrigger.create({
            trigger: stage,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => stage.toggleAttribute("data-active", self.isActive),
          });

          /* ---------- Backdrop: the two words slide in from opposite sides ---------- */
          const words = q("[data-bg-word]");
          gsap.from(words, {
            autoAlpha: 0,
            xPercent: (i) => (i % 2 ? 10 : -10),
            duration: 1.6,
            ease: "power3.out",
            stagger: 0.18,
            scrollTrigger: { trigger: stage, start: "top 82%", once: true },
          });
          if (desktop) {
            q("[data-bg-shift]").forEach((el, i) => {
              const dir = i % 2 ? -1 : 1;
              gsap.fromTo(
                el,
                { xPercent: -4 * dir },
                {
                  xPercent: 4 * dir,
                  ease: "none",
                  scrollTrigger: {
                    trigger: stage,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.8,
                  },
                },
              );
            });
          }

          /* ---------- Visual: glow, portrait, rings, then the labels ---------- */
          const visual = root.querySelector<HTMLElement>("[data-visual]");
          if (visual) {
            const tl = gsap.timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: { trigger: visual, start: "top 78%", once: true },
            });
            tl.from(q("[data-glow]", visual), { autoAlpha: 0, scale: 0.6, duration: 1.4 }, 0)
              .from(q("[data-portrait]", visual), { autoAlpha: 0, scale: 0.86, duration: 1.2 }, 0.05)
              .from(
                q("[data-ring]", visual),
                { autoAlpha: 0, scale: 0.72, duration: 1.3, stagger: 0.14 },
                0.15,
              )
              .from(
                q("[data-play]", visual),
                { autoAlpha: 0, scale: 0.6, duration: 0.7, ease: "back.out(1.6)" },
                0.7,
              );

            // Each label's letters arrive out of order, along that label's axis.
            q("[data-tech]", visual).forEach((label, i) => {
              const axis = label.dataset.from === "x" ? "x" : "y";
              tl.from(
                q("[data-letter]", label),
                {
                  autoAlpha: 0,
                  [axis]: () => gsap.utils.random(-26, 26),
                  duration: 0.9,
                  stagger: { each: 0.035, from: "random" },
                },
                0.35 + i * 0.09,
              );
              tl.from(q("[data-tick]", label), { scaleX: 0, duration: 0.6 }, 0.35 + i * 0.09);
              tl.from(
                q("[data-sub]", label),
                { autoAlpha: 0, y: 8, duration: 0.6 },
                0.6 + i * 0.09,
              );
            });
          }

          /* ---------- Copy: heading rises, the rest follows in order ---------- */
          const copy = root.querySelector<HTMLElement>("[data-copy]");
          if (copy) {
            gsap
              .timeline({
                defaults: { ease: "power3.out" },
                scrollTrigger: { trigger: copy, start: "top 82%", once: true },
              })
              .from(q("[data-r='rise']", copy), { yPercent: 115, duration: 0.9 }, 0.1)
              .from(
                q("[data-r='fade']", copy),
                { autoAlpha: 0, y: 22, duration: 0.7, stagger: 0.11 },
                0,
              )
              .from(
                q("[data-r='chip']", copy),
                { autoAlpha: 0, y: 12, scale: 0.9, duration: 0.45, stagger: 0.05 },
                0.45,
              );
          }

          /* ---------- Facts ---------- */
          const stats = root.querySelector<HTMLElement>("[data-stats]");
          if (stats) {
            const tl = gsap.timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: { trigger: stats, start: "top 94%", once: true },
            });
            tl.from(q("[data-stat]", stats), {
              autoAlpha: 0,
              y: 18,
              duration: 0.6,
              stagger: 0.09,
            });
            q("[data-count]", stats).forEach((el) => {
              const target = Number(el.dataset.count);
              const counter = { value: 0 };
              tl.to(
                counter,
                {
                  value: target,
                  duration: 1.1,
                  ease: "power2.out",
                  onUpdate: () => {
                    el.textContent = String(Math.round(counter.value));
                  },
                },
                0.1,
              );
            });
          }

          /* ---------- Layers lean towards the cursor (mouse only) ---------- */
          if (!mouse) return;

          const layers = q("[data-par]").map((el) => ({
            depth: Number(el.dataset.depth) || 0,
            x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
            y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
          }));
          let frame = 0;
          let pointerX = 0;
          let pointerY = 0;

          const update = () => {
            frame = 0;
            const rect = stage.getBoundingClientRect();
            const nx = (pointerX - rect.left) / rect.width - 0.5;
            const ny = (pointerY - rect.top) / rect.height - 0.5;
            layers.forEach((layer) => {
              layer.x(nx * layer.depth * 2);
              layer.y(ny * layer.depth * 2);
            });
          };
          const onMove = (event: PointerEvent) => {
            if (event.pointerType === "touch") return;
            pointerX = event.clientX;
            pointerY = event.clientY;
            if (!frame) frame = requestAnimationFrame(update);
          };
          const onLeave = () => {
            cancelAnimationFrame(frame);
            frame = 0;
            layers.forEach((layer) => {
              layer.x(0);
              layer.y(0);
            });
          };

          stage.addEventListener("pointermove", onMove);
          stage.addEventListener("pointerleave", onLeave);
          return () => {
            cancelAnimationFrame(frame);
            stage.removeEventListener("pointermove", onMove);
            stage.removeEventListener("pointerleave", onLeave);
          };
        },
      );

      // Content above this section changes height after load (images, the
      // project showcase), which moves where these reveals have to fire. Only
      // this section's triggers are refreshed.
      let timer: ReturnType<typeof setTimeout> | undefined;
      const pageObserver = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          ScrollTrigger.getAll().forEach((trigger) => {
            const el = trigger.trigger;
            if (el && root.contains(el)) trigger.refresh();
          });
        }, 200);
      });
      pageObserver.observe(document.body);

      return () => {
        clearTimeout(timer);
        pageObserver.disconnect();
        mm.revert();
        stage.removeAttribute("data-active");
      };
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} className="section-padded">
      <div className="about-label">
        <SectionLabel text="About Me" />
      </div>

      <div data-stage className="about-stage">
        <div className="about-main">
          {/* Backdrop: grid lines and the oversized words */}
          <div aria-hidden="true" className="about-backdrop">
            <div className="about-grid-lines" />
            <div data-par data-depth="-12" className="about-bg-words">
              <span data-bg-shift className="about-bg-word">
                <span data-bg-word>FULL-STACK</span>
              </span>
              <span data-bg-shift className="about-bg-word about-bg-word-end">
                <span data-bg-word>DEVELOPER</span>
              </span>
            </div>
          </div>

          <div className="about-layout">
            {/* Left: profile visual */}
            <div className="about-visual">
              <div data-visual className="about-visual-box">
                <span data-par data-depth="-6" className="about-glow-wrap">
                  <span data-glow className="about-glow" />
                </span>

                <span data-ring className="about-ring about-ring-1">
                  <span className="about-ring-line" />
                </span>
                <span data-ring className="about-ring about-ring-2">
                  <span className="about-ring-line" />
                </span>
                <span data-ring className="about-ring about-ring-3">
                  <span className="about-ring-line">
                    <span className="about-ring-dot" />
                  </span>
                </span>

                <div data-par data-depth="5" className="about-portrait-wrap">
                  <div data-portrait className="about-portrait">
                    <Image
                      src={PROFILE_IMAGE}
                      alt="Vashu Mandora"
                      fill
                      sizes="(min-width: 1024px) 300px, 50vw"
                      className="about-portrait-image"
                    />
                  </div>
                </div>

                {INTRO_VIDEO && <IntroVideo src={INTRO_VIDEO} />}

                <ul aria-label="Core technologies" className="about-tech">
                  {TECH_LABELS.map((tech) => (
                    <li
                      key={tech.label}
                      data-tech
                      data-tier={tech.tier}
                      data-from={tech.from}
                      data-align={"right" in tech.at ? "end" : undefined}
                      data-vertical={tech.vertical ? "" : undefined}
                      data-accent={tech.accent ? "" : undefined}
                      className="about-tech-item"
                      style={{ ...tech.at, "--size": tech.size ?? 1 } as CSSProperties}
                    >
                      <span data-par data-depth={tech.depth} className="about-tech-par">
                        <span
                          className="about-tech-float"
                          style={
                            {
                              "--fx": `${tech.drift[0]}px`,
                              "--fy": `${tech.drift[1]}px`,
                              "--dur": `${tech.drift[2]}s`,
                              "--delay": `${tech.drift[3]}s`,
                            } as CSSProperties
                          }
                        >
                          <span className="sr-only">{tech.name}</span>
                          {tech.tier === "stack" && !tech.vertical && (
                            <span data-tick aria-hidden="true" className="about-tech-tick" />
                          )}
                          <span aria-hidden="true" className="about-tech-letters">
                            {Array.from(tech.label).map((letter, i) => (
                              <span key={i} data-letter className="about-tech-letter">
                                {letter === " " ? "\u00A0" : letter}
                              </span>
                            ))}
                          </span>
                          {tech.sub && (
                            <span data-sub aria-hidden="true" className="about-tech-sub">
                              {tech.sub}
                            </span>
                          )}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: introduction */}
            <div data-copy className="about-copy">
              <p data-r="fade" className="about-status">
                <span className="about-status-dot">
                  <span className="status-dot" />
                </span>
                Available for projects
              </p>

              <h2 className="about-heading">
                <span className="about-heading-line">
                  <span data-r="rise" className="about-heading-hi">
                    Hi, I&apos;m
                  </span>
                </span>
                <span className="about-heading-name">
                  <DiaTextReveal
                    text="Vashu Mandora"
                  />
                </span>
              </h2>

              <p data-r="fade" className="about-lead">
                I&apos;m a passionate Full-Stack Developer with experience in building
                responsive web applications, backend systems, and AI-powered solutions.
              </p>
              <p data-r="fade" className="about-body">
                Skilled in React.js, Next.js, Node.js, Python, FastAPI, database
                management, and third-party API integrations. Experienced in developing AI
                chatbots, Voice AI solutions, WhatsApp messaging, payment integrations, and
                deploying web applications on AWS.
              </p>
              <div data-r="fade" className="about-expertise">
                <p className="showcase-eyebrow">
                  <span className="showcase-rule" />
                  Advanced expertise
                </p>
                <ul className="about-chips">
                  {EXPERTISE.map((skill) => (
                    <li key={skill} data-r="chip" className="showcase-skill-badge">
                      <span className="showcase-skill-dot" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <p data-r="fade" className="about-body about-closing">
                I enjoy solving complex problems, learning new technologies, and building
                efficient, user-friendly web applications.
              </p>

              <div data-r="fade" className="about-actions">
                <GlassButton asChild size="lg" contentClassName="about-btn-text">
                  <Link href="/resume" className="about-btn">
                    <span className="absolute inset-x-0 -top-20 -bottom-20 pointer-events-none z-[5] flex items-center justify-center overflow-hidden">
                      <Strands
                        count={5}
                        speed={0.5}
                        amplitude={0.9}
                        waviness={1}
                        thickness={0.7}
                        glow={2.6}
                        taper={0.5}
                        spread={50}
                        intensity={0.2}
                        saturation={2}
                        opacity={0.5}
                        scale={1.3}
                        glass={false}
                        refraction={1}
                        dispersion={1}
                        glassSize={1}
                        hueShift={0}
                      />
                    </span>
                    <span className="about-btn-label">
                      Explore My Journey
                      <CornerDownRight size={18} />
                    </span>
                  </Link>
                </GlassButton>

                <GlassButton asChild size="lg" contentClassName="about-btn-text">
                  <a href="/api/download-resume" className="about-btn">
                    <span className="about-btn-label">
                      Download CV
                      <Download size={18} />
                    </span>
                  </a>
                </GlassButton>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: facts */}
        <ul data-stats className="about-stats">
          {STATS.map(({ icon: Icon, value, count, label }) => (
            <li key={label} data-stat className="about-stat">
              <span className="about-stat-icon">
                <Icon size={20} strokeWidth={1.75} />
              </span>
              <span className="about-stat-text">
                <span className="about-stat-value" data-count={count}>
                  {value}
                </span>
                <span className="about-stat-label">{label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AboutSection;
