// KEY: ENSROLLWORKFLOW (Archived on-scroll 3D & morphing animation preset)
// "use client";
// 
// import React, { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { AnimatePresence, motion, useScroll } from "framer-motion";
// import { ArrowLeft, ArrowUpRight, Check, Sparkles } from "lucide-react";
// import ThreeCubesCanvas from "./ThreeCubesCanvas";
// import { ENCIRCLE_STAGES } from "./cubes-data";
// 
// export default function EncircleScrollytelling() {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const progressRef = useRef<number>(0);
//   const [activeStage, setActiveStage] = useState<number>(0);
//   const [approved, setApproved] = useState<"idle" | "yes" | "no">("idle");
// 
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start start", "end end"],
//   });
// 
//   useEffect(() => {
//     const unsubscribe = scrollYProgress.on("change", (latest) => {
//       progressRef.current = latest;
//       const idx = Math.min(5, Math.max(0, Math.round(latest * 5)));
//       setActiveStage(idx);
//     });
//     return () => unsubscribe();
//   }, [scrollYProgress]);
// 
//   const jumpToStage = (stageIdx: number) => {
//     const el = containerRef.current;
//     if (!el) return;
//     const rect = el.getBoundingClientRect();
//     const docTop = window.scrollY + rect.top;
//     const scrollable = el.offsetHeight - window.innerHeight;
//     const targetY = docTop + (stageIdx / 5) * scrollable;
//     window.scrollTo({ top: targetY, behavior: "smooth" });
//   };
// 
//   const current = ENCIRCLE_STAGES[activeStage];
// 
//   return (
//     <div className="bg-[#ebe5da] text-[#1c1917] selection:bg-[#e59614]/30">
//       {/* SCROLLYTELLING TRACK */}
//       <div ref={containerRef} className="relative h-[520vh]">
//         <div className="sticky top-0 h-screen w-full overflow-hidden">
//           {/* 3D WebGL Sunlit Cubes Canvas */}
//           <div className="absolute inset-0">
//             <ThreeCubesCanvas progressRef={progressRef} />
//           </div>
// 
//           {/* Top Navigation Bar inside the warm stone canvas */}
//           <div className="relative z-20 max-w-[1360px] mx-auto px-5 sm:px-8 pt-24 sm:pt-28 flex items-center justify-between">
//             <Link
//               href="/"
//               className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-[#575047] hover:text-[#1c1917] transition-colors"
//             >
//               <ArrowLeft className="w-4 h-4" />
//               <span>Back to Portfolio</span>
//             </Link>
// 
//             {/* Stage Progress Dots */}
//             <div className="flex items-center gap-1.5 bg-[#e2dbd0]/85 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-[#cfc6b6]">
//               {ENCIRCLE_STAGES.map((s) => (
//                 <button
//                   key={s.index}
//                   type="button"
//                   onClick={() => jumpToStage(s.index)}
//                   aria-label={`Jump to ${s.headline}`}
//                   className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
//                     activeStage === s.index
//                       ? "w-6 bg-[#e59614]"
//                       : "w-2 bg-[#b7ad9d] hover:bg-[#7d7466]"
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>
// 
//           {/* Main Foreground Overlay */}
//           <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 h-[calc(100vh-120px)] flex flex-col justify-between pb-10 pt-6 pointer-events-none">
//             {/* LEFT EDITORIAL COPY */}
//             <div className="max-w-md lg:max-w-lg my-auto pointer-events-auto">
//               <AnimatePresence mode="wait">
//                 <motion.div
//                   key={current.index}
//                   initial={{ opacity: 0, y: 18 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -14 }}
//                   transition={{ duration: 0.32, ease: "easeOut" }}
//                 >
//                   <p className="text-xs sm:text-sm font-medium text-[#6b6256] mb-3 tracking-wide">
//                     {current.eyebrow}
//                   </p>
//                   <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-outfit font-normal tracking-tight text-[#1c1917] leading-[1.06] mb-4">
//                     {current.headline}
//                   </h1>
//                   <p className="text-sm sm:text-base text-[#4f483f] leading-relaxed mb-6 max-w-md">
//                     {current.subtext}
//                   </p>
// 
//                   {activeStage === 0 ? (
//                     <div className="space-y-6">
//                       <div className="flex flex-wrap items-center gap-3">
//                         <Link
//                           href="/work"
//                           className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#e59614] hover:bg-[#d4880c] text-[#1c1917] font-medium text-sm transition-colors shadow-sm"
//                         >
//                           <span>Explore my work</span>
//                         </Link>
//                         <Link
//                           href="/resume"
//                           className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-[#f4f1ea]/90 hover:bg-white border border-[#d6cdbd] text-[#1c1917] font-medium text-sm transition-colors"
//                         >
//                           <span>View full resume</span>
//                         </Link>
//                       </div>
// 
//                       <div className="flex flex-wrap items-center gap-8 pt-2 border-t border-[#d8d0c2]">
//                         <div>
//                           <div className="text-xs text-[#6b6256] mb-0.5">
//                             Current Role
//                           </div>
//                           <div className="text-sm font-semibold text-[#1c1917]">
//                             Woyce AI LLP{" "}
//                             <span className="font-normal text-[#6b6256]">
//                               Â· Full-Stack
//                             </span>
//                           </div>
//                         </div>
//                         <div>
//                           <div className="text-xs text-[#6b6256] mb-0.5">
//                             Core Stack
//                           </div>
//                           <div className="text-sm font-semibold text-[#1c1917]">
//                             Next.js Â· FastAPI Â· AWS
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   ) : (
//                     <div className="inline-flex items-center gap-2 text-sm font-medium text-[#1c1917] border-b border-[#1c1917]/40 pb-0.5">
//                       <span>{current.tag}</span>
//                       <ArrowUpRight className="w-4 h-4 text-[#e59614]" />
//                     </div>
//                   )}
//                 </motion.div>
//               </AnimatePresence>
//             </div>
// 
//             {/* CONTEXTUAL FLOATING UI CARDS (Right/Bottom) */}
//             <div className="relative h-28 sm:h-32 w-full">
//               <AnimatePresence mode="wait">
//                 {activeStage === 0 && (
//                   <motion.div
//                     key="float-0"
//                     initial={{ opacity: 0, y: 8 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -8 }}
//                     className="absolute right-6 sm:right-24 bottom-6 bg-[#f7f4ee]/95 backdrop-blur-md border border-[#dcd4c6] px-4 py-2 rounded-md shadow-md text-xs text-[#4f483f]"
//                   >
//                     Your product, waiting
//                   </motion.div>
//                 )}
// 
//                 {activeStage === 1 && (
//                   <motion.div
//                     key="float-1"
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -8 }}
//                     className="flex flex-wrap items-end justify-between gap-4 pointer-events-auto"
//                   >
//                     <div className="hidden md:flex items-center gap-3 ml-auto mr-6">
//                       {[
//                         "Frontend Â· Done",
//                         "FastAPI Â· Done",
//                         "OpenAI Â· Done",
//                         "AWS S3 Â· Done",
//                       ].map((label) => (
//                         <div
//                           key={label}
//                           className="bg-[#f7f4ee]/95 backdrop-blur-md border border-[#dcd4c6] px-3 py-1.5 rounded text-[11px] font-medium text-[#3b352e] shadow-sm flex items-center gap-1.5"
//                         >
//                           <Check className="w-3 h-3 text-[#e59614]" />
//                           <span>{label}</span>
//                         </div>
//                       ))}
//                     </div>
// 
//                     <div className="bg-[#f7f4ee]/95 backdrop-blur-md border border-[#dcd4c6] p-3.5 rounded-md shadow-lg max-w-[230px] ml-auto">
//                       <p className="text-xs font-medium text-[#1c1917] mb-2.5 leading-snug">
//                         AI extracted governance doc. Deploy to S3?
//                       </p>
//                       <div className="flex items-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setApproved("yes")}
//                           className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
//                             approved === "yes"
//                               ? "bg-[#e59614] text-[#1c1917]"
//                               : "bg-[#ebe5da] hover:bg-[#ded6c6] text-[#1c1917]"
//                           }`}
//                         >
//                           {approved === "yes" ? "Approved âœ“" : "Yes"}
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setApproved("no")}
//                           className="px-3 py-1 rounded text-xs font-medium bg-[#ebe5da] hover:bg-[#ded6c6] text-[#575047] cursor-pointer"
//                         >
//                           {approved === "no" ? "Paused" : "No"}
//                         </button>
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
// 
//                 {activeStage === 2 && (
//                   <motion.div
//                     key="float-2"
//                     initial={{ opacity: 0, scale: 0.96 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     exit={{ opacity: 0 }}
//                     className="absolute right-8 sm:right-28 bottom-4 bg-[#e59614] text-[#1c1917] px-4 py-2 rounded-md shadow-md text-xs font-semibold"
//                   >
//                     One Unified System Â· Next.js + FastAPI + PostgreSQL
//                   </motion.div>
//                 )}
// 
//                 {activeStage === 3 && (
//                   <motion.div
//                     key="float-3"
//                     initial={{ opacity: 0, y: 8 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0 }}
//                     className="flex flex-wrap items-center justify-end gap-2 sm:gap-3"
//                   >
//                     {[
//                       "Web App (Next.js)",
//                       "Voice AI (Sarvam & ElevenLabs)",
//                       "WhatsApp & Razorpay",
//                       "AWS EC2 & Lambda",
//                     ].map((cluster) => (
//                       <span
//                         key={cluster}
//                         className="bg-[#f7f4ee]/95 backdrop-blur-md border border-[#dcd4c6] px-3 py-1.5 rounded text-xs text-[#3b352e] shadow-sm"
//                       >
//                         {cluster}
//                       </span>
//                     ))}
//                   </motion.div>
//                 )}
// 
//                 {activeStage === 4 && (
//                   <motion.div
//                     key="float-4"
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0 }}
//                     className="ml-auto bg-[#f7f4ee]/95 backdrop-blur-md border border-[#dcd4c6] p-4 rounded-md shadow-lg max-w-xs"
//                   >
//                     <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#e59614] mb-1">
//                       <Sparkles className="w-3.5 h-3.5" />
//                       <span>Shipped at Woyce AI LLP</span>
//                     </div>
//                     <div className="text-sm font-semibold text-[#1c1917]">
//                       AI Corporate Governance Platform
//                     </div>
//                     <div className="text-xs text-[#575047] mt-0.5">
//                       Digital minute books, AI extraction & equity management.
//                     </div>
//                   </motion.div>
//                 )}
// 
//                 {activeStage === 5 && (
//                   <motion.div
//                     key="float-5"
//                     initial={{ opacity: 0, y: 8 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0 }}
//                     className="ml-auto bg-[#1c1917] text-[#f4f1ea] px-4 py-2 rounded-md shadow-md text-xs font-mono"
//                   >
//                     AWS EC2 Â· Dynamic S3 Â· Lambda Â· 99.9% Production Uptime
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>
//           </div>
//         </div>
//       </div>
// 
//       {/* BOTTOM PROJECTS SHOWCASE (just like the end of the reference video!) */}
//       <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20 border-t border-[#d8d0c2]">
//         <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
//           <div>
//             <p className="text-xs font-mono uppercase tracking-widest text-[#6b6256] mb-2">
//               Selected Resume Highlights
//             </p>
//             <h2 className="text-3xl sm:text-4xl font-outfit font-normal text-[#1c1917]">
//               Systems shipped in production.
//             </h2>
//           </div>
//           <Link
//             href="/work"
//             className="text-sm font-medium text-[#1c1917] border-b border-[#1c1917] pb-0.5 hover:opacity-75 transition-opacity"
//           >
//             See all projects â†’
//           </Link>
//         </div>
// 
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {[
//             {
//               title: "AI Corporate Governance",
//               stack: "Next.js Â· Python Â· FastAPI Â· PostgreSQL",
//               desc: "Digital minute books, share classes, equity management, and Python AI document extraction.",
//             },
//             {
//               title: "WhatsApp Slot Booking",
//               stack: "React.js Â· Node.js Â· Firebase Â· Meta Cloud API",
//               desc: "Automated slot booking workflows with instant WhatsApp notifications and real-time sync.",
//             },
//             {
//               title: "Voice AI & Cloud Suite",
//               stack: "Sarvam AI Â· ElevenLabs Â· Razorpay Â· AWS Lambda",
//               desc: "Multilingual STT/TTS voice pipelines, payment webhooks, and event-driven AWS email automation.",
//             },
//           ].map((proj) => (
//             <div
//               key={proj.title}
//               className="rounded-lg bg-[#f4f1ea] border border-[#dcd4c6] p-6 hover:shadow-md transition-shadow"
//             >
//               <div className="text-xs font-mono text-[#a66c0a] mb-2">
//                 {proj.stack}
//               </div>
//               <h3 className="text-xl font-outfit font-medium text-[#1c1917] mb-2">
//                 {proj.title}
//               </h3>
//               <p className="text-sm text-[#575047] leading-relaxed">
//                 {proj.desc}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }
export {};
