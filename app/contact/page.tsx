"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Redo2 } from "lucide-react";
import Image from "next/image";
import { useIsMobile } from "@/hooks/use-mobile";
import { DiaTextReveal } from "@/registry/magicui/dia-text-reveal";
import { GlassButton } from "@/components/ui/glass-button";
import Strands from "@/components/Strands";
import { useDarkMode } from "@/hooks/use-dark-mode";
import ScrollArrow from "@/components/ScrollArrow";
import ContactEntrance, {
  ContactEntranceArrow,
  ContactEntranceSide,
} from "@/components/contact/ContactEntrance";
import { ContactHoneypot, ContactSubmitLabel, ContactToast } from "@/components/ContactFormFeedback";
import { CONTACT_LIMITS } from "@/lib/contact";
import { useContactForm } from "@/hooks/use-contact-form";
import type { SocialProfile } from "@/components/ui/social-preview-dock";
import { hasVisibleTestimonials } from "@/lib/testimonials-data";

// const Testimonials = dynamic(
//   () => import("@/components/testimonials/TestimonialsSection"),
//   { ssr: false }
// );

const TestimonialsScanner = dynamic(
  () => import("@/components/testimonials/TestimonialsScannerSection"),
  { ssr: false }
);

const SocialPreviewDock = dynamic(
  () => import("@/components/ui/social-preview-dock").then((mod) => mod.SocialPreviewDock),
  { ssr: false }
);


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

