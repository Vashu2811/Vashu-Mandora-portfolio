"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Calendar } from "lucide-react";
import { Avatar } from "@/components/base/avatar/avatar";
import { cx } from "@/utils/cx";
import type { Article } from "@/lib/blog-data";
import { GlassButton } from "@/components/ui/glass-button";
import { ArticleTag } from "@/components/marketing/blog/base-components/article-tag";
import { useIsMobile } from "@/hooks/use-mobile";

export type { Article };

interface Simple01VerticalProps {
  article: Article;
  className?: string;
}

export const Simple01Vertical: React.FC<Simple01VerticalProps> = ({
  article,
  className,
}) => {
  const ismobile = useIsMobile();
  return (
    <article
      className={cx(
        "group relative flex flex-col overflow-hidden rounded-3xl border border-neutral-200/80 dark:border-white/10 bg-white dark:bg-[#131516] p-6 shadow-sm dark:shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-[rgba(var(--brand-accent-rgb),0.85)] dark:hover:border-[rgba(var(--brand-accent-rgb),0.45)] hover:shadow-[0_24px_48px_-18px_rgba(var(--brand-accent-rgb),0.45)] dark:hover:shadow-[0_24px_48px_-18px_rgba(var(--brand-accent-rgb),0.2)] h-full justify-between",
        className
      )}
    >
      <Link href={article.href} className="flex flex-col h-full justify-between">
        <div>
          {/* Framed Image Container */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#181a1b] mb-5 border border-black/5 dark:border-white/5">
            <Image
              src={article.thumbnailUrl}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            
            <GlassButton
            size={ismobile ? "icon" : "sm"}
            intensity="subtle"
            aria-label={`Read ${article.title}`}
            className="absolute right-3.5 top-3.5 rounded-full text-[var(--brand-accent-light)]"
            contentClassName="flex items-center gap-2.5 p-3 scale-1"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d="M2.27683 7.93412C-0.359205 10.5702 -0.359205 14.844 2.27683 17.4801C3.49894 18.7022 5.07487 19.3581 6.67442 19.4467C7.088 19.4696 7.44184 19.1529 7.46475 18.7393C7.48766 18.3258 7.17096 17.9719 6.75738 17.949C5.51211 17.88 4.28862 17.3705 3.33749 16.4194C1.28724 14.3691 1.28724 11.045 3.33749 8.99478L6.16592 6.16635C8.21617 4.1161 11.5403 4.1161 13.5905 6.16635C15.6408 8.2166 15.6408 11.5407 13.5905 13.591L12.1763 15.0052C11.8834 15.2981 11.8834 15.773 12.1763 16.0658C12.4692 16.3587 12.9441 16.3587 13.237 16.0658L14.6512 14.6516C17.2872 12.0156 17.2872 7.74173 14.6512 5.10569C12.0152 2.46965 7.7413 2.46965 5.10526 5.10569L2.27683 7.93412Z" fill="currentColor" />
              <path opacity="0.5" d="M10.4088 17.8336C8.35853 15.7834 8.35853 12.4593 10.4088 10.409L11.823 8.99481C12.1159 8.70191 12.1159 8.22704 11.823 7.93415C11.5301 7.64125 11.0552 7.64125 10.7623 7.93415L9.34812 9.34836C6.71208 11.9844 6.71208 16.2583 9.34812 18.8943C11.9842 21.5303 16.258 21.5303 18.8941 18.8943L21.7225 16.0659C24.3585 13.4298 24.3585 9.15597 21.7225 6.51993C20.5004 5.29783 18.9245 4.6419 17.3249 4.55329C16.9113 4.53038 16.5575 4.84708 16.5346 5.26066C16.5117 5.67424 16.8284 6.02809 17.2419 6.051C18.4872 6.11998 19.7107 6.62946 20.6618 7.58059C22.7121 9.63085 22.7121 12.955 20.6618 15.0052L17.8334 17.8336C15.7832 19.8839 12.459 19.8839 10.4088 17.8336Z" fill="currentColor" />
            </svg>
          </GlassButton>

            {article.readTime && (
              <GlassButton size="sm" className="absolute bottom-3 left-3 flex items-center gap-1.5  text-xs font-medium text-white backdrop-blur-md" contentClassName="justify-center flex gap-2 item-center">
                <Clock className="size-4 text-[var(--brand-accent)]" />
                <span>{article.readTime}</span>
              </GlassButton>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {article.tags.map((tag) => (
              <ArticleTag key={tag.name}>{tag.name}</ArticleTag>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-xl font-extrabold tracking-tight font-outfit text-neutral-900 dark:text-neutral-50 transition-colors duration-200 group-hover:text-[var(--brand-accent-ink)] line-clamp-2 leading-snug mb-2.5">
            {article.title}
          </h3>

          {/* Summary */}
          <p className="line-clamp-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans mb-6">
            {article.summary}
          </p>
        </div>

        {/* Footer Metadata */}
        <div className="flex items-center justify-between border-t border-neutral-100 dark:border-white/10 pt-4 text-xs font-medium text-neutral-500 dark:text-neutral-400 mt-auto">
          <div className="flex items-center gap-2.5">
            <Avatar
              size="sm"
              src={article.author.avatarUrl}
              alt={article.author.name}
            />
            <span className="font-semibold text-neutral-800 dark:text-neutral-200">
              {article.author.name}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="size-3.5 text-[var(--brand-accent-ink)]" />
            <span>{article.publishedAt}</span>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default Simple01Vertical;
