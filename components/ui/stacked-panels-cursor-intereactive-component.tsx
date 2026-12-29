"use client";

import { useRef, useCallback, useMemo } from "react";
import { motion, useSpring } from "framer-motion";

const PANEL_COUNT = 22;
const WAVE_SPRING = { stiffness: 160, damping: 22, mass: 0.6 };
const SCENE_SPRING = { stiffness: 80, damping: 22, mass: 1 };
const Z_SPREAD = 42;
const SIGMA = 2.8;

const PANEL_IMAGES = [
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1510784722466-f2aa240c3c4a?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80",
];

const GRADIENT_OVERLAYS = [
  "linear-gradient(135deg, rgba(99,55,255,0.55) 0%, rgba(236,72,153,0.45) 100%)",
  "linear-gradient(135deg, rgba(6,182,212,0.55) 0%, rgba(59,130,246,0.45) 100%)",
  "linear-gradient(135deg, rgba(245,158,11,0.55) 0%, rgba(239,68,68,0.45) 100%)",
  "linear-gradient(135deg, rgba(16,185,129,0.45) 0%, rgba(6,182,212,0.55) 100%)",
  "linear-gradient(135deg, rgba(236,72,153,0.55) 0%, rgba(245,158,11,0.45) 100%)",
  "linear-gradient(135deg, rgba(59,130,246,0.55) 0%, rgba(99,55,255,0.45) 100%)",
  "linear-gradient(135deg, rgba(239,68,68,0.45) 0%, rgba(236,72,153,0.55) 100%)",
  "linear-gradient(135deg, rgba(6,182,212,0.45) 0%, rgba(16,185,129,0.55) 100%)",
  "linear-gradient(135deg, rgba(99,55,255,0.45) 0%, rgba(6,182,212,0.55) 100%)",
  "linear-gradient(135deg, rgba(245,158,11,0.45) 0%, rgba(16,185,129,0.55) 100%)",
  "linear-gradient(135deg, rgba(239,68,68,0.55) 0%, rgba(245,158,11,0.45) 100%)",
  "linear-gradient(135deg, rgba(99,55,255,0.55) 0%, rgba(59,130,246,0.45) 100%)",
  "linear-gradient(135deg, rgba(16,185,129,0.55) 0%, rgba(99,55,255,0.45) 100%)",
  "linear-gradient(135deg, rgba(236,72,153,0.45) 0%, rgba(59,130,246,0.55) 100%)",
  "linear-gradient(135deg, rgba(6,182,212,0.55) 0%, rgba(245,158,11,0.45) 100%)",
  "linear-gradient(135deg, rgba(59,130,246,0.45) 0%, rgba(16,185,129,0.55) 100%)",
  "linear-gradient(135deg, rgba(245,158,11,0.55) 0%, rgba(99,55,255,0.45) 100%)",
  "linear-gradient(135deg, rgba(239,68,68,0.45) 0%, rgba(6,182,212,0.55) 100%)",
  "linear-gradient(135deg, rgba(99,55,255,0.45) 0%, rgba(236,72,153,0.55) 100%)",
  "linear-gradient(135deg, rgba(16,185,129,0.45) 0%, rgba(245,158,11,0.55) 100%)",
  "linear-gradient(135deg, rgba(236,72,153,0.55) 0%, rgba(239,68,68,0.45) 100%)",
  "linear-gradient(135deg, rgba(59,130,246,0.55) 0%, rgba(6,182,212,0.45) 100%)",
];

