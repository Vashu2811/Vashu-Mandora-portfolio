"use client";

import { useSyncExternalStore } from "react";

type Breakpoint = "sm" | "md" | "lg" | "xl" | "2xl";

const breakpoints: Record<Breakpoint, number> = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
};

export function useBreakpoint(breakpoint: Breakpoint): boolean {
  const minWidth = breakpoints[breakpoint];

  return useSyncExternalStore(
    (callback) => {
      if (typeof window === "undefined") return () => {};
      const query = window.matchMedia(`(min-width: ${minWidth}px)`);
      query.addEventListener("change", callback);
      return () => query.removeEventListener("change", callback);
    },
    () => {
      if (typeof window === "undefined") return false;
      return window.matchMedia(`(min-width: ${minWidth}px)`).matches;
    },
    () => false
  );
}

export default useBreakpoint;

