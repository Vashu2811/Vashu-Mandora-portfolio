"use client";

import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cx } from "@/utils/cx";
import { GlassButton } from "@/components/ui/glass-button";

interface PaginationProps {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  rounded?: boolean;
  className?: string;
}

export const PaginationPageDefault: React.FC<PaginationProps> = ({
  currentPage = 1,
  totalPages = 3,
  onPageChange,
  rounded = true,
  className,
}) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Pagination Navigation"
      className={cx(
        "flex w-full items-center justify-between border-t border-black/10 dark:border-white/10 pt-6 px-8 mt-8",
        className
      )}
    >
      <GlassButton
        type="button"
        showShadow={false}
        disabled={currentPage <= 1}
        onClick={() => onPageChange && onPageChange(currentPage - 1)}
        contentClassName={cx(
          "inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
          rounded ? "rounded-full border border-black/10 dark:border-white/10 bg-white/80 dark:bg-neutral-900/80 hover:bg-neutral-100 dark:hover:bg-neutral-800" : "rounded-lg",
          currentPage <= 1
            ? "opacity-40 cursor-not-allowed text-neutral-400"
            : "text-neutral-700 dark:text-neutral-300"
        )}
      >
        <ArrowLeft className="size-4" />
        <span className="hidden sm:inline">Previous</span>
      </GlassButton>

      <div className="flex items-center gap-1.5">
        {pages.map((page) => {
          const isCurrent = page === currentPage;
          return (
            <GlassButton
              key={page}
              size="icon"
              showShadow={false}
              onClick={() => onPageChange && onPageChange(page)}
              className={cx(
                "flex size-10 items-center justify-center text-sm font-semibold transition-all duration-200",
                rounded ? "rounded-full" : "rounded-lg",
                isCurrent
                  ? "bg-[var(--brand-accent)] text-black font-extrabold shadow-md shadow-[var(--brand-accent)]/20 scale-105"
                  : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              )}
            >
              {page}
            </GlassButton>
          );
        })}
      </div>

      <GlassButton
        type="button"
        showShadow={false}
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange && onPageChange(currentPage + 1)}
        contentClassName={cx(
          "inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
          rounded ? "rounded-full border border-black/10 dark:border-white/10 bg-white/80 dark:bg-neutral-900/80 hover:bg-neutral-100 dark:hover:bg-neutral-800" : "rounded-lg",
          currentPage >= totalPages
            ? "opacity-40 cursor-not-allowed text-neutral-400"
            : "text-neutral-700 dark:text-neutral-300"
        )}
      >
        <span className="hidden sm:inline">Next</span>
        <ArrowRight className="size-4" />
      </GlassButton>
    </nav>
  );
};

export default PaginationPageDefault;
