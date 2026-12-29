"use client";

import { useState, useMemo, useRef } from "react";
import { Search, Filter, X } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { PaginationPageDefault } from "@/components/application/pagination/pagination";
import { TabList, Tabs } from "@/components/application/tabs/tabs";
import { Select } from "@/components/base/select/select";
import { Simple01Vertical } from "@/components/marketing/blog/base-components/blog-cards";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { cx } from "@/utils/cx";
import {
  articles as defaultArticles,
  tabs as defaultTabs,
  sortByOptions as defaultSortByOptions,
  featuredArticle as defaultFeaturedArticle,
} from "@/lib/blog-data";
import dynamic from "next/dynamic";
import { useIsMobile } from "@/hooks/use-mobile";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { useDarkMode } from "@/hooks/use-dark-mode";

const StackedPanels = dynamic(
  () => import("@/components/ui/stacked-panels-cursor-intereactive-component"),
  { ssr: false }
);

gsap.registerPlugin(useGSAP);

const ITEMS_PER_PAGE = 6;

export const BlogHeaderFeaturedPost01 = () => {
  const isDesktop = useBreakpoint("lg");
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLDivElement>(null);

  // States
  const [activeTab, setActiveTab] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>(defaultSortByOptions[0].id);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Collect all blog article thumbnails for the 3D Stacked Panels deck
  const blogImages = useMemo(() => {
    const imagesList: string[] = [
      defaultFeaturedArticle.thumbnailUrl,
      ...defaultArticles.map((art) => art.thumbnailUrl),
    ].filter(Boolean);

    while (imagesList.length < 22) {
      imagesList.push(...defaultArticles.map((art) => art.thumbnailUrl));
    }
    return imagesList.slice(0, 22);
  }, []);

  // Filtered and Sorted Articles Logic
  const filteredArticles = useMemo(() => {
    let result = [...defaultArticles];

    // Filter by Tab / Category
    if (activeTab !== "all") {
      result = result.filter((art) => {
        const tagNames = art.tags.map((t) => t.name.toLowerCase());
        if (activeTab === "engineering") {
          return (
            tagNames.some((t) =>
              t.includes("engineering") ||
              t.includes("architecture") ||
              t.includes("systems") ||
              t.includes("mcp")
            )
          );
        }
        if (activeTab === "ai") {
          return (
            tagNames.some((t) =>
              t.includes("ai") ||
              t.includes("agents") ||
              t.includes("mcp") ||
              t.includes("webgpu") ||
              t.includes("vector") ||
              t.includes("machine learning") ||
              t.includes("recommendations") ||
              t.includes("webrtc")
            )
          );
        }
        if (activeTab === "frontend") {
          return (
            tagNames.some((t) =>
              t.includes("next.js") ||
              t.includes("react") ||
              t.includes("frontend") ||
              t.includes("performance") ||
              t.includes("typescript") ||
              t.includes("ui/ux") ||
              t.includes("animation") ||
              t.includes("webgpu")
            )
          );
        }
        if (activeTab === "backend") {
          return (
            tagNames.some((t) =>
              t.includes("backend") ||
              t.includes("fastapi") ||
              t.includes("python") ||
              t.includes("supabase") ||
              t.includes("database") ||
              t.includes("vector") ||
              t.includes("webrtc") ||
              t.includes("systems") ||
              t.includes("deployment") ||
              t.includes("architecture")
            )
          );
        }
        if (activeTab === "mobile") {
          return (
            tagNames.some((t) =>
              t.includes("react native") ||
              t.includes("mobile") ||
              t.includes("expo")
            )
          );
        }
        return true;
      });
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (art) =>
          art.title.toLowerCase().includes(q) ||
          art.summary.toLowerCase().includes(q) ||
          art.tags.some((t) => t.name.toLowerCase().includes(q))
      );
    }

    // Sort Articles
    result.sort((a, b) => {
      if (sortBy === "oldest") {
        return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
      }
      if (sortBy === "popular") {
        return a.title.length - b.title.length;
      }
      // default 'latest'
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });

    return result;
  }, [activeTab, sortBy, searchQuery]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / ITEMS_PER_PAGE));
  const paginatedArticles = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredArticles.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredArticles, currentPage]);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  // Header Entry GSAP Animations
  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduceMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".gsap-header-title", {
        x: -25,
        opacity: 0,
        duration: 0.6,
      })
        .from(
          ".gsap-header-desc",
          {
            x: -15,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.4"
        )
        .from(
          ".gsap-search-bar",
          {
            x: -15,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.3"
        );

      if (document.querySelector(".gsap-stacked-deck")) {
        tl.from(
          ".gsap-stacked-deck",
          {
            x: 35,
            scale: 0.95,
            opacity: 0,
            duration: 0.7,
            ease: "back.out(1.2)",
          },
          "-=0.5"
        );
      }
    },
    { scope: containerRef }
  );

  // Grid Stagger GSAP Animation
  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduceMotion) return;

      gsap.fromTo(
        ".gsap-grid-card",
        { opacity: 0, y: 20, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.07,
          ease: "power2.out",
        }
      );
    },
    { scope: containerRef, dependencies: [activeTab, sortBy, searchQuery, currentPage] }
  );

  const isDark = useDarkMode();
  

  return (
    <div ref={containerRef} className="min-h-screen bg-background text-foreground transition-colors duration-300 font-sans">
      {/* Header Section: Left (Headline & Search) + Right (3D Stacked Panels Interactive Deck) */}
      <section className="relative overflow-hidden pt-0 pb-4 md:pb-8 mb-6 md:mb-10">
        <div className="mx-auto max-w-container px-4 md:px-8" style={isMobile?{}: {marginLeft: "1rem"}}>
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center">
            
            {/* Left Column: Headline, Desc, and Search Input */}
            <div className="flex w-full flex-col gap-6 lg:col-span-5 xl:col-span-5 xl:ml-6">
              <div >
              <DiaTextReveal
                text="Resources &"
                delay={0.5}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-outfit text-neutral-900 dark:text-neutral-50 leading-tight"
              />{" "}
                    {!isDark ? 
              (<span className=" text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)]">
                <DiaTextReveal textColor="#C89258" text={"Insights"} delay={0.5}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-outfit text-neutral-900 dark:text-neutral-50 leading-tight"/>
              </span>) : (<span className=" text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)]">
                <DiaTextReveal textColor="#EFBE8A" text={"Insights"} delay={0.5}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-outfit text-neutral-900 dark:text-neutral-50 leading-tight" />
              </span>)}
              {" "}
              </div>

              <p className="gsap-header-desc text-base md:text-lg text-neutral-600 dark:text-neutral-300 max-w-xl leading-relaxed font-sans">
                The latest engineering practices, system architectures, AI research, Next.js performance patterns, and interactive technologies.
              </p>
            </div>

            {/* Right Column: 3D Stacked Panels Interactive Canvas with all Blog Post Images (Hidden on Mobile) */}
            {!isMobile && (
              <div className="gsap-stacked-deck hidden lg:flex lg:col-span-7 xl:col-span-6 z-[1]">
                <div className="relative w-full h-[300px] sm:h-[480px] md:h-[520px] flex flex-col justify-center items-center bg-transparent">
                  {/* 3D Stacked Panels Interactive Canvas */}
                  <div className="w-full h-full">
                    <StackedPanels images={blogImages} tint={false} />
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Main Grid Content Area */}
      <main className="mx-auto flex w-full max-w-container flex-col gap-10 px-4 pb-20 md:gap-12 md:px-8">
        {/* Controls Bar */}
        <div className="flex flex-col items-end gap-4 md:flex-row md:items-center md:justify-between border-b border-neutral-200/80 dark:border-white/10 pb-4 mb-2">
          <Tabs className="w-full flex " activeTab={activeTab} onTabChange={handleTabChange}>
            <TabList
              type="underline"
              size="md"
              items={defaultTabs}
              activeId={activeTab}
              onSelect={handleTabChange}
              className="overflow-auto"
            />
            {/* Integrated Search Input Bar */}
              {isMobile ? null : (<div className="gsap-search-bar mt-1 relative w-full max-w-md mb-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search by topic, keyword, or technology..."
                  className="w-full rounded-xl border border-neutral-200/90 dark:border-white/10 bg-white/90 dark:bg-neutral-900/80 pl-[2.7rem] pr-10 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 backdrop-blur-md shadow-sm transition-all duration-300 focus:border-neutral-400 dark:focus:border-[var(--brand-accent)] focus:outline-none focus:ring-2 focus:ring-black/5 dark:focus:ring-[var(--brand-accent)]/20"
                />
                <Search className="absolute left-2 top-1/2 size-5 -translate-y-1/2 text-neutral-400" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>)}
          </Tabs>

        <div className="flex justify-center items-center gap-2 ">
         
          {!isMobile ? null : (<div className="gsap-search-bar mt-1 relative w-full max-w-md mb-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search by topic, keyword, or technology..."
                  className="w-full rounded-xl border border-neutral-200/90 dark:border-white/10 bg-white/90 dark:bg-neutral-900/80 pl-[2.7rem] pr-10 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 backdrop-blur-md shadow-sm transition-all duration-300 focus:border-neutral-400 dark:focus:border-[var(--brand-accent)] focus:outline-none focus:ring-2 focus:ring-black/5 dark:focus:ring-[var(--brand-accent)]/20"
                />
                <Search className="absolute left-2 top-1/2 size-5 -translate-y-1/2 text-neutral-400" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>)}
              
              <div className={`relative w-[${isMobile ? `30%` : `100%`}] md:max-w-44 shrink-0 flex flex-row`}>
            <Select
              aria-label="Sort by"
              size="md"
              selectedKey={sortBy}
              onSelectionChange={(value) => setSortBy(value as string)}
              items={defaultSortByOptions}
            >
              {(item) => <Select.Item id={item.id}>{item.label}</Select.Item>}
            </Select>
          </div>
          </div>
        </div>

        {/* Articles Grid */}
        {paginatedArticles.length > 0 ? (
          <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {paginatedArticles.map((article, index) => (
              <li
                key={article.id || index}
                className={cx(
                  "gsap-grid-card h-full flex flex-col",
                  !isDesktop && "nth-[n+7]:hidden"
                )}
              >
                <Simple01Vertical article={article} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-800 p-10 text-center">
            <Filter className="size-8 text-neutral-400 mb-2" />
            <h3 className="text-base font-semibold text-foreground">
              No matching articles found
            </h3>
            <p className="mt-1 text-xs text-neutral-500">
              Try searching for another topic or resetting your category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab("all");
                setSearchQuery("");
              }}
              className="mt-4 rounded-xl bg-neutral-900 text-white dark:bg-[var(--brand-accent)] dark:text-black px-4 py-2 text-xs font-bold shadow-md transition-colors"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <PaginationPageDefault
            rounded
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        )}
      </main>
    </div>
  );
};

export default BlogHeaderFeaturedPost01;
