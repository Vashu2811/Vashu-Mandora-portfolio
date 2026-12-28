"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DotsBounceIcon2 } from "./DotsBounceIcon2";
import { ThemeToggle } from "./ThemeToggle";
import { useIsMobile } from "@/hooks/use-mobile";
import { GlassButton } from "./ui/glass-button";
import { useDarkMode } from "@/hooks/use-dark-mode";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const navItems = [
  { name: "Work", path: "/work" },
  { name: "About", path: "/about" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDesktopMenuOpen, setIsDesktopMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setIsDesktopMenuOpen(false);
        setIsHovered(false);
      }
    }

    if (isOpen || isDesktopMenuOpen || isHovered) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, isDesktopMenuOpen, isHovered]);

  // Close menus on navigation without cascading effect renders
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsDesktopMenuOpen(false);
    setIsHovered(false);
    setIsOpen(false);
  }

  // GSAP ScrollTrigger for smooth directional scroll detection
  useGSAP(
    () => {
      const trigger = ScrollTrigger.create({
        start: "top top",
        end: "max",
        onUpdate: (self) => {
          const scrollY = self.scroll();
          // When scrolling down past 60px -> hide nav pill, morph button into menu
          if (scrollY > 60 && self.direction === 1) {
            setIsScrolled(true);
          } else if (self.direction === -1 || scrollY <= 30) {
            // When scrolling up or near top -> show nav pill smoothly
            setIsScrolled(false);
            setIsDesktopMenuOpen(false);
            setIsHovered(false);
          }
        },
      });

      const handleNativeScroll = () => {
        const scrollY = window.scrollY;
        if (scrollY <= 20) {
          setIsScrolled(false);
          setIsDesktopMenuOpen(false);
          setIsHovered(false);
        }
      };

      window.addEventListener("scroll", handleNativeScroll, { passive: true });

      return () => {
        trigger.kill();
        window.removeEventListener("scroll", handleNativeScroll);
      };
    },
    { scope: headerRef }
  );

  const isDark = useDarkMode();

  return (
    <header
      ref={headerRef}
      className={`header-fixed ${
        isMobile ? "flex justify-center" : "hidden md:flex"
      }`}
    >
      {isMobile ? (
        /* MOBILE VIEW */
        <div
          className="flex items-start justify-center gap-2 px-4 max-w-sm pointer-events-auto"
        >
          {/* Main Expandable Glass Pill (Top corners remain completely fixed) */}
          <div
            className="relative flex flex-col bg-white/25 dark:bg-[#14140f]/60 backdrop-blur-2xl border border-white/50 dark:border-white/20 shadow-[inset_0_2px_3px_rgba(255,255,255,0.7),inset_0_-2px_4px_rgba(0,0,0,0.2),0_10px_30px_rgba(0,0,0,0.15)] rounded-[26px] overflow-hidden transition-colors"
          >

            {/* Top Row: Profile Pill Header (Static, zero top border morphing) */}
            <div className="relative z-10 flex items-center justify-center px-3.5 py-2 min-h-[50px] w-full">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 hover:opacity-90 transition-opacity"
              >
                <div className="w-7 h-7 rounded-full overflow-hidden border border-black/10 dark:border-white/20 shrink-0 bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center">
                  <Image
                    src="/new-photo.jpg"
                    alt="VM"
                    width={28}
                    height={28}
                    className="object-cover w-full h-full"
                  />
                </div>
                <span className="text-xs font-bold font-outfit tracking-tight text-gray-900 dark:text-white whitespace-nowrap">
                  Vashu Mandora
                </span>
              </Link>

              {isOpen && (
                <div className="flex items-center gap-1.5 pl-2 shrink-0">
                  <ThemeToggle />
                </div>
              )}
            </div>

            {/* Tissue Paper Pull Reveal: Smooth downward pull & reveal */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: 0.32,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative z-10 overflow-hidden w-full"
                >
                  <motion.nav
                    initial={{ y: -35, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -25, opacity: 0 }}
                    transition={{
                      duration: 0.28,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex flex-col items-center gap-1 px-3 pb-3.5 w-full"
                  >
                    <div className="flex flex-col gap-1 w-full text-center py-1">
                      {navItems.map((item, idx) => (
                        <motion.div
                          key={item.path}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.03 * idx,
                            duration: 0.22,
                            ease: "easeOut",
                          }}
                        >
                          <Link
                            href={item.path}
                            onClick={() => setIsOpen(false)}
                            className={`block py-3 px-4 rounded-2xl text-sm font-bold transition-all ${
                              pathname === item.path
                                ? " text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] font-black"
                                : "text-gray-700 dark:text-gray-300 font-black"
                            }`}
                          >
                            {item.name}
                          </Link>
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.14, duration: 0.22 }}
                      className="w-full pt-2 mb-2"
                    >
                      <GlassButton
                        onClick={() => { router.push("/resume"); setIsOpen(false)}}
                        showShadow={false}
                        size="sm"
                        intensity={isDark ? "subtle" : "intense"}
                        className="w-full"
                        contentClassName="w-full text-center font-black text-sm"
                      >
                          Resume
                      </GlassButton>
                    </motion.div>
                  </motion.nav>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Menu Toggle Button (Side by side) */}
          {!isOpen ? (
            <GlassButton
              size="icon"
              showShadow={false}
              intensity={isDark ? "subtle" : "intense"}
              onClick={() => setIsOpen(!isOpen)}
              className="shrink-0 h-[50px] w-[50px] pointer-events-auto"
              buttonClassName="h-[50px] w-[50px]"
              title={isOpen ? "Close Menu" : "Open Menu"}
            >
              <DotsBounceIcon2 size={18} />
            </GlassButton>
          ) : null}
        </div>
      ) : null}

      {/* DESKTOP VIEW: Adaptive Scroll Pills ====================================== */}
      <div className="hidden md:flex items-center justify-center gap-3 pointer-events-auto relative">
        {/* Profile Pill */}
        <Link
          href="/"
          className="relative isolate flex items-center gap-3 rounded-full border border-white/40 dark:border-white/20 bg-white/25 dark:bg-[#14140f]/60 backdrop-blur-xl px-4 py-2 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.6),inset_0_-1px_3px_rgba(0,0,0,0.2),0_6px_20px_rgba(0,0,0,0.1)] hover:bg-white/35 dark:hover:bg-[#14140f]/80 transition-all duration-300 pointer-events-auto group"
        >
          <div className="relative z-10 w-8 h-8 rounded-full overflow-hidden flex items-center justify-center">
            <Image
              src="/new-photo.jpg"
              alt="VM"
              width={32}
              height={32}
              className="object-cover w-full h-full"
            />
          </div>
          <span className="relative z-10 text-sm font-outfit font-semibold tracking-tight text-gray-900 dark:text-white whitespace-nowrap">
            Vashu Mandora
          </span>
        </Link>

        {/* Navigation Pill (Smooth Right-to-Left Hide on Scroll Down, Left-to-Right Show on Scroll Up) */}
        <AnimatePresence initial={false}>
          {!isScrolled && (
            <motion.nav
              key="desktop-nav-pill"
              initial={{ opacity: 0, scaleX: 0, x: -10, width: 0 }}
              animate={{ opacity: 1, scaleX: 1, x: 0, width: "auto" }}
              exit={{ opacity: 0, scaleX: 0, x: -15, width: 0 }}
              style={{ transformOrigin: "left center" }}
              transition={{
                duration: 0.38,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative isolate flex items-center gap-1.5 rounded-full border border-white/40 dark:border-white/20 bg-white/25 dark:bg-[#14140f]/60 backdrop-blur-xl px-3 py-1.5 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.6),inset_0_-1px_3px_rgba(0,0,0,0.2),0_6px_20px_rgba(0,0,0,0.1)] pointer-events-auto overflow-hidden whitespace-nowrap"
            >
              <ul className="relative z-10 flex items-center gap-1 list-none m-0 p-0">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      className={`py-1.5 px-4 rounded-full text-sm font-bold transition-all ${
                        pathname === item.path
                          ? "nav-link active text-transparent bg-[linear-gradient(90deg,var(--brand-accent)_0%,rgb(255,255,255)_200%)] bgj-[length:200%_auto] bg-clip-text [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] border border-[rgba(var(--brand-accent-rgb),0.4)] shadow-[0_0_10px_rgba(var(--brand-accent-rgb),0.1)] animate-shine-green"
                          : "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))} 
                <GlassButton onClick={() => { router.push("/resume")}} type="button" size="sm" intensity="subtle" className="relative isolate inline-flex items-center justify-center border-1 border-gray-400 rounded-full border border-white/60 dark:border-white/60 bg-black dark:bg-white/40 backdrop-blur-xl text-xs font-bold text-white dark:text-black hover:bg-black dark:hover:bg-white/75 transition-all duration-300 active:scale-95">
                    Resume
                </GlassButton>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Morphing Pill Button: ThemeToggle (when top/scrolling up) <-> DotsBounceIcon2 (when scrolled down) */}
        <div
          className="relative isolate"
          onMouseEnter={() => {
            if (isScrolled) setIsHovered(true);
          }}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className="relative isolate flex items-center justify-center w-[50px] h-[50px] rounded-full border border-white/40 dark:border-white/20 bg-white/25 dark:bg-[#14140f]/60 backdrop-blur-xl shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.6),inset_0_-1px_3px_rgba(0,0,0,0.2),0_6px_20px_rgba(0,0,0,0.1)] pointer-events-auto overflow-hidden"
          >
            <AnimatePresence initial={false}>
              {!isScrolled ? (
                <motion.div
                  key="theme-toggle-desktop"
                  initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <ThemeToggle />
                </motion.div>
              ) : (
                <motion.button
                  key="menu-dots-desktop"
                  initial={{ opacity: 0, scale: 0.5, rotate: 45 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.5, rotate: -45 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  onClick={() => setIsDesktopMenuOpen((prev) => !prev)}
                  className="absolute inset-0 flex items-center justify-center text-foreground hover:scale-105 active:scale-95 transition-transform"
                  title={isDesktopMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
                  aria-label="Toggle navigation menu"
                >
                  <DotsBounceIcon2 size={18} />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Floating Dropdown Menu (Opened on hover or click) */}
          <AnimatePresence>
            {isScrolled && (isDesktopMenuOpen || isHovered) && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.92 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-[60px] right-0 z-50 min-w-[210px] flex flex-col gap-1 p-2.5 rounded-2xl bg-white/40 dark:bg-[#14140f]/85 backdrop-blur-2xl border border-white/50 dark:border-white/20 shadow-[inset_0_2px_3px_rgba(255,255,255,0.7),inset_0_-2px_4px_rgba(0,0,0,0.2),0_15px_35px_rgba(0,0,0,0.3)] pointer-events-auto before:absolute before:-top-3 before:left-0 before:right-0 before:h-3 before:content-['']"
              >
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => {
                      setIsDesktopMenuOpen(false);
                      setIsHovered(false);
                    }}
                    className={`flex py-2 px-3.5 justify-center rounded-xl text-sm font-bold transition-all ${
                      pathname === item.path
                        ? " text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)] font-extrabold"
                        : "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}

                <GlassButton type="button" onClick={() => { router.push("/resume"); setIsDesktopMenuOpen(false);
                      setIsHovered(false);}} size="sm" className="my-2 rounded-xl text-xs font-black text-center">
                    Resume
                </GlassButton>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
