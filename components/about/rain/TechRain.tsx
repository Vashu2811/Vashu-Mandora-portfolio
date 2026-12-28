"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CloudOff, CloudRain } from "lucide-react";
import { createDisc, createWorld, step, wake, type Box, type Disc } from "./physics";
import { TECH } from "./tech";

/** The physics runs in fixed steps, whatever the screen's refresh rate. */
const STEP = 1 / 120;
const PASSES = 8;
/** The page is left alone this long after it opens, milliseconds. */
const START_AFTER = 900;
/** Seconds between one drop and the next on a screen 1000px wide. A wider
    screen gets them sooner, so the rain is as dense everywhere. */
const DROP_EVERY = 0.34;
/** How long a drop may lie on a piece of the page before it slips behind it. */
const REST_LIMIT = 2.4;
/** A drop that slips behind the page stays there at least this long, ms:
    time enough to sink into whatever it was lying on. */
const BEHIND_FOR = 300;
/** Fastest a drop leaves the hand when thrown, px per second. */
const MAX_THROW = 2600;
/** The page's layout is read again at least this often while it rains, ms. */
const MEASURE_EVERY = 2500;

/** What counts as a solid piece of the page, */
const SOLIDS = "h1,h2,h3,h4,h5,h6,p,blockquote,li,img,video,button,a,article,[data-rain-solid]";
/** unless it is inside one of these. */
const NOT_SOLID = "[data-rain-ignore],.tech-rain,.tech-rain-toggle";
/** Text is solid where its letters are, not across its whole block. */
const TEXT = /^(H[1-6]|P|BLOCKQUOTE)$/;

const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value));
const between = (low: number, high: number) => low + Math.random() * (high - low);

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const watchMotion = (onChange: () => void) => {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** The box around an element's letters, in viewport coordinates. */
function inkOf(element: Element, range: Range) {
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.nodeValue || !node.nodeValue.trim()) continue;
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) {
      if (rect.width < 1 || rect.height < 1) continue;
      left = Math.min(left, rect.left);
      top = Math.min(top, rect.top);
      right = Math.max(right, rect.right);
      bottom = Math.max(bottom, rect.bottom);
    }
  }
  return right > left ? { left, top, right, bottom } : null;
}

/** What an ancestor does to the things inside it that stick out of it. */
interface Frame {
  left: number;
  top: number;
  right: number;
  bottom: number;
  clipsX: boolean;
  clipsY: boolean;
  /** Small enough to be one object, such as a card or a strip of logos. */
  object: boolean;
}

/**
 * Cuts a shape down to what its ancestors let show. A small ancestor that
 * clips its contents, such as a scrolling strip of logos, is taken as the
 * solid thing itself, so nothing falls into it or lands on parts of it that
 * are out of view. Returns null when nothing of the shape shows.
 */
function shownPart(element: Element, shape: Box, frames: Map<Element, Frame | null>): Box | null {
  let { left, top, right, bottom } = shape;
  for (let parent = element.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
    let frame = frames.get(parent);
    if (frame === undefined) {
      const style = getComputedStyle(parent);
      const clipsX = style.overflowX !== "visible";
      const clipsY = style.overflowY !== "visible";
      if (clipsX || clipsY) {
        const rect = parent.getBoundingClientRect();
        frame = {
          left: rect.left,
          top: rect.top,
          right: rect.right,
          bottom: rect.bottom,
          clipsX,
          clipsY,
          object:
            rect.height <= window.innerHeight * 0.6 &&
            rect.width * rect.height <= window.innerWidth * window.innerHeight * 0.3,
        };
      } else {
        frame = null;
      }
      frames.set(parent, frame);
    }
    if (!frame) continue;
    if (frame.object) {
      ({ left, top, right, bottom } = frame);
      continue;
    }
    if (frame.clipsX) {
      left = Math.max(left, frame.left);
      right = Math.min(right, frame.right);
    }
    if (frame.clipsY) {
      top = Math.max(top, frame.top);
      bottom = Math.min(bottom, frame.bottom);
    }
    if (right - left < 8 || bottom - top < 8) return null;
  }
  return { left, top, right, bottom };
}

