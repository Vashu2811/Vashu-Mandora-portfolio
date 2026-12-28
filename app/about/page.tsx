"use client";

import {
  AudioLines,
  Bot,
  type LucideIcon,
} from "lucide-react";
import CapabilityCards from "@/components/about/CapabilityCards";
import TechRain from "@/components/about/rain/TechRain";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { GlassButton } from "@/components/ui/glass-button";
import { useIsMobile } from "@/hooks/use-mobile";

/** What I am strongest at, each with the logos or icon that stand for it. */
const strengths: { label: string; logos?: string[]; icon?: LucideIcon }[] = [
  { label: "Next.js & React", logos: ["nextjs.svg", "react.svg"] },
  { label: "AI Agents & LLM Integration", icon: Bot },
  { label: "Claude API & RAG", logos: ["claude.svg"] },
  { label: "Voice AI & AI Chatbots", icon: AudioLines },
  { label: "WhatsApp API Integration", logos: ["whatsapp.svg"] },
  { label: "Node.js & Python", logos: ["nodejs.svg", "python.svg"] },
  { label: "FastAPI & REST APIs", logos: ["fastapi.svg"] },
  { label: "PostgreSQL & MongoDB", logos: ["postgresql.svg", "mongodb.svg"] },
  { label: "AWS & Cloud Deployment", logos: ["aws.svg"] },
];

export default function AboutPage() {
  const isDark = useDarkMode();
  const isMobile = useIsMobile();

  return (
    <main className="about-page pt-28 pb-24 md:pt-40 md:pb-32">
      <div className="container">
        {/* Introduction. Its entrance is a CSS animation, so it is on screen
            from the first paint instead of waiting for scripts to load. */}
        <header className="about-hero">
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
            About Me
          </GlassButton>

          <h1 className="about-hero-title font-outfit">
            <span className="about-hero-accent">
              Full-Stack <DiaTextReveal textColor="var(--about-accent)" text="Developer" />
            </span>{" "}
            crafting fast, thoughtful web experiences.
          </h1>

          <p className="about-hero-lead">
            I am Vashu Mandora, a passionate <strong>Full-Stack Developer</strong> with
            experience in building responsive web applications, backend systems, and{" "}
            <strong>AI-powered solutions</strong>.
          </p>

          <p className="about-hero-body">
            I build <strong>next-generation web experiences</strong> with React.js, Next.js,
            Node.js, Python and FastAPI, and connect them to AI chatbots, voice AI (Sarvam AI,
            ElevenLabs), WhatsApp messaging, payment integrations and cloud deployments on AWS.
            I enjoy solving complex problems and building efficient, user-friendly products.
          </p>

          <ul className="about-pills" aria-label="What I am strongest at">
            {strengths.map(({ label, logos, icon: Icon }) => (
              <li key={label} className="about-pill font-outfit">
                <span className="about-pill-icons" aria-hidden="true">
                  {logos?.map((logo) => (
                    <span key={logo} className="about-pill-icon">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/assets/myTechStack/${logo}`} alt="" draggable={false} decoding="async" />
                    </span>
                  ))}
                  {Icon && (
                    <span className="about-pill-icon is-concept">
                      <Icon strokeWidth={2} />
                    </span>
                  )}
                </span>
                {label}
              </li>
            ))}
          </ul>
        </header>

        <CapabilityCards />
      </div>

      {/* The technology rain belongs to this page alone: its layer is a child
          of this container and it is gone as soon as the page is left. */}
      <TechRain />
    </main>
  );
}
