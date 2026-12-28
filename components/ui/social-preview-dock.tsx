"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Social Preview Dock â€” a row of social links sharing one preview card.
 *
 * One panel owns the card surface â€” border, background, rounding, shadow â€” and
 * resizes itself between profiles, the way a navigation menu viewport does.
 * Hovering an icon measures that card's natural box and springs the panel's
 * width, height and x onto it while the contents cross-fade inside.
 */

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface SocialProfile {
  username?: string;
  xHandle?: string;
  name?: string;
  avatar?: string;
  bio?: string;
  headline?: string;
  location?: string;
  contributions?: number;
  levels?: string;
  cover?: string;
  linkedinCover?: string;
  xCover?: string;
  links?: { github?: string; linkedin?: string; x?: string };
}

export interface SocialPreviewItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  card: React.ReactNode;
  className?: string;
}

export interface SocialPreviewDockProps {
  profile?: SocialProfile;
  items?: SocialPreviewItem[];
  email?: string;
  live?: boolean;
  bannerColors?: { linkedin: string[]; x: string[] };
  transparent?: boolean;
  iconClassName?: string;
  cardTransparent?: boolean;
  cardClassName?: string;
  className?: string;
}

const SPRING_MOVE = {
  type: "spring" as const,
  stiffness: 620,
  damping: 46,
  mass: 0.8,
};
const SPRING_SIZE = {
  type: "spring" as const,
  stiffness: 700,
  damping: 54,
  mass: 0.8,
};
const FADE = { duration: 0.16, ease: [0.22, 1, 0.36, 1] as const };

const MARGIN = 12;

const DEFAULT_BANNER_COLORS = {
  linkedin: ["bg-chart-2", "bg-chart-3", "bg-primary"],
  x: ["bg-chart-5", "bg-chart-1", "bg-chart-4"],
};

interface GithubUserResponse {
  avatar_url?: string;
}

interface ContributionsResponse {
  total?: { [key: string]: number } & { lastYear?: number };
  contributions?: ContributionDay[];
}

interface GithubLive {
  avatar?: string;
  total?: number;
  days?: ContributionDay[];
}

const GITHUB_API = "https://api.github.com/users";
const CONTRIBUTIONS_API = "https://github-contributions-api.jogruber.de/v4";

function get2026Days(): ContributionDay[] {
  const activeDaysMap: Record<string, { count: number; level: number }> = {
    "2026-01-02": { count: 4, level: 2 },
    "2026-01-03": { count: 6, level: 3 },
    "2026-01-04": { count: 10, level: 4 },
    "2026-01-05": { count: 2, level: 1 },
    "2026-03-24": { count: 4, level: 2 },
    "2026-03-25": { count: 7, level: 3 },
    "2026-03-26": { count: 4, level: 2 },
    "2026-04-07": { count: 8, level: 3 },
    "2026-04-12": { count: 4, level: 2 },
    "2026-04-13": { count: 5, level: 2 },
    "2026-04-15": { count: 5, level: 2 },
    "2026-04-16": { count: 4, level: 2 },
    "2026-04-19": { count: 7, level: 3 },
    "2026-05-14": { count: 4, level: 2 },
    "2026-05-17": { count: 4, level: 2 },
    "2026-05-27": { count: 4, level: 2 },
    "2026-06-15": { count: 4, level: 2 },
    "2026-06-16": { count: 4, level: 2 },
    "2026-06-29": { count: 7, level: 3 },
    "2026-07-06": { count: 4, level: 2 },
    "2026-07-07": { count: 4, level: 2 },
    "2026-07-08": { count: 8, level: 3 },
    "2026-07-09": { count: 8, level: 3 },
    "2026-07-10": { count: 4, level: 2 },
    "2026-07-11": { count: 7, level: 3 },
    "2026-07-12": { count: 4, level: 2 },
    "2026-07-15": { count: 14, level: 4 },
    "2026-07-16": { count: 9, level: 3 },
    "2026-07-17": { count: 5, level: 2 },
    "2026-07-18": { count: 4, level: 2 },
    "2026-07-21": { count: 4, level: 2 },
    "2026-07-22": { count: 4, level: 2 },
    "2026-08-03": { count: 4, level: 2 },
  };

  const days: ContributionDay[] = [];
  const start = new Date(2026, 0, 1);
  for (let i = 0; i < 365; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const iso = d.toISOString().split("T")[0];
    const item = activeDaysMap[iso] ?? { count: 0, level: 0 };
    days.push({
      date: iso,
      count: item.count,
      level: item.level,
    });
  }
  return days;
}

