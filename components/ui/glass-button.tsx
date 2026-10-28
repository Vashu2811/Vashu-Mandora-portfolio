"use client";

import * as React from "react";
import Image, { type StaticImageData } from "next/image";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const glassButtonVariants = cva(
  "relative isolate transition-all duration-500 ease-out border overflow-hidden",
  {
    variants: {
      size: {
        default: "text-base font-medium",
        sm: "text-sm font-medium",
        md: "text-md font-medium",
        lg: "text-lg font-medium",

        icon: "h-10 w-10 flex items-center justify-center",
        "icon-xs": "h-7 w-7 flex items-center justify-center",
        "icon-sm": "h-8 w-8 flex items-center justify-center",
        "icon-lg":
          "h-14 w-14 md:h-16 md:w-16 flex items-center justify-center",
        "icon-xl":
          "h-16 w-16 md:h-20 md:w-20 flex items-center justify-center",

        "avatar-sm": "h-8 w-8 flex items-center justify-center",
        "avatar-md": "h-10 w-10 flex items-center justify-center",
        "avatar-lg": "h-12 w-12 flex items-center justify-center",
        "avatar-xl": "h-14 w-14 flex items-center justify-center",

        full: "w-full h-full flex items-center justify-center",
        none: "p-0 inline-flex items-center justify-center",
      },

      shape: {
        pill: "rounded-full",
        rounded: "rounded-2xl",
        "rounded-lg": "rounded-lg",
        square: "rounded-md",
        none: "rounded-none",
      },

      intensity: {
        subtle:
          "bg-white/12 dark:bg-white/8 backdrop-blur-md border-white/25 dark:border-white/20 hover:bg-white/20 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.5),inset_0_-1px_3px_rgba(0,0,0,0.25),0_6px_20px_rgba(0,0,0,0.15)]",

        medium:
          "bg-white/22 dark:bg-white/12 backdrop-blur-lg border-white/40 dark:border-white/30 hover:bg-white/30 shadow-[inset_0_2px_3px_rgba(255,255,255,0.7),inset_0_-2px_4px_rgba(0,0,0,0.3),0_10px_30px_rgba(0,0,0,0.22)]",

        intense:
          "bg-white/35 dark:bg-white/22 backdrop-blur-xl border-white/60 dark:border-white/45 hover:bg-white/45 shadow-[inset_0_2.5px_4px_rgba(255,255,255,0.9),inset_0_-3px_6px_rgba(0,0,0,0.35),0_14px_40px_rgba(0,0,0,0.3)]",
      },

      borderStyle: {
        default: "",
        soft: "border-black/10 dark:border-white/15",
        glass: "border-white/50 dark:border-white/25",
        strong: "border-black/20 dark:border-white/30",
        none: "border-transparent",
      },
    },

    defaultVariants: {
      size: "default",
      shape: "pill",
      intensity: "intense",
      borderStyle: "default",
    },
  }
);

const glassButtonTextVariants = cva(
  "glass-button-text relative z-20 block select-none tracking-tighter drop-shadow-sm font-semibold",
  {
    variants: {
      size: {
        default: "px-6 py-3.5",
        sm: "px-4 py-2",
        md: "px-6 py-3",
        lg: "px-8 py-4",

        icon: "flex h-10 w-10 items-center justify-center p-0",
        "icon-xs": "flex h-7 w-7 items-center justify-center p-0",
        "icon-sm": "flex h-8 w-8 items-center justify-center p-0",
        "icon-lg":
          "flex h-14 w-14 md:h-16 md:w-16 items-center justify-center p-0",
        "icon-xl":
          "flex h-16 w-16 md:h-20 md:w-20 items-center justify-center p-0",

        "avatar-sm": "flex h-8 w-8 items-center justify-center p-0",
        "avatar-md": "flex h-10 w-10 items-center justify-center p-0",
        "avatar-lg": "flex h-12 w-12 items-center justify-center p-0",
        "avatar-xl": "flex h-14 w-14 items-center justify-center p-0",

        full: "w-full h-full flex items-center justify-center p-0",
        none: "p-0",
      },
    },

    defaultVariants: {
      size: "default",
    },
  }
);

