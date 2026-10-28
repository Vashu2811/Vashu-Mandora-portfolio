"use client";
import React from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { GlassButton } from "./ui/glass-button";

interface SectionLabelProps {
  text: string;
}

const SectionLabel: React.FC<SectionLabelProps> = ({ text }) => {
  const ismobile = useIsMobile();
  return (
    <GlassButton
      size="sm"
      intensity="subtle"
      showShadow={false}
      contentClassName="gap-3 flex items-center justify-center py-4"
      className="mb-16 bg-[rgb(249, 249, 247)]"
      style={{ marginTop: ismobile ? "2.5rem" : undefined }}
    >
      <div className="status-dot"></div>
      <span className="section-label-text">{text}</span>
    </GlassButton>
  );
};

export default SectionLabel;
