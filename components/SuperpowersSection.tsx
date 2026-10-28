"use client";

import React from "react";
import dynamic from "next/dynamic";
import { LayoutTemplate, Palette, Camera, BadgeCheck } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";

const MagicBento = dynamic(() => import("./MagicBento"), {
  ssr: false,
  loading: () => <div className="min-h-[400px] w-full rounded-2xl bg-neutral-100/50 dark:bg-neutral-900/50 animate-pulse" />,
});
const SectionLabel = dynamic(() => import("./SectionLabel"));

// Data for superpowers marquee
const superpowersList = [
  { name: "Prototyping", icon: <LayoutTemplate size={20} /> },
  { name: "Interaction Design", icon: <BadgeCheck size={20} /> },
  { name: "Responsive UI", icon: <Palette size={20} /> },
  { name: "Performance", icon: <Camera size={20} /> },
  { name: "Scalability", icon: <LayoutTemplate size={20} /> },
  { name: "Smooth Animations", icon: <BadgeCheck size={20} /> },
  { name: "Natural Flow", icon: <LayoutTemplate size={20} /> },
  { name: "Routing & Navigation", icon: <BadgeCheck size={20} /> },
  { name: "Component Architecture", icon: <Palette size={20} /> },
  { name: "Adaptive UI", icon: <Camera size={20} /> },
  { name: "Design thinking", icon: <LayoutTemplate size={20} /> },
];

const SuperpowersSection = () => {
  const ismobile = useIsMobile();
  return (
    <section className="section-padded">
      <div className="flex flex-col items-start mb-12 lg:mb-16">
        <div style={{ width: "70%" }}>
          <SectionLabel text="The Magic I Create" />
        </div>
        <h2
          className="about-head-main text-left"
          style={{ textAlign: "left", margin: "1rem 0" }}
        >
          <DiaTextReveal
            text="My Superpowers"
            colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]}
          />
        </h2>
        <div style={{ height: "1rem" }} />
        <p
          style={ismobile ? { fontSize: "14px" } : { fontSize: "1.2rem" }}
          className="text-gray-600 dark:text-gray-300 max-w-2xl text-lg lg:text-xl leading-relaxed"
        >
          The technical strengths I use to build fast, reliable, and scalable
          web products.
        </p>
      </div>

      {/* MagicBento Grid with Interactive Spotlight, Particles & Border Glow */}
      <div className="mb-16">
        <MagicBento
          textAutoHide={true}
          enableStars
          enableSpotlight
          enableBorderGlow={true}
          enableTilt
          enableMagnetism
          clickEffect
          spotlightRadius={500}
          particleCount={12}
          glowColor="132, 0, 255"
          disableAnimations={false}
        />
      </div>

      {/* Infinite Moving Pill Marquee */}
      <div className="superpowers-marquee-container">
        <div className="superpowers-track">
          {[...superpowersList, ...superpowersList].map((item, index) => (
            <div
              key={index}
              className="shrink-0 flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/30 dark:bg-white/10 backdrop-blur-md border border-white/40 dark:border-white/20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),0_4px_12px_rgba(0,0,0,0.05)] cursor-default select-none"
            >
              <span className="pill-icon flex items-center text-neutral-700 dark:text-neutral-300">
                {item.icon}
              </span>
              <span className="pill-text font-outfit font-semibold text-neutral-900 dark:text-white text-sm whitespace-nowrap">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="superpowers-marquee-container-duplicate">
        <div className="superpowers-track-duplicate">
          {[...superpowersList, ...superpowersList].map((item, index) => (
            <div
              key={index}
              className="shrink-0 flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/30 dark:bg-white/10 backdrop-blur-md border border-white/40 dark:border-white/20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),0_4px_12px_rgba(0,0,0,0.05)] cursor-default select-none"
            >
              <span className="pill-icon flex items-center text-neutral-700 dark:text-neutral-300">
                {item.icon}
              </span>
              <span className="pill-text font-outfit font-semibold text-neutral-900 dark:text-white text-sm whitespace-nowrap">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuperpowersSection;
