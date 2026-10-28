"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function useDarkMode() {
  const { theme, resolvedTheme, systemTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return false;
  }

  return (
    resolvedTheme === "dark" ||
    theme === "dark" ||
    (theme === "system" && systemTheme === "dark")
  );
}

