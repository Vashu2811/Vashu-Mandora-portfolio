import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, Clock, FolderPen, Tag as TagIcon } from "lucide-react";
import { Avatar } from "@/components/base/avatar/avatar";
import { Simple01Vertical } from "@/components/marketing/blog/base-components/blog-cards";
import { ArticleTag } from "@/components/marketing/blog/base-components/article-tag";
import { ArticleContent } from "@/components/marketing/blog/article-content";
import { articles, featuredArticle, Article } from "@/lib/blog-data";

const allArticles: Article[] = [featuredArticle, ...articles];

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const article = allArticles.find((a) => a.id === resolvedParams.id);
  if (!article) return { title: "Article Not Found | Vashu Mandora" };

  return {
    title: `${article.title} | Vashu Mandora Blog`,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      images: [
        {
          url: `/assets/blog/og/${article.id}.jpg`,
          width: 1200,
          height: 675,
          alt: article.title,
        },
      ],
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const resolvedParams = await params;
  const article = allArticles.find((a) => a.id === resolvedParams.id);

  if (!article) {
    notFound();
  }

  // Related articles
  const relatedArticles = articles
    .filter((a) => a.id !== article.id)
    .slice(0, 2);

  return (
    <article className="min-h-screen bg-background text-foreground pt-28 md:pt-36 pb-20 transition-colors duration-300 font-sans">
      <div className="mx-auto max-w-4xl px-4 md:px-8">

        {/* Article Title in Font Outfit */}
        <h1 className="text-3xl font-extrabold tracking-tight font-outfit text-foreground md:text-5xl lg:text-6xl leading-[1.1] mt-7">
          {article.title}
        </h1>

        {/* Subtitle / Summary */}
        <p className="mt-4 text-lg md:text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans">
          {article.summary}
        </p>

        {/* Tags Bar */}
        <div className="flex flex-wrap items-center gap-2 mt-8">
          {article.tags.map((tag) => (
            <ArticleTag key={tag.name} className="py-1">
              <TagIcon className="size-3" />
              {tag.name}
            </ArticleTag>
          ))}
        </div>

        {/* Author Metadata Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-black/10 dark:border-white/10 py-4 text-sm font-sans">
          <div className="flex items-center gap-3">
            <Avatar size="md" src={article.author.avatarUrl} alt={article.author.name} />
            <div>
              <p className="font-bold text-foreground">
                {article.author.name}
              </p>
              <p className="text-xs text-neutral-500">Full Stack Engineer & Author</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs font-medium text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center gap-1.5">
              <Calendar className="size-4 text-[var(--brand-accent-ink)]" />
              <span>{article.publishedAt}</span>
            </div>
            {article.readTime && (
              <div className="flex items-center gap-1.5">
                <Clock className="size-4 text-[var(--brand-accent-ink)]" />
                <span>{article.readTime}</span>
              </div>
            )}
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-black/10 dark:border-white/10 bg-[#181a1b] shadow-2xl">
          <Image
            src={article.thumbnailUrl}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1000px"
            className="size-full object-cover"
          />
        </div>

        {/* Article Main Content */}
        <div className="mt-10 font-sans">
          {article.content ? (
            <ArticleContent content={article.content} />
          ) : (
            <p className="text-base leading-relaxed text-neutral-700 dark:text-neutral-300 md:text-lg">
              Full article contents for {article.title} detailing modern engineering best practices, performance guidelines, and technical considerations.
            </p>
          )}
        </div>

        {/* Author Bio Box */}
        <div className="mt-16 rounded-3xl border border-black/10 dark:border-white/10 bg-neutral-100/60 dark:bg-neutral-900/60 p-6 md:p-8 backdrop-blur-md flex flex-col md:flex-row items-center gap-6">
          <Avatar size="xl" src={article.author.avatarUrl} alt={article.author.name} />
          <div className="flex-1 text-center md:text-left font-sans">
            <h4 className="text-lg font-bold font-outfit text-foreground">
              Written by {article.author.name}
            </h4>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Full Stack Engineer specializing in Next.js, AI system integrations, high-performance web applications, and UI/UX animation systems.
            </p>
          </div>
        </div>

        {/* Related Articles Footer Section */}
        {relatedArticles.length > 0 && (
          <section className="mt-20 border-t border-black/10 dark:border-white/10 pt-12">
            <h3 className="text-2xl font-extrabold font-outfit text-foreground mb-8 flex items-center gap-2">
              <FolderPen className="size-5 text-[var(--brand-accent-ink)]" />
              <span>More articles you might like</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((relArt) => (
                <Simple01Vertical key={relArt.id} article={relArt} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
