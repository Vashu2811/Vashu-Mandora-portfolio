"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScrollArrowProps extends HTMLMotionProps<"div"> {
  className?: string;
  iconClassName?: string;
  size?: number;
}

export default function ScrollArrow({
  className,
  iconClassName,
  size = 40,
  ...props
}: ScrollArrowProps) {
  return (
    <motion.div
      className={cn("flex justify-center w-full", className)}
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      {...props}
    >
      <ChevronDown size={size} className={cn("text-gray-400", iconClassName)} />
    </motion.div>
  );
}

