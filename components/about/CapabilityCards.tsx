"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { AudioLines, BrainCircuit, MonitorSmartphone, Server, type LucideIcon } from "lucide-react";

/** A keyword inside a description. */
const K = ({ children }: { children: ReactNode }) => <strong>{children}</strong>;

const CAPABILITIES: {
  icon: LucideIcon;
  title: string;
  text: ReactNode;
  tags: string[];
}[] = [
  {
    icon: MonitorSmartphone,
    title: "Next-Generation Web Experiences",
    text: (
      <>
        Building modern, responsive and interactive web applications with <K>React</K>,{" "}
        <K>Next.js</K> and <K>TypeScript</K>. Focused on <K>performance</K>,{" "}
        <K>accessibility</K>, animation and the experience of using them.
      </>
    ),
    tags: ["React.js", "Next.js", "TypeScript", "UI/UX", "GSAP", "Responsive Design"],
  },
  {
    icon: BrainCircuit,
    title: "AI, LLM & RAG Engineering",
    text: (
      <>
        Developing AI-powered applications with <K>LLM integrations</K>, the <K>Claude API</K>,{" "}
        <K>RAG pipelines</K>, <K>vector databases</K> and <K>AI agents</K>, so that products
        answer with the right context.
      </>
    ),
    tags: ["Claude API", "LLMs", "RAG", "AI Agents", "Vector Databases", "Prompt Engineering"],
  },
  {
    icon: AudioLines,
    title: "Voice AI & Automation",
    text: (
      <>
        Building <K>conversational AI</K>, <K>voice assistants</K>, automated workflows and{" "}
        <K>third-party integrations</K> that improve how a business communicates and runs.
      </>
    ),
    tags: ["Voice AI", "ElevenLabs", "Sarvam AI", "WhatsApp API", "Chatbots", "Automation"],
  },
  {
    icon: Server,
    title: "Backend, APIs & Cloud Infrastructure",
    text: (
      <>
        Developing scalable backend systems, secure <K>REST APIs</K>, database-driven
        applications, <K>payment integrations</K> and <K>cloud deployments</K>.
      </>
    ),
    tags: ["Node.js", "Python", "FastAPI", "PostgreSQL", "MongoDB", "AWS", "API Integrations"],
  },
];

/** Moves the card's glow to wherever the pointer is over it. */
function followPointer(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--glow-x", `${event.clientX - box.left}px`);
  card.style.setProperty("--glow-y", `${event.clientY - box.top}px`);
}

/**
 * Core Principles & Methodology: the four areas I work in.
 *
 * Cards below the fold rise in as they are scrolled to. The ones already on
 * screen when the page opens are never hidden, so nothing flashes.
 */
export default function CapabilityCards() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".cap-card"));
    const waiting = cards.filter(
      (card) => card.getBoundingClientRect().top > window.innerHeight * 0.92
    );
    waiting.forEach((card) => card.classList.add("is-waiting"));
    const timers: number[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const card = entry.target as HTMLElement;
          observer.unobserve(card);
          // Neighbours in a row follow one another.
          card.style.transitionDelay = `${(cards.indexOf(card) % 2) * 90}ms`;
          card.classList.remove("is-waiting");
          timers.push(window.setTimeout(() => (card.style.transitionDelay = ""), 900));
        }
      },
      { threshold: 0.12 }
    );
    waiting.forEach((card) => observer.observe(card));

    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      cards.forEach((card) => {
        card.classList.remove("is-waiting");
        card.style.transitionDelay = "";
      });
    };
  }, []);

  return (
    <section className="cap-section" aria-labelledby="cap-title">
      <div className="cap-head">
        <h2 id="cap-title" className="about-section-title font-outfit">
          Core Principles &amp; Methodology
        </h2>
        <p className="about-section-text">
          The four areas I work in, and the tools I reach for in each.
        </p>
      </div>

      <div ref={gridRef} className="cap-grid">
        {CAPABILITIES.map(({ icon: Icon, title, text, tags }, index) => (
          <article key={title} className="cap-card" onPointerMove={followPointer}>
            <div className="cap-card-top">
              <span className="cap-card-icon">
                <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <span className="cap-card-index font-outfit" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="cap-card-title font-outfit">{title}</h3>
            <p className="cap-card-text">{text}</p>
            <ul className="cap-card-tags" aria-label={`${title}: tools`}>
              {tags.map((tag) => (
                <li key={tag} className="cap-tag font-outfit">
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
