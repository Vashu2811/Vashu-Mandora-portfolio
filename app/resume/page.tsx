"use client";

import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { GlassButton } from "@/components/ui/glass-button";
import { CornerDownRight } from "lucide-react";
import Strands from "@/components/Strands";

import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { useDarkMode } from "@/hooks/use-dark-mode";

export default function ResumePage() {
  const ismobile = useIsMobile();
  const isDark = useDarkMode();

  if (ismobile === undefined) return null;

  return (
    <main>
      <section className="about-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <GlassButton
                    className="stat-label"
                    style={{ display: "block", marginBottom: "1.5rem" }}
                    showShadow={false}
                    showHighlight={false}
                    showShimmer={false}
                    showBottomGlow={false}
                    size={ismobile ? "md" : "lg"}
                    intensity="subtle"
                    borderStyle="soft"
                    shadow={isDark ? "subtle" : "intense"}
                    contentClassName="w-full h-full"
                    shape="pill"
                  >
                    Career Journey
                  </GlassButton>
            <h1
              className={ismobile ? undefined : "about-headline"}
              style={{ fontSize: ismobile ? "3rem" : undefined }}
            >
              <DiaTextReveal
                className={
                  "text-4xl sm:text-sm md:text-6xl font-bold tracking-tight"
                }
                text="My"
                colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]}
              />
              {" "}
              {!isDark ? 
              (<span className=" text-[#597a20] dark:text-[#fca5a5] text-4xl sm:text-sm md:text-6xl font-bold tracking-tight">
                <DiaTextReveal textColor="#597a20" text={"Experience"} colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]} />
              </span>) : (<span className=" text-[#597a20] dark:text-red-300 text-4xl sm:text-sm md:text-6xl font-bold tracking-tight">
                <DiaTextReveal textColor="#fca5a5" text={"Experience"} colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]} />
              </span>)}
            </h1>
            <p
              className="about-text"
              style={{
                maxWidth: "800px",
                fontSize: ismobile ? "14px" : undefined,
                marginTop: "1rem",
              }}
            >
              A curated timeline of my engineering internships, AI research,
              academic foundations, and software development chapters. Click any
              case story to explore day-to-day realities, architecture decisions,
              and key takeaways.
            </p>
          </motion.div>

          {/* Advanced GSAP & Minimalist Editorial Experience Showcase */}
          <ExperienceSection />
          {ismobile ? (
            <div
              style={{
                marginTop: "4rem",
              }}
            >
              <h4
                className="resume-main"
                style={{
                  textAlign: "center",
                  fontSize: "1.5rem",
                }}
              >
                Want a quick overview of my journey and skills?
              </h4>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: "2rem",
                }}
              >
                <GlassButton size="lg" intensity="subtle" contentClassName="flex items-center gap-3">
                  <div className="absolute inset-x-0 -top-20 -bottom-20 pointer-events-none z-[-5] flex items-center justify-center overflow-hidden">
                                                  <Strands
                                                    colors={["#F97316", "#7C3AED", "#06B6D4"]}
                                                    count={5}
                                                    speed={0.5}
                                                    amplitude={0.9}
                                                    waviness={1}
                                                    thickness={0.7}
                                                    glow={2.9}
                                                    taper={0.5}
                                                    spread={90}
                                                    intensity={0.2}
                                                    saturation={6}
                                                    opacity={0.6}
                                                    scale={1.9}
                                                    glass={false}
                                                    refraction={1}
                                                    dispersion={1}
                                                    glassSize={1}
                                                    hueShift={0}
                                                  />
                                                </div>
                  <a
                    className="flex items-center gap-3 font-black"
                    href="/api/download-resume"
                  >
                    <span>Download Resume</span>
                    <CornerDownRight size={19} />
                  </a>
                </GlassButton>
              </div>
            </div>
          ) : (
            <div
              style={{
                marginTop: "4rem",
              }}
            >
              <h4
                className="resume-main"
                style={{
                  textAlign: "center",
                  fontSize: "2.5rem",
                }}
              >
                Want a quick overview of my journey and skills?
              </h4>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: "2rem",
                }}
              >
                <GlassButton size="lg" intensity="subtle" contentClassName="flex items-center gap-3">
                  <div className="absolute inset-x-0 -top-20 -bottom-20 pointer-events-none z-[-5] flex items-center justify-center overflow-hidden">
                                                  <Strands
                                                    colors={["#F97316", "#7C3AED", "#06B6D4"]}
                                                    count={5}
                                                    speed={0.5}
                                                    amplitude={0.9}
                                                    waviness={1}
                                                    thickness={0.7}
                                                    glow={2.9}
                                                    taper={0.5}
                                                    spread={90}
                                                    intensity={0.2}
                                                    saturation={6}
                                                    opacity={0.6}
                                                    scale={1.9}
                                                    glass={false}
                                                    refraction={1}
                                                    dispersion={1}
                                                    glassSize={1}
                                                    hueShift={0}
                                                  />
                                                </div>
                  <a
                    className="flex items-center gap-3 font-black"
                    href="/api/download-resume"
                  >
                    <span>Download Resume</span>
                    <CornerDownRight size={19} />
                  </a>
                </GlassButton>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