export default function ContactPage() {
  const { status: formState, toast, dismissToast, handleSubmit, handleInput, formRef } = useContactForm();
  const isMobile = useIsMobile();
  const isDark = useDarkMode();
  // Kept here, not in the entrance, so it survives the phone/desktop swap.
  const [entrancePlayed, setEntrancePlayed] = useState(false);
  const markEntrancePlayed = useCallback(() => setEntrancePlayed(true), []);

  if (isMobile === undefined) return null;

  return (
    <>
      <ContactToast toast={toast} onDismiss={dismissToast} />
      {isMobile ? (
        <main>
          <section className="contact-section" style={{ paddingBottom: "0" }}>
            <div className="container">
              <ContactEntrance
                // A key per layout: the phone and desktop trees must not share
                // one instance, or the swap would leave half of it unanimated.
                key={isMobile ? "phone" : "desktop"}
                compact={isMobile}
                played={entrancePlayed}
                onPlayed={markEntrancePlayed}
              >
              <div className="footer-grid" style={{ marginBottom: 0 }}>
                {/* Left Content */}
                <ContactEntranceSide side="left">
                 <GlassButton
                    className="stat-label"
                    style={{ display: "block", marginBottom: "1.5rem" }}
                    showShadow={false}
                    showHighlight={false}
                    showShimmer={false}
                    showBottomGlow={false}
                    size={isMobile ? "md" : "lg"}
                    intensity="subtle"
                    borderStyle="soft"
                    shadow={isDark ? "subtle" : "intense"}
                    contentClassName="w-full h-full"
                    shape="pill"
                  >
                    Contact Me
                  </GlassButton>
                  <h1 style={{ fontSize: "3rem" }} className="contact-headline">
                    Let&apos;s build something{" "}
                    {!isDark ?
                      (<span className=" text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)]">
                        <DiaTextReveal textColor="#C89258" text={"extraordinary"} />
                      </span>) : (<span className=" text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)]">
                        <DiaTextReveal textColor="#EFBE8A" text={"extraordinary"} />
                      </span>)}{" "}
                    together.
                  </h1>
                  <p
                    className="about-text flex"
                    style={{ fontSize: "0.8rem", gap: "0.5rem" }}
                  >
                    <Redo2 style={{ transform: "scaleY(-1)" }} size={19} />
                    I&apos;m always open to new connections.
                  </p>

                  <div>
                    <a
                      href="mailto:mandoravashu57@gmail.com"
                      className="contact-info-item my-[3rem]"
                    >
                      <div
                        style={{
                          fontSize: "1rem",
                          width: "2rem",
                          height: "2rem",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                        className="contact-icon"
                      >
                        <Image
                          src="/assets/gmail.svg"
                          alt="Gmail"
                          width={40}
                          height={40}
                          className="object-contain rounded-full"
                        />
                      </div>
                      <div>
                        <p className="stat-label" style={{ fontSize: "13px" }}>
                          Email
                        </p>
                        <p style={{ fontWeight: 600, paddingTop: "0.5rem" }}>
                          mandoravashu57@gmail.com
                        </p>
                      </div>
                    </a>
                  </div>
                </ContactEntranceSide>
              </div>
              {/* Right Side: Form */}
              <ContactEntranceSide
                side="right"
                style={{
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  onInput={handleInput}
                  noValidate
                  className="contact-card-mobile bg-[#f9f9f7] dark:bg-[#131516] border border-[#e2e1d9] dark:border-[#393e41]"
                  style={{
                    borderRadius: "1rem",
                  }}
                >
                  <div className="form-group">
                    <label className="form-label text-[#2e3035] dark:text-[#d8d4cf]">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      maxLength={CONTACT_LIMITS.name}
                      required
                      className="form-input bg-[#ffffff] dark:bg-[#191b1d] border-[#e2e1d9] dark:border-[#393e41] text-[#0e1012] dark:text-[#d8d4cf] placeholder:text-[#9e9b95] dark:placeholder:text-[#6e6a64]"
                      style={{
                        fontSize: "12px",
                        paddingLeft: "1.5rem",
                      }}
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label text-[#2e3035] dark:text-[#d8d4cf]">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      maxLength={CONTACT_LIMITS.email}
                      required
                      className="form-input bg-[#ffffff] dark:bg-[#191b1d] border-[#e2e1d9] dark:border-[#393e41] text-[#0e1012] dark:text-[#d8d4cf] placeholder:text-[#9e9b95] dark:placeholder:text-[#6e6a64]"
                      style={{
                        fontSize: "12px",
                        paddingLeft: "1.5rem",
                      }}
                      placeholder="Enter your email"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label text-[#2e3035] dark:text-[#d8d4cf]">Your Message</label>
                    <textarea
                      name="message"
                      maxLength={CONTACT_LIMITS.message}
                      required
                      rows={5}
                      className="form-textarea bg-[#ffffff] dark:bg-[#191b1d] border-[#e2e1d9] dark:border-[#393e41] text-[#0e1012] dark:text-[#d8d4cf] placeholder:text-[#9e9b95] dark:placeholder:text-[#6e6a64]"
                      style={{
                        fontSize: "12px",
                        paddingLeft: "1.5rem",
                      }}
                      placeholder="Tell me about your project"
                    />
                  </div>

                  <ContactHoneypot />

                  <GlassButton
                    size="lg"
                    type="submit"
                    disabled={formState !== "idle"}
                    aria-busy={formState === "sending"}
                    className="w-full mt-4 mb-9"
                    contentClassName="w-full flex justify-center text-lg font-black bg-black/5 text-black dark:bg-white/10 dark:text-white"
                  >
                    <div className="absolute inset-x-0 -top-20 -bottom-20 pointer-events-none z-[-5] flex items-center justify-center overflow-hidden">
                      <Strands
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
                    <ContactSubmitLabel status={formState} />
                  </GlassButton>
                </form>
              </ContactEntranceSide>
              </ContactEntrance>
            </div>
            {/* <div className="mt-9">
              <Testimonials />
            </div> */}
            <div className="mt-9">
              <TestimonialsScanner />
            </div>
          </section>
        </main>
      ) : (
        <main>
          <section className="contact-section">
            <div className="container">
              <ContactEntrance
                // A key per layout: the phone and desktop trees must not share
                // one instance, or the swap would leave half of it unanimated.
                key={isMobile ? "phone" : "desktop"}
                compact={isMobile}
                played={entrancePlayed}
                onPlayed={markEntrancePlayed}
              >
              <div className="footer-grid" style={{ marginBottom: 0 }}>
                {/* Left Content */}
                <ContactEntranceSide side="left">
                  <GlassButton
                    className="stat-label"
                    style={{ display: "block", marginBottom: "1.5rem" }}
                    showShadow={false}
                    showHighlight={false}
                    showShimmer={false}
                    showBottomGlow={false}
                    size="lg"
                    intensity="subtle"
                    borderStyle="soft"
                    shadow={isDark ? "subtle" : "intense"}
                    contentClassName="w-full h-full"
                    shape="pill"
                  >
                    Contact Me
                  </GlassButton>
                  <h1 className="contact-headline mt-[4rem]">
                    Let&apos;s build something{" "}
                    {!isDark ? 
              (<span className=" text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)]">
                <DiaTextReveal textColor="#C89258" text={"extraordinary"} />
              </span>) : (<span className=" text-[var(--brand-accent-dark)] dark:text-[var(--brand-accent)]">
                <DiaTextReveal textColor="#EFBE8A" text={"extraordinary"} />
              </span>)}{" "}
                    together.
                  </h1>
                  <p className="about-text flex" style={{ gap: "0.5rem" }}>
                    <Redo2
                      style={{ transform: "scaleY(-1)" }}
                      size={isMobile ? 20 : 30}
                    />
                    I&apos;m always open to new connections.
                  </p>

                  <div className="mt-[3rem] flex justify-center items-center">
                    <SocialPreviewDock
                      profile={vashuProfile}
                      cardTransparent={false}
                      cardClassName="bg-[#f9f9f7] dark:bg-[#131516] border-2 border-black dark:border-white/30"
                      live
                    />
                  </div>
                    <a
                      href="mailto:mandoravashu57@gmail.com"
                      className="contact-info-item  flex justify-center items-cente"
                    >
                      <div className="contact-icon">
                        <motion.img src={`/assets/gmail.svg`} alt="Gmail"/>
                      </div>
                      <div>
                        <p className="stat-label">Email</p>
                        <p style={{ fontWeight: 600, paddingTop: "0.5rem" }}>
                          mandoravashu57@gmail.com
                        </p>
                      </div>
                    </a>
                  <ScrollArrow className="mt-[2rem]" />
                  <ContactEntranceArrow />
                </ContactEntranceSide>

                {/* Right Side: Form */}
                <ContactEntranceSide side="right">
                  <GlassButton
                    asChild
                    showHighlight={false}
                    showShimmer={false}
                    showBottomGlow={false}
                    size="lg"
                    className="w-full max-w-xl bg-[#f9f9f7] dark:bg-[#131516] border-[#e2e1d9] dark:border-[#393e41]"
                    shape="rounded"
                    intensity="subtle"
                    borderStyle="soft"
                    shadow={isDark ? "subtle" : "intense"}
                    contentClassName="w-full h-full"
                  >
                    <form
                      ref={formRef}
                      onSubmit={handleSubmit}
                      onInput={handleInput}
                      noValidate
                    >
                      <div className="form-group">
                        <label className="form-label text-[#2e3035] dark:text-[#d8d4cf]">Full Name</label>

                        <input
                          type="text"
                          name="name"
                          maxLength={CONTACT_LIMITS.name}
                          required
                          className="form-input bg-[#ffffff] dark:bg-[#191b1d] border-[#e2e1d9] dark:border-[#393e41] text-[#0e1012] dark:text-[#d8d4cf] placeholder:text-[#9e9b95] dark:placeholder:text-[#6e6a64]"
                          style={{ paddingLeft: "1.5rem" }}
                          placeholder="Enter your name"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label text-[#2e3035] dark:text-[#d8d4cf]">Email Address</label>

                        <input
                          type="email"
                          name="email"
                          maxLength={CONTACT_LIMITS.email}
                          required
                          className="form-input bg-[#ffffff] dark:bg-[#191b1d] border-[#e2e1d9] dark:border-[#393e41] text-[#0e1012] dark:text-[#d8d4cf] placeholder:text-[#9e9b95] dark:placeholder:text-[#6e6a64]"
                          style={{ paddingLeft: "1.5rem" }}
                          placeholder="Enter your email"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label text-[#2e3035] dark:text-[#d8d4cf]">Your Message</label>

                        <textarea
                          name="message"
                          maxLength={CONTACT_LIMITS.message}
                          required
                          rows={5}
                          className="form-textarea bg-[#ffffff] dark:bg-[#191b1d] border-[#e2e1d9] dark:border-[#393e41] text-[#0e1012] dark:text-[#d8d4cf] placeholder:text-[#9e9b95] dark:placeholder:text-[#6e6a64]"
                          style={{ paddingLeft: "1.5rem" }}
                          placeholder="Tell me about your project"
                        />
                      </div>

                      <ContactHoneypot />

                      <GlassButton
                        size="lg"
                        type="submit"
                        disabled={formState !== "idle"}
                    aria-busy={formState === "sending"}
                        showShadow={false}
                        borderStyle="glass"
                        className="w-full mt-4 mb-8"
                        contentClassName="w-full flex justify-center text-lg font-black bg-black/5 text-black dark:bg-white/10 dark:text-white"
                      >
                        <div className="absolute inset-x-0 -top-20 -bottom-20 pointer-events-none z-[-5] flex items-center justify-center overflow-hidden">
                          <Strands
                            count={5}
                            speed={0.5}
                            amplitude={0.9}
                            waviness={1}
                            thickness={0.7}
                            glow={2.6}
                            taper={0.5}
                            spread={50}
                            intensity={0.2}
                            saturation={4}
                            opacity={0.5}
                            scale={1.3}
                            glass={false}
                            refraction={1}
                            dispersion={1}
                            glassSize={1}
                            hueShift={0}
                          />
                        </div>

                        <ContactSubmitLabel status={formState} />
                      </GlassButton>
                    </form>
                  </GlassButton>
                </ContactEntranceSide>
              </div>
              </ContactEntrance>
            </div>
              {/* {hasVisibleTestimonials && (
                <div className="mt-[8rem] mb-[4rem] mx-[10rem] border-2 border-t-black/5 dark:border-white/5"></div>
              )}
              <Testimonials /> */}
              {hasVisibleTestimonials && (
                <div className="mt-[8rem] mb-[4rem] mx-[10rem] border-2 border-t-black/5 dark:border-white/5"></div>
              )}
              <TestimonialsScanner />
          </section>
        </main>
      )}
    </>
  );
}