/** The header's pills. Wrappers that span the screen are looked into. */
function pillsOf(element: Element, into: Box[]) {
  for (const child of element.children) {
    const rect = child.getBoundingClientRect();
    if (rect.width < 8 || rect.height < 8) continue;
    if (rect.width > window.innerWidth * 0.9) pillsOf(child, into);
    else into.push({ left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom });
  }
}

/**
 * The technology rain of the About page. Logos fall from the top of the
 * screen and treat the page as solid. They bounce and roll off its headings,
 * text, badges and cards, and off the navigation above it, carry on down the
 * page, and come to rest on the footer, which is the ground. Each one can be
 * picked up, dragged and thrown.
 *
 * It belongs to the page it is rendered in and to nothing else: the layer is
 * a child of that page's container, the world is measured from that
 * container's corner, and leaving the page stops the loop and removes every
 * listener and observer. Coming back starts a new world.
 *
 * The world is the whole page, not the screen, so the drops scroll with it.
 * Only the part near the screen is measured for collisions. Out of sight, a
 * drop that has been left above catches up, and one below falls straight to
 * the ground.
 *
 * It rains for as long as the footer is out of sight, by sending drops that
 * have landed there round again. Once the footer is on screen they stay, so
 * the pile builds up and the loop stops when everything has settled.
 *
 * Nothing on the page is moved or changed. With reduced motion there is no
 * rain at all.
 */
