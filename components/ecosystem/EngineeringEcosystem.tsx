"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Bot,
  Cloud,
  Cpu,
  Database,
  Palette,
  PlugZap,
  Sparkles,
  Wrench,
} from "lucide-react";
import { BRAND_ACCENT, BRAND_ACCENT_LIGHT } from "@/lib/theme-colors";
import { ECOSYSTEM_NODES, EcosystemNode } from "./ecosystem-data";
import Processor3D from "./Processor3D";

function NodeIcon({
  name,
  className = "w-5 h-5",
}: {
  name: EcosystemNode["iconName"];
  className?: string;
}) {
  switch (name) {
    case "plug":
      return <PlugZap className={className} strokeWidth={1.6} />;
    case "sparkles":
      return <Sparkles className={className} strokeWidth={1.6} />;
    case "bot":
      return <Bot className={className} strokeWidth={1.6} />;
    case "cpu":
      return <Cpu className={className} strokeWidth={1.6} />;
    case "database":
      return <Database className={className} strokeWidth={1.6} />;
    case "palette":
      return <Palette className={className} strokeWidth={1.6} />;
    case "wrench":
      return <Wrench className={className} strokeWidth={1.6} />;
    case "cloud":
      return <Cloud className={className} strokeWidth={1.6} />;
  }
}

function CircuitPathItem({
  node,
  progress,
  isHovered,
  isDimmed,
  particlesActive,
  prefersReducedMotion,
}: {
  node: EcosystemNode;
  progress: MotionValue<number>;
  isHovered: boolean;
  isDimmed: boolean;
  particlesActive: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const pathId = `circuit-path-${node.id}`;
  const start = 0.22 + node.order * 0.025;
  const end = 0.44 + node.order * 0.025;

  const pathLength = useTransform(progress, [start, end], [0, 1]);
  const trackOpacity = useTransform(progress, [start - 0.04, start + 0.06], [0, 1]);
  const portScale = useTransform(progress, [end - 0.02, end + 0.06], [0, 1]);

  return (
    <g
      style={{
        opacity: isDimmed ? 0.25 : 1,
        transition: "opacity 280ms ease",
      }}
    >
      {/* Subtle Base Track */}
      <motion.path
        d={node.circuitPath}
        fill="none"
        stroke={BRAND_ACCENT}
        strokeOpacity={isHovered ? 0.35 : 0.14}
        strokeWidth={isHovered ? 4 : 2}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ opacity: prefersReducedMotion ? 1 : trackOpacity }}
      />

      {/* Scroll-Scrubbed Progressive Circuit Line */}
      <motion.path
        id={pathId}
        d={node.circuitPath}
        fill="none"
        stroke={isHovered ? BRAND_ACCENT_LIGHT : BRAND_ACCENT}
        strokeWidth={isHovered ? 2.8 : 1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={isHovered ? "url(#circuit-glow)" : undefined}
        style={{
          pathLength: prefersReducedMotion ? 1 : pathLength,
        }}
      />

      {/* Travelling Glowing Energy Particle (active once lines reach cards) */}
      {particlesActive && !prefersReducedMotion && (
        <circle
          r={isHovered ? 4.5 : 3}
          fill={BRAND_ACCENT_LIGHT}
          filter="url(#circuit-glow)"
        >
          <animateMotion
            dur={isHovered ? "1.6s" : `${2.7 + (node.order % 3) * 0.4}s`}
            repeatCount="indefinite"
            begin={`${(node.order % 4) * 0.25}s`}
          >
            <mpath href={`#${pathId}`} />
          </animateMotion>
        </circle>
      )}

      {/* Connector Port Node at Card Edge */}
      <motion.circle
        cx={node.port.x}
        cy={node.port.y}
        r={isHovered ? 5.5 : 3.5}
        fill={isHovered ? BRAND_ACCENT_LIGHT : BRAND_ACCENT}
        style={{
          scale: prefersReducedMotion ? 1 : portScale,
          transformOrigin: `${node.port.x}px ${node.port.y}px`,
        }}
      />
    </g>
  );
}

