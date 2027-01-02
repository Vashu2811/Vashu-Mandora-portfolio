"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CornerDownRight } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";
import ScrollArrow from "./ScrollArrow";
import { useIsMobile } from "@/hooks/use-mobile";
import { useDarkMode } from "@/hooks/use-dark-mode";
import ShinyText from "./ShinyText";
import { SpinningText } from "@/components/ui/spinning-text";
import AnimatedGridPattern from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { GlassButton } from "@/components/ui/glass-button";
import Strands from "./Strands";
import LogoLoop from "./LogoLoop";
import { SocialPreviewDock, SocialProfile } from "@/components/ui/social-preview-dock";


const vashuProfile: SocialProfile = {
  username: "Vashu2811",
  xHandle: "Vashu2811",
  name: "Vashu Mandora",
  avatar: "/new-photo.jpg",
  bio: "Full-Stack Developer building responsive web applications, backend systems, and AI-powered solutions.",
  headline: "Full-Stack Developer",
  location: "Rajkot, India",
  contributions: 342,
  cover: "/assets/SocialIcon/social-cover.jpg",
  linkedinCover: "/assets/SocialIcon/social-cover.jpg",
  xCover: "/assets/SocialIcon/social-cover.jpg",
  links: {
    github: "https://github.com/Vashu2811",
    linkedin: "https://www.linkedin.com/in/vashu-mandora-656248312",
  },
};

// To add a technology: drop its SVG in /public/assets/myTechStack and add a row here.
const techStack: { name: string; file: string }[] = [
  // Frontend
  { name: "React.js", file: "react.svg" },
  { name: "Next.js", file: "nextjs.svg" },
  { name: "AngularJS", file: "angularjs.svg" },
  { name: "Tailwind CSS", file: "tailwindcss.svg" },
  { name: "Material UI", file: "mui.svg" },
  // Backend
  { name: "Node.js", file: "nodejs.svg" },
  { name: "Python", file: "python.svg" },
  { name: "EJS", file: "ejs.svg" },
  { name: "Socket.IO", file: "socketio.svg" },
  { name: "GraphQL", file: "graphql.svg" },
  { name: "Prisma", file: "prisma.svg" },
  // Databases
  { name: "PostgreSQL", file: "postgresql.svg" },
  { name: "pgvector", file: "pgvector.svg" },
  { name: "MySQL", file: "mysql.svg" },
  { name: "MongoDB", file: "mongodb.svg" },
  { name: "Firebase", file: "firebase.svg" },
  // Cloud & DevOps
  { name: "AWS Lambda", file: "aws-lambda.svg" },
  { name: "AWS EC2", file: "aws-ec2.svg" },
  { name: "AWS S3", file: "aws-s3.svg" },
  { name: "Google Cloud", file: "google-cloud.svg" },
  { name: "Vercel", file: "vercel.svg" },
  { name: "Render", file: "render.svg" },
  { name: "Docker", file: "docker.svg" },
  { name: "Postman", file: "postman.svg" },
  // AI & integrations
  { name: "OpenAI", file: "openai.svg" },
  { name: "LangChain", file: "langchain.svg" },
  { name: "Sarvam AI", file: "sarvam-ai.svg" },
  { name: "ElevenLabs", file: "elevenlabs.svg" },
  { name: "Twilio", file: "twilio.svg" },
  { name: "WhatsApp Cloud API (Meta)", file: "whatsapp.svg" },
  { name: "Razorpay", file: "razorpay.svg" },
  // Motion & 3D
  { name: "Framer Motion", file: "framer-motion.svg" },
  { name: "GSAP", file: "gsap.svg" },
  { name: "Three.js", file: "threejs.svg" },
  // Design
  { name: "Figma (UI/UX)", file: "figma.svg" },
  { name: "Webflow", file: "webflow.svg" },
];