function useGithubLive(username: string, enabled: boolean): GithubLive {
  const [live, setLive] = React.useState<GithubLive>({});

  React.useEffect(() => {
    if (!enabled || !username) return;
    let alive = true;

    const json = <T,>(url: string): Promise<T> =>
      fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));

    Promise.allSettled([
      json<GithubUserResponse>(`${GITHUB_API}/${username}`),
      json<ContributionsResponse>(`${CONTRIBUTIONS_API}/${username}?y=2026`),
    ]).then(([user, graph]) => {
      if (!alive) return;
      const next: GithubLive = {};
      if (user.status === "fulfilled") next.avatar = user.value?.avatar_url;
      if (graph.status === "fulfilled") {
        next.total =
          graph.value?.total?.["2026"] ??
          graph.value?.total?.lastYear ??
          167;
        next.days = graph.value?.contributions;
      }
      setLive(next);
    });

    return () => {
      alive = false;
    };
  }, [username, enabled]);

  return live;
}

const LinkedinMark = () => (
  <svg viewBox="0 0 256 256" className="scale-125" fill="currentColor" aria-hidden="true">
    <path d="M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4c-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.91 39.91 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186zM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009s9.851-22.014 22.008-22.016c12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97zM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453" />
  </svg>
);

const CARD_BASE = "max-w-[calc(100vw-1.5rem)] shrink-0";

