"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Calendar, MapPin, Sparkles } from "lucide-react";
import { ExperienceItem } from "@/lib/experience-data";
import { GlassButton } from "../ui/glass-button";

gsap.registerPlugin(useGSAP);

interface ExperienceCardProps {
  experience: ExperienceItem;
  index: number;
  onOpenDetail: (item: ExperienceItem) => void;
}

export function ExperienceCard({
  experience,
  index,
  onOpenDetail,
}: ExperienceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!cardRef.current) return;

      gsap.fromTo(
        cardRef.current,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: Math.min(index * 0.08, 0.4),
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );
    },
    { scope: cardRef }
  );

  const handleMouseEnter = () => {
    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        x: 2,
        y: -2,
        duration: 0.2,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = () => {
    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        x: 0,
        y: 0,
        duration: 0.2,
        ease: "power2.out",
      });
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpenDetail(experience)}
      className="group relative flex flex-col justify-between cursor-pointer rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/60 dark:bg-neutral-900/50 hover:bg-white dark:hover:bg-neutral-900 p-5 md:p-6 transition-all duration-300 shadow-sm hover:shadow-md backdrop-blur-sm overflow-hidden"
    >
      <div className="space-y-4">
        {/* Card Thumbnail Banner */}
        <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-950 border border-neutral-200/60 dark:border-neutral-800/60">
          <Image
            src={experience.coverImage}
            alt={`${experience.company} - ${experience.role}`}
            fill
            className="object-cover object-center filter saturate-[0.9] group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          <div className="absolute top-2.5 left-2.5">
            <GlassButton size="sm" intensity="subtle">
              <span className="text-[11px] font-medium tracking-wide text-white">
                {experience.badge}
              </span>
            </GlassButton>
          </div>

          <div className="absolute bottom-2.5 right-2.5">
            <GlassButton size="sm" intensity="subtle">
              <span className="text-[11px] font-outfit text-neutral-200">
                {experience.readingTime}
              </span>
            </GlassButton>
          </div>
        </div>

        {/* Header Metadata */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs font-outfit text-neutral-500 dark:text-neutral-400">
            <span className="flex items-center gap-1 font-medium">
              <Calendar className="w-3.5 h-3.5" />
              {experience.period}
            </span>
            <span className="flex items-center gap-1 truncate">
              <MapPin className="w-3.5 h-3.5" />
              {experience.location}
            </span>
          </div>

          <h3 className="text-lg md:text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 transition-colors leading-snug">
            {experience.role}
          </h3>
          <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
            {experience.company}
          </p>
        </div>

        {/* Short Description */}
        <p className="text-xs md:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3">
          {experience.shortDescription}
        </p>

        {/* Highlights summary */}
        {experience.highlights[0] && (
          <div className="flex items-start gap-2 p-2.5 rounded-lg bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200/50 dark:border-neutral-800/50 text-xs text-neutral-700 dark:text-neutral-300">
            <Sparkles className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
            <span className="line-clamp-2 leading-snug">{experience.highlights[0]}</span>
          </div>
        )}
      </div>

      {/* Footer: Skills & Read Action */}
      <div className="pt-4 mt-4 border-t border-neutral-100 dark:border-neutral-800/80 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {experience.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="px-2 py-0.5 rounded-md text-[11px] font-outfit text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800/60 border border-neutral-200/60 dark:border-neutral-700/60"
            >
              {skill}
            </span>
          ))}
          {experience.skills.length > 4 && (
            <span className="text-[11px] font-outfit text-neutral-400 py-0.5 px-1">
              +{experience.skills.length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between text-xs font-semibold text-neutral-700 dark:text-neutral-300 pt-4">
          <GlassButton size="sm" intensity="subtle" className="font-outfit" showShadow={false}>Read Full Story</GlassButton>

          <GlassButton size="icon" showShadow={false} intensity="subtle">
            <ArrowUpRight
              ref={arrowRef}
              className=" transition-transform"
          />
          </GlassButton>
        </div>
      </div>
    </div>
  );
}

export default ExperienceCard;