function EcosystemCardItem({
  node,
  progress,
  isHovered,
  isDimmed,
  onHover,
  prefersReducedMotion,
}: {
  node: EcosystemNode;
  progress: MotionValue<number>;
  isHovered: boolean;
  isDimmed: boolean;
  onHover: (id: string | null) => void;
  prefersReducedMotion: boolean | null;
}) {
  const start = 0.46 + node.order * 0.032;
  const end = 0.58 + node.order * 0.032;

  const revealOpacity = useTransform(progress, [start, end], [0, 1]);
  const revealScale = useTransform(progress, [start, end], [0.88, 1]);

  const isBottomRow = parseFloat(node.desktopPos.top) >= 70;

  return (
    <div
      style={{
        left: node.desktopPos.left,
        top: node.desktopPos.top,
        width: node.desktopPos.width,
      }}
      className={`absolute ${isHovered ? "z-40" : "z-30"}`}
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                opacity: revealOpacity,
                scale: revealScale,
              }
        }
        onMouseEnter={() => onHover(node.id)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(node.id)}
        onBlur={() => onHover(null)}
        tabIndex={0}
        className={`rounded-2xl border p-3.5 xl:p-4 backdrop-blur-xl transition-all duration-200 cursor-pointer outline-none ${
          isDimmed ? "opacity-45" : ""
        } ${
          isHovered
            ? `bg-white/95 dark:bg-[#1d2022]/95 border-[var(--brand-accent)] shadow-[0_0_28px_rgba(var(--brand-accent-rgb),0.22)] scale-[1.03] ${
                isBottomRow ? "-translate-y-4" : ""
              }`
            : "bg-white/80 dark:bg-[#181a1b]/85 border-black/10 dark:border-white/15 hover:border-[var(--brand-accent)]/60"
        }`}
      >
        {/* Module Header */}
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--brand-accent)]/35 bg-[var(--brand-accent)]/10 text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)]">
              <NodeIcon name={node.iconName} className="w-4 h-4" />
            </span>
            <h3 className="font-outfit font-bold text-xs xl:text-sm text-neutral-900 dark:text-white leading-tight">
              {node.title}
            </h3>
          </div>
          <span className="text-[10px] font-mono text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] shrink-0 opacity-80">
            {node.code}
          </span>
        </div>

        {/* Description */}
        <p className="text-[11px] xl:text-xs text-neutral-600 dark:text-neutral-300 leading-snug line-clamp-2">
          {node.shortDesc}
        </p>

        {/* Extra Tech Pills Revealed on Hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="mt-2.5 pt-2 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-1">
                {node.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[var(--brand-accent)]/12 text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] border border-[var(--brand-accent)]/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default function EngineeringEcosystem() {
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [particlesActive, setParticlesActive] = useState<boolean>(false);
  const [scrollPhase, setScrollPhase] = useState<1 | 2 | 3>(1);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(
    "ai-integrations"
  );

  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: desktopTrackRef,
    offset: ["start 75%", "end 95%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });

  useMotionValueEvent(smoothProgress, "change", (v) => {
    scrollProgressRef.current = v;
    setParticlesActive(v > 0.45);
    if (v < 0.24) {
      setScrollPhase(1);
    } else if (v < 0.5) {
      setScrollPhase(2);
    } else {
      setScrollPhase(3);
    }
  });

  const { scrollYProgress: mobileScroll } = useScroll({
    target: mobileRef,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    const unsub = mobileScroll.on("change", (v) => {
      if (window.innerWidth < 1024) {
        scrollProgressRef.current = v;
      }
    });
    return () => unsub();
  }, [mobileScroll]);

  // Phase 1: Central Chip Reveal (0 -> 0.22)
  const chipScale = useTransform(smoothProgress, [0, 0.22], [0.55, 1]);
  const chipOpacity = useTransform(smoothProgress, [0, 0.16], [0, 1]);

  return (
    <div className="relative w-full">
      {/* ==================== DESKTOP STICKY SCROLL ECOSYSTEM (>= 1024px) ==================== */}
      <div ref={desktopTrackRef} className="hidden lg:block relative h-[230vh]">
        <div className="sticky top-20 w-full max-w-[1280px] mx-auto aspect-[1200/820] max-h-[82vh] rounded-3xl border border-black/10 dark:border-white/15 bg-white/60 dark:bg-[#181a1b]/90 backdrop-blur-xl overflow-visible shadow-xl dark:shadow-2xl">
          {/* Clipped Background Wrapper for Grid & Glow */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
            {/* Subtle Perspective Grid Backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none opacity-45 dark:opacity-35"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(var(--brand-accent-rgb), 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(var(--brand-accent-rgb), 0.12) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
                maskImage:
                  "radial-gradient(ellipse 75% 70% at 50% 50%, #000 40%, transparent 100%)",
              }}
            />

            {/* Ambient Gold Core Glow */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: prefersReducedMotion ? 1 : chipOpacity }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full pointer-events-none"
            >
              <div
                className="w-full h-full rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(var(--brand-accent-rgb), 0.2) 0%, rgba(var(--brand-accent-rgb), 0.04) 50%, transparent 75%)",
                }}
              />
            </motion.div>
          </div>

          {/* SVG Circuit Board Pathways + Travelling Energy Particles */}
          <svg
            viewBox="0 0 1200 820"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            aria-hidden="true"
          >
            <defs>
              <filter
                id="circuit-glow"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {ECOSYSTEM_NODES.map((node) => {
              const isHovered = activeId === node.id;
              const isDimmed = activeId !== null && !isHovered;
              return (
                <CircuitPathItem
                  key={node.id}
                  node={node}
                  progress={smoothProgress}
                  isHovered={isHovered}
                  isDimmed={isDimmed}
                  particlesActive={particlesActive}
                  prefersReducedMotion={prefersReducedMotion}
                />
              );
            })}
          </svg>

          {/* Central 3D AI Processor (Wrapper handles centering so motion scale never shifts it!) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] xl:w-[270px] xl:h-[270px] z-20">
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { scale: chipScale, opacity: chipOpacity }
              }
              className="w-full h-full relative flex flex-col items-center justify-center"
            >
              <div className="w-full h-full relative">
                <Processor3D
                  scrollProgressRef={scrollProgressRef}
                  isBoosted={activeId !== null}
                />
              </div>
              <div className="absolute -bottom-2 px-3 py-1 rounded-full border border-[var(--brand-accent)]/40 bg-[#181a1b]/90 text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--brand-accent)] shadow-md">
                CORE · VASHU.OS
              </div>
            </motion.div>
          </div>

          {/* 8 Asymmetric Expertise Destination Modules */}
          {ECOSYSTEM_NODES.map((node) => {
            const isHovered = activeId === node.id;
            const isDimmed = activeId !== null && !isHovered;
            return (
              <EcosystemCardItem
                key={node.id}
                node={node}
                progress={smoothProgress}
                isHovered={isHovered}
                isDimmed={isDimmed}
                onHover={setActiveId}
                prefersReducedMotion={prefersReducedMotion}
              />
            );
          })}

          {/* Subtle Scroll Stage Indicator */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1 rounded-full border border-black/10 dark:border-white/10 bg-white/70 dark:bg-[#181a1b]/80 backdrop-blur-md text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
            <span
              className={
                scrollPhase === 1
                  ? "text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] font-semibold"
                  : ""
              }
            >
              01 Core
            </span>
            <span>→</span>
            <span
              className={
                scrollPhase === 2
                  ? "text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] font-semibold"
                  : ""
              }
            >
              02 Circuits
            </span>
            <span>→</span>
            <span
              className={
                scrollPhase === 3
                  ? "text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] font-semibold"
                  : ""
              }
            >
              03 Modules
            </span>
          </div>
        </div>
      </div>

      {/* ==================== TABLET & MOBILE EXPERIENCE (< 1024px) ==================== */}
      <div
        ref={mobileRef}
        className="lg:hidden rounded-3xl border border-black/10 dark:border-white/15 bg-white/60 dark:bg-[#181a1b]/90 backdrop-blur-xl p-4 sm:p-6 overflow-hidden"
      >
        {/* Compact Central 3D Processor Header */}
        <div className="flex flex-col items-center justify-center mb-6 relative">
          <div className="w-[200px] h-[200px] sm:w-[230px] sm:h-[230px]">
            <Processor3D
              scrollProgressRef={scrollProgressRef}
              isBoosted={expandedMobileId !== null}
            />
          </div>
          <span className="mt-1 px-3 py-1 rounded-full border border-[var(--brand-accent)]/40 bg-[#181a1b]/90 text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--brand-accent)]">
            CORE · VASHU.OS
          </span>
        </div>

        {/* Connected Circuit Spine + 8 Interactive Modules */}
        <div className="relative pl-5 sm:pl-0">
          <div
            aria-hidden="true"
            className="sm:hidden absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-[var(--brand-accent)] via-[var(--brand-accent)]/40 to-[var(--brand-accent)]/10"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {ECOSYSTEM_NODES.map((node) => {
              const isOpen = expandedMobileId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() =>
                    setExpandedMobileId(isOpen ? null : node.id)
                  }
                  className={`relative text-left rounded-2xl border p-4 transition-all duration-200 ${
                    isOpen
                      ? "bg-white dark:bg-[#1f2224] border-[var(--brand-accent)] shadow-[0_0_20px_rgba(var(--brand-accent-rgb),0.16)]"
                      : "bg-white/80 dark:bg-[#181a1b] border-black/10 dark:border-white/15"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`sm:hidden absolute -left-[17px] top-6 w-2.5 h-2.5 rounded-full border border-[var(--brand-accent)] ${
                      isOpen
                        ? "bg-[var(--brand-accent)]"
                        : "bg-[#181a1b]"
                    }`}
                  />

                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--brand-accent)]/35 bg-[var(--brand-accent)]/10 text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)]">
                        <NodeIcon name={node.iconName} className="w-4 h-4" />
                      </span>
                      <h3 className="font-outfit font-bold text-sm text-neutral-900 dark:text-white">
                        {node.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)]">
                      {node.code}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {node.shortDesc}
                  </p>

                  {isOpen && (
                    <div className="mt-3 pt-2.5 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-1.5">
                      {node.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[var(--brand-accent)]/12 text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] border border-[var(--brand-accent)]/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
