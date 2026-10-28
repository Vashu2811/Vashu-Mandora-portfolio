"use client";

import React from "react";
import { motion, Transition, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

export type SpinningTextProps = {
  children: string;
  style?: React.CSSProperties;
  className?: string;
  duration?: number;
  radius?: number;
  fontSize?: number;
  reverse?: boolean;
  variants?: {
    container?: Variants;
    item?: Variants;
  };
  transition?: Transition;
};

const BASE_TRANSITION: Transition = {
  repeat: Infinity,
  ease: "linear",
  duration: 10,
};

const BASE_ITEM_VARIANTS: Variants = {
  hidden: {
    opacity: 1,
  },
  visible: {
    opacity: 1,
  },
};

export function SpinningText({
  children,
  style,
  className,
  duration = 10,
  radius = 5,
  fontSize = 1,
  reverse = false,
  variants,
  transition,
}: SpinningTextProps) {
  const letters = children.split("");
  const totalLetters = letters.length;

  const finalTransition: Transition = {
    ...BASE_TRANSITION,
    ...transition,
    duration: transition?.duration ?? duration,
  };

  const containerVariants: Variants = {
    visible: { rotate: reverse ? -360 : 360 },
    ...variants?.container,
  };

  const itemVariants: Variants = {
    ...BASE_ITEM_VARIANTS,
    ...variants?.item,
  };

  return (
    <motion.div
      className={cn("relative flex items-center justify-center", className)}
      style={{
        ...style,
        width: `${radius * 2}rem`,
        height: `${radius * 2}rem`,
      }}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      transition={finalTransition}
    >
      {letters.map((letter, index) => {
        const rotation = (360 / totalLetters) * index;

        return (
          <motion.span
            key={index}
            variants={itemVariants}
            aria-hidden="true"
            className="absolute inline-block left-1/2 top-1/2"
            style={{
              fontSize: `${fontSize}rem`,
              transform: `translate(-50%, -50%) rotate(${rotation}deg) translateY(-${radius}rem)`,
              transformOrigin: "center center",
            }}
          >
            {letter}
          </motion.span>
        );
      })}
      <span className="sr-only">{children}</span>
    </motion.div>
  );
}

export default SpinningText;
