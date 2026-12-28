"use client";

import React from "react";
import { cx } from "@/utils/cx";
import { GlassButton } from "@/components/ui/glass-button";

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: "sm" | "md" | "lg" | "xl";
  focusable?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
  xl: "size-14 text-lg",
};

export const Avatar: React.FC<AvatarProps> = ({
  src = "/new-photo.jpg",
  alt = "Avatar",
  size = "md",
  focusable = false,
  className,
}) => {
  const [imgError, setImgError] = React.useState(false);

  return (
    <div
      tabIndex={focusable ? 0 : -1}
      className={cx(
        "relative shrink-0 overflow-hidden rounded-full border-[1px] bg-[var(--brand-accent-light)]/30 dark:bg-[var(--brand-accent)]/20 font-semibold text-white shadow-sm transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-[var(--brand-accent)] focus-visible:outline-offset-2",
        sizeClasses[size],
        className
      )}
    >
      {src && !imgError ? (
        <GlassButton
          size="full"
          intensity="medium"
          imageSrc={src}
          imageAlt={alt}
          imageClassName="size-full object-cover object-top"
          imageProps={{
            onError: () => setImgError(true),
          }}
          className="size-full"
          buttonClassName="size-full border-none shadow-none"
          showShadow={false}
        />
      ) : (
        <div className="flex size-full items-center justify-center bg-gradient-to-tr from-[var(--brand-accent-dark)] to-[var(--brand-accent)] uppercase">
          {alt.slice(0, 2)}
        </div>
      )}
    </div>
  );
};

export default Avatar;
