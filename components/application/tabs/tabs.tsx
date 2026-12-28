"use client";

import React, { createContext, useContext } from "react";
import { cx } from "@/utils/cx";

interface TabItem {
  id: string;
  label: string;
}

interface TabsContextType {
  activeTab?: string;
  onTabChange?: (id: string) => void;
}

const TabsContext = createContext<TabsContextType>({});

interface TabsProps {
  children: React.ReactNode;
  activeTab?: string;
  onTabChange?: (id: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  children,
  activeTab,
  onTabChange,
  className,
}) => {
  return (
    <TabsContext.Provider value={{ activeTab, onTabChange }}>
      <div className={cx("w-full", className)}>{children}</div>
    </TabsContext.Provider>
  );
};

interface TabListProps {
  type?: "underline" | "pill";
  size?: "sm" | "md" | "lg";
  items: TabItem[];
  className?: string;
  activeId?: string;
  onSelect?: (id: string) => void;
}

export const TabList: React.FC<TabListProps> = ({
  type = "underline",
  items,
  className,
  activeId: propActiveId,
  onSelect: propOnSelect,
}) => {
  const context = useContext(TabsContext);
  const currentActive = propActiveId ?? context.activeTab ?? items[0]?.id;

  const handleSelect = (id: string) => {
    if (propOnSelect) propOnSelect(id);
    if (context.onTabChange) context.onTabChange(id);
  };

  return (
    <div
      className={cx(
        "no-scrollbar flex w-full gap-2 border-b border-neutral-200 dark:border-white/10 overflow-x-auto pb-1 scrollbar-none",
        className
      )}
    >
      {items.map((tab) => {
        const isActive = tab.id === currentActive;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleSelect(tab.id)}
            className={cx(
              "relative whitespace-nowrap px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none rounded-lg",
              isActive
                ? "text-neutral-900 font-extrabold dark:text-[var(--brand-accent)]"
                : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200"
            )}
          >
            {tab.label}
            {isActive && type === "underline" && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-neutral-900 dark:bg-[var(--brand-accent)] dark:shadow-[0_0_12px_rgba(var(--brand-accent-rgb),0.6)]" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
