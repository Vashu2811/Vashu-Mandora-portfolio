"use client";

import React, { useMemo, useState, useEffect, useCallback, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import { useParams, useRouter } from "next/navigation";
import { OWNERSHIP, projects, Project } from "@/lib/data";
import OwnershipBadge from "@/components/OwnershipBadge";
import Image from "next/image";
import { ArrowUpRight, Cpu, Activity } from "lucide-react";
import { GlassButton } from "@/components/ui/glass-button";
import ScrollExpandMedia from "@/components/blocks/scroll-expansion-hero";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { useIsMobile } from "@/hooks/use-mobile";
import Strands from "@/components/Strands";
import LineSidebar from "@/components/LineSidebar";
import ProjectCard from "@/components/ProjectCard";

function getHeadingsFromMarkdown(markdown: string) {
  if (!markdown) return [];
  const headingRegex = /^####\s+(.+)$/gm;
  const headings: { id: string; raw: string; label: string }[] = [];
  let match;
  let index = 0;
  while ((match = headingRegex.exec(markdown)) !== null) {
    const raw = match[1].trim();
    const cleanLabel = raw.replace(/^[\p{Emoji}\u2000-\u3300\u2700-\u27BF\s]+/u, "").trim() || raw;
    headings.push({
      id: `markdown-heading-${index}`,
      raw,
      label: cleanLabel,
    });
    index++;
  }
  return headings;
}

export default function ProjectDetail() {
  const params = useParams();
  const router = useRouter();
  const isMobile = useIsMobile();

  // Find current project
  const project = projects.find((p) => p.id === params.id);

  // Get other projects for "Explore More" (exclude current)
  const otherProjects = projects.filter((p) => p.id !== params.id).slice(0, 2);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-neutral-950 px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 font-outfit text-gray-900 dark:text-white">
          Project not found
        </h1>
        <GlassButton onClick={() => router.push("/work")}>
          <div className="absolute inset-x-0 -top-20 -bottom-20 pointer-events-none z-[-5] flex items-center justify-center overflow-hidden">
                                                            <Strands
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
                                                              opacity={0.6}
                                                              scale={1.3}
                                                              glass={false}
                                                              refraction={1}
                                                              dispersion={1}
                                                              glassSize={1}
                                                              hueShift={0}
                                                            />
                                                          </div>
          Back to Work
        </GlassButton>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-transparent transition-colors duration-500">
      {isMobile ? (
        /* Mobile View: Aceternity ContainerScroll Component */
        <div>
          <ContainerScroll
            titleComponent={
              <div className="flex flex-col items-center gap-3">
                <GlassButton size="sm" intensity="subtle" showShadow={false} className="border-2 border-gray-400/80">
                <span className="bg-white-500/20 text-white-400 rounded-full text-xs font-black uppercase tracking-wider">
                  {project.category}
                </span>
                </GlassButton>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight flex items-center justify-center gap-2">
                  <ArrowUpRight className="w-6 h-6 rotate-45 text-[var(--brand-accent)]" />
                  {project.title}
                </h1>
              </div>
            }
          >
            {project.video ? (
              <video
                src={project.video}
                poster={project.image}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                suppressHydrationWarning
                className="w-full h-full object-contain rounded-xl"
              />
            ) : (
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-contain rounded-xl"
              />
            )}
          </ContainerScroll>

          {/* Details & Cards Below ContainerScroll on Mobile */}
          <div className="max-w-5xl mx-auto px-5 pb-20 -mt-10">
            <ProjectDetailsContent project={project} otherProjects={otherProjects} />
          </div>
        </div>
      ) : (
        /* Desktop View: ScrollExpandMedia Component */
        <ScrollExpandMedia
          mediaType={project.video ? "video" : "image"}
          mediaSrc={project.video || project.image}
          posterSrc={project.image}
          bgImageSrc={project.image}
          title={project.title}
          date={project.category}
          scrollToExpand="Scroll to Expand Project"
        >
          <ProjectDetailsContent project={project} otherProjects={otherProjects} />
        </ScrollExpandMedia>
      )}
    </main>
  );
}

