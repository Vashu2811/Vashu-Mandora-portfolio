"use client";

import { Fragment, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useIsMobile } from "@/hooks/use-mobile";
import { SocialPreviewDock, SocialProfile } from "@/components/ui/social-preview-dock";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Footer: "Build today, shape tomorrow."
 *
 * The tagline is split in two. "BUILD TODAY," is the present: solid, and it
 * arrives first. "SHAPE TOMORROW." is the future: it arrives as a faint ghost
 * and fills with the accent colour as you scroll, while the two lines slide
 * together into one composition.
 *
 * Desktop / tablet: one scrubbed GSAP timeline. With a mouse, letters lean a
 * few pixels towards the cursor.
 * Mobile: a single light reveal the first time the tagline enters the viewport.
 * Reduced motion: no animation at all; the CSS defaults are the final state.
 *
 * Nothing here re-renders on scroll or on pointer movement: everything is
 * written straight to the DOM.
 */

const TAGLINE = [
  { id: "present", words: ["BUILD", "TODAY,"] },
  { id: "future", words: ["SHAPE", "TOMORROW."] },
] as const;

/** Share of the content width the longest line takes at tablet size and up. */
const DESKTOP_FIT = 0.88;
/** How far a letter can reach for the cursor, in multiples of the font size. */
const MAGNET_RADIUS = 1.7;
const MAGNET_PULL = 0.22;

const EMAIL = "mandoravashu57@gmail.com";

const vashuProfile: SocialProfile = {
  username: "Vashu2811",
  xHandle: "Vashu2811",
  name: "Vashu Mandora",
  avatar: "/new-photo.jpg",
  bio: "Full-Stack Developer building responsive web applications, backend systems, and AI-powered solutions.",
  headline: "Full-Stack Developer",
  location: "Rajkot, India",
  contributions: 342,
  cover: "/assets/SocialIcon/social-cover.jpg",
  linkedinCover: "/assets/SocialIcon/social-cover.jpg",
  xCover: "/assets/SocialIcon/social-cover.jpg",
  links: {
    github: "https://github.com/Vashu2811",
    linkedin: "https://www.linkedin.com/in/vashu-mandora-656248312",
  },
};

const mobileSocials = [
  {
    name: "LinkedIn",
    src: "/assets/SocialIcon/linkedIn.png",
    url: "https://www.linkedin.com/in/vashu-mandora-656248312",
  },
  {
    name: "GitHub",
    src: "/assets/SocialIcon/GitHub.png",
    url: "https://github.com/Vashu2811",
  },
];

