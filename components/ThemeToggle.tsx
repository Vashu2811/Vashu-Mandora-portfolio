"use client";

import {
  AnimatedThemeToggler,
  TransitionVariant,
} from "@/components/ui/animated-theme-toggler";

export interface ThemeToggleProps {
  variant?: TransitionVariant;
  duration?: number;
  fromCenter?: boolean;
  className?: string;
}

export function ThemeToggle({
  variant = "circle",
  duration = 400,
  fromCenter = false,
  className,
}: ThemeToggleProps) {
  return (
    <AnimatedThemeToggler
      variant={variant}
      duration={duration}
      fromCenter={fromCenter}
      className={className}
    />
  );
}

export { AnimatedThemeToggler };
export type { TransitionVariant };