const LEVEL_COLORS = [
  "bg-[#161b22]",
  "bg-[#0e4429]",
  "bg-[#006d32]",
  "bg-[#26a641]",
  "bg-[#39d353]",
];

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDay(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface HeatmapTip {
  x: number;
  y: number;
  text: string;
}

const TIP_HALF = 90;

function ContributionHeatmap({
  days,
  label,
}: {
  days: ContributionDay[];
  label: string;
}) {
  const [tip, setTip] = React.useState<HeatmapTip | null>(null);
  const gridRef = React.useRef<HTMLDivElement>(null);

  // Group 365/366 days into 53 week columns (Sunday through Saturday)
  const { weeks, monthLabels } = React.useMemo(() => {
    const w: (ContributionDay | null)[][] = [];
    const mLabels: { month: string; colIndex: number }[] = [];
    if (!days.length) return { weeks: w, monthLabels: mLabels };

    const firstDate = days[0].date ? new Date(days[0].date) : new Date(2026, 0, 1);
    const startDayOfWeek = firstDate.getDay(); // 0 = Sun

    let currentWeek: (ContributionDay | null)[] = [];
    for (let i = 0; i < startDayOfWeek; i++) {
      currentWeek.push(null);
    }

    let lastMonth = -1;

    days.forEach((day) => {
      currentWeek.push(day);

      // Check month header transition
      if (day.date) {
        const dObj = new Date(day.date);
        const m = dObj.getMonth();
        if (m !== lastMonth) {
          const colIndex = w.length;
          mLabels.push({ month: MONTH_NAMES[m], colIndex });
          lastMonth = m;
        }
      }

      if (currentWeek.length === 7) {
        w.push(currentWeek);
        currentWeek = [];
      }
    });

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        currentWeek.push(null);
      }
      w.push(currentWeek);
    }

    return { weeks: w, monthLabels: mLabels };
  }, [days]);

  const trackTip = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    const cell = el?.closest("[data-day]") as HTMLElement | null;
    if (!cell || !cell.dataset.date) return setTip(null);
    const count = Number(cell.dataset.count || 0);
    const iso = cell.dataset.date;
    const gridWidth = gridRef.current?.offsetWidth ?? 0;
    const rawX = cell.offsetLeft + cell.offsetWidth / 2;
    const clampedX = gridWidth > 0 ? Math.min(Math.max(rawX, TIP_HALF), gridWidth - TIP_HALF) : rawX;

    setTip({
      x: clampedX,
      y: cell.offsetTop,
      text: `${count} contribution${count === 1 ? "" : "s"} on ${formatDay(iso)}`,
    });
  };

  return (
    <div className="relative mt-2 rounded-lg border border-[#30363d] bg-[#0d1117] p-3 text-[#e6edf3] shadow-inner">
      <div className="flex gap-2">
        {/* Day labels column */}
        <div className="flex flex-col justify-between pt-[17px] text-[10px] text-[#848d96] select-none font-sans">
          <span className="h-[8px] leading-none opacity-0">Sun</span>
          <span className="h-[8px] leading-none flex items-center">Mon</span>
          <span className="h-[8px] leading-none opacity-0">Tue</span>
          <span className="h-[8px] leading-none flex items-center">Wed</span>
          <span className="h-[8px] leading-none opacity-0">Thu</span>
          <span className="h-[8px] leading-none flex items-center">Fri</span>
          <span className="h-[8px] leading-none opacity-0">Sat</span>
        </div>

        {/* Heatmap grid with month header labels */}
        <div className="flex-1 overflow-x-auto">
          {/* Month labels */}
          <div className="relative h-[14px] text-[10px] text-[#848d96] mb-1 select-none font-sans">
            {monthLabels.map(({ month, colIndex }) => (
              <span
                key={`${month}-${colIndex}`}
                style={{ left: `${colIndex * 10}px` }}
                className="absolute top-0 leading-none"
              >
                {month}
              </span>
            ))}
          </div>

          {/* 53 weeks grid */}
          <div
            ref={gridRef}
            role="img"
            aria-label={label}
            className="flex gap-[2px]"
            onMouseMove={trackTip}
            onMouseLeave={() => setTip(null)}
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[2px]">
                {week.map((day, dIdx) => {
                  if (!day) {
                    return (
                      <span
                        key={`empty-${wIdx}-${dIdx}`}
                        className="size-[8px] rounded-[1px] opacity-0"
                      />
                    );
                  }
                  return (
                    <span
                      key={day.date || `${wIdx}-${dIdx}`}
                      data-day=""
                      data-date={day.date}
                      data-count={day.count}
                      aria-hidden="true"
                      className={cn(
                        "size-[8px] rounded-[1px] transition-colors",
                        LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0],
                      )}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer link and legend */}
      <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#848d96] font-sans">
        <a
          href="https://docs.github.com/articles/why-are-my-contributions-not-showing-up-on-my-profile"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#58a6ff] hover:underline transition-colors"
        >
          Learn how we count contributions
        </a>
        <div className="flex items-center gap-1.5 select-none">
          <span>Less</span>
          <div className="flex gap-[2px]">
            {LEVEL_COLORS.map((color, idx) => (
              <span
                key={idx}
                className={cn("size-[8px] rounded-[1px]", color)}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>

      {/* Tooltip */}
      {tip && (
        <div
          role="tooltip"
          style={{
            left: tip.x,
            top: tip.y,
          }}
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[calc(100%+8px)] whitespace-nowrap rounded-md bg-[#6e7681] px-2 py-1 text-[11px] font-medium leading-none text-white shadow-lg"
        >
          {tip.text}
        </div>
      )}
    </div>
  );
}

function GithubCard({
  profile,
  live,
  transparent = false,
  className,
}: {
  profile: SocialProfile;
  live: GithubLive;
  transparent?: boolean;
  className?: string;
}) {
  const days = React.useMemo<ContributionDay[]>(() => {
    if (live.days?.length) return live.days;
    return get2026Days();
  }, [live.days]);

  const total = profile.contributions ?? live.total ?? 211;
  const caption = `${total.toLocaleString()} contributions in the last year`;

  return (
    <div
      className={cn(
        CARD_BASE,
        "w-[560px] p-4 text-[#e6edf3] rounded-2xl border-2",
        transparent
          ? "bg-transparent border-transparent shadow-none"
          : "bg-[#0d1117] border-black dark:border-white/50",
        className,
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          {profile.avatar || live.avatar ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={live.avatar ?? profile.avatar}
              alt=""
              className="size-9 shrink-0 rounded-full object-cover border border-[#30363d]"
            />
          ) : null}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#e6edf3]">
              {profile.username ?? "Vashu2811"}
            </p>
            <p className="truncate text-xs font-medium text-[#848d96]">{caption}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-[#848d96] hover:text-[#e6edf3] cursor-pointer transition-colors select-none">
          <span>Contribution settings</span>
          <svg className="size-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      <ContributionHeatmap days={days} label={caption} />
    </div>
  );
}

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAGMENT_SHADER = `
precision mediump float;
uniform vec2 u_res;
uniform float u_t;
uniform vec3 u_colors[4];

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;

  vec2 p = uv;
  p += 0.18 * vec2(sin(uv.y * 4.0 + u_t * 0.6), cos(uv.x * 4.0 + u_t * 0.5));
  p += 0.10 * vec2(sin(uv.y * 8.0 - u_t * 0.4), cos(uv.x * 7.0 + u_t * 0.45));

  vec3 sum = vec3(0.0);
  float weight = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 anchor = vec2(
      0.5 + 0.42 * sin(u_t * (0.23 + 0.05 * fi) + fi * 1.7),
      0.5 + 0.42 * cos(u_t * (0.19 + 0.06 * fi) + fi * 2.3)
    );
    float w = 1.0 / (pow(distance(p, anchor), 2.6) + 0.015);
    sum += u_colors[i] * w;
    weight += w;
  }
  gl_FragColor = vec4(sum / weight, 1.0);
}
`;

function useShaderColors(colors: string[]): number[][] {
  const [rgb, setRgb] = React.useState<number[][]>([]);
  const key = colors.join("|");

  React.useEffect(() => {
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;

    const read = () => {
      const styles = getComputedStyle(document.documentElement);
      setRgb(
        key.split("|").map((color) => {
          const raw = color.startsWith("--")
            ? styles.getPropertyValue(color).trim()
            : color;
          ctx.fillStyle = "#888888";
          ctx.fillStyle = raw || "#888888";
          const hex = String(ctx.fillStyle);
          if (hex[0] !== "#" || hex.length !== 7) return [0.53, 0.53, 0.53];
          return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
        }),
      );
    };

    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"],
    });
    return () => observer.disconnect();
  }, [key]);

  return rgb;
}

function compile(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

function MeshGradient({
  colors,
  speed = 0.35,
  className,
}: {
  colors: string[];
  speed?: number;
  className?: string;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const rgb = useShaderColors(colors);
  const key = rgb.map((c) => c.join(",")).join(";");

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !rgb.length) return;

    const gl = canvas.getContext("webgl", { antialias: false, depth: false });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = vs && fs ? gl.createProgram() : null;
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const attribute = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);

    const palette = Array.from({ length: 4 }, (_, i) => rgb[i % rgb.length]);
    gl.uniform3fv(
      gl.getUniformLocation(program, "u_colors"),
      new Float32Array(palette.flat()),
    );

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_t");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    resize();

    let isVisible = true;

    const startAnimation = () => {
      if (!frame && !still) {
        frame = requestAnimationFrame(draw);
      }
    };

    const stopAnimation = () => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const draw = (now: number) => {
      if (!isVisible) {
        frame = 0;
        return;
      }
      gl.uniform1f(uTime, still ? 0 : ((now - start) / 1000) * speed);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!still) frame = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const intObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = (entry?.isIntersecting ?? true) && !document.hidden;
        if (isVisible) {
          startAnimation();
        } else {
          stopAnimation();
        }
      },
      { threshold: 0 }
    );
    intObserver.observe(canvas);

    startAnimation();

    return () => {
      stopAnimation();
      observer.disconnect();
      intObserver.disconnect();
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, [key, speed, rgb]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("block h-full w-full rounded-[inherit]", className)}
    />
  );
}

function Banner({
  colors,
  className,
}: {
  colors: string[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-t-2xl bg-gradient-to-br from-muted via-accent to-primary/50",
        className,
      )}
    >
      <MeshGradient colors={colors} className="absolute inset-0" />
    </div>
  );
}

const OVERLAP_AVATAR =
  "relative z-10 -mt-7 size-14 rounded-full border-[0.2rem] border-card object-cover";

function LinkedinCard({
  profile,
  live,
  colors,
  transparent = false,
  className,
}: {
  profile: SocialProfile;
  live: GithubLive;
  colors: string[];
  transparent?: boolean;
  className?: string;
}) {
  const coverSrc =
    profile.linkedinCover ??
    profile.cover ??
    "/assets/SocialIcon/social-cover.jpg";

  return (
    <div
      className={cn(
        CARD_BASE,
        "w-[300px] text-card-foreground rounded-2xl",
        transparent
          ? "bg-transparent border-transparent shadow-none"
          : "bg-card border-2 border-black dark:border-white/50 shadow-2xl",
        className,
      )}
    >
      {coverSrc ? (
        <div
          className="h-20 bg-cover bg-center rounded-t-2xl"
          style={{ backgroundImage: `url(${coverSrc})` }}
        />
      ) : (
        <Banner colors={colors} className="h-20" />
      )}
      <div className="px-4 pb-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={live.avatar ?? profile.avatar}
          alt=""
          className={OVERLAP_AVATAR}
        />
        <p className="mt-2 text-sm font-medium">{profile.name}</p>
        <div className="mt-2 flex items-end justify-between gap-3">
          <p className="text-xs leading-relaxed text-muted-foreground">
            {profile.headline}
            {profile.headline && profile.location && <br />}
            {profile.location}
          </p>
          {profile.links?.linkedin && (
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              className="shrink-0 rounded-full bg-[var(--brand-accent-dark)] px-4 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Connect
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function XCard({
  profile,
  live,
  colors,
  transparent = false,
  className,
}: {
  profile: SocialProfile;
  live: GithubLive;
  colors: string[];
  transparent?: boolean;
  className?: string;
}) {
  const coverSrc =
    profile.xCover ??
    profile.cover ??
    "/assets/SocialIcon/social-cover.jpg";

  return (
    <div
      className={cn(
        CARD_BASE,
        "w-[300px] text-card-foreground rounded-2xl",
        transparent
          ? "bg-transparent border-transparent shadow-none"
          : "bg-card border-2 border-black dark:border-white/50 shadow-2xl",
        className,
      )}
    >
      {coverSrc ? (
        <div
          className="h-20 bg-cover bg-center rounded-t-2xl"
          style={{ backgroundImage: `url(${coverSrc})` }}
        />
      ) : (
        <Banner colors={colors} className="h-20" />
      )}
      <div className="px-4 pb-4">
        <div className="flex items-start justify-between gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={live.avatar ?? profile.avatar}
            alt=""
            className={OVERLAP_AVATAR}
          />
          {profile.links?.x && (
            <a
              href={profile.links.x}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              className="mt-2 shrink-0 rounded-full bg-[#dedbd7] px-4 py-1.5 text-xs font-medium text-[#272621] transition-opacity hover:opacity-90"
            >
              Follow
            </a>
          )}
        </div>
        {profile.xHandle && (
          <p className="mt-1.5 text-sm font-medium">@{profile.xHandle}</p>
        )}
        <p className="text-xs text-muted-foreground">{profile.bio}</p>
      </div>
    </div>
  );
}

function defaultItems(
  profile: SocialProfile,
  live: GithubLive,
  bannerColors: { linkedin: string[]; x: string[] },
  cardTransparent?: boolean,
  cardClassName?: string,
): SocialPreviewItem[] {
  const links = profile.links ?? {};
  return [
    links.github && {
      id: "github",
      label: "GitHub",
      href: links.github,
      icon: (
        <Image
          src="/assets/SocialIcon/GitHub.png"
          alt="GitHub"
          width={24}
          height={24}
          className="size-11 object-contain"
          unoptimized
        />
      ),
      card: (
        <GithubCard
          profile={profile}
          live={live}
          transparent={cardTransparent}
          className={cardClassName}
        />
      ),
    },
    links.linkedin && {
      id: "linkedin",
      label: "LinkedIn",
      href: links.linkedin,
      icon: <LinkedinMark />,
      card: (
        <LinkedinCard
          profile={profile}
          live={live}
          colors={bannerColors.linkedin}
          transparent={cardTransparent}
          className={cardClassName}
        />
      ),
    },
    links.x && {
      id: "x",
      label: "X",
      href: links.x,
      icon: (
        <Image
          src="/assets/SocialIcon/X.png"
          alt="X"
          width={24}
          height={24}
          className="size-11 object-contain"
          unoptimized
        />
      ),
      card: (
        <XCard
          profile={profile}
          live={live}
          colors={bannerColors.x}
          transparent={cardTransparent}
          className={cardClassName}
        />
      ),
    },
  ].filter(Boolean) as SocialPreviewItem[];
}

function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 3000);
    } catch {
      window.location.assign(`mailto:${email}`);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      data-copied={copied ? "" : undefined}
      className="group relative flex items-center justify-center rounded-2xl bg-white px-4 py-2 text-sm font-medium text-black outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-95"
    >
      <span className="transition-all duration-500 group-data-[copied]:opacity-0 group-data-[copied]:blur-[2px]">
        Copy my email
      </span>
      <span
        aria-hidden="true"
        className="absolute opacity-0 blur-[2px] transition-all duration-500 group-data-[copied]:opacity-100 group-data-[copied]:blur-none"
      >
        E-mail copied!
      </span>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${email} copied to clipboard` : ""}
      </span>
    </button>
  );
}

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

function offsetLeftWithin(
  el: HTMLElement | null,
  ancestor: HTMLElement | null,
): number {
  let x = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    node = node.offsetParent as HTMLElement | null;
  }
  return x;
}

export function SocialPreviewDock({
  profile = {},
  items,
  email,
  live = true,
  bannerColors = DEFAULT_BANNER_COLORS,
  transparent = true,
  iconClassName,
  cardTransparent = false,
  cardClassName,
  className,
}: SocialPreviewDockProps) {
  const github = useGithubLive(
    profile.username ?? "",
    live && !items && !!profile.username,
  );

  const links = React.useMemo(
    () =>
      items ??
      defaultItems(
        profile,
        github,
        bannerColors,
        cardTransparent,
        cardClassName,
      ),
    [items, profile, github, bannerColors, cardTransparent, cardClassName],
  );

  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const btnRefs = React.useRef<(HTMLAnchorElement | null)[]>([]);

  const [active, setActive] = React.useState<{
    index: number;
    id: string;
  } | null>(null);
  const [box, setBox] = React.useState({ x: 0, width: 0, height: 0 });
  const [hasOpened, setHasOpened] = React.useState(false);
  const appearing = !hasOpened;

  useIsoLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!active || !wrapper) return;
    const card = panelRef.current?.querySelector<HTMLElement>(
      `[data-card="${active.id}"]`,
    );
    const btn = btnRefs.current[active.index];
    if (!card || !btn) return;

    const width = card.offsetWidth;
    const height = card.offsetHeight;

    const originLeft = wrapper.getBoundingClientRect().left;
    const centered =
      offsetLeftWithin(btn, wrapper) + btn.offsetWidth / 2 - width / 2;
    const x = Math.max(
      MARGIN - originLeft,
      Math.min(centered, window.innerWidth - MARGIN - width - originLeft),
    );

    setBox({ x, width, height });
    setHasOpened(true);
  }, [active, github]);

  const hide = React.useCallback(() => {
    setHasOpened(false);
    setActive(null);
  }, []);

  const visible = active !== null && box.width > 0;

  return (
    <div
      ref={wrapperRef}
      onMouseLeave={hide}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) hide();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") hide();
      }}
      className={cn("relative inline-flex items-center", className)}
    >
      <div
        style={{ pointerEvents: visible ? "auto" : "none" }}
        className="absolute bottom-full left-0 z-50 pb-3 [filter:drop-shadow(0_12px_24px_rgb(0_0_0/0.3))_drop-shadow(0_4px_12px_rgb(0_0_0/0.15))]"
      >
        <motion.div
          ref={panelRef}
          initial={false}
          animate={{
            x: box.x,
            width: box.width,
            height: box.height,
            opacity: visible ? 1 : 0,
          }}
          transition={{
            opacity: FADE,
            x: appearing ? { duration: 0 } : SPRING_MOVE,
            width: appearing ? { duration: 0 } : SPRING_SIZE,
            height: appearing ? { duration: 0 } : SPRING_SIZE,
          }}
          style={{ willChange: "transform, width, height, opacity" }}
          className={cn(
            "relative overflow-hidden rounded-2xl border-5 border-black dark:border-white/50 bg-card text-card-foreground shadow-2xl",
            cardTransparent && "bg-transparent border-transparent shadow-none",
            cardClassName,
          )}
        >
          <AnimatePresence initial={false}>
            {active && (
              <motion.div
                key={active.id}
                data-card={active.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={FADE}
                className="absolute left-0 top-0"
              >
                {links[active.index]?.card}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="relative z-10 flex items-center gap-2">
        {email && <CopyEmailButton email={email} />}
        {links.map((item, i) => (
          <a
            key={item.id}
            ref={(el) => {
              btnRefs.current[i] = el;
            }}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            onMouseEnter={() => setActive({ index: i, id: item.id })}
            onFocus={() => setActive({ index: i, id: item.id })}
            className={cn(
              "rounded-xl p-2 outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ring flex items-center justify-center [&>svg]:size-6",
              transparent
                ? "bg-transparent text-muted-foreground hover:text-foreground hover:bg-neutral-500/10"
                : "bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-foreground border border-neutral-200/80 dark:border-neutral-700/80 shadow-sm",
              iconClassName,
              item.className
            )}
          >
            {item.icon}
          </a>
        ))}
      </div>
    </div>
  );
}

export default SocialPreviewDock;
