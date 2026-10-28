"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface LayoutTextFlipProps {
  text?: string;
  words: string[];
  duration?: number;
  className?: string;
}

export function LayoutTextFlip({
  text,
  words,
  duration = 2000,
  className,
}: LayoutTextFlipProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    if (!words || words.length === 0) return;
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, duration);
    return () => clearInterval(interval);
  }, [words, duration]);

  return (
    <span className="inline-flex items-baseline gap-1">
      {text && <span>{text}</span>}
      <motion.span
        layout
        className="inline-block overflow-hidden relative"
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={words[currentWordIndex]}
            initial={{ y: 24, opacity: 0, filter: "blur(4px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: -24, opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className={cn("inline-block", className)}
          >
            {words[currentWordIndex]}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </span>
  );
}
