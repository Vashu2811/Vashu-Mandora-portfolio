"use client";

import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import { useIsMobile } from "@/hooks/use-mobile";
import Link from "next/link";
import SectionLabel from "./SectionLabel";
import { ArrowBigDown } from "lucide-react";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { GlassButton } from "@/components/ui/glass-button";
import Strands from "./Strands";


export default function ProjectsForHero() {
  const ismobile = useIsMobile();
  return (
    <>
      <div className="flex justify-center w-full mb-8">
        <SectionLabel text="Featured Work" />
      </div>
      <div className="work-header flex items-center justify-between">
        <h2
          className="work-title"
          style={{ fontSize: ismobile ? "25px" : undefined }}
        >
          <DiaTextReveal
            text="Project Work"
            colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]}
          />
        </h2>
        <GlassButton size={ismobile ? "sm" : "lg"} contentClassName="flex items-center gap-2">
             <div className="absolute inset-x-0 -top-20 -bottom-20 pointer-events-none z-[5] flex items-center justify-center overflow-hidden">
                                <Strands
                                  colors={["#F97316", "#7C3AED", "#06B6D4"]}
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
                                  opacity={0.7}
                                  scale={1.3}
                                  glass={false}
                                  refraction={1}
                                  dispersion={1}
                                  glassSize={1}
                                  hueShift={0}
                                />
                              </div>
          <Link
            href="/work"
            className="flex items-center gap-2 font-bold z-50"
          >
            <span>Explore Work</span>
            <ArrowBigDown style={{ rotate: "-90deg" }} size={16} />
          </Link>
        </GlassButton>
      </div>

      <div className="work-grid">
        {projects.slice(0, 2).map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </>
  );
}