// Every logo sits on the same white tile so dark marks (Next.js, Three.js,
// Socket.IO, OpenAI) stay visible in dark mode.
const techLogos = techStack.map(({ name, file }) => ({
  title: name,
  node: (
    <span
      title={name}
      className="inline-flex items-center justify-center h-[var(--logoloop-logoHeight)] w-[var(--logoloop-logoHeight)] p-[16%] rounded-[26%] bg-white ring-1 ring-black/10 shadow-[0_1px_3px_rgba(0,0,0,0.25)]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/assets/myTechStack/${file}`}
        alt={name}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="h-full w-full object-contain pointer-events-none"
      />
    </span>
  ),
}));


interface HeroProps {

  onLoaded?: () => void;

}

export default function Hero({ onLoaded }: HeroProps) {

    useEffect(() => {

    onLoaded?.();

  }, [onLoaded]);


  const isMobile = useIsMobile();
  const isDarkMode = useDarkMode();

  return (
    <>
      {isMobile ? (
        <section className="hero-section text-center relative overflow-hidden">
          {/* Layer 1: Full-Screen Animated Grid Background */}
          <div className="absolute -top-40 bottom-0 inset-x-0 overflow-hidden pointer-events-none z-0">
            <AnimatedGridPattern
              width={50}
              height={50}
              numSquares={50}
              maxOpacity={0.2}
              duration={3}
              repeatDelay={1}
              className="text-[color:var(--brand-accent-dark)] dark:text-[color:var(--brand-accent)] fill-[#181a1b] stroke-neutral-400/40 dark:fill-neutral-600/30 dark:stroke-neutral-600/30 [mask-image:linear-gradient(to_bottom,white_90%,transparent)] -top-[400px] inset-x-0 h-[calc(100%+1100px)] skew-y-12"
            />
          </div>

          {/* Layer 2: Main Content */}
          <div>
            <div
              style={{ paddingLeft: "2rem", paddingRight: "1.5rem" }}
              className="container-for-herosection-mobile relative flex-col "
            >
              <motion.h1
                style={{
                  textAlign: "justify",
                  textJustify: "inter-word",
                  justifyContent: "center",
                  alignItems: "center",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
                className="hero-bio-text"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                Curious enough to question the problem
                <span>
                Technical enough to build the answer
                </span>
                    <span style={{ justifySelf: "center", alignItems: "center", display: "flex", justifyContent: "center", margin: "2rem 0 1rem 0"}}>
                    <AvatarWithWave
                      style={{
                        display: "inline-flex",
                        verticalAlign: "middle"
                      }}
                      imageSize={98}
                    />
                    </span>
                    <span style={{justifySelf: "center", alignItems: "center", display: "flex", justifyContent: "center"}}>
                    I create digital products where
                    </span>
                    <strong style={{ fontSize: "1.4rem",justifySelf: "center", alignItems: "center", display: "flex", justifyContent: "center"}}>
                      <DiaTextReveal
                        text="engineering meets imagination."
                        repeat={true}
                        repeatDelay={10}
                      />
                    </strong>
              </motion.h1>

              <motion.p
                className="hero-subheadline text-center mx-auto max-w-2xl mb-10 leading-relaxed font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                Hi, I am Vashu Mandora! A passionate Full-Stack Developer with AI integration experience.
              </motion.p>
            </div>
          </div>
          <div className="container relative flex flex-col items-center justify-center mt-6 mb-4">
            {/* Absolute Strands layer above grid (z-5) and behind button (z-10) */}
            <GlassButton onClick={() => { window.location.href="/contact"}} size="default" contentClassName="flex items-center gap-2" className="relative z-10 ">
               <div className="absolute inset-x-0 -top-20 -bottom-20 pointer-events-none z-[5] flex items-center justify-center overflow-hidden">
                      <Strands
                        count={2}
                        speed={0.3}
                        amplitude={2}
                        waviness={6}
                        thickness={0.9}
                        glow={3}
                        taper={0.8}
                        spread={8}
                        intensity={0.7}
                        saturation={3}
                        opacity={0.5}
                        scale={1.5}
                        glass={false}
                        refraction={1}
                        dispersion={8}
                        glassSize={4}
                        hueShift={0}
                      />
                    </div>
              <div className="flex items-center gap-2 font-black text-lg z-30"
              >
                Let&apos;s Work Together
                <CornerDownRight size={20}/>
              </div>
            </GlassButton>
          </div>
          <div
            style={{ paddingTop: "3rem" }}
            className="container-for-herosection"
          >
            {/* Main Content Group */}
            <div className="flex-1 flex flex-col items-center justify-center w-full">
              <div
                className="container relative flex flex-col items-center"
              >
                {/* Tech Stack Section (Mobile: Vertical Stack) */}
                <div className="z-20 w-full text-center">
                  <h5 className="tech-stack-title text-base font-bold m-0 tracking-tight">
                    <DiaTextReveal
                      text="My Tech Stack"
                    />
                  </h5>
                </div>
                <div className="group relative isolate max-w-[960px] w-[98%] min-h-[52px] flex flex-col items-center gap-2.5 px-4 py-3 rounded-full bg-white/20 dark:bg-white/10 backdrop-blur-xl border border-white/30 dark:border-white/20 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.5),inset_0_-1px_3px_rgba(0,0,0,0.25),0_6px_20px_rgba(0,0,0,0.15)] overflow-hidden mt-4">

                  {/* Animated Liquid Shimmer Wave */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none z-0 opacity-80" />

                  {/* Bottom Liquid Caustic Reflection Pool */}
                  <div className="absolute -bottom-1 inset-x-3 h-3 rounded-full bg-gradient-to-t from-white/30 via-white/10 to-transparent blur-[1px] pointer-events-none z-0 opacity-70 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* LogoLoop Component Below */}
                  <div className="relative w-full overflow-hidden flex items-center justify-center pt-1 z-10">
                    <LogoLoop
                      logos={techLogos}
                      speed={45}
                      direction="left"
                      logoHeight={28}
                      gap={20}
                      pauseOnHover={true}
                      scaleOnHover={true}
                      fadeOut={true}
                      ariaLabel="My tech stack"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="container" style={{ padding: "1rem 0" }}>
            <ScrollArrow />
          </div>
        </section>
      ) : (
        <section className="hero-section hero-grid-container text-center relative overflow-hidden">
          {/* Layer 1: Full-Screen Animated Grid Background */}
          <div className="hero-bg-layer w-full absolute -top-40 bottom-0 inset-x-0 overflow-hidden pointer-events-none z-0">
            <AnimatedGridPattern
              width={50}
              height={50}
              numSquares={75}
              maxOpacity={0.25}
              duration={3}
              repeatDelay={1.5}
              className="text-[color:var(--brand-accent-dark)] dark:text-[color:var(--brand-accent)] fill-[#181a1b] stroke-neutral-400/40 dark:fill-neutral-600/30 dark:stroke-neutral-600/30 [mask-image:linear-gradient(to_bottom,white_90%,transparent)] -top-[400px] inset-x-0 h-[calc(100%+1200px)] skew-y-12"
            />
          </div>

          {/* Layer 2: Main Content */}
          <div className="container-for-herosection py-[8rem] relative flex flex-col items-center">
            <div className="hero-content-layer w-full flex flex-col items-center justify-center">
              <motion.h1
                style={{ maxWidth: "2000px" }}
                className="hero-bio-text text-center mx-auto"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <TextAddition
                  style={{
                    display: "inline-flex",
                    verticalAlign: "middle",
                    marginRight: "0.5rem",
                  }}
                />
                Curious enough to question the problem{" "}
                <AvatarWithWave
                  style={{
                    display: "inline-flex",
                    verticalAlign: "middle",
                    margin: "0 0.75rem",
                  }}
                  imageSize={98}
                />{" "}
                Technical enough to build the answer
                <br />
                I create digital products where, 
                <strong style={{ fontSize: "1.87rem", marginLeft:"10px"}}>
                  <DiaTextReveal
                    text="engineering meets imagination."
                    repeat={true}
                    repeatDelay={10}
                  />
                </strong>
              </motion.h1>

              <motion.p
                className="hero-subheadline text-center mt-10 max-w-2xl mb-8 leading-relaxed font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <ShinyText
                  text="Hi, I am Vashu Mandora!, A passionate Full-Stack Developer with AI integration experience."
                  speed={2}
                  delay={0}
                  color={isDarkMode ? "#b5b5b5" : "#484444ff"}
                  shineColor={isDarkMode ? "#ffffff" : "#686060ff"}
                  spread={120}
                  direction="left"
                  yoyo={false}
                  pauseOnHover={false}
                />
              </motion.p>

              <div className="relative w-full max-w-xl flex flex-col items-center justify-center mt-4 mb-8">
                {/* Absolute Strands layer above grid (z-5) and behind button (z-10) */}
                <GlassButton size="lg" onClick={() => { window.location.href="/contact"}} showShadow={false} intensity={isDarkMode ? "subtle" : "intense"} contentClassName="flex items-center gap-2" className="relative z-10">
                  <div className="absolute inset-x-0 -top-20 -bottom-20 pointer-events-none z-[5] flex items-center justify-center overflow-hidden">
                    <Strands
                      count={2}
                      speed={0.3}
                      amplitude={2}
                      waviness={6}
                      thickness={0.9}
                      glow={3}
                      taper={0.8}
                      spread={8}
                      intensity={0.7}
                      saturation={3}
                      opacity={0.5}
                      scale={1.5}
                      glass={false}
                      refraction={1}
                      dispersion={8}
                      glassSize={4}
                      hueShift={0}
                    />
                  </div>
                  <div
                    className="flex items-center gap-3 z-30 font-black"
                  >
                    Let&apos;s Work Together
                    <CornerDownRight size={25} />
                  </div>
                </GlassButton>
              </div>

              {/* Tech Stack Section */}
              <div className="w-full flex justify-center mt-4 mb-8">
                <div className="group relative isolate max-w-[960px] w-full min-h-[58px] flex items-center justify-between gap-6 px-6 py-3 rounded-full bg-white/20 dark:bg-white/10 backdrop-blur-xl border border-white/30 dark:border-white/20 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.5),inset_0_-1px_3px_rgba(0,0,0,0.25),0_6px_20px_rgba(0,0,0,0.15)] overflow-hidden">
                  {/* Animated Liquid Shimmer Wave */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none z-0 opacity-80" />

                  {/* Bottom Liquid Caustic Reflection Pool */}
                  <div className="absolute -bottom-1 inset-x-3 h-3 rounded-full bg-gradient-to-t from-white/30 via-white/10 to-transparent blur-[1px] pointer-events-none z-0 opacity-70 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Title on Left */}
                  <div className="z-20 pr-4 shrink-0">
                    <h2
                      style={{ fontSize: "1.25rem", fontWeight: 800 }}
                      className="tech-stack-title m-0 tracking-tight"
                    >
                      <DiaTextReveal
                        text="My Tech Stack"
                      />
                    </h2>
                  </div>

                  {/* LogoLoop Component */}
                  <div className="relative flex-1 h-full overflow-hidden flex items-center z-10">
                    <LogoLoop
                      logos={techLogos}
                      speed={60}
                      direction="left"
                      logoHeight={34}
                      gap={28}
                      pauseOnHover={true}
                      scaleOnHover={true}
                      fadeOut={true}
                      ariaLabel="My tech stack"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full relative flex items-center justify-center px-4 sm:px-8 md:px-12 mt-4">
            <div className="absolute left-4 sm:left-8 md:left-12 flex items-center">
              <SocialPreviewDock
                profile={vashuProfile}
                cardTransparent={false}
                cardClassName="bg-[#f9f9f7] dark:bg-[#131516] border-2 border-black dark:border-white/30"
                live
              />
            </div>
            <ScrollArrow />
          </div>
        </section>
      )}
    </>
  );
}

function AvatarWithWave({
  className,
  style,
  imageSize,
  spinningText = "VASHU MANDORA â€¢ FULL STACK DEVELOPER â€¢ ",
}: {
  className?: string;
  style?: React.CSSProperties;
  imageSize: number;
  spinningText?: string;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const isMobile = useIsMobile();

  return (
    <span
      className={cn("avatar-interactive-wrapper", className)}
      style={{
        ...style,
        position: "relative",
        overflow: "visible",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setTimeout(() => setIsHovered(false), 2000)}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "visible",
          background: "transparent",
          border: "none",
          boxShadow: "none",
          width: isMobile ? "110px" : "84px",
          height: isMobile ? "110px" : "84px",
        }}
      >
        <SpinningText
          radius={isMobile ? 3.5 : 2.6}
          fontSize={isMobile ? 0.9 : 0.62}
          duration={12}
          className="absolute inset-0 m-auto pointer-events-none font-mono text-[9px] uppercase tracking-wider text-neutral-800 dark:text-neutral-200 font-extrabold select-none z-0"
        >
          {spinningText}
        </SpinningText>

        <Image
          src="/new-photo.jpg"
          alt="Vashu Mandora"
          width={imageSize}
          height={imageSize}
          priority
          loading="eager"
          style={{
            objectFit: "contain",
            width: isMobile ? "84px" : "64px",
            height: isMobile ? "84px" : "64px",
          }}
          className="object-contain rounded-full relative z-10"
        />
      </span>

      <AnimatePresence>
        {isHovered && !isMobile && (
          <>
            <motion.span
              initial={{ opacity: 0, y: 10, scale: 0, rotate: -20 }}
              animate={{ opacity: 1, y: 0, scale: 1.2, rotate: 0 }}
              exit={{ opacity: 0, y: 10, scale: 0 }}
              className="waving-hand"
              style={
                isMobile
                  ? {
                      position: "absolute",
                      bottom: "170%", // Positions it directly above the element
                      left: "180%",
                      x: "-50%", // Centers it horizontally
                      pointerEvents: "none",
                      fontSize: "24px",
                      zIndex: 50,
                    }
                  : {
                      position: "absolute",
                      bottom: "140%", // Positions it directly above the element
                      left: "90%",
                      x: "-50%", // Centers it horizontally
                      pointerEvents: "none",
                      fontSize: "24px",
                      zIndex: 50,
                    }
              }
            >
              ðŸ‘‹
            </motion.span>

            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="Avatar-Hover-Text"
              style={
                isMobile
                  ? {
                      position: "absolute",
                      bottom: "179%", // Positions it directly above the element
                      right: "0%",
                      x: "30%", // Centers it horizontally
                      pointerEvents: "none",
                      fontSize: "20px",
                      zIndex: 50,
                    }
                  : {
                      position: "absolute",
                      bottom: "140%", // Positions it directly above the element
                      right: "0%",
                      x: "-20%", // Centers it horizontally
                      pointerEvents: "none",
                      fontSize: "24px",
                      zIndex: 50,
                    }
              }
            >
              Welcome
            </motion.span>
          </>
        )}
      </AnimatePresence>
    </span>
  );
}

function TextAddition({
  style,
}: {
  style?: React.CSSProperties;
}) {
  const isDarkMode = useDarkMode();

  return (
    <span
      className="avatar-interactive-wrapper inline-flex items-center justify-center"
      style={{
        ...style,
        position: "relative",
        overflow: "visible",
      }}
    >
      <Image
        width={40}
        height={40}
        src={isDarkMode ? "/assets/TextAdditionDark.svg" : "/assets/TextAddition.svg"}
        alt=""
        priority
        className="w-10 h-10 object-contain"
      />
    </span>
  );
}
