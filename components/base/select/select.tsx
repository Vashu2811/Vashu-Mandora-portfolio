"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { useTheme } from "next-themes";
import { cx } from "@/utils/cx";

interface SelectItemProps {
  id: string;
  children: React.ReactNode;
}

const SelectItem: React.FC<SelectItemProps> = ({ children }) => {
  return <>{children}</>;
};

interface SelectProps<T> {
  "aria-label"?: string;
  size?: "sm" | "md" | "lg";
  selectedKey: string;
  onSelectionChange: (key: string) => void;
  items: T[];
  children: (item: T) => React.ReactElement<SelectItemProps>;
  className?: string;
}

export function Select<T extends { id: string; label: string }>({
  "aria-label": ariaLabel,
  size = "md",
  selectedKey,
  onSelectionChange,
  items,
  className,
}: SelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedItem = items.find((item) => item.id === selectedKey) || items[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { resolvedTheme, theme } = useTheme();
  const currentTheme = resolvedTheme || theme;
  const isDark = currentTheme === "dark";

  return (
    <div ref={containerRef} className={cx("relative w-full", className)}>
      <button
        type="button"
        aria-label={ariaLabel || "Select option"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        style={isDark ? { border: "0.08rem solid rgba(255, 255, 255, 0.1)" } : { border: "0.08rem solid rgba(229, 229, 229, 0.9)" } }
        className={cx(
          "flex w-full items-center justify-between gap-2 rounded-xl bg-white/80 dark:bg-neutral-900/80 px-4 py-2.5 text-sm font-medium text-neutral-800 dark:text-neutral-100 shadow-sm backdrop-blur-md transition-all duration-200 hover:border-neutral-400 dark:hover:border-neutral-600 focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)]/50",
          size === "sm" && "px-3 py-1.5 text-xs",
          size === "lg" && "px-5 py-3 text-base"
        )}
      >
        <span className="truncate">{selectedItem ? selectedItem.label : "Select..."}</span>
        <ChevronDown
          className={cx(
            "size-4 text-neutral-400 transition-transform duration-200",
            isOpen && "rotate-180 text-[#000000] dark:text-[var(--brand-accent)]"
          )}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-full min-w-[160px] overflow-hidden rounded-xl border-2 border-black/10 dark:border-white/10 bg-white/95 dark:bg-neutral-900/95 p-1.5 shadow-xl backdrop-blur-xl animate-in fade-in-50 zoom-in-95">
          <div className="flex flex-col gap-0.5" role="menu">
            {items.map((item) => {
              const isSelected = item.id === selectedKey;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelectionChange(item.id);
                    setIsOpen(false);
                  }}
                  className={cx(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors duration-150",
                    isSelected
                      ? "bg-[var(--brand-accent)]/90 dark:bg-[var(--brand-accent)]/30 text-[#000000] dark:text-[var(--brand-accent)] font-extrabold"
                      : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  )}
                >
                  <span className="truncate">{item.label}</span>
                  {isSelected && <Check className="size-4 shrink-0 text-[#000000] dark:text-[var(--brand-accent)]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

Select.Item = SelectItem;

export default Select;
