"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { useIsMobile } from "@/hooks/use-mobile";
import { GlassButton } from "@/components/ui/glass-button";

export default function WorkPage() {
  const isDark = useDarkMode();

  return (
    <main className="pt-28 pb-20 sm:pt-36 sm:pb-28 md:pt-28 md:pb-32">
      <section className="relative w-full">
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
           <GlassButton
                    className="stat-label flex items-center justify-center sm:justify-start "
                    style={{ display: "block", marginBottom: "1.5rem" }}
                    showShadow={false}
                    showHighlight={false}
                    showShimmer={false}
                    showBottomGlow={false}
                    size={useIsMobile() ? "md" : "lg"}
                    intensity="subtle"
                    borderStyle="soft"
                    shadow={isDark ? "subtle" : "intense"}
                    contentClassName="w-full h-full"
                    shape="pill"
                  >
                    Portfolio
                  </GlassButton>
            <h1 className="font-outfit text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-neutral-900 dark:text-white mb-4 mt-5 sm:mb-5 sm:mt-5 flex flex-wrap items-center" style={useIsMobile() ? { gap: "0rem" } : { gap: "0.8rem" }}>
              <DiaTextReveal
                text="Project"
                colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]}
              />
              {!isDark ?
                (<span className=" text-[#597a20] dark:text-[#fca5a5] ml-3">
                  <DiaTextReveal textColor="#597a20" text={"Work"} colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]} />
                </span>) : (<span className=" text-[#597a20] dark:text-red-300 ml-3">
                  <DiaTextReveal textColor="#fca5a5" text={"Work"} colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]} />
                </span>)}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans max-w-2xl">
              I specialize in crafting high-end digital experiences that balance
              aesthetic beauty with functional excellence. Here are some of my
              favorite pieces.
            </p>
          </motion.div>

          <div className="work-grid z-40">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

