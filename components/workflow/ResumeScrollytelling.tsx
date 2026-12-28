// KEY: ENSROLLWORKFLOW (Archived on-scroll 3D & morphing animation preset)
// "use client";
// 
// import React, { useEffect, useRef, useState } from "react";
// import { AnimatePresence, LayoutGroup, motion, useInView } from "framer-motion";
// import {
//   LIFECYCLE_STAGES,
//   OWNERSHIP_LEGEND,
//   OwnershipCategory,
//   SKILL_TILES,
//   SkillTile,
//   STORY_STEPS,
//   StoryStep,
//   TOOL_BUCKETS,
// } from "./workflow-data";
// 
// const SPRING_TRANSITION = {
//   type: "spring" as const,
//   stiffness: 260,
//   damping: 26,
//   mass: 0.85,
// };
// 
// function StoryCard({
//   item,
//   isActive,
//   onActivate,
//   onClickJump,
// }: {
//   item: StoryStep;
//   isActive: boolean;
//   onActivate: (step: number) => void;
//   onClickJump: (step: number) => void;
// }) {
//   const ref = useRef<HTMLDivElement>(null);
//   const inView = useInView(ref, {
//     margin: "-42% 0px -42% 0px",
//   });
// 
//   useEffect(() => {
//     if (inView) {
//       onActivate(item.step);
//     }
//   }, [inView, item.step, onActivate]);
// 
//   return (
//     <div
//       ref={ref}
//       id={`story-step-${item.step}`}
//       onClick={() => onClickJump(item.step)}
//       className="min-h-[56vh] flex items-center py-8 cursor-pointer"
//     >
//       <motion.div
//         animate={{
//           opacity: isActive ? 1 : 0.38,
//           y: isActive ? 0 : 8,
//           scale: isActive ? 1 : 0.98,
//         }}
//         transition={{ duration: 0.35, ease: "easeOut" }}
//         className={`w-full rounded-2xl border p-6 md:p-7 transition-colors duration-300 ${
//           isActive
//             ? "bg-white/90 dark:bg-zinc-900/90 border-zinc-300 dark:border-zinc-700 shadow-lg shadow-black/5 dark:shadow-black/30"
//             : "bg-white/40 dark:bg-zinc-900/30 border-zinc-200/70 dark:border-zinc-800/70"
//         }`}
//       >
//         <span className="inline-block text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-violet-400 mb-2">
//           {item.eyebrow}
//         </span>
//         <h3 className="text-xl md:text-2xl font-outfit font-semibold text-zinc-900 dark:text-zinc-100 leading-snug mb-3">
//           {item.title}
//         </h3>
//         <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
//           {item.description}
//         </p>
//       </motion.div>
//     </div>
//   );
// }
// 
// function getOwnershipMeta(ownership: OwnershipCategory) {
//   return (
//     OWNERSHIP_LEGEND.find((o) => o.id === ownership) || OWNERSHIP_LEGEND[0]
//   );
// }
// 
// export default function ResumeScrollytelling() {
//   const [activeStep, setActiveStep] = useState<number>(0);
//   const [selectedTile, setSelectedTile] = useState<SkillTile>(SKILL_TILES[0]);
//   const [hoveredOwnership, setHoveredOwnership] =
//     useState<OwnershipCategory | null>(null);
// 
//   const handleJump = (step: number) => {
//     setActiveStep(step);
//     const el = document.getElementById(`story-step-${step}`);
//     if (el) {
//       el.scrollIntoView({ behavior: "smooth", block: "center" });
//     }
//   };
// 
//   const isBucketMode = activeStep === 1 || activeStep === 2;
//   const isColorCoded = activeStep >= 3;
//   const isMatrixMode = activeStep === 4;
// 
//   const activeOwnershipMeta = getOwnershipMeta(selectedTile.ownership);
// 
//   return (
//     <section className="relative w-full py-10 md:py-16">
//       <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Split Layout: Left scrolling story, Right sticky morphing canvas */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
//           {/* LEFT COLUMN: Scrolling Narrative */}
//           <div className="lg:col-span-4 order-2 lg:order-1">
//             {STORY_STEPS.map((item) => (
//               <StoryCard
//                 key={item.step}
//                 item={item}
//                 isActive={activeStep === item.step}
//                 onActivate={setActiveStep}
//                 onClickJump={handleJump}
//               />
//             ))}
//           </div>
// 
//           {/* RIGHT COLUMN: Sticky Morphing Canvas */}
//           <div className="lg:col-span-8 order-1 lg:order-2 lg:sticky lg:top-28">
//             <div className="relative rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-950/80 backdrop-blur-xl p-5 sm:p-7 md:p-8 shadow-xl shadow-black/[0.04] dark:shadow-black/40 overflow-hidden">
//               {/* Top Bar: Dynamic Canvas Title + Step Switcher */}
//               <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
//                 <div>
//                   <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
//                     {isMatrixMode
//                       ? "Vashu's stack, stage by stage"
//                       : isBucketMode
//                       ? "8 specialized domains â†’ 1 engineer"
//                       : "One full-stack engineer's toolkit"}
//                   </p>
//                 </div>
// 
//                 {/* Quick Stage Pills */}
//                 <div className="flex items-center gap-1.5 bg-zinc-200/70 dark:bg-zinc-900 p-1 rounded-full border border-zinc-300/60 dark:border-zinc-800">
//                   {[0, 1, 2, 3, 4].map((s) => (
//                     <button
//                       key={s}
//                       type="button"
//                       onClick={() => handleJump(s)}
//                       className={`px-2.5 py-1 rounded-full text-xs font-mono transition-all ${
//                         activeStep === s
//                           ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-sm"
//                           : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
//                       }`}
//                       aria-label={`Jump to stage ${s + 1}`}
//                     >
//                       0{s + 1}
//                     </button>
//                   ))}
//                 </div>
//               </div>
// 
//               {/* MORPHING STAGE AREA */}
//               <LayoutGroup id="resume-skill-morph">
//                 <div className="min-h-[400px] sm:min-h-[430px] flex flex-col justify-center">
//                   {/* STATE 0 & 3: 4x5 TILE GRID */}
//                   {!isBucketMode && !isMatrixMode && (
//                     <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 sm:gap-4">
//                       {SKILL_TILES.map((tile) => {
//                         const meta = getOwnershipMeta(tile.ownership);
//                         const dimmed =
//                           isColorCoded &&
//                           hoveredOwnership !== null &&
//                           hoveredOwnership !== tile.ownership;
//                         const isSelected = selectedTile.id === tile.id;
// 
//                         return (
//                           <div
//                             key={tile.id}
//                             className="flex flex-col items-center text-center group"
//                           >
//                             <motion.button
//                               type="button"
//                               layoutId={`tile-${tile.id}`}
//                               transition={SPRING_TRANSITION}
//                               onMouseEnter={() => setSelectedTile(tile)}
//                               onClick={() => setSelectedTile(tile)}
//                               animate={{
//                                 opacity: dimmed ? 0.25 : 1,
//                                 scale: isSelected ? 1.04 : 1,
//                               }}
//                               className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border flex items-center justify-center font-mono text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
//                                 isColorCoded
//                                   ? meta.tileClass
//                                   : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700/80 text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-500 shadow-sm"
//                               } ${
//                                 isSelected
//                                   ? "ring-2 ring-blue-500/70 dark:ring-violet-400/70 ring-offset-2 ring-offset-zinc-50 dark:ring-offset-zinc-950"
//                                   : ""
//                               }`}
//                             >
//                               {tile.shortTag}
//                             </motion.button>
//                             <motion.span
//                               initial={{ opacity: 0 }}
//                               animate={{ opacity: dimmed ? 0.35 : 0.85 }}
//                               className="mt-2 text-[11px] sm:text-xs text-zinc-600 dark:text-zinc-400 leading-tight line-clamp-2"
//                             >
//                               {tile.label}
//                             </motion.span>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   )}
// 
//                   {/* STATE 1 & 2: TOOL BUCKETS + SVG CONNECTORS TO "VASHU" */}
//                   {isBucketMode && (
//                     <div className="relative flex flex-col items-center">
//                       {/* 8 Tool Buckets Row */}
//                       <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 w-full z-10">
//                         {TOOL_BUCKETS.map((bucketName) => {
//                           const bucketTiles = SKILL_TILES.filter(
//                             (t) => t.bucket === bucketName
//                           );
//                           return (
//                             <div
//                               key={bucketName}
//                               className={`rounded-2xl border p-2.5 flex flex-col items-center justify-between min-h-[118px] transition-all duration-300 ${
//                                 activeStep === 2
//                                   ? "bg-white dark:bg-zinc-900 border-blue-400/50 dark:border-violet-500/40 shadow-md shadow-blue-500/5"
//                                   : "bg-white/80 dark:bg-zinc-900/70 border-zinc-200 dark:border-zinc-800"
//                               }`}
//                             >
//                               <span className="text-[11px] font-medium text-zinc-700 dark:text-zinc-300 text-center leading-tight mb-2">
//                                 {bucketName}
//                               </span>
//                               <div className="flex flex-wrap items-center justify-center gap-1.5">
//                                 {bucketTiles.map((tile) => (
//                                   <motion.button
//                                     key={tile.id}
//                                     type="button"
//                                     layoutId={`tile-${tile.id}`}
//                                     transition={SPRING_TRANSITION}
//                                     onMouseEnter={() => setSelectedTile(tile)}
//                                     onClick={() => setSelectedTile(tile)}
//                                     title={tile.label}
//                                     className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-300/80 dark:border-zinc-700 flex items-center justify-center text-[9px] font-mono font-semibold text-zinc-700 dark:text-zinc-200 hover:border-blue-500 dark:hover:border-violet-400 cursor-pointer"
//                                   >
//                                     {tile.shortTag}
//                                   </motion.button>
//                                 ))}
//                               </div>
//                             </div>
//                           );
//                         })}
//                       </div>
// 
//                       {/* Animated SVG Connector Lines */}
//                       <div className="w-full h-24 sm:h-28 relative -my-1 pointer-events-none">
//                         <svg
//                           viewBox="0 0 800 110"
//                           preserveAspectRatio="none"
//                           className="w-full h-full overflow-visible"
//                         >
//                           {TOOL_BUCKETS.map((_, idx) => {
//                             const startX = 50 + idx * 100;
//                             const endX = 400;
//                             const d = `M ${startX} 0 C ${startX} 60, ${endX} 45, ${endX} 102`;
//                             return (
//                               <g key={idx}>
//                                 <motion.path
//                                   d={d}
//                                   fill="none"
//                                   stroke="currentColor"
//                                   strokeWidth={activeStep === 2 ? 1.8 : 1.2}
//                                   strokeDasharray={
//                                     activeStep === 2 ? "5 4" : "0"
//                                   }
//                                   className={
//                                     activeStep === 2
//                                       ? "text-blue-500/80 dark:text-violet-400/80"
//                                       : "text-zinc-300 dark:text-zinc-700"
//                                   }
//                                   initial={{ pathLength: 0, opacity: 0 }}
//                                   animate={{
//                                     pathLength: 1,
//                                     opacity: 1,
//                                     strokeDashoffset:
//                                       activeStep === 2 ? [0, -18] : 0,
//                                   }}
//                                   transition={{
//                                     pathLength: {
//                                       duration: 0.55,
//                                       delay: idx * 0.04,
//                                     },
//                                     opacity: { duration: 0.3 },
//                                     strokeDashoffset:
//                                       activeStep === 2
//                                         ? {
//                                             repeat: Infinity,
//                                             duration: 1.4,
//                                             ease: "linear",
//                                           }
//                                         : { duration: 0 },
//                                   }}
//                                 />
//                               </g>
//                             );
//                           })}
//                         </svg>
//                       </div>
// 
//                       {/* Central "You / Vashu" Hub Pill */}
//                       <motion.div
//                         initial={{ scale: 0.9, opacity: 0 }}
//                         animate={{ scale: 1, opacity: 1 }}
//                         transition={{ duration: 0.35 }}
//                         className={`z-10 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border text-sm font-medium transition-all ${
//                           activeStep === 2
//                             ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-zinc-900 dark:border-white shadow-lg shadow-blue-500/15"
//                             : "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border-zinc-300 dark:border-zinc-700 shadow-sm"
//                         }`}
//                       >
//                         <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
//                         <span>Vashu Mandora Â· Full-Stack Bridge</span>
//                       </motion.div>
//                     </div>
//                   )}
// 
//                   {/* STATE 4: STAGE-BY-STAGE MATRIX */}
//                   {isMatrixMode && (
//                     <div className="space-y-3">
//                       {LIFECYCLE_STAGES.map((stage) => {
//                         const stageTiles = SKILL_TILES.filter(
//                           (t) => t.stage === stage.id
//                         );
//                         return (
//                           <div
//                             key={stage.id}
//                             className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4 py-1.5 border-b border-zinc-200/60 dark:border-zinc-800/60 last:border-b-0"
//                           >
//                             <div className="sm:col-span-5">
//                               <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
//                                 {stage.title}
//                               </div>
//                               <div className="text-xs text-zinc-500 dark:text-zinc-400">
//                                 {stage.question}
//                               </div>
//                             </div>
//                             <div className="sm:col-span-7 flex flex-wrap items-center gap-2">
//                               {stageTiles.map((tile) => {
//                                 const meta = getOwnershipMeta(tile.ownership);
//                                 const dimmed =
//                                   hoveredOwnership !== null &&
//                                   hoveredOwnership !== tile.ownership;
//                                 const isSelected = selectedTile.id === tile.id;
// 
//                                 return (
//                                   <motion.button
//                                     key={tile.id}
//                                     type="button"
//                                     layoutId={`tile-${tile.id}`}
//                                     transition={SPRING_TRANSITION}
//                                     onMouseEnter={() => setSelectedTile(tile)}
//                                     onClick={() => setSelectedTile(tile)}
//                                     animate={{
//                                       opacity: dimmed ? 0.25 : 1,
//                                       scale: isSelected ? 1.08 : 1,
//                                     }}
//                                     title={`${tile.label} â€” ${tile.projectContext}`}
//                                     className={`h-10 px-2.5 min-w-[44px] rounded-xl border flex items-center justify-center gap-1.5 font-mono text-xs font-semibold cursor-pointer ${meta.tileClass} ${
//                                       isSelected
//                                         ? "ring-2 ring-blue-500/70 dark:ring-violet-400/70 ring-offset-2 ring-offset-zinc-50 dark:ring-offset-zinc-950"
//                                         : ""
//                                     }`}
//                                   >
//                                     <span>{tile.shortTag}</span>
//                                     <span className="hidden md:inline font-sans font-medium text-[11px] opacity-90">
//                                       {tile.label}
//                                     </span>
//                                   </motion.button>
//                                 );
//                               })}
//                             </div>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               </LayoutGroup>
// 
//               {/* BOTTOM INSPECTOR BAR (Live Tile Details â€” like Sydon's footer bar) */}
//               <AnimatePresence mode="wait">
//                 <motion.div
//                   key={selectedTile.id}
//                   initial={{ opacity: 0, y: 4 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -4 }}
//                   transition={{ duration: 0.18 }}
//                   className="mt-6 pt-4 border-t border-zinc-200/80 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm"
//                 >
//                   <div className="flex flex-wrap items-center gap-2">
//                     <span className="font-semibold text-zinc-900 dark:text-zinc-100">
//                       {selectedTile.label}
//                     </span>
//                     <span className="text-zinc-400">Â·</span>
//                     <span className="text-zinc-500 dark:text-zinc-400">
//                       {selectedTile.stage}
//                     </span>
//                     <span className="text-zinc-400">Â·</span>
//                     <span
//                       className={`px-2 py-0.5 rounded-full border text-xs font-medium ${activeOwnershipMeta.badgeClass}`}
//                     >
//                       {activeOwnershipMeta.label}
//                     </span>
//                   </div>
//                   <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
//                     {selectedTile.projectContext} ({selectedTile.experienceAt})
//                   </div>
//                 </motion.div>
//               </AnimatePresence>
// 
//               {/* BOTTOM LEGEND (Interactive in Stage 3 & 4) */}
//               <div className="mt-4 pt-3 border-t border-zinc-200/60 dark:border-zinc-800/60 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
//                 {OWNERSHIP_LEGEND.map((item) => {
//                   const isHovered = hoveredOwnership === item.id;
//                   return (
//                     <button
//                       key={item.id}
//                       type="button"
//                       onMouseEnter={() =>
//                         isColorCoded && setHoveredOwnership(item.id)
//                       }
//                       onMouseLeave={() => setHoveredOwnership(null)}
//                       onClick={() =>
//                         isColorCoded &&
//                         setHoveredOwnership((prev) =>
//                           prev === item.id ? null : item.id
//                         )
//                       }
//                       className={`inline-flex items-center gap-1.5 text-xs transition-opacity ${
//                         isColorCoded
//                           ? "cursor-pointer hover:opacity-100"
//                           : "opacity-55 cursor-default"
//                       } ${
//                         hoveredOwnership && !isHovered
//                           ? "opacity-40"
//                           : "opacity-90"
//                       }`}
//                     >
//                       <span
//                         className={`w-2.5 h-2.5 rounded-sm ${item.dotClass}`}
//                       />
//                       <span className="text-zinc-600 dark:text-zinc-400">
//                         {item.label}
//                       </span>
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
export {};
