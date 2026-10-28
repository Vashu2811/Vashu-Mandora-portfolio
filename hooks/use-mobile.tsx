"use client";

import { useSyncExternalStore } from "react";

const MOBILE_BREAKPOINT = 768;

let cachedIsMobile: boolean | undefined = undefined;
const listeners = new Set<() => void>();
let mql: MediaQueryList | null = null;
let mqlListener: (() => void) | null = null;

function getSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedIsMobile === undefined) {
    cachedIsMobile = window.innerWidth < MOBILE_BREAKPOINT;
  }
  return cachedIsMobile;
}

function getServerSnapshot(): boolean {
  return false;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  
  if (listeners.size === 1 && typeof window !== "undefined") {
    mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    mqlListener = () => {
      const newVal = window.innerWidth < MOBILE_BREAKPOINT;
      if (cachedIsMobile !== newVal) {
        cachedIsMobile = newVal;
        listeners.forEach((l) => l());
      }
    };
    mql.addEventListener("change", mqlListener);
    cachedIsMobile = window.innerWidth < MOBILE_BREAKPOINT;
  }

  return () => {
    listeners.delete(callback);
    if (listeners.size === 0 && mql && mqlListener) {
      mql.removeEventListener("change", mqlListener);
      mql = null;
      mqlListener = null;
    }
  };
}

export function useIsMobile(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

