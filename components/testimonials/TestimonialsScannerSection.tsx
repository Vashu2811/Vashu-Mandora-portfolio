"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from "react";
import * as THREE from "three";
import { Code2, Quote, Sparkles, Terminal } from "lucide-react";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { useDarkMode } from "@/hooks/use-dark-mode";
import {
  RELATIONSHIP_LABEL,
  visibleTestimonials,
  type Testimonial,
} from "@/lib/testimonials-data";

const CARD_GAP = 48;
const BASE_VELOCITY = 110;
const MIN_VELOCITY = 36;
const FRICTION = 0.96;

const CARD_ICONS = [Quote, Code2, Sparkles, Terminal];

function generateAsciiBlock(
  testimonial: Testimonial,
  cols: number,
  rows: number
): string {
  const snippets = [
    `// verified: ${testimonial.name.toLowerCase().replace(/\s+/g, "_")}`,
    `const role = "${RELATIONSHIP_LABEL[testimonial.relationship]}";`,
    `const status = "SHIPPED";`,
    `function verify(proof) { return proof.rating === 5 && proof.delivered; }`,
    `const feedback = ${JSON.stringify(testimonial.quote.slice(0, 48))};`,
    `export const endorsement = { owner: "vashu", ok: true };`,
    `if (quality > 0.95) { deploy({ zeroDowntime: true }); }`,
    `const stack = ["Next.js", "TypeScript", "Node", "Three.js"];`,
    `return <Testimonial id="${testimonial.id}" verified />;`,
  ];

  const stream = snippets.join(" ").replace(/\s+/g, " ").trim();
  let flow = stream;
  const needed = cols * rows;
  while (flow.length < needed + cols) {
    flow += " " + stream;
  }

  const offsetSeed =
    testimonial.id
      .split("")
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % stream.length;

  let out = "";
  let offset = offsetSeed;
  for (let r = 0; r < rows; r++) {
    let line = flow.slice(offset, offset + cols);
    if (line.length < cols) line = line.padEnd(cols, " ");
    out += line + (r < rows - 1 ? "\n" : "");
    offset += cols;
  }
  return out;
}