/** Offset of `el` inside `ancestor`, ignoring transforms. */
function offsetWithin(el: HTMLElement, ancestor: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

export default function Footer() {
  const ismobile = useIsMobile();
  const rootRef = useRef<HTMLElement>(null);
  const taglineRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const tagline = taglineRef.current;
      if (!root || !tagline) return;

      const q = (selector: string, scope: Element = root) =>
        Array.from(scope.querySelectorAll<HTMLElement>(selector));

      const lines = q("[data-line]", tagline);
      const [present, future] = lines;
      const inks = q("[data-ink]", tagline);
      if (!present || !future) return;

      let alive = true;
      let fontSize = 0;
      let centers: { x: number; y: number }[] = [];
      let trigger: ScrollTrigger | undefined;

      /* ---------- Layout: kerning, fit to width, letter positions ---------- */

      // Letters are separate boxes so they can move on their own, which drops
      // the font's kerning. Measure each pair and put it back.
      const applyKerning = () => {
        const ctx = document.createElement("canvas").getContext("2d");
        if (!ctx) return;
        const style = getComputedStyle(tagline);
        ctx.font = `${style.fontWeight} 200px ${style.fontFamily}`;
        if (!ctx.font.includes("200px")) return;
        const widths = new Map<string, number>();
        const width = (text: string) => {
          let w = widths.get(text);
          if (w === undefined) {
            w = ctx.measureText(text).width;
            widths.set(text, w);
          }
          return w;
        };
        q("[data-word]", tagline).forEach((word) => {
          const letters = q("[data-char]", word);
          letters.forEach((letter, i) => {
            if (!i) return;
            const a = letters[i - 1].textContent ?? "";
            const b = letter.textContent ?? "";
            const kern = (width(a + b) - width(a) - width(b)) / 200;
            letter.style.setProperty("--k", kern.toFixed(4));
          });
        });
      };

      // Size the type so the longest line fills the content width exactly,
      // whatever the viewport or the font metrics.
      const fit = () => {
        const size = parseFloat(getComputedStyle(tagline).fontSize);
        const widest = Math.max(...lines.map((line) => line.offsetWidth));
        if (!size || !widest) return;
        const share = window.matchMedia("(min-width: 768px)").matches ? DESKTOP_FIT : 1;
        const next = ((tagline.clientWidth * share) / (widest / size)) * 0.995;
        fontSize = Math.floor(next * 100) / 100;
        tagline.style.setProperty("--footer-tagline-size", `${fontSize}px`);
      };

      const measure = () => {
        centers = inks.map((ink) => {
          const offset = offsetWithin(ink, tagline);
          return {
            x: offset.x + ink.offsetWidth / 2,
            y: offset.y + ink.offsetHeight / 2,
          };
        });
      };

      const layout = () => {
        fit();
        measure();
      };

      applyKerning();
      layout();

      /* ---------- Animation ---------- */

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 768px)",
          mobile: "(max-width: 767px)",
          reduce: "(prefers-reduced-motion: reduce)",
          mouse: "(hover: hover) and (pointer: fine)",
        },
        (context) => {
          const { desktop, reduce, mouse } = context.conditions as {
            desktop: boolean;
            reduce: boolean;
            mouse: boolean;
          };
          if (reduce) return;

          const presentChars = q("[data-char]", present);
          const futureChars = q("[data-char]", future);
          const futureInks = q("[data-ink]", future);
          const glowPresent = q("[data-glow='present']");
          const glowFuture = q("[data-glow='future']");
          const rule = q("[data-rule]");
          const details = q("[data-reveal]");

          /* ---------- Mobile: one light reveal ---------- */
          if (!desktop) {
            gsap
              .timeline({
                defaults: { ease: "power3.out" },
                scrollTrigger: { trigger: tagline, start: "top 88%", once: true },
              })
              .from(lines, { autoAlpha: 0, y: 26, scale: 0.97, duration: 0.8, stagger: 0.16 }, 0)
              .fromTo(
                futureInks,
                { "--fill": "0%" },
                { "--fill": "100%", duration: 0.3, stagger: 0.035, ease: "none" },
                0.45,
              )
              .from(details, { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.1 }, 0.55)
              .from(rule, { scaleX: 0, duration: 0.8 }, 0.6);
            return;
          }

          /* ---------- Desktop / tablet: scrubbed reveal ---------- */
          const tl = gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: {
              trigger: tagline,
              start: "top 92%",
              // The footer is the last thing on the page, so the reveal has to
              // finish before the scroll runs out.
              end: () => {
                const start =
                  tagline.getBoundingClientRect().top +
                  window.scrollY -
                  window.innerHeight * 0.92;
                return Math.max(
                  start + 1,
                  Math.min(
                    start + window.innerHeight * 0.6,
                    ScrollTrigger.maxScroll(window) - 8,
                  ),
                );
              },
              scrub: 0.8,
            },
          });
          trigger = tl.scrollTrigger;

          const rise = { autoAlpha: 0, yPercent: 46, scale: 0.92, transformOrigin: "50% 100%" };
          const settle = { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.24 };

          tl
            // Present: arrives first, from the left half.
            .fromTo(presentChars, rise, { ...settle, stagger: 0.016 }, 0)
            .fromTo(present, { xPercent: -3 }, { xPercent: 0, duration: 0.5 }, 0)
            .fromTo(
              glowPresent,
              { autoAlpha: 0, xPercent: -16 },
              { autoAlpha: 1, xPercent: 0, duration: 0.6, ease: "none" },
              0,
            )
            // Future: follows as a ghost from the right half and closes the gap.
            .fromTo(futureChars, rise, { ...settle, stagger: 0.016 }, 0.16)
            .fromTo(
              future,
              { xPercent: 3, yPercent: 16 },
              { xPercent: 0, yPercent: 0, duration: 0.56 },
              0.16,
            )
            // ...then takes on colour, letter by letter.
            .fromTo(
              futureInks,
              { "--fill": "0%" },
              { "--fill": "100%", duration: 0.1, stagger: 0.022, ease: "none" },
              0.44,
            )
            .fromTo(
              glowFuture,
              { autoAlpha: 0, xPercent: 16 },
              { autoAlpha: 1, xPercent: 0, duration: 0.5, ease: "none" },
              0.36,
            )
            .fromTo(
              details,
              { autoAlpha: 0, y: 20 },
              { autoAlpha: 1, y: 0, duration: 0.22, stagger: 0.07 },
              0.62,
            )
            .fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.3 }, 0.68)
            .set({}, {}, 1);

          /* ---------- Magnetic letters (mouse only) ---------- */
          let removeMagnet = () => {};
          if (mouse) {
            const movers = inks.map((ink) => ({
              x: gsap.quickTo(ink, "x", { duration: 0.6, ease: "power3.out" }),
              y: gsap.quickTo(ink, "y", { duration: 0.6, ease: "power3.out" }),
            }));
            const pulled = inks.map(() => false);
            let frame = 0;
            let pointerX = 0;
            let pointerY = 0;

            const update = () => {
              frame = 0;
              const rect = tagline.getBoundingClientRect();
              const px = pointerX - rect.left;
              const py = pointerY - rect.top;
              const radius = fontSize * MAGNET_RADIUS;
              centers.forEach((center, i) => {
                const dx = px - center.x;
                const dy = py - center.y;
                const distance = Math.hypot(dx, dy);
                if (distance < radius) {
                  const force = MAGNET_PULL * (1 - distance / radius) ** 2;
                  movers[i].x(dx * force);
                  movers[i].y(dy * force);
                  pulled[i] = true;
                } else if (pulled[i]) {
                  movers[i].x(0);
                  movers[i].y(0);
                  pulled[i] = false;
                }
              });
            };

            const onMove = (event: PointerEvent) => {
              if (event.pointerType === "touch") return;
              pointerX = event.clientX;
              pointerY = event.clientY;
              if (!frame) frame = requestAnimationFrame(update);
            };

            const onLeave = () => {
              cancelAnimationFrame(frame);
              frame = 0;
              pulled.forEach((isPulled, i) => {
                if (!isPulled) return;
                movers[i].x(0);
                movers[i].y(0);
                pulled[i] = false;
              });
            };

            tagline.addEventListener("pointermove", onMove);
            tagline.addEventListener("pointerleave", onLeave);
            removeMagnet = () => {
              cancelAnimationFrame(frame);
              tagline.removeEventListener("pointermove", onMove);
              tagline.removeEventListener("pointerleave", onLeave);
            };
          }

          return () => {
            removeMagnet();
            trigger = undefined;
          };
        },
      );

      /* ---------- Keep the layout and the trigger in step with the page ---------- */

      let width = tagline.clientWidth;
      const taglineObserver = new ResizeObserver(() => {
        if (tagline.clientWidth === width) return;
        width = tagline.clientWidth;
        layout();
      });
      taglineObserver.observe(tagline);

      // The page above the footer changes height (images, route changes), which
      // moves the point where the reveal has to start. Only this trigger is
      // refreshed.
      let timer: ReturnType<typeof setTimeout> | undefined;
      const pageObserver = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(() => trigger?.refresh(), 150);
      });
      pageObserver.observe(document.body);

      document.fonts?.ready
        .then(() => {
          if (!alive) return;
          applyKerning();
          layout();
        })
        .catch(() => {});

      return () => {
        alive = false;
        clearTimeout(timer);
        taglineObserver.disconnect();
        pageObserver.disconnect();
        mm.revert();
      };
    },
    { scope: rootRef },
  );

  return (
    // overflow-x-clip: the social dock's preview panel is shifted back inside
    // the viewport with a transform, but its layout box still pokes out to the
    // right. Clipping that axis keeps the page from gaining hidden width, while
    // the panel can still rise above the footer.
    <footer
      ref={rootRef}
      className="w-full bg-[#050505] text-white pt-10 sm:pt-14 md:pt-16 pb-4 sm:pb-6 px-4 sm:px-6 md:px-10 lg:px-12 rounded-t-[28px] sm:rounded-t-[40px] md:rounded-t-[60px] relative overflow-visible overflow-x-clip"
    >
      {/* Split backdrop: a warm glow for today, an accent glow for tomorrow. */}
      <div aria-hidden="true" className="footer-backdrop">
        <div className="footer-backdrop-inner">
          <span data-glow="present" className="footer-glow" />
          <span data-glow="future" className="footer-glow" />
        </div>
      </div>

      <div className="relative max-w-[1200px] mx-auto">
        {/* Tagline */}
        <h2 ref={taglineRef} className="footer-tagline">
          <span className="sr-only">Build today, shape tomorrow.</span>
          <span aria-hidden="true" className="footer-tagline-visual">
            {TAGLINE.map((line) => (
              <span key={line.id} data-line={line.id} className="footer-tagline-line">
                {line.words.map((word, w) => (
                  <Fragment key={word}>
                    {w > 0 && " "}
                    <span data-word className="footer-tagline-word">
                      {Array.from(word).map((letter, i) => (
                        <span key={i} data-char className="footer-tagline-char">
                          <span data-ink className="footer-tagline-ink">
                            {letter}
                          </span>
                        </span>
                      ))}
                    </span>
                  </Fragment>
                ))}
              </span>
            ))}
          </span>
        </h2>

        {/* Supporting line + contact */}
        <div className="footer-info">
          <p data-reveal className="footer-support">
            Ideas today. <span>Impact tomorrow.</span>
          </p>

          <div data-reveal className="footer-contact">
            {ismobile ? (
              <div className="flex flex-col gap-5 sm:gap-6 w-full">
                {/* Email Section */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-start gap-1 sm:gap-4 w-full">
                  <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-400 shrink-0">
                    Email
                  </span>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-base sm:text-lg font-medium text-white hover:text-[var(--brand-accent)] transition-colors break-all sm:break-words opacity-90 hover:opacity-100"
                  >
                    {EMAIL}
                  </a>
                </div>

                {/* Socials Section */}
                <div className="flex flex-col gap-2.5">
                  <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-400">
                    Social
                  </span>
                  <div className="flex items-center gap-3">
                    {mobileSocials.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative size-9 p-1.5 shrink-0 hover:border-neutral-700 hover:scale-110 active:scale-95 transition-all flex items-center justify-center"
                        aria-label={social.name}
                      >
                        <Image
                          src={social.src}
                          alt={social.name}
                          width={40}
                          height={40}
                          className="object-contain"
                          unoptimized
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <SocialPreviewDock profile={vashuProfile} email={EMAIL} live />
            )}
          </div>
        </div>

        {/* Divider, then location / copyright */}
        <div
          data-rule
          className="border-t border-2 border-neutral-800/80 mt-8 sm:mt-10 md:mt-12 mb-4 sm:mb-6 origin-left"
        />
        <div data-reveal>
          <div className="flex items-center justify-between gap-2 sm:gap-0 px-2 sm:px-4 text-xs sm:text-sm text-neutral-400 opacity-90">
            <span>Presently in Rajkot, India.</span>
            <span>Â© {new Date().getFullYear()} - Vashu Mandora</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
