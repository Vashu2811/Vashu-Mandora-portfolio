"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import {
  PlugZap,
  Sparkles,
  Bot,
  Cpu,
  Database,
  Palette,
  Wrench,
  Cloud,
} from "lucide-react";
import { GlassButton } from "./ui/glass-button";

import { BRAND_ACCENT_RGB } from "@/lib/theme-colors";

export interface BentoCardProps {
  title?: string;
  description?: string;
  label?: string | React.ReactNode;
  icon?: React.ReactNode;
  customContent?: React.ReactNode;
  className?: string;
  isCompact?: boolean;
}

export interface BentoProps {
  textAutoHide?: boolean;
  enableStars?: boolean;
  enableSpotlight?: boolean;
  enableBorderGlow?: boolean;
  disableAnimations?: boolean;
  spotlightRadius?: number;
  particleCount?: number;
  enableTilt?: boolean;
  glowColor?: string;
  clickEffect?: boolean;
  enableMagnetism?: boolean;
}

const DEFAULT_PARTICLE_COUNT = 12;
const DEFAULT_SPOTLIGHT_RADIUS = 300;
const DEFAULT_GLOW_COLOR = BRAND_ACCENT_RGB;
const MOBILE_BREAKPOINT = 768;

const brandImages = [
  "/assets/techstack/Nature1.jpg",
  "/assets/techstack/Nature2.jpg",
  "/assets/techstack/Nature3.jpg",
  "/assets/techstack/Nature4.jpg",
];

const ICON_CLASS =
  "text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)]";

const INTEGRATION_PILLS = [
  "OpenAI & Claude APIs",
  "Meta WhatsApp Cloud API",
  "Sarvam AI & ElevenLabs",
  "Razorpay & Stripe",
  "Twilio Voice & SMS",
  "Webhooks & Socket.IO",
];

// Card 1: AI, WhatsApp Cloud API & All-Type Integrations (Large - Column 1 Top)
const integrationsPowerCard: BentoCardProps = {
  title: "AI, WhatsApp & LLM Integrations",
  description:
    "End-to-end integration power connecting OpenAI, Claude, Meta WhatsApp Cloud API, Voice AI, payment gateways, and real-time webhooks into one unified product.",
  label: "Integrations",
  icon: <PlugZap size={30} strokeWidth={1.5} className={ICON_CLASS} />,
  customContent: (
    <div className="w-full mt-4 rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] p-4 sm:p-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {INTEGRATION_PILLS.map((pill) => (
          <div
            key={pill}
            className="flex items-center gap-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#1f2224] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--brand-accent)] shrink-0" />
            <span className="truncate">{pill}</span>
          </div>
        ))}
      </div>
    </div>
  ),
};

// Card 2: Next-Gen Web (Compact - Column 2)
const nextGenWebCard: BentoCardProps = {
  title: "Next-Gen Web",
  description:
    "High-performance React, Next.js, TypeScript, Framer Motion, GSAP, and Three.js experiences engineered for 60fps fluidity.",
  label: "Frontend",
  icon: <Sparkles size={24} strokeWidth={1.5} className={ICON_CLASS} />,
  isCompact: true,
};

// Card 3: Agentic Websites (Compact - Column 2)
const agenticWebCard: BentoCardProps = {
  title: "Agentic Websites",
  description:
    "Intelligent web interfaces with embedded AI chatbots, tool-calling flows, and generative UI that reason and act in real time.",
  label: "AI Agents",
  icon: <Bot size={24} strokeWidth={1.5} className={ICON_CLASS} />,
  isCompact: true,
};

// Card 4: Application Logic (Compact - Column 1)
const applicationLogicCard: BentoCardProps = {
  title: "Application Logic",
  description:
    "Clean Node.js, Python & FastAPI architectures handling business rules, validations, PostgreSQL schemas, and real-time workflows.",
  label: "Core",
  icon: <Cpu size={24} strokeWidth={1.5} className={ICON_CLASS} />,
  isCompact: true,
};

// Card 5: RAG Solutions (Compact - Column 1)
const ragSolutionsCard: BentoCardProps = {
  title: "RAG Solutions",
  description:
    "Vector databases, semantic document chunking, and AI-powered data extraction for accurate, grounded knowledge retrieval.",
  label: "Vector AI",
  icon: <Database size={24} strokeWidth={1.5} className={ICON_CLASS} />,
  isCompact: true,
};

