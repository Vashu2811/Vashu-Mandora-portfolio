"use client";

import Image from "next/image";
import { useIsMobile } from "@/hooks/use-mobile";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { SocialPreviewDock, SocialProfile } from "@/components/ui/social-preview-dock";

const words = ["build", "create", "design"];

const vashuProfile: SocialProfile = {
  username: "Vashu2811",
  xHandle: "Vashu2811",
  name: "Vashu Mandora",
  avatar: "/new-photo.jpg",
  bio: "Full-Stack Developer building responsive web applications, backend systems, and AI-powered solutions.",
  headline: "Full-Stack Developer",
  location: "Rajkot, India",
  contributions: 342,
  cover: "/assets/SocialIcon/social-linkedin.jpg",
  linkedinCover: "/assets/SocialIcon/social-linkedin.jpg",
  xCover: "/assets/SocialIcon/social-linkedin.jpg",
  links: {
    github: "https://github.com/Vashu2811",
    linkedin: "https://www.linkedin.com/in/vashu-mandora-656248312",
  },
};

export default function Footer() {
  const ismobile = useIsMobile();

  return (
    <footer className="w-full bg-[#050505] text-white pt-10 sm:pt-14 md:pt-16 pb-4 sm:pb-6 px-4 sm:px-6 md:px-10 lg:px-12 rounded-t-[28px] sm:rounded-t-[40px] md:rounded-t-[60px] relative overflow-visible">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[1.4fr_1fr] lg:grid-cols-[1.5fr_1fr] items-center gap-8 sm:gap-10 md:gap-12 lg:gap-16">
        {/* Left: Headline */}
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold tracking-tight leading-[1.15] text-white max-w-[620px]">
            Let&apos;s{" "}
            <LayoutTextFlip
              words={words}
              className="bg-gradient-to-t from-[#ffb5a7] to-[#edeeed] bg-clip-text text-transparent inline-block"
            />
            <br />
            incredible work together.
          </h2>
        </div>

        {/* Right: Social Dock for Desktop/Tablet & Fallback for Mobile */}
        {ismobile ? (
          <div className="flex flex-col gap-5 sm:gap-6 w-full mt-2 md:mt-0">
            {/* Email Section */}
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-start gap-1 sm:gap-4 w-full">
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-400 shrink-0">
                Email
              </span>
              <a
                href="mailto:mandoravashu57@gmail.com"
                className="text-base sm:text-lg font-medium text-white hover:text-emerald-400 transition-colors break-all sm:break-words opacity-90 hover:opacity-100"
              >
                mandoravashu57@gmail.com
              </a>
            </div>

            {/* Socials Section */}
            <div className="flex flex-col gap-2.5">
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-400">
                Social
              </span>
              <div className="flex items-center gap-3">
                {[
                  {
                    name: "LinkedIn",
                    src: "/assets/SocialIcon/linkedIn.png",
                    url: "https://www.linkedin.com/in/vashu-mandora-656248312",
                  },
                  {
                    name: "GitHub",
                    src: "/assets/SocialIcon/GitHub.png",
                    url: "https://github.com/Vashu2811",
                  },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative size-9 p-1.5 shrink-0 hover:border-neutral-700 hover:scale-110 active:scale-95 transition-all flex items-center justify-center"
                    aria-label={social.name}
                  >
                    <Image
                      src={social.src}
                      alt={social.name}
                      width={40}
                      height={40}
                      className="object-contain"
                      unoptimized
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-start md:justify-end w-full pt-2 md:pt-0">
            <SocialPreviewDock
              profile={vashuProfile}
              email="mandoravashu57@gmail.com"
              live
            />
          </div>
        )}
      </div>

      {/* Middle: Divider & Location / Copyright */}
      <div className="max-w-[1200px] mx-auto w-full mt-10 sm:mt-12 md:mt-16">
        <div className="flex items-center justify-between gap-2 sm:gap-0 px-2 sm:px-4 text-xs sm:text-sm text-neutral-400 opacity-90">
          <span>Presently in Rajkot, India.</span>
          <span>© {new Date().getFullYear()} - Vashu Mandora</span>
        </div>
        <div className="border-t border-2 border-neutral-800/80 mt-4 sm:mt-6 mb-4 sm:mb-6" />
      </div>

      {/* Bottom: Large Statement Typography */}
      <div className="flex items-center justify-center mt-6 sm:mt-8 md:mt-10 font-semibold text-center select-none pointer-events-none leading-[0.85] tracking-[-0.04em] text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[9.5rem] 2xl:text-[11rem] bg-[linear-gradient(0deg,rgba(255,255,255,0)_11%,rgb(223,252,161)_67%)] bg-clip-text text-transparent">
        Get in touch ⤴︎
      </div>
    </footer>
  );
}