function Panel({
  index,
  total,
  waveY,
  scaleY,
  images,
  tint = true,
}: {
  index: number;
  total: number;
  waveY: ReturnType<typeof useSpring>;
  scaleY: ReturnType<typeof useSpring>;
  images?: string[];
  tint?: boolean;
}) {
  const t = index / (total - 1);
  const baseZ = (index - (total - 1)) * Z_SPREAD;

  const w = 200 + t * 80;
  const h = 280 + t * 120;

  const opacity = 0.25 + t * 0.75;
  const activeImages = images && images.length > 0 ? images : PANEL_IMAGES;
  const imageUrl = activeImages[index % activeImages.length];
  const gradient = GRADIENT_OVERLAYS[index % GRADIENT_OVERLAYS.length];

  return (
    <motion.div
      className="absolute rounded-xl pointer-events-none overflow-hidden bg-neutral-900 shadow-2xl"
      style={{
        width: w,
        height: h,
        marginLeft: -w / 2,
        marginTop: -h / 2,
        z: baseZ,
        y: waveY,
        scaleY,
        transformOrigin: "bottom center",
        opacity,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Background image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt={`Panel ${index + 1}`}
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      {/* Aesthetic gradient overlay */}
      {tint && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: gradient,
            mixBlendMode: "multiply",
            opacity: 0.7,
          }}
        />
      )}
      {/* Subtle dark vignette for depth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.32) 100%)",
        }}
      />
      {/* Border glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          border: `1px solid rgba(255,255,255,${0.08 + t * 0.22})`,
          boxSizing: "border-box",
        }}
      />
    </motion.div>
  );
}

export interface StackedPanelsProps {
  images?: string[];
  /** Multicolour overlay per panel. Turn off when the images already share a palette. */
  tint?: boolean;
  className?: string;
}

export default function StackedPanels({ images, tint = true, className = "" }: StackedPanelsProps = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isHovering = useRef(false);

  const s0_y = useSpring(0, WAVE_SPRING);
  const s1_y = useSpring(0, WAVE_SPRING);
  const s2_y = useSpring(0, WAVE_SPRING);
  const s3_y = useSpring(0, WAVE_SPRING);
  const s4_y = useSpring(0, WAVE_SPRING);
  const s5_y = useSpring(0, WAVE_SPRING);
  const s6_y = useSpring(0, WAVE_SPRING);
  const s7_y = useSpring(0, WAVE_SPRING);
  const s8_y = useSpring(0, WAVE_SPRING);
  const s9_y = useSpring(0, WAVE_SPRING);
  const s10_y = useSpring(0, WAVE_SPRING);
  const s11_y = useSpring(0, WAVE_SPRING);
  const s12_y = useSpring(0, WAVE_SPRING);
  const s13_y = useSpring(0, WAVE_SPRING);
  const s14_y = useSpring(0, WAVE_SPRING);
  const s15_y = useSpring(0, WAVE_SPRING);
  const s16_y = useSpring(0, WAVE_SPRING);
  const s17_y = useSpring(0, WAVE_SPRING);
  const s18_y = useSpring(0, WAVE_SPRING);
  const s19_y = useSpring(0, WAVE_SPRING);
  const s20_y = useSpring(0, WAVE_SPRING);
  const s21_y = useSpring(0, WAVE_SPRING);

  const waveYSprings = useMemo(
    () => [
      s0_y, s1_y, s2_y, s3_y, s4_y, s5_y, s6_y, s7_y, s8_y, s9_y,
      s10_y, s11_y, s12_y, s13_y, s14_y, s15_y, s16_y, s17_y, s18_y, s19_y,
      s20_y, s21_y,
    ],
    [
      s0_y, s1_y, s2_y, s3_y, s4_y, s5_y, s6_y, s7_y, s8_y, s9_y,
      s10_y, s11_y, s12_y, s13_y, s14_y, s15_y, s16_y, s17_y, s18_y, s19_y,
      s20_y, s21_y,
    ]
  );

  const s0_s = useSpring(1, WAVE_SPRING);
  const s1_s = useSpring(1, WAVE_SPRING);
  const s2_s = useSpring(1, WAVE_SPRING);
  const s3_s = useSpring(1, WAVE_SPRING);
  const s4_s = useSpring(1, WAVE_SPRING);
  const s5_s = useSpring(1, WAVE_SPRING);
  const s6_s = useSpring(1, WAVE_SPRING);
  const s7_s = useSpring(1, WAVE_SPRING);
  const s8_s = useSpring(1, WAVE_SPRING);
  const s9_s = useSpring(1, WAVE_SPRING);
  const s10_s = useSpring(1, WAVE_SPRING);
  const s11_s = useSpring(1, WAVE_SPRING);
  const s12_s = useSpring(1, WAVE_SPRING);
  const s13_s = useSpring(1, WAVE_SPRING);
  const s14_s = useSpring(1, WAVE_SPRING);
  const s15_s = useSpring(1, WAVE_SPRING);
  const s16_s = useSpring(1, WAVE_SPRING);
  const s17_s = useSpring(1, WAVE_SPRING);
  const s18_s = useSpring(1, WAVE_SPRING);
  const s19_s = useSpring(1, WAVE_SPRING);
  const s20_s = useSpring(1, WAVE_SPRING);
  const s21_s = useSpring(1, WAVE_SPRING);

  const scaleYSprings = useMemo(
    () => [
      s0_s, s1_s, s2_s, s3_s, s4_s, s5_s, s6_s, s7_s, s8_s, s9_s,
      s10_s, s11_s, s12_s, s13_s, s14_s, s15_s, s16_s, s17_s, s18_s, s19_s,
      s20_s, s21_s,
    ],
    [
      s0_s, s1_s, s2_s, s3_s, s4_s, s5_s, s6_s, s7_s, s8_s, s9_s,
      s10_s, s11_s, s12_s, s13_s, s14_s, s15_s, s16_s, s17_s, s18_s, s19_s,
      s20_s, s21_s,
    ]
  );

  const rotY = useSpring(-42, SCENE_SPRING);
  const rotX = useSpring(18, SCENE_SPRING);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      isHovering.current = true;

      const cx = (e.clientX - rect.left) / rect.width;
      const cy = (e.clientY - rect.top) / rect.height;

      rotY.set(-42 + (cx - 0.5) * 14);
      rotX.set(18 + (cy - 0.5) * -10);

      const cursorCardPos = cx * (PANEL_COUNT - 1);

      waveYSprings.forEach((spring, i) => {
        const dist = Math.abs(i - cursorCardPos);
        const influence = Math.exp(-(dist * dist) / (2 * SIGMA * SIGMA));
        spring.set(-influence * 70);
      });

      scaleYSprings.forEach((spring, i) => {
        const dist = Math.abs(i - cursorCardPos);
        const influence = Math.exp(-(dist * dist) / (2 * SIGMA * SIGMA));
        spring.set(0.35 + influence * 0.65);
      });
    },
    [rotY, rotX, waveYSprings, scaleYSprings]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (e.touches.length > 0) {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const cx = (e.touches[0].clientX - rect.left) / rect.width;
        const cy = (e.touches[0].clientY - rect.top) / rect.height;

        rotY.set(-42 + (cx - 0.5) * 14);
        rotX.set(18 + (cy - 0.5) * -10);

        const cursorCardPos = cx * (PANEL_COUNT - 1);

        waveYSprings.forEach((spring, i) => {
          const dist = Math.abs(i - cursorCardPos);
          const influence = Math.exp(-(dist * dist) / (2 * SIGMA * SIGMA));
          spring.set(-influence * 70);
        });

        scaleYSprings.forEach((spring, i) => {
          const dist = Math.abs(i - cursorCardPos);
          const influence = Math.exp(-(dist * dist) / (2 * SIGMA * SIGMA));
          spring.set(0.35 + influence * 0.65);
        });
      }
    },
    [rotY, rotX, waveYSprings, scaleYSprings]
  );

  const handleMouseLeave = useCallback(() => {
    isHovering.current = false;
    rotY.set(-42);
    rotX.set(18);
    waveYSprings.forEach((s) => s.set(0));
    scaleYSprings.forEach((s) => s.set(1));
  }, [rotY, rotX, waveYSprings, scaleYSprings]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseLeave}
      className={`relative w-full h-full flex items-center justify-center select-none overflow-hidden cursor-grab active:cursor-grabbing ${className}`}
      style={{ perspective: "900px" }}
    >
      <motion.div
        style={{
          rotateY: rotY,
          rotateX: rotX,
          transformStyle: "preserve-3d",
          position: "relative",
          width: 0,
          height: 0,
        }}
      >
        {Array.from({ length: PANEL_COUNT }).map((_, i) => (
          <Panel
            key={i}
            index={i}
            total={PANEL_COUNT}
            waveY={waveYSprings[i]}
            scaleY={scaleYSprings[i]}
            images={images}
            tint={tint}
          />
        ))}
      </motion.div>
    </div>
  );
}

export interface DemoOneProps {
  title?: string;
  hintText?: string;
  className?: string;
  images?: string[];
}

export function DemoOne({
  title = "Shadway Interactive Canvas",
  hintText = "Move cursor to interact",
  className = "",
  images,
}: DemoOneProps = {}) {
  return (
    <section className={`relative w-full h-[540px] sm:h-[620px] md:h-[680px] overflow-hidden bg-background rounded-3xl border border-neutral-200/80 dark:border-white/15 flex flex-col items-center justify-center shadow-2xl ${className}`}>
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      <p className="absolute top-8 left-1/2 -translate-x-1/2 z-20 text-xs tracking-[0.25em] uppercase text-muted-foreground font-outfit select-none text-center px-4">
        {title}
      </p>

      <div className="w-full h-full">
        <StackedPanels images={images} />
      </div>

      <p className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-xs tracking-widest uppercase text-muted-foreground font-outfit select-none text-center px-4 flex items-center gap-2">
        <span className="inline-block size-1.5 rounded-full bg-[var(--brand-accent)] animate-pulse" />
        {hintText}
      </p>
    </section>
  );
}