// Card 6: UI/UX & Attentive Craft (Large - Column 2 Bottom)
const uiUxCard: BentoCardProps = {
  title: "UI/UX & Attentive Craft",
  description:
    "From Figma wireframes to responsive, accessible interfaces—crafted with balance between visual clarity, motion, and seamless user interaction.",
  label: "UI / UX",
  icon: <Palette size={30} strokeWidth={1.5} className={ICON_CLASS} />,
  customContent: (
    <div className="w-full mt-6 overflow-hidden rounded-2xl bg-gray-100/90 dark:bg-black/60 p-4 h-48 sm:h-56 relative border border-black/10 dark:border-white/10 shadow-inner flex items-center group">
      {/* Left Liquid Glass Fade Overlay */}
      <div className="absolute left-0 top-0 bottom-0 w-1 sm:w-5 z-10 pointer-events-none bg-gradient-to-r from-gray-100 via-gray-100/80 to-transparent dark:from-[#181a1b] dark:via-[#181a1b]/80 dark:to-transparent backdrop-blur-[2px]" />

      {/* Right Liquid Glass Fade Overlay */}
      <div className="absolute right-0 top-0 bottom-0 w-1 sm:w-5 z-10 pointer-events-none bg-gradient-to-l from-gray-100 via-gray-100/80 to-transparent dark:from-[#181a1b] dark:via-[#181a1b]/80 dark:to-transparent backdrop-blur-[2px]" />

      <div className="branding-track flex gap-4 items-center h-full">
        {[...brandImages, ...brandImages].map((img, i) => (
          <div
            key={i}
            className="relative w-56 h-36 sm:w-64 sm:h-44 rounded-xl overflow-hidden shrink-0 border border-black/10 dark:border-white/10 shadow-md group"
          >
            <Image
              src={img}
              alt={`UI Craft ${i}`}
              fill
              loading="lazy"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 224px, 256px"
            />
          </div>
        ))}
      </div>
    </div>
  ),
};

// Card 7: Maintenance & QA (Compact - Column 2)
const maintenanceCard: BentoCardProps = {
  title: "Maintenance & QA",
  description:
    "Continuous performance optimization, Playwright E2E testing, debugging, and zero-downtime updates to keep products fast and reliable.",
  label: "Reliability",
  icon: <Wrench size={24} strokeWidth={1.5} className={ICON_CLASS} />,
  isCompact: true,
};

// Card 8: AWS & Cloud Hosting (Compact - Column 1)
const awsHostingCard: BentoCardProps = {
  title: "AWS & Cloud Hosting",
  description:
    "Production deployments on AWS EC2, dynamic S3 storage pipelines, Lambda email automation, and SSL Certificate Manager.",
  label: "Cloud",
  icon: <Cloud size={24} strokeWidth={1.5} className={ICON_CLASS} />,
  isCompact: true,
};

const createParticleElement = (
  x: number,
  y: number,
  color: string = DEFAULT_GLOW_COLOR
): HTMLDivElement => {
  const el = document.createElement("div");
  el.className = "particle";
  el.style.cssText = `
    position: absolute;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(${color}, 1);
    box-shadow: 0 0 6px rgba(${color}, 0.6);
    pointer-events: none;
    z-index: 100;
    left: ${x}px;
    top: ${y}px;
  `;
  return el;
};

const calculateSpotlightValues = (radius: number) => ({
  proximity: radius * 0.5,
  fadeDistance: radius * 0.75,
});

const updateCardGlowProperties = (
  card: HTMLElement,
  mouseX: number,
  mouseY: number,
  glow: number,
  radius: number
) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;

  card.style.setProperty("--glow-x", `${relativeX}%`);
  card.style.setProperty("--glow-y", `${relativeY}%`);
  card.style.setProperty("--glow-intensity", glow.toString());
  card.style.setProperty("--glow-radius", `${radius}px`);
};

const ParticleCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  disableAnimations?: boolean;
  style?: React.CSSProperties;
  particleCount?: number;
  glowColor?: string;
  enableTilt?: boolean;
  clickEffect?: boolean;
  enableMagnetism?: boolean;
}> = ({
  children,
  className = "",
  disableAnimations = false,
  style,
  particleCount = DEFAULT_PARTICLE_COUNT,
  glowColor = DEFAULT_GLOW_COLOR,
  enableTilt = true,
  clickEffect = false,
  enableMagnetism = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const isHoveredRef = useRef(false);
  const memoizedParticles = useRef<HTMLDivElement[]>([]);
  const particlesInitialized = useRef(false);
  const magnetismAnimationRef = useRef<gsap.core.Tween | null>(null);

  const initializeParticles = useCallback(() => {
    if (particlesInitialized.current || !cardRef.current) return;

    const { width, height } = cardRef.current.getBoundingClientRect();
    memoizedParticles.current = Array.from({ length: particleCount }, () =>
      createParticleElement(
        Math.random() * width,
        Math.random() * height,
        glowColor
      )
    );
    particlesInitialized.current = true;
  }, [particleCount, glowColor]);

  const clearAllParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    magnetismAnimationRef.current?.kill();

    particlesRef.current.forEach((particle) => {
      gsap.to(particle, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: "back.in(1.7)",
        onComplete: () => {
          particle.parentNode?.removeChild(particle);
        },
      });
    });
    particlesRef.current = [];
  }, []);

  const animateParticles = useCallback(() => {
    if (!cardRef.current || !isHoveredRef.current) return;

    if (!particlesInitialized.current) {
      initializeParticles();
    }

    memoizedParticles.current.forEach((particle, index) => {
      const timeoutId = setTimeout(() => {
        if (!isHoveredRef.current || !cardRef.current) return;

        const clone = particle.cloneNode(true) as HTMLDivElement;
        cardRef.current.appendChild(clone);
        particlesRef.current.push(clone);

        gsap.fromTo(
          clone,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.7)" }
        );

        gsap.to(clone, {
          x: (Math.random() - 0.5) * 100,
          y: (Math.random() - 0.5) * 100,
          rotation: Math.random() * 360,
          duration: 2 + Math.random() * 2,
          ease: "none",
          repeat: -1,
          yoyo: true,
        });

        gsap.to(clone, {
          opacity: 0.3,
          duration: 1.5,
          ease: "power2.inOut",
          repeat: -1,
          yoyo: true,
        });
      }, index * 100);

      timeoutsRef.current.push(timeoutId);
    });
  }, [initializeParticles]);

  useEffect(() => {
    if (disableAnimations || !cardRef.current) return;

    const element = cardRef.current;

    const handleMouseEnter = () => {
      isHoveredRef.current = true;
      animateParticles();

      if (enableTilt) {
        gsap.to(element, {
          rotateX: 4,
          rotateY: 4,
          duration: 0.3,
          ease: "power2.out",
          transformPerspective: 1000,
        });
      }
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
      clearAllParticles();

      if (enableTilt) {
        gsap.to(element, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      }

      if (enableMagnetism) {
        gsap.to(element, {
          x: 0,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!enableTilt && !enableMagnetism) return;

      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      if (enableTilt) {
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        gsap.to(element, {
          rotateX,
          rotateY,
          duration: 0.1,
          ease: "power2.out",
          transformPerspective: 1000,
        });
      }

      if (enableMagnetism) {
        const magnetX = (x - centerX) * 0.04;
        const magnetY = (y - centerY) * 0.04;

        magnetismAnimationRef.current = gsap.to(element, {
          x: magnetX,
          y: magnetY,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (!clickEffect) return;

      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const maxDistance = Math.max(
        Math.hypot(x, y),
        Math.hypot(x - rect.width, y),
        Math.hypot(x, y - rect.height),
        Math.hypot(x - rect.width, y - rect.height)
      );

      const ripple = document.createElement("div");
      ripple.style.cssText = `
        position: absolute;
        width: ${maxDistance * 2}px;
        height: ${maxDistance * 2}px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(${glowColor}, 0.35) 0%, rgba(${glowColor}, 0.15) 30%, transparent 70%);
        left: ${x - maxDistance}px;
        top: ${y - maxDistance}px;
        pointer-events: none;
        z-index: 1000;
      `;

      element.appendChild(ripple);

      gsap.fromTo(
        ripple,
        { scale: 0, opacity: 1 },
        {
          scale: 1,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          onComplete: () => ripple.remove(),
        }
      );
    };

    element.addEventListener("mouseenter", handleMouseEnter);
    element.addEventListener("mouseleave", handleMouseLeave);
    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("click", handleClick);

    return () => {
      isHoveredRef.current = false;
      element.removeEventListener("mouseenter", handleMouseEnter);
      element.removeEventListener("mouseleave", handleMouseLeave);
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("click", handleClick);
      clearAllParticles();
    };
  }, [
    animateParticles,
    clearAllParticles,
    disableAnimations,
    enableTilt,
    enableMagnetism,
    clickEffect,
    glowColor,
  ]);

  return (
    <div
      ref={cardRef}
      className={`${className} relative overflow-hidden`}
      style={{ ...style, position: "relative", overflow: "hidden" }}
    >
      {children}
    </div>
  );
};

const GlobalSpotlight: React.FC<{
  gridRef: React.RefObject<HTMLDivElement | null>;
  disableAnimations?: boolean;
  enabled?: boolean;
  spotlightRadius?: number;
  glowColor?: string;
}> = ({
  gridRef,
  disableAnimations = false,
  enabled = true,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  glowColor = DEFAULT_GLOW_COLOR,
}) => {
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const isInsideSection = useRef(false);

  useEffect(() => {
    if (disableAnimations || !gridRef?.current || !enabled) return;

    const spotlight = document.createElement("div");
    spotlight.className = "global-spotlight";
    spotlight.style.cssText = `
      position: fixed;
      width: 700px;
      height: 700px;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle,
        rgba(${glowColor}, 0.12) 0%,
        rgba(${glowColor}, 0.06) 20%,
        rgba(${glowColor}, 0.02) 40%,
        transparent 70%
      );
      z-index: 200;
      opacity: 0;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    `;
    document.body.appendChild(spotlight);
    spotlightRef.current = spotlight;

    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current || !gridRef.current) return;

      const section = gridRef.current.closest(".bento-section");
      const rect = section?.getBoundingClientRect();
      const mouseInside =
        rect &&
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (!mouseInside) {
        if (isInsideSection.current) {
          isInsideSection.current = false;
          gsap.to(spotlightRef.current, {
            opacity: 0,
            duration: 0.3,
            ease: "power2.out",
          });
          const cards = gridRef.current.querySelectorAll(".card");
          cards.forEach((card) => {
            (card as HTMLElement).style.setProperty("--glow-intensity", "0");
          });
        }
        return;
      }

      isInsideSection.current = true;
      const cards = gridRef.current.querySelectorAll(".card");

      const { proximity, fadeDistance } =
        calculateSpotlightValues(spotlightRadius);
      let minDistance = Infinity;

      cards.forEach((card) => {
        const cardElement = card as HTMLElement;
        const cardRect = cardElement.getBoundingClientRect();
        const centerX = cardRect.left + cardRect.width / 2;
        const centerY = cardRect.top + cardRect.height / 2;
        const distance =
          Math.hypot(e.clientX - centerX, e.clientY - centerY) -
          Math.max(cardRect.width, cardRect.height) / 2;
        const effectiveDistance = Math.max(0, distance);

        minDistance = Math.min(minDistance, effectiveDistance);

        let glowIntensity = 0;
        if (effectiveDistance <= proximity) {
          glowIntensity = 1;
        } else if (effectiveDistance <= fadeDistance) {
          glowIntensity =
            (fadeDistance - effectiveDistance) / (fadeDistance - proximity);
        }

        updateCardGlowProperties(
          cardElement,
          e.clientX,
          e.clientY,
          glowIntensity,
          spotlightRadius
        );
      });

      gsap.to(spotlightRef.current, {
        left: e.clientX,
        top: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });

      const targetOpacity =
        minDistance <= proximity
          ? 0.8
          : minDistance <= fadeDistance
          ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8
          : 0;

      gsap.to(spotlightRef.current, {
        opacity: targetOpacity,
        duration: targetOpacity > 0 ? 0.2 : 0.5,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      isInsideSection.current = false;
      gridRef.current?.querySelectorAll(".card").forEach((card) => {
        (card as HTMLElement).style.setProperty("--glow-intensity", "0");
      });
      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      spotlightRef.current?.parentNode?.removeChild(spotlightRef.current);
    };
  }, [gridRef, disableAnimations, enabled, spotlightRadius, glowColor]);

  return null;
};

const BentoCardGrid: React.FC<{
  children: React.ReactNode;
  gridRef?: React.RefObject<HTMLDivElement | null>;
}> = ({ children, gridRef }) => (
  <div
    className="bento-section w-full max-w-[76rem] mx-auto select-none relative"
    ref={gridRef}
  >
    {children}
  </div>
);

const useMobileDetection = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () =>
      setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
};

export default function MagicBento({
  enableStars = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  disableAnimations = false,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  particleCount = DEFAULT_PARTICLE_COUNT,
  enableTilt = true,
  glowColor = DEFAULT_GLOW_COLOR,
  clickEffect = true,
  enableMagnetism = true,
}: BentoProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const isMobile = useMobileDetection();
  const shouldDisableAnimations = disableAnimations || isMobile;

  const renderSingleCard = (card: BentoCardProps, key: string | number) => {
    const isCompact = card.isCompact;
    const baseClassName = `card flex flex-col justify-between relative ${
      isCompact ? "min-h-[160px] p-5" : "min-h-[260px] p-6 sm:p-7"
    } w-full rounded-[24px] bg-white/90 dark:bg-[#181a1b] text-gray-900 dark:text-white border-2 border-black/15 dark:border-white/20 shadow-sm dark:shadow-none hover:shadow-xl dark:hover:shadow-2xl transition-all duration-300 ease-in-out hover:-translate-y-1 ${
      card.className || ""
    } ${enableBorderGlow ? "card--border-glow" : ""}`;

    const cardStyle = {
      "--glow-x": "50%",
      "--glow-y": "50%",
      "--glow-intensity": "0",
      "--glow-radius": "250px",
    } as React.CSSProperties;

    const cardHeader = (
      <div className="card__header flex items-center justify-between gap-3 relative mb-2.5">
        <div className="flex items-center gap-3">
          {card.icon && <div className="shrink-0">{card.icon}</div>}
          <h3
            className={`card__title font-bold ${
              isCompact ? "text-base md:text-lg" : "text-lg md:text-xl lg:text-2xl"
            } m-0 text-gray-900 dark:text-white tracking-tight`}
          >
            {card.title}
          </h3>
        </div>
        {card.label && (
          <GlassButton size="sm" className="card__label text-[11px] uppercase tracking-widest bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300 border border-black/10 dark:border-white/10 font-black font-outfit shrink-0">
            {card.label}
          </GlassButton>
        )}
      </div>
    );

    const cardBody = (
      <div className="card__content flex flex-col relative flex-1 justify-between">
        <p
          className={`card__description ${
            isCompact ? "text-xs sm:text-sm" : "text-sm sm:text-base"
          } leading-relaxed text-gray-600 dark:text-gray-300 m-0`}
        >
          {card.description}
        </p>
        {card.customContent && (
          <div className="w-full mt-3">{card.customContent}</div>
        )}
      </div>
    );

    if (enableStars) {
      return (
        <ParticleCard
          key={key}
          className={baseClassName}
          style={cardStyle}
          disableAnimations={shouldDisableAnimations}
          particleCount={particleCount}
          glowColor={glowColor}
          enableTilt={enableTilt}
          clickEffect={clickEffect}
          enableMagnetism={enableMagnetism}
        >
          {cardHeader}
          {cardBody}
        </ParticleCard>
      );
    }

    return (
      <div key={key} className={baseClassName} style={cardStyle}>
        {cardHeader}
        {cardBody}
      </div>
    );
  };

  return (
    <>
      <style>
        {`
          .bento-section {
            --glow-x: 50%;
            --glow-y: 50%;
            --glow-intensity: 0;
            --glow-radius: 250px;
            --glow-color: ${glowColor};
          }
          
          .card--border-glow::after {
            content: '';
            position: absolute;
            inset: 0;
            padding: 3.5px;
            background: radial-gradient(var(--glow-radius) circle at var(--glow-x) var(--glow-y),
                rgba(${glowColor}, calc(var(--glow-intensity) * 0.9)) 0%,
                rgba(${glowColor}, calc(var(--glow-intensity) * 0.4)) 40%,
                transparent 70%);
            border-radius: inherit;
            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            mask-composite: exclude;
            pointer-events: none;
            opacity: 1;
            transition: opacity 0.3s ease;
            z-index: 1;
          }
          
          .card--border-glow:hover::after {
            opacity: 1;
          }
          
          .particle::before {
            content: '';
            position: absolute;
            top: -2px;
            left: -2px;
            right: -2px;
            bottom: -2px;
            background: rgba(${glowColor}, 0.25);
            border-radius: 50%;
            z-index: -1;
          }
        `}
      </style>

      {enableSpotlight && (
        <GlobalSpotlight
          gridRef={gridRef}
          disableAnimations={shouldDisableAnimations}
          enabled={enableSpotlight}
          spotlightRadius={spotlightRadius}
          glowColor={glowColor}
        />
      )}

      <BentoCardGrid gridRef={gridRef}>
        {/* 2 Column Asymmetric Bento Layout (8 Superpowers) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
          {/* Column 1: Left (1 Large + 3 Compact) */}
          <div className="flex flex-col gap-5">
            {renderSingleCard(integrationsPowerCard, "integrations-power")}
            {renderSingleCard(applicationLogicCard, "app-logic")}
            {renderSingleCard(ragSolutionsCard, "rag-solutions")}
            {renderSingleCard(awsHostingCard, "aws-hosting")}
          </div>

          {/* Column 2: Right (3 Compact + 1 Large) */}
          <div className="flex flex-col gap-5">
            {renderSingleCard(nextGenWebCard, "next-gen-web")}
            {renderSingleCard(agenticWebCard, "agentic-web")}
            {renderSingleCard(maintenanceCard, "maintenance-qa")}
            {renderSingleCard(uiUxCard, "ui-ux-craft")}
          </div>
        </div>
      </BentoCardGrid>
    </>
  );
}
