"use client";

import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import WorkLineDrawing from "@/components/WorkLineDrawing";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { useIsMobile } from "@/hooks/use-mobile";
import { GlassButton } from "@/components/ui/glass-button";

// The archive is split by ownership, so it is always clear which projects are
// mine and which are client products I contributed to. Within the client
// group, projects not already shown on the home page come first.
const ownProjects = projects.filter((project) => project.ownership === "own");
const clientProjects = projects
  .filter((project) => project.ownership === "client")
  .sort((a, b) => Number(!!a.featured) - Number(!!b.featured));

function GroupHeading({
  title,
  note,
  count,
}: {
  title: string;
  note: string;
  count: number;
}) {
  return (
    <div className="work-group-heading">
      <div>
        <h2 className="font-outfit text-2xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
          {title}
        </h2>
        <p className="showcase-body mt-2 max-w-2xl">{note}</p>
      </div>
      <p className="showcase-eyebrow">
        <span className="showcase-accent">{String(count).padStart(2, "0")}</span>
        {count === 1 ? "project" : "projects"}
      </p>
    </div>
  );
}

export default function WorkPage() {
  const isDark = useDarkMode();

  return (
    <main className="pt-28 pb-20 sm:pt-36 sm:pb-28 md:pt-28 md:pb-32">
      <section className="relative w-full">
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
          {/* Entrance is a CSS animation, so the introduction is on screen
              from the first paint instead of waiting for scripts to load. */}
          <div className="work-intro max-w-3xl">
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
              />
              {!isDark ?
                (<span className=" text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] ml-3">
                  <DiaTextReveal textColor="#C89258" text={"Work"} />
                </span>) : (<span className=" text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] ml-3">
                  <DiaTextReveal textColor="#EFBE8A" text={"Work"} />
                </span>)}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans max-w-2xl">
              I specialize in crafting high-end digital experiences that balance
              aesthetic beauty with functional excellence. Here are some of my
              favorite pieces: my own projects first, then the client work I contributed to.
            </p>
          </div>

          <WorkLineDrawing />

          <GroupHeading
            title="My own projects"
            note="Projects I planned, designed and built myself, end to end."
            count={ownProjects.length}
          />
          <div className="work-grid z-40">
            {ownProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <GroupHeading
            title="Client projects I contributed to"
            note="Products that belong to my clients. I do not own them; each one lists the parts I worked on."
            count={clientProjects.length}
          />
          <div className="work-grid z-40">
            {clientProjects.map((project, index) => (
              // Offset so these cards are not treated as above-the-fold images.
              <ProjectCard key={project.id} project={project} index={index + 2} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

