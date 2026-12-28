import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, Clock, FolderPen, Tag as TagIcon } from "lucide-react";
import { Avatar } from "@/components/base/avatar/avatar";
import { Simple01Vertical } from "@/components/marketing/blog/base-components/blog-cards";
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
      images: [{ url: article.thumbnailUrl }],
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
            <span
              key={tag.name}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--brand-accent)]/30 bg-[var(--brand-accent)]/10 px-3 py-1 text-xs font-bold text-neutral-600 dark:text-[var(--brand-accent)]"
            >
              <TagIcon className="size-3" />
              {tag.name}
            </span>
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
              <Calendar className="size-4 text-neutral-600 dark:text-[var(--brand-accent)]" />
              <span>{article.publishedAt}</span>
            </div>
            {article.readTime && (
              <div className="flex items-center gap-1.5">
                <Clock className="size-4 text-neutral-600 dark:text-[var(--brand-accent)]" />
                <span>{article.readTime}</span>
              </div>
            )}
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-black/10 dark:border-white/10 shadow-2xl">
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
        <div className="mt-12 text-foreground font-sans leading-relaxed text-base md:text-lg">
          {article.content ? (
            <div
              className="space-y-6"
              dangerouslySetInnerHTML={{
                __html: article.content
                  .replace(/### (.*)/g, '<h3 class="text-2xl font-bold font-outfit text-foreground mt-8 mb-3">$1</h3>')
                  .replace(/## (.*)/g, '<h2 class="text-3xl font-extrabold font-outfit text-foreground mt-10 mb-4">$1</h2>')
                  .replace(/# (.*)/g, '<h2 class="text-3xl font-extrabold font-outfit text-foreground mt-10 mb-4">$1</h2>')
                  .replace(/```(?:typescript|tsx|python|javascript|bash|json|sql|css)?([\s\S]*?)```/g, '<pre class="bg-neutral-950 text-[var(--brand-accent)] p-5 rounded-2xl overflow-x-auto my-6 text-sm font-mono border border-white/10 shadow-xl leading-relaxed whitespace-pre">$1</pre>')
                  .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded-md bg-neutral-200 dark:bg-neutral-800 text-xs font-mono font-semibold text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] border border-neutral-300 dark:border-neutral-700">$1</code>')
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-foreground">$1</strong>')
                  .replace(/- (.*)/g, '<li class="ml-6 list-disc text-neutral-700 dark:text-neutral-300 my-1.5 leading-relaxed">$1</li>')
                  .replace(/\n\n/g, '</p><p class="mt-4">'),
              }}
            />
          ) : (
            <p>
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
              <FolderPen className="size-5 text-dark/50 dark:text-[var(--brand-accent)]"/>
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