function ProjectDetailsContent({
  project,
  otherProjects,
}: {
  project: Project;
  otherProjects: Project[];
}) {
  const headings = useMemo(() => {
    const items: { id: string; raw?: string; label: string }[] = [
      { id: "about-the-project", label: "About the Project" },
      ...getHeadingsFromMarkdown(project.longDescription),
    ];
    if (project.technologies.length > 0) {
      items.push({ id: "technologies", label: "Technologies" });
    }
    if (project.liveLink || project.designLink) {
      items.push({ id: "live-preview", label: project.liveLink ? "Live Preview" : "Design File" });
    }
    return items;
  }, [project.longDescription, project.liveLink, project.designLink, project.technologies.length]);

  const [activeHeadingIndex, setActiveHeadingIndex] = useState<number | null>(0);
  const activeRef = useRef<number | null>(0);

  useEffect(() => {
    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = headings.findIndex((h) => h.id === entry.target.id);
            if (index !== -1 && activeRef.current !== index) {
              activeRef.current = index;
              setActiveHeadingIndex(index);
            }
          }
        }
      },
      {
        rootMargin: "-10% 0px -60% 0px",
        threshold: 0,
      }
    );

    for (const h of headings) {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  const handleItemClick = useCallback(
    (index: number) => {
      const heading = headings[index];
      if (heading) {
        const el = document.getElementById(heading.id);
        if (el) {
          const yOffset = -120;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
          setActiveHeadingIndex(index);
        }
      }
    },
    [headings]
  );

  return (
    <>
      {/* Outer Grid Layout: Desktop Sticky Left Sidebar (Outside Card) + Main Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sticky Left Sidebar (Outside Card, Left Side) */}
        {headings.length > 0 && (
          <div className="lg:col-span-3 hidden lg:block sticky top-[1rem] self-start bg-transparent dark:bg-transparent">
            <LineSidebar
              items={headings.map((h) => h.label)}
              accentColor="#EFBE8A"
              textColor="#94A3B8"
              markerColor="#94A3B8"
              showIndex={true}
              showMarker={true}
              proximityRadius={110}
              maxShift={26}
              falloff="smooth"
              markerLength={45}
              markerGap={8}
              tickScale={0.5}
              scaleTick={true}
              itemGap={55}
              fontSize={1}
              smoothing={80}
              defaultActive={activeHeadingIndex}
              onItemClick={handleItemClick}
            />
          </div>
        )}

        {/* Main Details Card (Right Column on Desktop, Full Width on Mobile) */}
        <div className={`${headings.length > 0 ? "lg:col-span-9" : "lg:col-span-12"} w-full`}>
          <div className="bg-[#f9f9f7] dark:bg-[#14140f] backdrop-blur-xl rounded-3xl p-6 sm:p-10 md:p-14 shadow-2xl border-[3px] border-[#e2e1d9] dark:border-[#786f62]">
            {/* Header Tag */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="bg-black dark:bg-white text-white dark:text-black px-4 py-1.5 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider">
                {project.category}
              </span>
              <OwnershipBadge ownership={project.ownership} />
            </div>

            {/* Title Header */}
            <h1 className="flex items-center gap-3 text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-8">
              <span className="rotate-45 inline-block text-[var(--brand-accent)]">
                <ArrowUpRight className="w-8 h-8 md:w-12 md:h-12" />
              </span>
              {project.title}
            </h1>

            {/* About Section */}
            <div className="space-y-6">
              <h2 id="about-the-project" className="scroll-mt-32 flex items-center gap-3 text-xl md:text-2xl font-bold font-outfit text-gray-900 dark:text-white border-b border-gray-200 dark:border-neutral-800 pb-4">
                <Activity className="w-6 h-6 md:w-8 md:h-8 text-[var(--brand-accent)]" />
                About the Project
              </h2>

              {/* Whether this is my own project or a client project I contributed to */}
              <p className="ownership-note" data-ownership={project.ownership}>
                {OWNERSHIP[project.ownership].note}
              </p>

              {/* Quick Nav for Mobile Only (Inside Card) */}
              {headings.length > 0 && (
                <div className="lg:hidden p-4 rounded-2xl bg-gray-100/80 dark:bg-neutral-800/40 border border-gray-200/60 dark:border-neutral-700/50 mb-6">
                  <LineSidebar
                    items={headings.map((h) => h.label)}
                    accentColor="#EFBE8A"
                    textColor="#94A3B8"
                    markerColor="#475569"
                    showIndex={true}
                    showMarker={true}
                    proximityRadius={80}
                    maxShift={16}
                    falloff="smooth"
                    markerLength={24}
                    markerGap={6}
                    tickScale={0.5}
                    scaleTick={true}
                    itemGap={12}
                    fontSize={0.82}
                    smoothing={80}
                    defaultActive={activeHeadingIndex}
                    onItemClick={handleItemClick}
                  />
                </div>
              )}

              {/* Markdown Content */}
              <div className="text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-light space-y-4">
                <ReactMarkdown
                  remarkPlugins={[remarkBreaks, remarkGfm]}
                  components={{
                    h1: ({ ...props }) => (
                      <h1
                        className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-8 mb-4"
                        {...props}
                      />
                    ),
                    h2: ({ ...props }) => (
                      <h2
                        className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4"
                        {...props}
                      />
                    ),
                    h3: ({ ...props }) => (
                      <h3
                        className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mt-6 mb-3"
                        {...props}
                      />
                    ),
                    h4: ({ children, ...props }) => {
                      const textContent = React.Children.toArray(children)
                        .map((c) => (typeof c === "string" || typeof c === "number" ? c : ""))
                        .join("")
                        .trim();
                      const headingObj = headings.find(
                        (h) =>
                          (h.raw && h.raw === textContent) ||
                          textContent.includes(h.label) ||
                          (h.raw && h.raw.includes(textContent))
                      );
                      const id = headingObj ? headingObj.id : undefined;

                      return (
                        <h4
                          id={id}
                          className="scroll-mt-32 text-lg md:text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4 flex items-center gap-2 border-l-4 border-[var(--brand-accent)] pl-3 group transition-colors duration-300"
                          {...props}
                        >
                          {children}
                        </h4>
                      );
                    },
                    p: ({ ...props }) => (
                      <p className="mb-4 leading-relaxed whitespace-pre-line" {...props} />
                    ),
                    ul: ({ ...props }) => (
                      <ul className="list-disc pl-6 mb-4 space-y-2 marker:text-[var(--brand-accent)]" {...props} />
                    ),
                    ol: ({ ...props }) => (
                      <ol className="list-decimal pl-6 mb-4 space-y-2 marker:text-[var(--brand-accent)]" {...props} />
                    ),
                    li: ({ ...props }) => (
                      <li className="pl-1" {...props} />
                    ),
                    a: ({ ...props }) => (
                      <a className="text-[var(--brand-accent)] hover:underline font-medium" {...props} />
                    ),
                    strong: ({ ...props }) => (
                      <strong className="font-bold text-gray-900 dark:text-white" {...props} />
                    ),
                  }}
                >
                  {project.longDescription.replace(/\n\n/g, "\n&nbsp;\n")}
                </ReactMarkdown>
              </div>
            </div>

        {/* Technologies Section */}
        {project.technologies.length > 0 && (
        <div id="technologies" className="scroll-mt-32 pt-10 border-t border-gray-200 dark:border-neutral-800 mt-10">
          <h3 className="text-xl md:text-2xl font-bold font-outfit text-gray-900 dark:text-white mb-6 md:mb-10 lg:mb-14 xl:mb-15 flex items-center gap-3">
            <Cpu className="w-7 h-7 md:w-9 md:h-9 text-[var(--brand-accent)]" />
            Technologies
          </h3>
          <div className="flex flex-wrap gap-4 md:gap-5">
            {project.technologies.map((tech, idx) => (
              <GlassButton
                key={idx}
                size="icon-lg"
                intensity="subtle"
                showShadow={false}
                title={tech.name}
              >
                <Image
                  src={
                    tech.icon.startsWith("/")
                      ? tech.icon
                      : `/assets/projects-tech-img/${project.id}/${tech.icon}`
                  }
                  alt={tech.name}
                  width={48}
                  height={48}
                  className="object-contain w-8 h-8 md:w-10 md:h-10 transition-transform duration-300 group-hover:scale-110"
                />
              </GlassButton>
            ))}
          </div>
        </div>
        )}

        {/* Live Preview Button */}
        {(project.liveLink || project.designLink) && (
          <div id="live-preview" className="scroll-mt-32 pt-10">
            <GlassButton size="lg" contentClassName="flex items-center gap-2">
              <div className="absolute inset-x-0 -top-20 -bottom-20 pointer-events-none z-[-5] flex items-center justify-center overflow-hidden">
                                                <Strands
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
                                                  opacity={0.5}
                                                  scale={1.3}
                                                  glass={false}
                                                  refraction={1}
                                                  dispersion={1}
                                                  glassSize={1}
                                                  hueShift={0}
                                                />
                                              </div>
              <a
                href={project.liveLink ?? project.designLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-black"
              >
                <span>{project.liveLink ? "Live Preview" : "View Figma Design"}</span>
                <ArrowUpRight className="w-7 h-7" />
              </a>
            </GlassButton>
          </div>
        )}
      </div>
    </div>
  </div>

      {/* Explore More Work Section */}
      <div className="pt-16 md:pt-24">
        <div className="flex justify-center mb-10">
          <GlassButton size="lg" intensity="subtle" contentClassName="flex gap-2 justify-center item-center" showShadow={false}  >
            <div className="status-dot" />
            <span className="section-label-text">More Work</span>
            </GlassButton>
        </div>
        <div className="work-grid">
          {otherProjects.map((proj, idx) => (
            <ProjectCard key={proj.id} project={proj} index={idx} />
          ))}
        </div>
      </div>
    </>
  );
}
