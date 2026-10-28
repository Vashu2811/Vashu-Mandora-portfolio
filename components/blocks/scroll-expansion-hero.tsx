"use client";

import { useRef, ReactNode } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { GlassButton } from "../ui/glass-button";
import ScrollArrow from "../ScrollArrow";

export interface ScrollExpandMediaProps {
  mediaType?: "video" | "image";
  mediaSrc: string;
  posterSrc?: string;
  bgImageSrc: string;
  title?: string;
  date?: string;
  scrollToExpand?: string;
  textBlend?: boolean;
  children?: ReactNode;
}

export default function ScrollExpandMedia({
  mediaType = "video",
  mediaSrc,
  posterSrc,
  bgImageSrc,
  title = "",
  date,
  scrollToExpand = "Scroll to Expand",
  textBlend = false,
  children,
}: ScrollExpandMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Media expansion transforms using GPU-accelerated scaleX/scaleY (0 layout reflow, 0 CLS)
  const mediaScaleX = useTransform(scrollYProgress, [0, 0.85], [0.82, 1]);
  const mediaScaleY = useTransform(scrollYProgress, [0, 0.85], [0.55, 1]);
  const mediaRadius = useTransform(scrollYProgress, [0, 0.85], ["28px", "0px"]);

  // Opacity and mask transforms for background (GPU-accelerated)
  const bgOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const bgMaskOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  // Text title translations & fade (numeric pixel transforms for GPU compositor)
  const titleLeftX = useTransform(scrollYProgress, [0, 0.5], [0, -320]);
  const titleRightX = useTransform(scrollYProgress, [0, 0.5], [0, 320]);
  const titleBadgeY = useTransform(scrollYProgress, [0, 0.4], [0, -30]);
  const titleScrollY = useTransform(scrollYProgress, [0, 0.4], [0, 30]);
  const titleOpacity = useTransform(scrollYProgress, [0.15, 0.45], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  const words = title ? title.trim().split(" ") : [];
  const firstWord = words[0] || "";
  const restOfTitle = words.slice(1).join(" ") || "";

  return (
    <div className="relative w-full">
      {/* Sticky Expanding Hero Section */}
      <div ref={containerRef} className="relative w-full min-h-[160vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">
          {/* Background Image Layer (Always bgImageSrc, NEVER video) */}
          <motion.div
            style={{
              opacity: bgOpacity,
            }}
            className="absolute inset-0 z-0 w-full h-full pointer-events-none will-change-[opacity]"
          >
            <Image
              src={bgImageSrc}
              alt={title || "Background"}
              fill
              priority
              className="object-cover object-center brightness-90 dark:brightness-50"
            />
            <motion.div
              style={{ opacity: bgMaskOpacity }}
              className="absolute inset-0 bg-black/40 dark:bg-black/70 backdrop-blur-sm"
            />
          </motion.div>

          {/* Centered Expanding Media Card (Hardware accelerated scale, zero layout shift) */}
          <motion.div
            style={{
              scaleX: mediaScaleX,
              scaleY: mediaScaleY,
              borderRadius: mediaRadius,
              transformOrigin: "center center",
            }}
            className="relative z-10 w-full h-full max-w-[100vw] max-h-[100vh] overflow-hidden shadow-2xl bg-zinc-900/10 dark:bg-black/40 border border-black/10 dark:border-white/10 flex items-center justify-center will-change-transform [transform:translateZ(0)]"
          >
            {/* Media Content */}
            <div className="relative w-full h-full flex items-center justify-center [transform:translateZ(0)]">
              {mediaType === "video" && mediaSrc ? (
                mediaSrc.includes("youtube.com") || mediaSrc.includes("youtu.be") ? (
                  <div className="relative w-full h-full pointer-events-none">
                    <iframe
                      width="100%"
                      height="100%"
                      src={
                        mediaSrc.includes("embed")
                          ? mediaSrc +
                            (mediaSrc.includes("?") ? "&" : "?") +
                            "autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1"
                          : mediaSrc.replace("watch?v=", "embed/") +
                            "?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1"
                      }
                      className="w-full h-full object-cover"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                  </div>
                ) : (
                  <div className="relative w-full h-full pointer-events-none bg-white flex items-center justify-center">
                    <video
                      src={mediaSrc}
                      poster={posterSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain [transform:translateZ(0)]"
                    />
                  </div>
                )
              ) : (
                <div className="relative w-full h-full bg-zinc-950 flex items-center justify-center">
                  <Image
                    src={mediaSrc || bgImageSrc}
                    alt={title || "Media content"}
                    fill
                    priority
                    sizes="100vw"
                    className="object-contain"
                  />
                </div>
              )}
            </div>

          </motion.div>
           <motion.div
              style={{
                opacity: titleOpacity,
                scale: titleScale,
              }}
              className={`absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center pointer-events-none select-none ${
                textBlend ? "mix-blend-difference" : ""
              }`}
            >
              {date && (
                
                <motion.div
                  style={{ y: titleBadgeY }}
                >
                  <GlassButton size="sm" className="mb-3 sm:mb-4 inline-flex items-center gap-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest bg-black/40 dark:bg-white/10 text-orange-400 dark:text-orange-300 border border-orange-500/30 backdrop-blur-md shadow-lg">
                  <span>{date}</span>
                  </GlassButton>
                </motion.div>
              )}

              <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 font-extrabold tracking-tight drop-shadow-2xl">
                {firstWord && (
                  <motion.h1
                    style={{ x: titleLeftX }}
                    className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-none text-white dark:text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]"
                  >
                    {firstWord}
                  </motion.h1>
                )}
                {restOfTitle && (
                  <motion.h1
                    style={{ x: titleRightX }}
                    className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-none text-zinc-200 dark:text-zinc-300 drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]"
                  >
                    {restOfTitle}
                  </motion.h1>
                )}
              </div>

              {scrollToExpand && (
                <>
                <motion.div
                  style={{ y: titleScrollY }}
                  className="items-center justify-center flex-col flex"
                >
                  <GlassButton size="default" className="mt-6 inline-flex items-center gap-2 rounded-full text-xs sm:text-sm font-semibold tracking-wider text-white/90 dark:text-white/90 uppercase bg-black/40 dark:bg-black/60 border border-white/20 backdrop-blur-md shadow-lg animate-pulse">
                  {scrollToExpand}
                  </GlassButton>
                  <ScrollArrow iconClassName="text-white" className="mt-0"/>
                </motion.div>
                </>
              )}
            </motion.div>
        </div>
      </div>

      {/* Below Content Section: Flows naturally after video fully expands */}
      {children && (
        <div className="relative z-20 w-full bg-transparent transition-colors duration-500 py-16 md:py-24">
          <div className="max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
