"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Calendar, MapPin, Sparkles, BookOpen } from "lucide-react";
import { ExperienceItem } from "@/lib/experience-data";

interface ExperienceCardDesktopProps {
  experience: ExperienceItem;
  index: number;
  onOpenDetail: (item: ExperienceItem) => void;
}

export function ExperienceCardDesktop({
  experience,
  index,
  onOpenDetail,
}: ExperienceCardDesktopProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={cardRef}
      onClick={() => onOpenDetail(experience)}
      className="group relative flex flex-col justify-between h-full cursor-pointer rounded-2xl md:rounded-3xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-neutral-900/60 hover:bg-white dark:hover:bg-neutral-900/90 p-5 md:p-6 transition-all duration-300 backdrop-blur-md hover:shadow-xl dark:hover:shadow-2xl hover:border-black/20 dark:hover:border-white/20 hover:-translate-y-1"
    >
      <div className="flex flex-col gap-4">
        {/* Top Header: Badge & Date */}
        <div className="flex items-center justify-between gap-2 text-xs font-outfit">
          <div className="flex items-center gap-2">
            <span className="font-bold text-neutral-400 dark:text-neutral-500">
              0{index + 1}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-neutral-100 dark:bg-white/10 text-neutral-700 dark:text-neutral-300 border border-black/5 dark:border-white/10">
              {experience.badge}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] font-medium">
            <Calendar className="w-3.5 h-3.5" />
            <span>{experience.period}</span>
          </div>
        </div>

        {/* Thumbnail Preview */}
        <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-black/5 dark:border-white/10 bg-neutral-100 dark:bg-neutral-950">
          <Image
            src={experience.coverImage}
            alt={`${experience.company} cover`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent" />
          <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded text-[10px] font-outfit text-neutral-200 bg-black/60 backdrop-blur-md border border-white/10">
            {experience.readingTime}
          </div>
          <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 text-[11px] font-outfit text-neutral-300">
            <MapPin className="w-3 h-3 text-neutral-400" />
            <span>{experience.location}</span>
          </div>
        </div>

        {/* Role & Company */}
        <div>
          <h3 className="font-outfit text-xl font-bold tracking-tight text-neutral-900 dark:text-white group-hover:text-[var(--brand-accent-dark)] dark:group-hover:text-[var(--brand-accent)] transition-colors">
            {experience.role}
          </h3>
          <p className="text-sm font-semibold text-neutral-600 dark:text-neutral-300 mt-0.5">
            {experience.company}
          </p>

          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mt-2 line-clamp-2">
            {experience.shortDescription}
          </p>
        </div>

        {/* Highlights */}
        <div className="space-y-1.5 pt-1">
          {experience.highlights.slice(0, 2).map((highlight, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300">
              <Sparkles className="w-3.5 h-3.5 text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] mt-0.5 flex-shrink-0" />
              <span className="line-clamp-1">{highlight}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer: Skills & Link */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mt-4 border-t border-black/5 dark:border-white/5">
        <div className="flex flex-wrap items-center gap-1.5">
          {experience.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="px-2 py-0.5 rounded-md text-[11px] font-outfit text-neutral-600 dark:text-neutral-300 bg-neutral-100 dark:bg-white/5 border border-black/5 dark:border-white/5"
            >
              {skill}
            </span>
          ))}
          {experience.skills.length > 3 && (
            <span className="text-[10px] font-outfit text-neutral-400 px-1">
              +{experience.skills.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-xs font-outfit text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] font-semibold group-hover:translate-x-0.5 transition-transform">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Case Story</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </div>
  );
}