export default function TechRain() {
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [raining, setRaining] = useState(true);
  // On the server, and until the browser has been asked: no rain.
  const reduced = useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(MOTION_QUERY).matches,
    () => true
  );

  useEffect(() => {
    const root = rootRef.current;
    // The page the rain belongs to: the layer's parent, which it covers.
    const host = root?.parentElement;
    if (!root || !host || !raining) return;
    const tip = root.querySelector<HTMLElement>(".tech-tip");
    if (!tip) return;
    const tipName = tip.querySelector(".tech-tip-name");
    const tipGroup = tip.querySelector(".tech-tip-group");

    // Smaller screens get smaller drops, and fewer of them.
    const small = window.innerWidth < 640;
    const medium = window.innerWidth < 1024;
    const radius = small ? 17 : medium ? 20 : 23;
    const drops = Array.from(root.querySelectorAll<HTMLElement>(".tech-drop")).slice(
      0,
      small ? 18 : medium ? 28 : TECH.length
    );
    const count = drops.length;
    root.style.setProperty("--tech-drop", `${radius * 2}px`);
    const dropEvery = clamp((DROP_EVERY * 1000) / window.innerWidth, 0.17, DROP_EVERY) * 1000;

    const discs = drops.map(() => createDisc(radius));
    // The world is the page: x and y are measured from its top left corner.
    const world = createWorld(host.clientWidth, host.offsetHeight, discs);
    /** Where that corner is in the document. */
    let originX = 0;
    let originY = 0;
    /** Seconds each drop has lain on the page. */
    const rest = new Float32Array(count);
    const shown = new Uint8Array(count);
    const behind = new Uint8Array(count);
    const behindSince = new Float64Array(count);
    const nudged = new Float64Array(count);
    /** The header's pills: fixed to the screen, so they move down the page. */
    let pinnedRects: Box[] = [];
    let pinnedBoxes: Box[] = [];
    const range = document.createRange();

    let frame = 0;
    let last = 0;
    let owed = 0;
    let nextDrop = 0;
    let turn = 0;
    let measuredAt = 0;
    let measuredScroll = 0;
    let stale = true;
    let hovered = -1;
    let held = -1;
    let heldPointer = -1;
    let pointerX = 0;
    let pointerY = 0;
    let grabX = 0;
    let grabY = 0;
    let tipTimer = 0;

    // ---- the page as solid ground ---------------------------------------
    const measure = (now: number) => {
      measuredAt = now;
      measuredScroll = window.scrollY;
      stale = false;
      const view = window.innerHeight;
      const page = root.getBoundingClientRect();
      originX = page.left + window.scrollX;
      originY = page.top + window.scrollY;

      // The ground is the top of the footer, which is where the page ends.
      world.width = root.clientWidth;
      const footer = document.querySelector("footer");
      world.ground =
        (footer ? footer.getBoundingClientRect().top : host.getBoundingClientRect().bottom) -
        page.top;

      // Only what is on screen or about to be: further off, drops do not
      // collide with the page anyway.
      const from = -view * 0.75;
      const to = view * 1.75;
      const found: Box[] = [];
      const frames = new Map<Element, Frame | null>();
      for (const element of host.querySelectorAll<HTMLElement>(SOLIDS)) {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < from || rect.top > to || rect.width < 14 || rect.height < 12) continue;
        // As big as the screen: a wrapper, not an object.
        if (rect.height > view * 0.95 && rect.width > world.width * 0.5) continue;
        if (element.closest(NOT_SOLID)) continue;
        if (
          element.checkVisibility &&
          !element.checkVisibility({ opacityProperty: true, visibilityProperty: true })
        ) {
          continue;
        }

        const lettersOnly =
          TEXT.test(element.tagName) || (element.tagName === "LI" && !element.firstElementChild);
        const whole = lettersOnly ? inkOf(element, range) : rect;
        const shape = whole && shownPart(element, whole, frames);
        if (!shape || shape.bottom < from || shape.top > to) continue;
        const top = shape.top - page.top;
        if (top >= world.ground) continue;
        found.push({
          left: shape.left - page.left,
          top,
          right: shape.right - page.left,
          bottom: Math.min(shape.bottom - page.top, world.ground),
        });
      }

      // Whatever lies inside something bigger adds nothing.
      found.sort(
        (a, b) => (b.right - b.left) * (b.bottom - b.top) - (a.right - a.left) * (a.bottom - a.top)
      );
      const kept: Box[] = [];
      for (const box of found) {
        const inside = kept.some(
          (big) =>
            box.left >= big.left - 2 &&
            box.right <= big.right + 2 &&
            box.top >= big.top - 2 &&
            box.bottom <= big.bottom + 2
        );
        if (!inside) kept.push(box);
      }

      pinnedRects = [];
      const header = document.querySelector(".header-fixed");
      if (header) pillsOf(header, pinnedRects);
      pinnedBoxes = pinnedRects.map((rect) => ({
        left: rect.left - page.left,
        top: rect.top - page.top,
        right: rect.right - page.left,
        bottom: rect.bottom - page.top,
      }));
      world.boxes = kept.concat(pinnedBoxes);
    };

    /** Does the drop overlap any piece of the page? */
    const overlaps = (d: Disc) => {
      const reach = d.radius - 1;
      for (const box of world.boxes) {
        const dx = clamp(d.x, box.left, box.right) - d.x;
        const dy = clamp(d.y, box.top, box.bottom) - d.y;
        if (dx * dx + dy * dy < reach * reach) return true;
      }
      return false;
    };

    /** In front of the page, or slipped behind it. */
    const setBehind = (index: number, on: boolean) => {
      discs[index].ghost = on;
      if ((behind[index] === 1) === on) return;
      if (on) behindSince[index] = performance.now();
      behind[index] = on ? 1 : 0;
      drops[index].classList.toggle("is-behind", on);
    };

    // ---- drawing -----------------------------------------------------------
    const placeTip = () => {
      const index = held >= 0 ? held : hovered;
      if (index < 0) return;
      const d = discs[index];
      // Above the drop, or below it where the screen's top is in the way.
      const below = d.y - d.radius - (window.scrollY - originY) < 52;
      const x = clamp(d.x, 80, Math.max(80, world.width - 80));
      const y = below ? d.y + d.radius + 10 : d.y - d.radius - 10;
      tip.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, ${below ? "0" : "-100%"})`;
    };

    const draw = (top: number, view: number) => {
      for (let i = 0; i < count; i += 1) {
        const d = discs[i];
        const visible = d.active && d.y + radius > top - 80 && d.y - radius < top + view + 80;
        if (visible !== (shown[i] === 1)) {
          shown[i] = visible ? 1 : 0;
          drops[i].classList.toggle("is-out", visible);
        }
        if (visible) {
          drops[i].style.transform = `translate3d(${(d.x - radius).toFixed(1)}px, ${(d.y - radius).toFixed(1)}px, 0) rotate(${d.angle.toFixed(3)}rad)`;
        }
      }
      placeTip();
    };

    // ---- the rain ----------------------------------------------------------
    /** Starts one drop falling from just above the screen. */
    const letFall = (top: number, view: number) => {
      let index = discs.findIndex((d) => !d.active);
      if (index < 0) {
        // All of them are out: take one that has landed out of sight below.
        for (let k = 0; k < count; k += 1) {
          const i = (turn + k) % count;
          const d = discs[i];
          if (!d.held && Math.abs(d.vy) < 30 && d.y - radius > top + view + 200) {
            index = i;
            turn = i + 1;
            break;
          }
        }
      }
      if (index < 0) return false;

      const d = discs[index];
      d.x = between(radius, world.width - radius);
      d.y = top - radius - between(0, 60);
      d.vx = between(-50, 50);
      d.vy = between(120, 320);
      d.spin = between(-4, 4);
      d.angle = between(-0.6, 0.6);
      d.active = true;
      d.held = false;
      rest[index] = 0;
      setBehind(index, false);

      // Its logo is only fetched when it first falls.
      const image = drops[index].querySelector("img");
      if (image && !image.getAttribute("src") && image.dataset.src) image.src = image.dataset.src;
      return true;
    };

    const canFall = (top: number, view: number) =>
      discs.some(
        (d) =>
          !d.active || (!d.held && Math.abs(d.vy) < 30 && d.y - radius > top + view + 200)
      );

    /** Keeps the drop in hand under the pointer, also while the page scrolls. */
    const aim = () => {
      if (held < 0) return;
      const d = discs[held];
      const top = window.scrollY - originY;
      d.holdX = clamp(pointerX + window.scrollX - originX + grabX, radius, world.width - radius);
      d.holdY = clamp(
        pointerY + top + grabY,
        top + radius,
        Math.min(top + window.innerHeight, world.ground) - radius
      );
    };

    const tick = (now: number) => {
      frame = 0;
      const elapsed = Math.min(0.05, (now - last) / 1000);
      last = now;
      const scrollY = window.scrollY;
      const view = window.innerHeight;

      if (
        stale ||
        now - measuredAt > MEASURE_EVERY ||
        Math.abs(scrollY - measuredScroll) > view * 0.25
      ) {
        measure(now);
      }
      /** The top of the screen, measured down the page. */
      const top = scrollY - originY;
      for (let i = 0; i < pinnedBoxes.length; i += 1) {
        pinnedBoxes[i].top = pinnedRects[i].top + top;
        pinnedBoxes[i].bottom = pinnedRects[i].bottom + top;
      }
      aim();

      if (now >= nextDrop) {
        if (letFall(top, view)) wake(world);
        nextDrop = now + dropEvery * between(0.6, 1.4);
      }

      for (let i = 0; i < count; i += 1) {
        const d = discs[i];
        if (!d.active || d.held) continue;

        // Left behind above the screen: it catches up, out of sight.
        if (d.y + radius < top - view * 0.6) {
          d.y = top - radius - between(0, 80);
          d.vx = between(-40, 40);
          d.vy = between(120, 320);
          rest[i] = 0;
          setBehind(i, false);
          wake(world);
          continue;
        }

        // Out of sight below: straight down to the ground, behind the page.
        if (d.y - radius > top + view + 60) {
          if (!d.ghost) {
            setBehind(i, true);
            wake(world);
          }
          rest[i] = 0;
          // Nobody sees the middle of a long page: it skips to the last
          // stretch above the ground and lands from there.
          const lastStretch = world.ground - view * 1.2;
          if (d.y < lastStretch && lastStretch - radius > top + view + 60) d.y = lastStretch;
          continue;
        }

        // Behind the page: back in front once it is clear of everything.
        if (d.ghost) {
          if (now - behindSince[i] > BEHIND_FOR && !overlaps(d)) setBehind(i, false);
          continue;
        }

        // Lying on a piece of the page: after a while it slips behind it
        // and carries on down, so nothing sits over the content for long.
        if (d.onBox && d.vx * d.vx + d.vy * d.vy < 1600) {
          rest[i] += elapsed;
          if (rest[i] > REST_LIMIT) {
            rest[i] = 0;
            setBehind(i, true);
            wake(world);
          }
        } else if (rest[i] > 0) {
          rest[i] = Math.max(0, rest[i] - elapsed * 2);
        }
      }

      owed += elapsed;
      let steps = 0;
      while (owed >= STEP && steps < 6) {
        step(world, STEP, PASSES);
        owed -= STEP;
        steps += 1;
      }
      if (steps === 6) owed = 0;
      draw(top, view);

      // Carry on while anything moves, is held, or can still fall.
      if (!world.asleep || held >= 0 || canFall(top, view)) {
        frame = requestAnimationFrame(tick);
      }
    };

    /** Starts the loop if it has stopped. It stops itself when all is still. */
    const run = () => {
      if (frame) return;
      last = performance.now();
      owed = 0;
      frame = requestAnimationFrame(tick);
    };

    const disturb = () => {
      wake(world);
      run();
    };

    // ---- tooltip -------------------------------------------------------------
    const showTip = (index: number) => {
      window.clearTimeout(tipTimer);
      if (tipName) tipName.textContent = TECH[index].name;
      if (tipGroup) tipGroup.textContent = TECH[index].group;
      placeTip();
      tip.classList.add("is-shown");
    };
    const hideTip = () => {
      if (held >= 0 || hovered >= 0) return;
      tip.classList.remove("is-shown");
    };

    // ---- hands ---------------------------------------------------------------
    const indexAt = (target: EventTarget | null) => {
      const drop = target instanceof Element ? target.closest<HTMLElement>(".tech-drop") : null;
      return drop ? Number(drop.dataset.index) : -1;
    };

    /** Lets go of the drop in hand, which keeps the speed it had. */
    const letGo = () => {
      if (held < 0) return;
      const index = held;
      const d = discs[index];
      const drop = drops[index];
      d.held = false;
      const speed = Math.hypot(d.vx, d.vy);
      if (speed > MAX_THROW) {
        d.vx *= MAX_THROW / speed;
        d.vy *= MAX_THROW / speed;
      }
      drop.classList.remove("is-held");
      if (drop.hasPointerCapture(heldPointer)) drop.releasePointerCapture(heldPointer);
      held = -1;
      heldPointer = -1;
      // Let go over a piece of the page: it drops behind it.
      if (overlaps(d)) setBehind(index, true);
      rest[index] = 0;
      disturb();
    };

    const onDown = (event: PointerEvent) => {
      const index = indexAt(event.target);
      if (index < 0 || index >= count || held >= 0 || !discs[index].active) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();

      const d = discs[index];
      held = index;
      heldPointer = event.pointerId;
      pointerX = event.clientX;
      pointerY = event.clientY;
      grabX = d.x - (pointerX + window.scrollX - originX);
      grabY = d.y - (pointerY + window.scrollY - originY);
      d.held = true;
      d.holdX = d.x;
      d.holdY = d.y;
      setBehind(index, false);
      drops[index].setPointerCapture(event.pointerId);
      drops[index].classList.add("is-held");
      showTip(index);
      disturb();
    };

    const onMove = (event: PointerEvent) => {
      if (held < 0 || event.pointerId !== heldPointer) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      aim();
      disturb();
    };

    const onUp = (event: PointerEvent) => {
      if (event.pointerId !== heldPointer) return;
      const touch = event.pointerType !== "mouse";
      letGo();
      // A finger has no hover to leave: the name lingers, then goes.
      if (touch) {
        window.clearTimeout(tipTimer);
        tipTimer = window.setTimeout(hideTip, 1300);
      } else {
        hideTip();
      }
    };

    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const index = indexAt(event.target);
      if (index < 0 || index >= count || index === hovered || !discs[index].active) return;
      hovered = index;
      showTip(index);

      // A resting drop gives a little hop under the cursor, now and then.
      const now = performance.now();
      const d = discs[index];
      if (held < 0 && d.touching && now - nudged[index] > 700) {
        nudged[index] = now;
        d.vy -= 150;
        d.spin += Math.random() < 0.5 ? -3 : 3;
        disturb();
      }
    };

    const onOut = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const index = indexAt(event.target);
      if (index < 0 || index !== hovered) return;
      if (indexAt(event.relatedTarget) === index) return;
      hovered = -1;
      hideTip();
    };

    // ---- the page changing under it -----------------------------------------
    const onScroll = () => run();
    const onResize = () => {
      stale = true;
      disturb();
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(document.body);

    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    root.addEventListener("lostpointercapture", onUp);
    root.addEventListener("pointerover", onOver);
    root.addEventListener("pointerout", onOut);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onScroll);

    const startTimer = window.setTimeout(run, START_AFTER);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(tipTimer);
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      root.removeEventListener("lostpointercapture", onUp);
      root.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerout", onOut);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onScroll);
      tip.classList.remove("is-shown");
      for (const drop of drops) drop.classList.remove("is-out", "is-behind", "is-held");
    };
  }, [raining, reduced]);

  // The switch stays on the page too: it steps aside where the page ends.
  useEffect(() => {
    const toggle = toggleRef.current;
    const host = toggle?.parentElement;
    if (!toggle || !host) return;
    const place = () => {
      const pageEnd = host.getBoundingClientRect().bottom;
      toggle.classList.toggle("is-tucked", pageEnd < window.innerHeight - 4);
    };
    place();
    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place);
      window.removeEventListener("resize", place);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <>
      <div ref={rootRef} className="tech-rain" aria-hidden="true">
        {TECH.map((tech, index) => {
          const Icon = tech.icon;
          return (
            <div
              key={tech.name}
              data-index={index}
              className={tech.logo ? "tech-drop" : "tech-drop is-concept"}
            >
              <span className="tech-drop-face">
                {tech.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img data-src={`/assets/myTechStack/${tech.logo}`} alt="" draggable={false} decoding="async" />
                ) : Icon ? (
                  <Icon strokeWidth={1.9} />
                ) : null}
              </span>
            </div>
          );
        })}

        <div className="tech-tip font-outfit">
          <span className="tech-tip-name" />
          <span className="tech-tip-group" />
        </div>
      </div>

      <button
        ref={toggleRef}
        type="button"
        className="tech-rain-toggle"
        onClick={() => setRaining((value) => !value)}
        aria-pressed={raining}
        aria-label={raining ? "Stop the technology rain" : "Start the technology rain"}
        title={raining ? "Stop the technology rain" : "Start the technology rain"}
      >
        {raining ? <CloudRain size={17} strokeWidth={2} /> : <CloudOff size={17} strokeWidth={2} />}
      </button>
    </>
  );
}
