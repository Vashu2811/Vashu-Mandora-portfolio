"use client";

import React, { useState, useEffect } from "react";
import { CornerDownRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import dynamic from "next/dynamic";
import SplitText from "./SplitText";
import Image from "next/image";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { GlassButton } from "@/components/ui/glass-button";
import Strands from "./Strands";



const SectionLabel = dynamic(() => import("./SectionLabel"));

const images = [
  "/new-photo.jpg",
];

const AboutSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const ismobile = useIsMobile();

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return ismobile ? (
    <section className="section-padded">
      <div className="flex flex-col items-center mb-10">
        <SectionLabel text="About Me" />
        <h2
          className="about-head-main-mobile flex"
          style={{ marginBottom: "0", paddingBottom: "0" }}
        >
          <SplitText className="about-head-main-mobile" text="Hello" />

          <span style={{ color: "var(--gray-400)", paddingBottom: 0 }}>
            <SplitText
              className="about-head-main-mobile about-head-main-gray"
              text="!"
            />
          </span>
          <span
            className="waving-hand"
            style={{ paddingLeft: "1rem", paddingBottom: 0 }}
          >
            👋
          </span>
        </h2>

        <h2>
          <SplitText className="about-head-main-mobile-last" text="I'm" />
        </h2>
        <span>
          <DiaTextReveal
            className="about-head-main-mobile-last"
            text="Vashu Mandora"
            colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]}
          />
        </span>
      </div>

      <div
        className="about-main-card"
        style={{
          padding: ismobile ? undefined : " 4rem 6rem",
          borderRadius: ismobile ? "1rem" : undefined,
        }}
      >
        {/* Left: 3D Prism Image Carousel */}
        <div
          className=""
          style={{ marginRight: ismobile ? "2.5rem" : "10rem" }}
        >
          <div
            className="coverflow-container"
            style={
              ismobile
                ? {
                    position: "relative",
                    width: "12rem",
                    height: "17rem",
                    flexShrink: 0,
                    perspective: "360px",
                  }
                : undefined
            }
          >
            <div
              className="coverflow-wrapper"
              style={{
                opacity: loadedCount >= images.length ? 1 : 0,
                transition: "opacity 0.5s ease-in-out",
              }}
            >
              {images.map((img, i) => {
                // Calculate robust relative offset in range [-len/2, len/2]
                const length = images.length;
                const rawOffset = (i - activeIndex + length) % length;
                const normalizedOffset =
                  rawOffset > length / 2 ? rawOffset - length : rawOffset;

                return (
                  <motion.div
                    key={i}
                    className="coverflow-item"
                    animate={{
                      rotateY:
                        normalizedOffset === 0
                          ? 0
                          : normalizedOffset > 0
                          ? -45
                          : 45,
                      scale: normalizedOffset === 0 ? 1 : 0.82,
                      x: `${normalizedOffset * 45}%`, // Fully flanking side images
                      z: normalizedOffset === 0 ? 0 : -100,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.8,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    style={{
                      // Ensure center item is always on top, others ordered by proximity
                      zIndex: 10 - Math.abs(normalizedOffset),
                    }}
                  >
                    <Image
                      src={img}
                      alt="About Me"
                      fill
                      sizes="(max-width: 768px) 90vw, 400px"
                      loading="lazy"
                      onLoad={() => setLoadedCount((prev) => prev + 1)}
                      className="object-cover rounded-[1rem]"
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Info Cards */}
        <div className="about-info-col">
          <div
            className="info-card"
            style={{ padding: ismobile ? "2rem" : undefined }}
          >
            <h3 className="info-title">Vashu Mandora</h3>
            <p className="info-subtitle">
              Full-Stack Developer <strong>From Rajkot, Gujarat.</strong>
            </p>
          </div>

          <div
            className="info-card"
            style={{ padding: ismobile ? "2rem" : undefined }}
          >
            <p className="info-desc" style={{ fontSize: "12px" }}>
              Passionate Full-Stack Developer experienced in building responsive web applications, backend APIs, and AI-powered solutions with Next.js, FastAPI, and AWS.
            </p>
          </div>

          <div className="my-7 flex justify-center items-center">
          <GlassButton size="lg" contentClassName="flex items-center gap-2">
            <div className="absolute inset-x-0 -top-20 -bottom-20 pointer-events-none z-[5] flex items-center justify-center overflow-hidden">
                                  <Strands
                                    colors={["#F97316", "#7C3AED", "#06B6D4"]}
                                    count={5}
                                    speed={0.5}
                                    amplitude={0.9}
                                    waviness={1}
                                    thickness={0.7}
                                    glow={2.6}
                                    taper={0.5}
                                    spread={50}
                                    intensity={0.2}
                                    saturation={2}
                                    opacity={0.5}
                                    scale={1.3}
                                    glass={false}
                                    refraction={1}
                                    dispersion={1}
                                    glassSize={1}
                                    hueShift={0}
                                  />
                                </div>
            <Link href="/about" className="flex items-center gap-2 font-black z-30">
              <span>More About Me</span>
              <CornerDownRight size={23} />
            </Link>
          </GlassButton>
          </div>
        </div>
      </div>
    </section>
  ) : (
    <section className="section-padded">
      <div className="flex flex-col items-center mb-16">
        <SectionLabel text="About Me" />
        <h2 className="about-head-main" style={{ marginBottom: "0.5rem" }}>
          Hi !
          <span style={{ paddingLeft: "20px" }} className="waving-hand">
            👋
          </span>
        </h2>

        <h2 className="flex flex-col">
           <DiaTextReveal
            className="flex items-center justify-center my-3"
            text="I'm"
            colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]}
          />
          <DiaTextReveal
            className="about-head-main"
            text="Vashu Mandora"
            colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]}
          />
        </h2>
      </div>

      <div
        className="about-main-card"
        style={{
          padding: ismobile ? undefined : " 4rem 6rem",
          borderRadius: ismobile ? "1rem" : undefined,
        }}
      >
        {/* Left: 3D Prism Image Carousel */}
        <div className="" style={{ marginRight: ismobile ? 0 : "10rem" }}>
          <div
            className="coverflow-container"
            style={
              ismobile
                ? {
                    position: "relative",
                    width: "12rem",
                    height: "17rem",
                    flexShrink: 0,
                    perspective: "360px",
                  }
                : undefined
            }
          >
            <div
              className="coverflow-wrapper"
              style={{
                opacity: loadedCount >= images.length ? 1 : 0,
                transition: "opacity 0.5s ease-in-out",
              }}
            >
              {images.map((img, i) => {
                // Calculate robust relative offset in range [-len/2, len/2]
                const length = images.length;
                const rawOffset = (i - activeIndex + length) % length;
                const normalizedOffset =
                  rawOffset > length / 2 ? rawOffset - length : rawOffset;

                return (
                  <motion.div
                    key={i}
                    className="coverflow-item"
                    animate={{
                      rotateY:
                        normalizedOffset === 0
                          ? 0
                          : normalizedOffset > 0
                          ? -45
                          : 45,
                      scale: normalizedOffset === 0 ? 1 : 0.82,
                      x: `${normalizedOffset * 45}%`, // Fully flanking side images
                      z: normalizedOffset === 0 ? 0 : -100,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.8,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    style={{
                      // Ensure center item is always on top, others ordered by proximity
                      zIndex: 10 - Math.abs(normalizedOffset),
                    }}
                  >
                    <Image
                      src={img}
                      alt="About Me"
                      fill
                      sizes="(max-width: 1200px) 50vw, 500px"
                      loading="lazy"
                      onLoad={() => setLoadedCount((prev) => prev + 1)}
                      className="object-cover rounded-[1rem]"
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Info Cards */}
        <div className="about-info-col">
          <div
            className="info-card"
            style={{ padding: ismobile ? "2rem" : undefined }}
          >
            <h2 className="info-title">Vashu Mandora</h2>
            <p className="info-subtitle">
              Full-Stack Developer <strong>From Rajkot, Gujarat.</strong>
            </p>
          </div>

          <div
            className="info-card"
            style={{ padding: ismobile ? "2rem" : undefined }}
          >
            <p className="info-desc">
              Passionate Full-Stack Developer experienced in building responsive web applications, backend APIs, and AI-powered solutions with Next.js, Python, FastAPI, and AWS.
            </p>
          </div>

          <div className="flex justify-center items-center">
          <GlassButton size="lg" contentClassName="flex items-center gap-2" className="mt-4">
               <div className="absolute inset-x-0 -top-20 -bottom-20 pointer-events-none z-[5] flex items-center justify-center overflow-hidden">
                                  <Strands
                                    colors={["#F97316", "#7C3AED", "#06B6D4"]}
                                    count={5}
                                    speed={0.5}
                                    amplitude={0.9}
                                    waviness={1}
                                    thickness={0.7}
                                    glow={2.6}
                                    taper={0.5}
                                    spread={50}
                                    intensity={0.2}
                                    saturation={2}
                                    opacity={0.5}
                                    scale={1.3}
                                    glass={false}
                                    refraction={1}
                                    dispersion={1}
                                    glassSize={1}
                                    hueShift={0}
                                  />
                                </div>
            <Link href="/about" className="flex items-center gap-2 font-bold z-40">
              <span>More About Me</span>
              <CornerDownRight size={18} />
            </Link>
          </GlassButton>
        </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