type GlassButtonBaseProps = {
  contentClassName?: string;
  buttonClassName?: string;
  shadowClassName?: string;

  showShadow?: boolean;

  shadow?: boolean | "none" | "subtle" | "medium" | "intense";

  asChild?: boolean;

  // Highlight & Shape effect toggles
  showHighlight?: boolean;
  showTopHighlight?: boolean;
  showShimmer?: boolean;
  showBottomGlow?: boolean;

  highlightShape?:
    | "default"
    | "gradient"
    | "pill"
    | "ellipse"
    | "crescent"
    | "corner"
    | "diagonal"
    | "linear"
    | "bar"
    | "none";
  highlightClassName?: string;
  shimmerClassName?: string;
  bottomGlowClassName?: string;

  texture?: "none" | "liquid" | "iridescent" | "holographic";

  textureClassName?: string;

  imageSrc?: string | StaticImageData;
  imageAlt?: string;
  imageClassName?: string;
  imageContainerClassName?: string;

  imageProps?: Partial<
    Omit<React.ComponentProps<typeof Image>, "src" | "alt">
  >;

  imagePosition?: "cover" | "left" | "right";
  imageWidth?: number;
  imageHeight?: number;
};

export interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof glassButtonVariants>,
    GlassButtonBaseProps {}

const GlassButton = React.forwardRef<
  HTMLButtonElement,
  GlassButtonProps
