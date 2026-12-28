"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowRight, 
  Clock, 
  MapPin, 
  Calendar, 
  Code2, 
  CheckCircle2, 
  Layers, 
  Award,
} from "lucide-react";
import { ExperienceItem } from "@/lib/experience-data";
import { GlassButton } from "../ui/glass-button";
import { useIsMobile } from "@/hooks/use-mobile";

interface ExperienceDetailModalProps {
  experience: ExperienceItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectExperience: (item: ExperienceItem) => void;
  allExperiences: ExperienceItem[];
}

export function ExperienceDetailModal({
  experience,
  isOpen,
  onClose,
  onSelectExperience,
  allExperiences,
}: ExperienceDetailModalProps) {
  const modalContentRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const ismobile = useIsMobile();

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const currentIndex = experience
    ? allExperiences.findIndex((item) => item.id === experience.id)
    : -1;
  const prevExperience =
    currentIndex > 0 ? allExperiences[currentIndex - 1] : null;
  const nextExperience =
    currentIndex >= 0 && currentIndex < allExperiences.length - 1
      ? allExperiences[currentIndex + 1]
      : null;

  // Handle keyboard navigation (ESC, ArrowLeft, ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && prevExperience) {
        onSelectExperience(prevExperience);
      } else if (e.key === "ArrowRight" && nextExperience) {
        onSelectExperience(nextExperience);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, prevExperience, nextExperience, onSelectExperience]);

  // Reset scroll and calculate reading progress
  useEffect(() => {
    if (modalContentRef.current) {
      modalContentRef.current.scrollTop = 0;
      setScrollProgress(0);
    }
  }, [experience?.id]);

  const handleScroll = () => {
    if (!modalContentRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = modalContentRef.current;
    const total = scrollHeight - clientHeight;
    if (total > 0) {
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / total) * 100)));
    }
  };

  if (!experience) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 md:p-6 lg:p-10 font-sans">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            data-lenis-prevent
            className="relative z-10 w-full h-full sm:h-[90vh] max-w-4xl bg-white dark:bg-neutral-950 border-0 sm:border border-neutral-200 dark:border-neutral-800 sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden text-neutral-900 dark:text-neutral-100"
          >
            {/* Reading Progress Indicator */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-neutral-200 dark:bg-neutral-800 z-50">
              <div
                className="h-full bg-[var(--brand-accent-dark)] dark:bg-[var(--brand-accent)] transition-all duration-150 ease-out"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>

            {/* Header Navigation Bar */}
            <div className="sticky top-0 z-40 flex items-center justify-between px-5 py-3.5 md:px-8 border-b border-neutral-200 dark:border-neutral-800 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-md shrink-0">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700">
                  {experience.badge}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-outfit">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{experience.readingTime}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <GlassButton
                  size={ismobile ? "sm" : "default"}
                  onClick={onClose}
                  aria-label="Close story"
                  className="flex items-center rounded-full text-xs font-medium text-neutral-700 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                >
                  <span className="font-outfit">ESC</span>
                </GlassButton>
              </div>
            </div>

            {/* Scrollable Reader Content */}
            <div
              ref={modalContentRef}
              onScroll={handleScroll}
              data-lenis-prevent
              className="flex-1 overflow-y-auto min-h-0 overscroll-contain touch-pan-y px-5 py-6 sm:px-8 md:px-12 md:py-8 space-y-8"
            >
              {/* Title & Metadata */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs font-outfit text-neutral-500 dark:text-neutral-400">
                  <span className="flex items-center gap-1 text-neutral-700 dark:text-neutral-300 font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    {experience.period}
                  </span>
                  <span>â€¢</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {experience.location}
                  </span>
                  <span>â€¢</span>
                  <span className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                    {experience.duration}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white leading-tight">
                  {experience.role}
                </h1>

                <p className="text-lg md:text-xl font-semibold text-neutral-700 dark:text-neutral-300">
                  {experience.company}
                </p>

                <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed pt-1">
                  {experience.tagline}
                </p>
              </div>

              {/* Cover Hero Banner */}
              <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 shadow-sm">
                <Image
                  src={experience.coverImage}
                  alt={`${experience.company} - ${experience.role}`}
                  fill
                  className="object-cover object-center filter saturate-[0.9]"
                  priority
                />
              </div>

              {/* Stats & Key Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {experience.stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-1"
                  >
                    <p className="text-[11px] font-outfit uppercase tracking-wider text-neutral-500">
                      {stat.label}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Overview Section */}
              <div className="space-y-3 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-2 text-xs font-outfit uppercase tracking-wider font-semibold">
                  <Layers className="w-4 h-4" />
                  <span>Overview</span>
                </div>
                <p className="text-sm md:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {experience.content.overview}
                </p>
              </div>

              {/* What I Experienced */}
              <div className="space-y-3 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-2 text-xs font-outfit uppercase tracking-wider text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>What I Worked On & Learned</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {experience.content.whatIExperienced.map((point, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-1.5"
                    >
                      <div className="text-xs font-outfit text-neutral-500 font-semibold">
                        Point 0{idx + 1}
                      </div>
                      <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical & Architecture Details */}
              <div className="p-5 sm:p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-outfit uppercase tracking-wider text-neutral-500 font-semibold">
                    <Code2 className="w-4 h-4" />
                    <span>Technical Focus</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {experience.content.technicalDeepDive.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {experience.content.technicalDeepDive.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {experience.content.technicalDeepDive.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-outfit bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Key Points */}
                <div className="space-y-2 pt-1">
                  {experience.content.technicalDeepDive.keyArchitecturePoints.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                      <div className="w-1.5 h-1.5 rounded-ful mt-2 flex-shrink-0" />
                      <span className="leading-relaxed">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Milestones */}
              <div className="space-y-3 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-2 text-xs font-outfit uppercase tracking-wider text-amber-600 dark:text-amber-400 font-semibold">
                  <Award className="w-4 h-4" />
                  <span>Key Milestones</span>
                </div>

                <div className="space-y-2.5">
                  {experience.content.milestones.map((milestone, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-1.5"
                    >
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <h4 className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-neutral-100">
                          {milestone.title}
                        </h4>
                        {milestone.period && (
                          <span className="text-[11px] font-outfit text-neutral-500 px-2 py-0.5 rounded bg-neutral-200/60 dark:bg-neutral-800">
                            {milestone.period}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {milestone.description}
                      </p>
                      {milestone.impact && (
                        <div className="text-xs text-amber-700 dark:text-amber-300 font-outfit bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-md border border-amber-200 dark:border-amber-900/40 inline-block mt-1">
                          âœ¦ Impact: {milestone.impact}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Takeaways */}
              <div className="space-y-3 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-2 text-xs font-outfit uppercase tracking-wider text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Key Takeaways</span>
                </div>
                <div className="space-y-2">
                  {experience.content.keyTakeaways.map((takeaway, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300"
                    >
                      <span className="font-outfit text-xs font-bold text-neutral-400 mt-0.5">
                        0{idx + 1}
                      </span>
                      <p className="leading-relaxed">{takeaway}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reflection */}
              <div className="p-4 sm:p-5 rounded-xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 space-y-2">
                <p className="text-xs sm:text-sm italic text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  &ldquo;{experience.content.reflectionQuote}&rdquo;
                </p>
                <div className="text-[11px] font-outfit text-neutral-500">
                  â€” Vashu Mandora â€¢ {experience.company}
                </div>
              </div>

              {/* Skills Footer */}
              <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
                <p className="text-xs font-outfit uppercase tracking-wider text-neutral-500">
                  Skills & Tools
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {experience.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-outfit text-neutral-700 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Next / Previous Navigation Bar - Mobile Only */}
            <div className="sm:hidden sticky bottom-0 z-40 px-5 py-3.5 border-t border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-md flex items-center justify-between gap-3 shrink-0">
              {prevExperience ? (
                <button
                  onClick={() => onSelectExperience(prevExperience)}
                  className="flex items-center gap-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
              ) : (
                <div />
              )}

              {nextExperience ? (
                <button
                  onClick={() => onSelectExperience(nextExperience)}
                  className="flex items-center gap-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div />
              )}
            </div>
          </motion.div>

          {/* Desktop & Tablet Floating Side Navigation Buttons (Left: Previous, Right: Next) */}
          {prevExperience && (
            <motion.div
              initial={{ opacity: 0, x: -15, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -15, scale: 0.9 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => onSelectExperience(prevExperience)}
              className="hidden sm:flex fixed left-3 sm:left-4 md:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-[105] items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/85 dark:bg-neutral-900/85 backdrop-blur-xl border border-neutral-200/80 dark:border-neutral-700/80 shadow-[0_8px_30px_rgb(0,0,0,0.15)] text-neutral-700 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white hover:bg-white dark:hover:bg-neutral-800 transition-all duration-200 group"
              title={`Previous: ${prevExperience.company}`}
              aria-label={`Previous experience: ${prevExperience.company}`}
            >
              <GlassButton type={undefined} size="icon-lg"><ArrowLeft className="transition-transform group-hover:translate-x-0.5" /></GlassButton>
              <GlassButton type={undefined} size="sm" intensity="subtle" borderStyle="soft" className="absolute left-full ml-3 bg-neutral-900/90 dark:bg-white/90 text-white dark:text-neutral-900 text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 shadow-xl">
                Previous: {prevExperience.company}
              </GlassButton>
            </motion.div>
          )}

          {nextExperience && (
            <motion.div
              initial={{ opacity: 0, x: 15, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 15, scale: 0.9 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => onSelectExperience(nextExperience)}
              className="hidden sm:flex fixed right-3 sm:right-4 md:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-[105] items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/85 dark:bg-neutral-900/85 backdrop-blur-xl border border-neutral-200/80 dark:border-neutral-700/80 shadow-[0_8px_30px_rgb(0,0,0,0.15)] text-neutral-700 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white hover:bg-white dark:hover:bg-neutral-800 transition-all duration-200 group"
              title={`Next: ${nextExperience.company}`}
              aria-label={`Next experience: ${nextExperience.company}`}
            >
              <GlassButton type={undefined} size="icon-lg"><ArrowRight className="transition-transform group-hover:translate-x-0.5" /></GlassButton>
              <GlassButton type={undefined} size="sm" intensity="subtle" borderStyle="soft" className="absolute right-full mr-3 bg-neutral-900/90 dark:bg-white/90 text-white dark:text-neutral-900 text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 shadow-xl">
                Next: {nextExperience.company}
              </GlassButton>
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}

export default ExperienceDetailModal;
