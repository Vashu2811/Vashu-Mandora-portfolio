"use client";

import { ArrowDownToLine } from "lucide-react";
import ResumeLineDrawing from "@/components/ResumeLineDrawing";
import { GlassButton } from "@/components/ui/glass-button";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { useIsMobile } from "@/hooks/use-mobile";

export default function ResumePage() {
  const isDark = useDarkMode();
  const isMobile = useIsMobile();

  return (
    <main className="resume-page">
      <section className="container">
        {/* Entrance is a CSS animation, so the introduction is on screen
            from the first paint instead of waiting for scripts to load. */}
        <div className="resume-intro">
          <GlassButton
            className="stat-label"
            style={{ display: "block" }}
            showShadow={false}
            showHighlight={false}
            showShimmer={false}
            showBottomGlow={false}
            size={isMobile ? "md" : "lg"}
            intensity="subtle"
            borderStyle="soft"
            shadow={isDark ? "subtle" : "intense"}
            contentClassName="w-full h-full"
            shape="pill"
          >
            Resume
          </GlassButton>

          <h1 className="resume-headline font-outfit">
            <span className="resume-headline-line">
              <DiaTextReveal text="The short version" delay={0.1} duration={1.2} />
            </span>{" "}
            <span className="resume-headline-line resume-headline-accent">
              <DiaTextReveal
                text="of a long story."
                textColor="var(--resume-accent)"
                delay={0.25}
                duration={1.2}
              />
            </span>
          </h1>

          <p className="resume-subtitle">
            My experience, skills and selected projects, condensed into a
            single PDF that is ready to save, share or print.
          </p>

          <a className="resume-download font-outfit" href="/api/download-resume" download>
            <span>Download My Resume Now</span>
            <span className="resume-download-icon" aria-hidden="true">
              <ArrowDownToLine size={18} strokeWidth={2.4} />
            </span>
          </a>
        </div>

        <ResumeLineDrawing />
      </section>
    </main>
  );
}
