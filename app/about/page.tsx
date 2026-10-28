"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import LogoLoop from "@/components/LogoLoop";
import { Code2, Brain, Rocket, Terminal, CheckCircle2 } from "lucide-react";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { GlassButton } from "@/components/ui/glass-button";
import { useIsMobile } from "@/hooks/use-mobile";

const techLogos = [
  { src: "/assets/myTechStack/chatgpt.png", alt: "ChatGPT", title: "ChatGPT" },
  { src: "/assets/myTechStack/cursorAi.png", alt: "Cursor AI", title: "Cursor AI" },
  { src: "/assets/myTechStack/linkedIn.png", alt: "LinkedIn", title: "LinkedIn" },
  { src: "/assets/myTechStack/vscode.png", alt: "VSCode", title: "VSCode" },
  { src: "/assets/myTechStack/GitHub.png", alt: "GitHub", title: "GitHub" },
  { src: "/assets/myTechStack/gemini.png", alt: "Gemini", title: "Gemini" },
  { src: "/assets/myTechStack/Notion.png", alt: "Notion", title: "Notion" },
];

const pillars = [
  {
    icon: <Code2 className="w-6 h-6 text-emerald-500" />,
    title: "Engineering Excellence",
    desc: "Writing clean, type-safe, maintainable TypeScript and scalable React/Next.js architectures.",
  },
  {
    icon: <Brain className="w-6 h-6 text-cyan-500" />,
    title: "AI-Augmented Solutions",
    desc: "Leveraging ML techniques, embeddings, vector databases, and LLM APIs to build smarter products.",
  },
  {
    icon: <Rocket className="w-6 h-6 text-indigo-500" />,
    title: "Performance & DX",
    desc: "Obsessed with low bundle sizes, instant loads, smooth 60fps animations, and delightful UX.",
  },
  {
    icon: <Terminal className="w-6 h-6 text-amber-500" />,
    title: "Continuous Growth",
    desc: "Constantly exploring emerging tools, system design patterns, and full-stack ecosystems.",
  },
];

export default function AboutPage() {
  const isDark = useDarkMode();
  return (
    <main className="pt-28 pb-24 md:pt-40 md:pb-32">
      <div className="container">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16 md:mb-24">
          {/* Left Column: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
           <GlassButton
                    className="stat-label flex items-center justify-center sm:justify-start"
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
                   About Me
                  </GlassButton>

            <h1 className="font-outfit text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.1]">
              Full-Stack{" "}
              {!isDark ? 
              (<span className=" text-[#597a20] dark:text-[#fca5a5]">
                <DiaTextReveal textColor="#597a20" text={"Developer"} colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]} />
              </span>) : (<span className=" text-[#597a20] dark:text-red-300">
                <DiaTextReveal textColor="#fca5a5" text={"Developer"} colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]} />
              </span>)}{" "}
              crafting fast, thoughtful web experiences.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              I am Vashu Mandora, a passionate Full-Stack Developer with experience in building responsive web applications, backend systems, and AI-powered solutions. Skilled in React.js, Next.js, Node.js, Python, FastAPI, database management, and third-party API integrations.
            </p>

            <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Experienced in developing AI chatbots, voice AI solutions (Sarvam AI, ElevenLabs), WhatsApp messaging, payment integrations, and deploying cloud applications on AWS. I enjoy solving complex problems and building efficient, user-friendly products.
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap gap-3 mt-8">
              {[
                "Next.js & React",
                "Python & FastAPI",
                "Node.js & TypeScript",
                "PostgreSQL & MongoDB",
                "AI Chatbots & Voice AI",
                "AWS (EC2, S3, Lambda)",
              ].map((skill, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-outfit bg-neutral-100 dark:bg-white/5 border border-black/5 dark:border-white/10 text-neutral-700 dark:text-neutral-300"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden rounded-3xl border border-black/10 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900 shadow-2xl">
              <Image
                src="/new-photo.jpg"
                alt="Vashu Mandora"
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover object-top hover:scale-105 transition-transform duration-700"
                priority
              />

              {/* Bottom marquee strip */}
              <div className="absolute bottom-0 inset-x-0 bg-white/0 dark:bg-black/80 backdrop-blur-md py-2.5 border-t border-white/10">
                <LogoLoop
                  logos={techLogos}
                  speed={35}
                  direction="left"
                  logoHeight={22}
                  gap={16}
                  pauseOnHover={true}
                  scaleOnHover={true}
                  fadeOut={true}
                  ariaLabel="My tech stack"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Pillars / Competencies Grid */}
        <div className="pt-10 border-t border-black/10 dark:border-white/10">
          <div className="max-w-2xl mb-10">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Core Principles &amp; Methodology
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mt-2 text-sm sm:text-base">
              The fundamental standards that guide how I design, develop, and deliver software.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-neutral-900/60 backdrop-blur-md hover:border-black/20 dark:hover:border-white/20 transition-all hover:-translate-y-1"
              >
                <div>
                  <div className="flex sm:flex-col gap-4 sm:gap-0">
                  <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-xl bg-neutral-100 dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center justify-center mb-5">
                    {pillar.icon}
                  </div>
                  <h3 className="flex sm:flex-col font-outfit text-sm lg:text-lg md:text-md sm:text-[12px] font-bold text-neutral-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
