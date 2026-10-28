"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { experiencesData, ExperienceItem } from "@/lib/experience-data";
import { ExperienceCard } from "./ExperienceCard";
import { Sparkles, GraduationCap, LayoutGrid, type LucideIcon } from "lucide-react";
import { GlassButton } from "../ui/glass-button";

const ExperienceDetailModal = dynamic(
  () => import("./ExperienceDetailModal").then((mod) => mod.ExperienceDetailModal),
  { ssr: false }
);

type FilterTab = "all" | "ai" | "academics";

export function ExperienceSection() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredExperiences = useMemo(() => {
    if (activeFilter === "all") return experiencesData;
    return experiencesData.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const handleOpenDetail = (item: ExperienceItem) => {
    setSelectedExp(item);
    setIsModalOpen(true);
  };

  const handleCloseDetail = () => {
    setIsModalOpen(false);
  };

  const handleSelectExperience = (item: ExperienceItem) => {
    setSelectedExp(item);
  };

  const filterTabs: Array<{ id: FilterTab; label: string; icon: LucideIcon; count: number }> = [
    {
      id: "all",
      label: "All Chapters",
      icon: LayoutGrid,
      count: experiencesData.length,
    },
    {
      id: "ai",
      label: "Work & AI Internships",
      icon: Sparkles,
      count: experiencesData.filter((e) => e.category === "ai").length,
    },
    {
      id: "academics",
      label: "Academics",
      icon: GraduationCap,
      count: experiencesData.filter((e) => e.category === "academics").length,
    },
  ];

  return (
    <div className="w-full mt-8 md:mt-12 space-y-6">
      {/* Category Filter Tabs */}
      <div className="hidden sm:flex flex-row items-center justify-center flex-wrap gap-4 sm:border-hidden border-b border-neutral-200/80 dark:border-neutral-800/80 pb-4">
        <div className="flex flex-row items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {filterTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeFilter === tab.id;
            return (
              <GlassButton size="sm" intensity="subtle" contentClassName="flex gap-2 shadow-none" showShadow={false}
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`flex items-center gap-2 rounded-full text-xs font-outfit font-black transition-all duration-200 cursor-pointer shadow-none ${
                  isActive
                    ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-semibold shadow-sm"
                    : "bg-neutral-100 dark:bg-neutral-800/60 text-neutral-600 dark:text-white hover:text-neutral-900 dark:hover:text-white border border-neutral-200/60 dark:border-neutral-700/60"
                }`}
              >
                <Icon className="w4 h-4" />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive
                      ? "bg-neutral-700 text-white dark:bg-neutral-200 dark:text-neutral-900"
                      : "bg-neutral-200 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-400"
                  }`}
                >
                  {tab.count}
                </span>
              </GlassButton>
            );
          })}
        </div>
      </div>

      {/* Responsive Grid for Mobile, Tablet, and Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 md:gap-6">
        {filteredExperiences.map((exp, index) => (
          <ExperienceCard
            key={exp.id}
            experience={exp}
            index={index}
            onOpenDetail={handleOpenDetail}
          />
        ))}
      </div>

      {/* Detailed Editorial Reader Modal */}
      <ExperienceDetailModal
        experience={selectedExp}
        isOpen={isModalOpen}
        onClose={handleCloseDetail}
        onSelectExperience={handleSelectExperience}
        allExperiences={filteredExperiences}
      />
    </div>
  );
}

export default ExperienceSection;