export default function TestimonialsScannerSection() {
  const isDark = useDarkMode();
  const items = visibleTestimonials;
  const total = items.length;

  // Repeat cards 3x so the horizontal stream wraps seamlessly without gaps.
  const streamCards = useMemo(() => {
    if (total === 0) return [];
    return [...items, ...items, ...items].map((item, idx) => ({
      item,
      originalIndex: idx % total,
      key: `${item.id}-${idx}`,
    }));
  }, [items, total]);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardLineRef = useRef<HTMLDivElement>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const scannerCanvasRef = useRef<HTMLCanvasElement>(null);
  const cardWrapperRefs = useRef<(HTMLDivElement | null)[]>([]);

  const animRef = useRef({
    position: 0,
    velocity: BASE_VELOCITY,
    direction: -1 as 1 | -1,
    isAnimating: true,
    isDragging: false,
    lastTime: 0,
    lastMouseX: 0,
    mouseVelocity: 0,
    containerWidth: 0,
    cycleWidth: 0,
  });

  const scanningActiveRef = useRef(false);
  const asciiTimerRef = useRef<number | null>(null);

  const accentRgb = useMemo(
    () => (isDark ? "239, 190, 138" : "200, 146, 88"),
    [isDark]
  );

  // Recalculate dimensions on resize
  const updateDimensions = useCallback(() => {
    const stage = stageRef.current;
    const line = cardLineRef.current;
    if (!stage || !line) return;

    animRef.current.containerWidth = stage.offsetWidth;
    const firstCard = line.firstElementChild as HTMLElement | null;
    const cardW = firstCard ? firstCard.offsetWidth : 380;
    animRef.current.cycleWidth = (cardW + CARD_GAP) * total;
  }, [total]);

  // Clip each card along the center scanner X
  const updateCardClipping = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const stageRect = stage.getBoundingClientRect();
    const scannerX = stageRect.left + stageRect.width / 2;
    const scannerWidth = 6;
    const scannerLeft = scannerX - scannerWidth / 2;
    const scannerRight = scannerX + scannerWidth / 2;
    let anyScanning = false;

    cardWrapperRefs.current.forEach((wrapper) => {
      if (!wrapper) return;
      const rect = wrapper.getBoundingClientRect();
      const cardLeft = rect.left;
      const cardRight = rect.right;
      const cardWidth = rect.width || 1;

      const normalCard = wrapper.querySelector<HTMLElement>(".tms-card-normal");
      const asciiCard = wrapper.querySelector<HTMLElement>(".tms-card-ascii");
      if (!normalCard || !asciiCard) return;

      if (cardLeft < scannerRight && cardRight > scannerLeft) {
        anyScanning = true;
        const intersectLeft = Math.max(scannerLeft - cardLeft, 0);
        const intersectRight = Math.min(scannerRight - cardLeft, cardWidth);

        const normalClipRight = (intersectLeft / cardWidth) * 100;
        const asciiClipLeft = (intersectRight / cardWidth) * 100;

        normalCard.style.setProperty("--clip-right", `${normalClipRight}%`);
        asciiCard.style.setProperty("--clip-left", `${asciiClipLeft}%`);

        if (!wrapper.dataset.scanned && intersectLeft > 0) {
          wrapper.dataset.scanned = "true";
          const flash = document.createElement("div");
          flash.className = "tms-scan-effect";
          wrapper.appendChild(flash);
          window.setTimeout(() => {
            flash.remove();
          }, 600);
        }
      } else {
        if (cardRight < scannerLeft) {
          normalCard.style.setProperty("--clip-right", "100%");
          asciiCard.style.setProperty("--clip-left", "100%");
        } else if (cardLeft > scannerRight) {
          normalCard.style.setProperty("--clip-right", "0%");
          asciiCard.style.setProperty("--clip-left", "0%");
        }
        delete wrapper.dataset.scanned;
      }
    });

    scanningActiveRef.current = anyScanning;
  }, []);

  // Main CardStream animation loop
  useEffect(() => {
    if (total === 0) return;

    updateDimensions();
    // Start centered-ish
    animRef.current.position = 0;

    let rafId = 0;

    const tick = (now: number) => {
      const state = animRef.current;
      const dt = state.lastTime ? Math.min((now - state.lastTime) / 1000, 0.05) : 0.016;
      state.lastTime = now;

      if (state.isAnimating && !state.isDragging) {
        if (state.velocity > MIN_VELOCITY) {
          state.velocity *= FRICTION;
          if (state.velocity < BASE_VELOCITY && state.velocity > MIN_VELOCITY) {
            state.velocity = Math.max(state.velocity, BASE_VELOCITY * 0.72);
          }
        } else {
          state.velocity = MIN_VELOCITY;
        }

        state.position += state.velocity * state.direction * dt;

        // Seamless wrap across 1 cycle width
        if (state.cycleWidth > 0) {
          if (state.position <= -state.cycleWidth) {
            state.position += state.cycleWidth;
          } else if (state.position > 0) {
            state.position -= state.cycleWidth;
          }
        }

        if (cardLineRef.current) {
          cardLineRef.current.style.transform = `translate3d(${state.position}px, 0, 0)`;
        }
      }

      updateCardClipping();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", updateDimensions);

    // Subtle periodic ASCII shimmer
    asciiTimerRef.current = window.setInterval(() => {
      cardWrapperRefs.current.forEach((wrapper, idx) => {
        if (!wrapper || Math.random() >= 0.18) return;
        const asciiEl = wrapper.querySelector<HTMLElement>(".tms-ascii-content");
        const entry = streamCards[idx];
        if (asciiEl && entry) {
          asciiEl.textContent = generateAsciiBlock(entry.item, 58, 20);
        }
      });
    }, 240);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateDimensions);
      if (asciiTimerRef.current !== null) {
        window.clearInterval(asciiTimerRef.current);
      }
    };
  }, [streamCards, total, updateCardClipping, updateDimensions]);

  // Three.js ambient particle stream behind cards
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    let width = stage.offsetWidth || window.innerWidth;
    const height = 280;
    const particleCount = 260;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(
      -width / 2,
      width / 2,
      height / 2,
      -height / 2,
      1,
      1000
    );
    camera.position.z = 100;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    // Sprite texture
    const texCanvas = document.createElement("canvas");
    texCanvas.width = 64;
    texCanvas.height = 64;
    const tCtx = texCanvas.getContext("2d");
    if (tCtx) {
      const half = 32;
      const grad = tCtx.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.25, `rgba(${accentRgb}, 0.85)`);
      grad.addColorStop(0.6, `rgba(${accentRgb}, 0.2)`);
      grad.addColorStop(1, "transparent");
      tCtx.fillStyle = grad;
      tCtx.beginPath();
      tCtx.arc(half, half, half, 0, Math.PI * 2);
      tCtx.fill();
    }
    const texture = new THREE.CanvasTexture(texCanvas);

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const alphas = new Float32Array(particleCount);
    const velocities = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * width;
      positions[i * 3 + 1] = (Math.random() - 0.5) * height;
      positions[i * 3 + 2] = 0;
      alphas[i] = Math.random() * 0.65 + 0.15;
      velocities[i] = Math.random() * 48 + 22;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("alpha", new THREE.BufferAttribute(alphas, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        pointTexture: { value: texture },
        pointSize: { value: 14.0 },
      },
      vertexShader: `
        attribute float alpha;
        varying float vAlpha;
        uniform float pointSize;
        void main() {
          vAlpha = alpha;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = pointSize;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D pointTexture;
        varying float vAlpha;
        void main() {
          gl_FragColor = vec4(1.0, 1.0, 1.0, vAlpha) * texture2D(pointTexture, gl_PointCoord);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let rafId = 0;
    const renderParticles = () => {
      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const alphaAttr = geometry.attributes.alpha as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;
      const alphaArr = alphaAttr.array as Float32Array;
      const time = performance.now() * 0.001;

      for (let i = 0; i < particleCount; i++) {
        posArr[i * 3] += velocities[i] * 0.016;
        if (posArr[i * 3] > width / 2 + 40) {
          posArr[i * 3] = -width / 2 - 40;
          posArr[i * 3 + 1] = (Math.random() - 0.5) * height;
        }
        posArr[i * 3 + 1] += Math.sin(time + i * 0.12) * 0.25;

        const twinkle = Math.floor(Math.random() * 14);
        if (twinkle === 1 && alphaArr[i] > 0.1) alphaArr[i] -= 0.04;
        else if (twinkle === 2 && alphaArr[i] < 0.85) alphaArr[i] += 0.04;
      }

      posAttr.needsUpdate = true;
      alphaAttr.needsUpdate = true;
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderParticles);
    };

    rafId = window.requestAnimationFrame(renderParticles);

    const onResize = () => {
      if (!stageRef.current) return;
      width = stageRef.current.offsetWidth || window.innerWidth;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      scene.remove(points);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, [accentRgb]);

  // 2D Canvas Laser Scanner & Spark Emitter
  useEffect(() => {
    const canvas = scannerCanvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = stage.offsetWidth || window.innerWidth;
    const h = 320;
    const lightBarWidth = 3;

    const setupCanvas = () => {
      w = stage.offsetWidth || window.innerWidth;
      canvas.width = w;
      canvas.height = h;
    };
    setupCanvas();

    const gradCanvas = document.createElement("canvas");
    gradCanvas.width = 16;
    gradCanvas.height = 16;
    const gCtx = gradCanvas.getContext("2d");
    if (gCtx) {
      const grad = gCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.35, `rgba(${accentRgb}, 0.85)`);
      grad.addColorStop(0.75, `rgba(${accentRgb}, 0.35)`);
      grad.addColorStop(1, "transparent");
      gCtx.fillStyle = grad;
      gCtx.beginPath();
      gCtx.arc(8, 8, 8, 0, Math.PI * 2);
      gCtx.fill();
    }

    interface Spark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      decay: number;
      life: number;
    }

    const sparks: Spark[] = [];
    const spawnSpark = (intense: boolean): Spark => {
      const mult = intense ? 1.6 : 1;
      return {
        x: w / 2 + (Math.random() - 0.5) * lightBarWidth,
        y: Math.random() * h,
        vx: (0.3 + Math.random() * 1.1) * mult,
        vy: (Math.random() - 0.5) * 0.3 * mult,
        radius: (0.6 + Math.random() * 1.1) * (intense ? 1.2 : 1),
        alpha: 0.55 + Math.random() * 0.45,
        decay: 0.008 + Math.random() * 0.02,
        life: 1,
      };
    };

    for (let i = 0; i < 220; i++) {
      sparks.push(spawnSpark(false));
    }

    let currentGlow = 1;
    let rafId = 0;

    const renderScanner = () => {
      const intense = scanningActiveRef.current;
      const targetGlow = intense ? 2.6 : 1;
      currentGlow += (targetGlow - currentGlow) * 0.08;

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);

      const barX = w / 2;
      const fadeZone = 52;

      ctx.globalCompositeOperation = "lighter";

      // Core beam
      const coreGrad = ctx.createLinearGradient(
        barX - lightBarWidth / 2,
        0,
        barX + lightBarWidth / 2,
        0
      );
      coreGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
      coreGrad.addColorStop(0.5, `rgba(255, 255, 255, ${Math.min(1, 0.85 * currentGlow)})`);
      coreGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = coreGrad;
      ctx.fillRect(barX - lightBarWidth / 2, 0, lightBarWidth, h);

      // Warm accent outer glow
      const glowGrad = ctx.createLinearGradient(
        barX - lightBarWidth * 6,
        0,
        barX + lightBarWidth * 6,
        0
      );
      glowGrad.addColorStop(0, `rgba(${accentRgb}, 0)`);
      glowGrad.addColorStop(0.5, `rgba(${accentRgb}, ${Math.min(0.85, 0.42 * currentGlow)})`);
      glowGrad.addColorStop(1, `rgba(${accentRgb}, 0)`);
      ctx.globalAlpha = intense ? 0.95 : 0.7;
      ctx.fillStyle = glowGrad;
      ctx.fillRect(barX - lightBarWidth * 6, 0, lightBarWidth * 12, h);

      // Vertical fade mask
      const vGrad = ctx.createLinearGradient(0, 0, 0, h);
      vGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
      vGrad.addColorStop(fadeZone / h, "rgba(255, 255, 255, 1)");
      vGrad.addColorStop(1 - fadeZone / h, "rgba(255, 255, 255, 1)");
      vGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.globalCompositeOperation = "destination-in";
      ctx.globalAlpha = 1;
      ctx.fillStyle = vGrad;
      ctx.fillRect(0, 0, w, h);

      // Draw sparks
      ctx.globalCompositeOperation = "lighter";
      const targetSparks = intense ? 420 : 220;
      while (sparks.length < targetSparks) {
        sparks.push(spawnSpark(intense));
      }

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= s.decay;

        if (s.life <= 0 || s.x > w + 10) {
          sparks[i] = spawnSpark(intense);
          continue;
        }

        let fade = 1;
        if (s.y < fadeZone) fade = s.y / fadeZone;
        else if (s.y > h - fadeZone) fade = (h - s.y) / fadeZone;

        ctx.globalAlpha = Math.max(0, s.alpha * s.life * fade);
        ctx.drawImage(
          gradCanvas,
          s.x - s.radius * 2,
          s.y - s.radius * 2,
          s.radius * 4,
          s.radius * 4
        );
      }

      rafId = window.requestAnimationFrame(renderScanner);
    };

    rafId = window.requestAnimationFrame(renderScanner);
    window.addEventListener("resize", setupCanvas);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", setupCanvas);
    };
  }, [accentRgb]);

  // Pointer drag handlers
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = animRef.current;
    state.isDragging = true;
    state.isAnimating = false;
    state.lastMouseX = e.clientX;
    state.mouseVelocity = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = animRef.current;
    if (!state.isDragging) return;
    const dx = e.clientX - state.lastMouseX;
    state.position += dx;
    state.mouseVelocity = dx * 50;
    state.lastMouseX = e.clientX;
    if (cardLineRef.current) {
      cardLineRef.current.style.transform = `translate3d(${state.position}px, 0, 0)`;
    }
    updateCardClipping();
  };

  const onPointerUp = () => {
    const state = animRef.current;
    if (!state.isDragging) return;
    state.isDragging = false;
    if (Math.abs(state.mouseVelocity) > MIN_VELOCITY) {
      state.velocity = Math.min(Math.abs(state.mouseVelocity), 480);
      state.direction = state.mouseVelocity > 0 ? 1 : -1;
    } else {
      state.velocity = BASE_VELOCITY;
    }
    state.isAnimating = true;
  };

  if (total === 0) return null;

  return (
    <section className="tms-section" aria-labelledby="tms-heading">
      <div className="tms-header">
        <span className="tm-eyebrow">
          <span className="tm-eyebrow-dot" aria-hidden="true" />
          Testimonials
        </span>
        <h2 id="tms-heading" className="tm-title">
          What it&apos;s like to{" "}
          <span className="tm-title-accent">
            <DiaTextReveal
              textColor={isDark ? "#EFBE8A" : "#C89258"}
              text="work with me"
            />
          </span>
        </h2>
        <p className="tm-lede">
          Feedback from clients and senior engineers — drag, scrub, or watch
          each card pass through the live code scanner.
        </p>
      </div>

      {/* Scanner Stage */}
      <div ref={stageRef} className="tms-stage">
        <canvas ref={particleCanvasRef} className="tms-particle-canvas" />
        <canvas ref={scannerCanvasRef} className="tms-scanner-canvas" />

        <div
          className="tms-card-stream"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div ref={cardLineRef} className="tms-card-line">
            {streamCards.map(({ item, originalIndex, key }, idx) => {
              const Icon = CARD_ICONS[originalIndex % CARD_ICONS.length];
              const asciiText = generateAsciiBlock(item, 58, 20);
              return (
                <div
                  key={key}
                  ref={(el) => {
                    cardWrapperRefs.current[idx] = el;
                  }}
                  className="tms-card-wrapper"
                >
                  {/* Normal Process-style Grid Card */}
                  <article className="tms-card tms-card-normal">
                    <div className="tms-card-grid-top">
                      <div className="tms-card-head">
                        <span className="tms-card-icon" aria-hidden="true">
                          <Icon size={22} strokeWidth={1.6} />
                        </span>
                      </div>
                      <h3 className="tms-card-name">{item.name}</h3>
                      <span className="tms-card-role">
                        {item.title ?? RELATIONSHIP_LABEL[item.relationship]}
                      </span>
                    </div>

                    <div className="tms-card-body">
                      <p className="tms-card-quote">&ldquo;{item.quote}&rdquo;</p>
                    </div>
                  </article>

                  {/* ASCII / Code Matrix Layer */}
                  <div className="tms-card tms-card-ascii" aria-hidden="true">
                    <pre className="tms-ascii-content">{asciiText}</pre>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
