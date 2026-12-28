"use client";

import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export type SectionConnectorVariant =
  | "center-to-center"
  | "center-to-left"
  | "center-to-right"
  | "left-to-center";

interface SectionConnectorProps {
  nextSectionId: string;
  variant?: SectionConnectorVariant;
  className?: string;
}

/** Curve geometry, shared with the contact page's entrance arrow. */
export const PATH_CONFIGS: Record<SectionConnectorVariant, { normal: string; inverted: string }> = {
  "center-to-center": {
    normal: "M 500 0 C 920 130, 920 270, 500 340 C 80 410, 500 600, 500 680",
    inverted: "M 500 680 C 500 600, 80 410, 500 340 C 920 270, 920 130, 500 0",
  },
  "center-to-left": {
    normal: "M 500 0 C 500 140, 880 240, 480 360 C 80 480, 80 580, 80 680",
    inverted: "M 80 680 C 80 580, 80 480, 480 360 C 880 240, 500 140, 500 0",
  },
  "center-to-right": {
    normal: "M 500 0 C 500 140, 120 240, 520 360 C 920 480, 920 580, 920 680",
    inverted: "M 920 680 C 920 580, 920 480, 520 360 C 120 240, 500 140, 500 0",
  },
  "left-to-center": {
    normal: "M 80 0 C 80 140, 80 240, 480 360 C 880 480, 500 580, 500 680",
    inverted: "M 500 680 C 500 580, 880 480, 480 360 C 80 240, 80 140, 80 0",
  },
};

/** Arrowhead outline; its tip sits at the origin and it points along +y. */
export const ARROW_HEAD_PATH = "M 0 0 L -10 -22 L -3 -19 L 0 -20 L 3 -19 L 10 -22 Z";

export default function SectionConnector({
  nextSectionId,
  variant = "center-to-center",
  className,
}: SectionConnectorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const arrowRef = useRef<SVGGElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0.03, 0.12, 0.88, 0.97], [0, 1, 1, 0]);

  const lastProgressRef = useRef(0);
  const scrollDirectionRef = useRef<"down" | "up">("down");

  const config = PATH_CONFIGS[variant] || PATH_CONFIGS["center-to-center"];
  const pathDNormal = config.normal;
  const pathDInverted = config.inverted;

  // Update path drawing and arrow position via direct DOM manipulation for 120 FPS performance
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const path = pathRef.current;
    const arrow = arrowRef.current;
    if (!path || !arrow) return;

    try {
      // Detect scroll direction (up vs down) with micro-threshold to prevent jitter
      const deltaProgress = latest - lastProgressRef.current;
      if (Math.abs(deltaProgress) > 0.001) {
        scrollDirectionRef.current = deltaProgress > 0 ? "down" : "up";
      }
      lastProgressRef.current = latest;

      const isUp = scrollDirectionRef.current === "up";
      
      // Update SVG path definition according to scroll direction
      const currentD = isUp ? pathDInverted : pathDNormal;
      if (path.getAttribute("d") !== currentD) {
        path.setAttribute("d", currentD);
      }

      const totalLength = path.getTotalLength();
      if (totalLength === 0) return;

      // Calculate progress t: 0 -> 1 as user scrolls in the active direction
      const t = isUp
        ? Math.max(0, Math.min(1, (0.9 - latest) / 0.8))
        : Math.max(0, Math.min(1, (latest - 0.1) / 0.8));

      const currentLength = t * totalLength;

      // Hardware-accelerated stroke dash drawing via direct DOM
      path.style.strokeDasharray = `${totalLength} ${totalLength}`;
      path.style.strokeDashoffset = `${totalLength * (1 - t)}`;

      // Symmetric 2-point tangent sampling (backward and forward)
      const delta = 1.5;
      const p1 = path.getPointAtLength(Math.max(0, currentLength - delta));
      const p2 = path.getPointAtLength(Math.min(totalLength, currentLength + delta));

      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;

      let angle = 0;
      if (dx !== 0 || dy !== 0) {
        angle = (Math.atan2(dy, dx) - Math.PI / 2) * (180 / Math.PI);
      }

      const point = path.getPointAtLength(currentLength);

      // Direct DOM mutation for arrow placement & rotation
      arrow.setAttribute("transform", `translate(${point.x.toFixed(2)}, ${point.y.toFixed(2)}) rotate(${angle.toFixed(2)})`);
      arrow.style.opacity = latest > 0.04 && latest < 0.94 && t > 0.02 ? "1" : "0";
    } catch {
      // Safe fallback
    }
  });

  const handleScroll = () => {
    const target = document.getElementById(nextSectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "hidden md:flex flex-col items-center justify-center w-full h-[650px] md:h-[700px] my-4 relative select-none",
        className
      )}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1000 700"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        className="cursor-pointer group overflow-visible"
        onClick={handleScroll}
      >
        {/* Main Scroll-Driven Path: Black in Light Mode, White in Dark Mode */}
        <motion.path
          ref={pathRef}
          d={pathDNormal}
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{ opacity }}
          className="stroke-black dark:stroke-[#dedbd7] transition-colors duration-200"
        />

        {/* Sliding Stealth Arrow Head (Direct DOM animated) */}
        <g
          ref={arrowRef}
          className="fill-black dark:fill-[#dedbd7] stroke-black dark:stroke-[#dedbd7] transition-opacity duration-150 pointer-events-none"
          style={{ opacity: 0 }}
        >
          <path
            d={ARROW_HEAD_PATH}
            strokeWidth="2"
            strokeLinejoin="miter"
          />
        </g>
      </svg>
    </div>
  );
}