>(
  (
    {
      className,
      children,
      size,
      intensity = "subtle",
      shape = "pill",
      borderStyle = "default",
      texture = "none",
      contentClassName,
      buttonClassName,
      shadowClassName,
      textureClassName,
      showShadow = true,
      shadow,
      showHighlight = true,
      showTopHighlight,
      showShimmer = true,
      showBottomGlow = true,
      highlightShape = "default",
      highlightClassName,
      shimmerClassName,
      bottomGlowClassName,
      asChild = false,
      imageSrc,
      imageAlt = "",
      imageClassName,
      imageProps,
      imagePosition,
      imageWidth,
      imageHeight,
      ...props
    },
    ref
  ) => {
    const isShadowVisible =
      showShadow !== false && shadow !== false && shadow !== "none";

    const effectiveShadowIntensity =
      typeof shadow === "string" && shadow !== "none"
        ? shadow
        : intensity || "subtle";

    const isHighlightVisible =
      showHighlight !== false &&
      showTopHighlight !== false &&
      highlightShape !== "none";

    const isShimmerVisible = showShimmer !== false;
    const isBottomGlowVisible = showBottomGlow !== false;

    const innerChildren =
      asChild && React.isValidElement(children)
        ? (children.props as { children?: React.ReactNode }).children
        : children;

    const resolvedImagePosition =
      imagePosition || (innerChildren ? "left" : "cover");

    const isCoverImage = imageSrc && resolvedImagePosition === "cover";

    const textureClasses = cn(
      "absolute inset-0 pointer-events-none",

      texture === "liquid" &&
        "bg-gradient-to-br from-white/40 via-transparent to-white/20",

      texture === "iridescent" &&
        "bg-[linear-gradient(110deg,rgba(255,180,220,0.28),rgba(190,220,255,0.32),rgba(220,190,255,0.28),rgba(255,225,180,0.30),rgba(180,255,230,0.25))] bg-[length:250%_250%] animate-[gradient_6s_ease_infinite]",

      texture === "holographic" &&
        "bg-[linear-gradient(110deg,rgba(255,120,180,0.35),rgba(120,190,255,0.38),rgba(180,130,255,0.35),rgba(120,255,220,0.32),rgba(255,220,130,0.35))] bg-[length:300%_300%] animate-[gradient_5s_ease_infinite]",

      textureClassName
    );

    const renderHighlightShape = () => {
      if (!isHighlightVisible) return null;

      switch (highlightShape) {
        case "pill":
        case "ellipse":
          return (
            <div
              className={cn(
                "absolute inset-x-3 top-1 h-[35%] rounded-full bg-gradient-to-b from-white/60 via-white/20 to-transparent pointer-events-none z-10 blur-[0.5px]",
                highlightClassName
              )}
            />
          );
        case "crescent":
          return (
            <div
              className={cn(
                "absolute -top-3 inset-x-1 h-8 rounded-[100%] bg-gradient-to-b from-white/55 via-white/10 to-transparent pointer-events-none z-10",
                highlightClassName
              )}
            />
          );
        case "corner":
        case "diagonal":
          return (
            <div
              className={cn(
                "absolute -top-6 -left-6 w-20 h-20 rounded-full bg-gradient-to-br from-white/60 via-white/15 to-transparent blur-[1px] pointer-events-none z-10",
                highlightClassName
              )}
            />
          );
        case "linear":
        case "bar":
          return (
            <div
              className={cn(
                "absolute inset-x-2 top-1 h-[2px] rounded-full bg-gradient-to-r from-transparent via-white/70 to-transparent pointer-events-none z-10",
                highlightClassName
              )}
            />
          );
        case "default":
        case "gradient":
        default:
          return (
            <div
              className={cn(
                "absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/50 via-white/15 to-transparent pointer-events-none z-10",
                highlightClassName
              )}
            />
          );
      }
    };

    const content = (
      <>
        {texture !== "none" && (
          <div className={cn(textureClasses, "z-0")}>
            <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]" />

            <div
              className="absolute inset-0 opacity-[0.12] mix-blend-overlay"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.35'/%3E%3C/svg%3E\")",
              }}
            />
          </div>
        )}

        {isCoverImage && (
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill={!imageWidth && !imageHeight}
              width={imageWidth}
              height={imageHeight}
              className={cn(
                "size-full object-cover object-center",
                imageClassName
              )}
              {...imageProps}
            />
          </div>
        )}

        {renderHighlightShape()}

        {isShimmerVisible && (
          <div
            className={cn(
              "absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none z-10 opacity-80",
              shimmerClassName
            )}
          />
        )}

        {isBottomGlowVisible && (
          <div
            className={cn(
              "absolute -bottom-1 inset-x-3 h-3 bg-gradient-to-t from-white/30 via-white/10 to-transparent blur-[1px] pointer-events-none z-10 opacity-70 group-hover:opacity-100 transition-opacity duration-300",
              bottomGlowClassName
            )}
          />
        )}

        {(innerChildren || (!isCoverImage && imageSrc)) && (
          <span
            className={cn(
              glassButtonTextVariants({ size }),
              imageSrc && !isCoverImage && "flex items-center gap-2",
              contentClassName
            )}
          >
            {imageSrc && resolvedImagePosition === "left" && (
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={imageWidth || 20}
                height={imageHeight || 20}
                className={cn(
                  "size-5 rounded-full object-cover",
                  imageClassName
                )}
                {...imageProps}
              />
            )}

            {innerChildren}

            {imageSrc && resolvedImagePosition === "right" && (
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={imageWidth || 20}
                height={imageHeight || 20}
                className={cn(
                  "size-5 rounded-full object-cover",
                  imageClassName
                )}
                {...imageProps}
              />
            )}
          </span>
        )}
      </>
    );

    const glassClassName = cn(
      "glass-button",
      glassButtonVariants({
        size,
        intensity,
        shape,
        borderStyle,
      }),
      asChild && "w-full h-full",
      buttonClassName
    );

    return (
      <div
        className={cn(
          "glass-button-wrap relative inline-flex items-center justify-center group",
          shape === "pill" && "rounded-full",
          shape === "rounded" && "rounded-2xl",
          shape === "rounded-lg" && "rounded-lg",
          shape === "square" && "rounded-md",
          size === "full" && "w-full h-full",
          className
        )}
      >
        {asChild ? (
          React.isValidElement(children) ? (
            React.cloneElement(
              children as React.ReactElement<{
                className?: string;
                children?: React.ReactNode;
              }>,
              {
                className: cn(
                  glassClassName,
                  (children.props as { className?: string }).className
                ),
                children: content,
              }
            )
          ) : null
        ) : (
          <button
            ref={ref}
            className={glassClassName}
            {...props}
          >
            {content}
          </button>
        )}

        {isShadowVisible && (
          <div
            className={cn(
              "absolute -inset-1 pointer-events-none -z-10 blur-md transition-all duration-500",
              shape === "pill" && "rounded-full",
              shape === "rounded" && "rounded-2xl",
              shape === "rounded-lg" && "rounded-lg",
              shape === "square" && "rounded-md",

              "bg-gradient-to-r from-neutral-400/20 via-neutral-600/30 to-white/20",
              "dark:from-white/10 dark:via-white/5 dark:to-transparent",



              effectiveShadowIntensity === "subtle" &&
                "opacity-30 group-hover:opacity-60",

              effectiveShadowIntensity === "medium" &&
                "opacity-50 group-hover:opacity-80",

              effectiveShadowIntensity === "intense" &&
                "opacity-75 group-hover:opacity-100",

              shadowClassName
            )}
          />
        )}
      </div>
    );
  }
);

GlassButton.displayName = "GlassButton";

export { GlassButton, glassButtonVariants };