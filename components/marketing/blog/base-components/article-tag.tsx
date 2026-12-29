import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

interface ArticleTagProps {
  children: ReactNode;
  className?: string;
}

/** Topic pill shared by the blog cards and the article page. */
export function ArticleTag({ children, className }: ArticleTagProps) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-xs font-semibold",
        "border-[rgba(var(--brand-accent-rgb),0.5)] bg-[rgba(var(--brand-accent-rgb),0.16)] text-[var(--brand-accent-ink)]",
        "dark:border-[rgba(var(--brand-accent-rgb),0.22)] dark:bg-[rgba(var(--brand-accent-rgb),0.1)]",
        className
      )}
    >
      {children}
    </span>
  );
}

export default ArticleTag;
