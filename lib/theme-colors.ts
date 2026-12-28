/**
 * Single Source of Truth for the Portfolio Brand Accent Color.
 * Update BRAND_ACCENT (and its light/dark stops) here to update all
 * React, Framer Motion, DiaTextReveal, and WebGL Strands animations automatically.
 * Keep in sync with --brand-accent in app/globals.css.
 */
export const BRAND_ACCENT = "#EFBE8A";
export const BRAND_ACCENT_LIGHT = "#F7D7B2";
export const BRAND_ACCENT_DARK = "#C89258";
export const BRAND_ACCENT_RGB = "239, 190, 138";

/** Multi-stop gradient derived strictly from BRAND_ACCENT (#EFBE8A) */
export const BRAND_ACCENT_GRADIENT: string[] = [
  BRAND_ACCENT,
  BRAND_ACCENT_LIGHT,
  BRAND_ACCENT_DARK,
  BRAND_ACCENT,
];

/** 3-stop gradient for WebGL Strands button & wave animations */
export const BRAND_STRANDS_COLORS: string[] = [
  BRAND_ACCENT,
  BRAND_ACCENT_LIGHT,
  BRAND_ACCENT_DARK,
];
