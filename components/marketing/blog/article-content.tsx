import { Fragment, type ReactNode } from "react";

/**
 * Renders the markdown subset used by the articles in `lib/blog-data.ts`:
 * `##`/`###` headings, paragraphs, `-` and `1.` lists, fenced code blocks,
 * and inline `code`, **bold** and *italic*.
 *
 * Everything is emitted as React nodes, so code samples containing `<`, `#`
 * or `-` show up verbatim instead of being parsed as markup.
 */

type Block =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "code"; language: string; code: string };

function parseBlocks(source: string): Block[] {
  const blocks: Block[] = [];
  const lines = source.replace(/\r\n/g, "\n").split("\n");

  let paragraph: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ type: "paragraph", text: paragraph.join(" ") });
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list) {
      blocks.push({ type: "list", ...list });
      list = null;
    }
  };
  const flush = () => {
    flushParagraph();
    flushList();
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    const fence = trimmed.match(/^```([\w-]*)$/);
    if (fence) {
      flush();
      const code: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== "```") {
        code.push(lines[i]);
        i++;
      }
      blocks.push({ type: "code", language: fence[1], code: code.join("\n") });
      continue;
    }

    if (!trimmed) {
      flush();
      continue;
    }

    const heading = trimmed.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      flush();
      blocks.push({
        type: "heading",
        level: heading[1].length === 3 ? 3 : 2,
        text: heading[2],
      });
      continue;
    }

    const bullet = trimmed.match(/^-\s+(.*)$/);
    const numbered = trimmed.match(/^\d+\.\s+(.*)$/);
    if (bullet || numbered) {
      flushParagraph();
      const ordered = Boolean(numbered);
      if (list && list.ordered !== ordered) flushList();
      if (!list) list = { ordered, items: [] };
      list.items.push((bullet ?? numbered)![1]);
      continue;
    }

    flushList();
    paragraph.push(trimmed);
  }

  flush();
  return blocks;
}

const inlineCodeClass =
  "rounded-md border border-[rgba(var(--brand-accent-rgb),0.45)] bg-[rgba(var(--brand-accent-rgb),0.14)] px-1.5 py-0.5 font-mono text-[0.85em] font-semibold text-[var(--brand-accent-ink)] dark:border-[rgba(var(--brand-accent-rgb),0.22)] dark:bg-[rgba(var(--brand-accent-rgb),0.1)]";

// One pass, in priority order: inline code, bold (which may wrap code), italic.
const INLINE_TOKEN = /(`[^`]+`|\*\*(?:`[^`]+`|[^*])+\*\*|\*[^*\s][^*]*\*)/g;

function renderInline(text: string): ReactNode[] {
  return text.split(INLINE_TOKEN).map((part, index) => {
    if (part.length > 2 && part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={index} className={inlineCodeClass}>
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.length > 4 && part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-foreground">
          {renderInline(part.slice(2, -2))}
        </strong>
      );
    }
    if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export function ArticleContent({ content }: { content: string }) {
  const blocks = parseBlocks(content);

  return (
    <div className="text-base leading-relaxed text-neutral-700 dark:text-neutral-300 md:text-lg">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return block.level === 2 ? (
              <h2
                key={index}
                className="mb-4 mt-12 font-outfit text-2xl font-extrabold tracking-tight text-foreground md:text-3xl"
              >
                {renderInline(block.text)}
              </h2>
            ) : (
              <h3
                key={index}
                className="mb-3 mt-8 font-outfit text-xl font-bold tracking-tight text-foreground md:text-2xl"
              >
                {renderInline(block.text)}
              </h3>
            );

          case "list": {
            const ListTag = block.ordered ? "ol" : "ul";
            return (
              <ListTag
                key={index}
                className={
                  block.ordered
                    ? "my-5 list-decimal space-y-2.5 pl-6 marker:font-semibold marker:text-[var(--brand-accent-ink)]"
                    : "my-5 list-disc space-y-2.5 pl-6 marker:text-[var(--brand-accent-dark)]"
                }
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="pl-1.5">
                    {renderInline(item)}
                  </li>
                ))}
              </ListTag>
            );
          }

          case "code":
            return (
              <figure
                key={index}
                className="my-7 overflow-hidden rounded-2xl border border-black/10 bg-[#111314] shadow-xl dark:border-white/10"
              >
                {block.language && (
                  <figcaption className="flex items-center gap-2 border-b border-white/10 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-accent)]">
                    <span className="size-1.5 rounded-full bg-[var(--brand-accent)]" />
                    {block.language}
                  </figcaption>
                )}
                <pre className="overflow-x-auto whitespace-pre p-5 font-mono text-sm leading-relaxed text-neutral-200">
                  <code>{block.code}</code>
                </pre>
              </figure>
            );

          default:
            return (
              <p key={index} className="my-5">
                {renderInline(block.text)}
              </p>
            );
        }
      })}
    </div>
  );
}

export default ArticleContent;
