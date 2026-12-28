// KEY: ENSROLLWORKFLOW (Archived on-scroll 3D & morphing animation preset)
// export interface CubeTransform {
//   pos: [number, number, number];
//   rot: [number, number, number];
//   scale: [number, number, number];
// }
// 
// export interface CubeSpec {
//   id: number;
//   color: string;
//   isAccent?: boolean;
//   /** 6 keyframe formations:
//    * 0: Chaotic pile (Hero)
//    * 1: 4 Stacked pillars (Automation / AI)
//    * 2: Unified 3x3x3 cube (Systems as one)
//    * 3: 4 Hub clusters around center (Fits your stack)
//    * 4: Spread showcase grid (Ship & scale)
//    * 5: Solid architectural wall (Keeps running)
//    */
//   formations: [
//     CubeTransform,
//     CubeTransform,
//     CubeTransform,
//     CubeTransform,
//     CubeTransform,
//     CubeTransform
//   ];
// }
// 
// const PALETTE = {
//   accent: "#e59614",
//   ivory: "#f4f1ea",
//   sand: "#ded6c5",
//   taupe: "#b9ab94",
//   clay: "#8e7f6a",
// };
// 
// const COLORS = [
//   PALETTE.accent, // 0: Hero Accent
//   PALETTE.ivory,
//   PALETTE.sand,
//   PALETTE.taupe,
//   PALETTE.ivory,
//   PALETTE.sand,
//   PALETTE.clay,
//   PALETTE.ivory,
//   PALETTE.taupe,
//   PALETTE.sand,
//   PALETTE.ivory,
//   PALETTE.clay,
//   PALETTE.sand,
//   PALETTE.ivory,
//   PALETTE.taupe,
//   PALETTE.sand,
//   PALETTE.ivory,
//   PALETTE.taupe,
//   PALETTE.ivory,
//   PALETTE.sand,
//   PALETTE.clay,
//   PALETTE.ivory,
//   PALETTE.sand,
//   PALETTE.taupe,
//   PALETTE.ivory,
//   PALETTE.sand,
//   PALETTE.ivory,
// ];
// 
// // Deterministic pseudo-random helper so SSR/CSR match 100%
// function seeded(i: number, salt: number): number {
//   const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
//   return x - Math.floor(x);
// }
// 
// // Generate 27 cubes (3x3x3 = 27) with 6 choreographed formations
// export const CUBES_DATA: CubeSpec[] = Array.from({ length: 27 }, (_, i) => {
//   const isAccent = i === 0;
// 
//   // --- Formation 0: Chaotic tumbled pile on the right ---
//   const angle0 = (i / 27) * Math.PI * 2 + seeded(i, 1) * 0.5;
//   const radius0 = isAccent ? 0.6 : 0.7 + seeded(i, 2) * 2.2;
//   const f0: CubeTransform = isAccent
//     ? {
//         pos: [1.4, 0.95, 1.5],
//         rot: [0.22, -0.45, 0.12],
//         scale: [1.08, 1.08, 1.08],
//       }
//     : {
//         pos: [
//           2.1 + Math.cos(angle0) * radius0,
//           0.45 + Math.floor(i / 6) * 0.58 + seeded(i, 3) * 0.25,
//           Math.sin(angle0) * radius0 * 0.85,
//         ],
//         rot: [
//           (seeded(i, 4) - 0.5) * 1.1,
//           (seeded(i, 5) - 0.5) * 1.4,
//           (seeded(i, 6) - 0.5) * 1.1,
//         ],
//         scale: [
//           0.75 + seeded(i, 7) * 0.35,
//           0.75 + seeded(i, 8) * 0.35,
//           0.75 + seeded(i, 9) * 0.35,
//         ],
//       };
// 
//   // --- Formation 1: 4 Clean Stacked Pillars ---
//   // 4 pillars at x = -1.6, 0.3, 2.2, 4.1 (shifted right so left text has room)
//   const pillarX = [-1.2, 0.7, 2.6, 4.5];
//   let f1: CubeTransform;
//   if (isAccent) {
//     f1 = {
//       pos: [pillarX[0], 3.1, 0],
//       rot: [0, 0.15, 0],
//       scale: [0.95, 0.95, 0.95],
//     };
//   } else {
//     const idx = i - 1; // 0..25
//     const col = idx % 4;
//     const level = Math.floor(idx / 4); // 0..6
//     const y = 0.45 + Math.min(level, 3) * 0.82;
//     const xOff = level >= 4 ? (level - 4) * 0.15 - 0.1 : 0;
//     f1 = {
//       pos: [pillarX[col] + xOff, y, (level >= 4 ? 0.85 : 0)],
//       rot: [0, 0, 0],
//       scale: [0.78, 0.78, 0.78],
//     };
//   }
// 
//   // --- Formation 2: Unified 3x3x3 Cube ---
//   const gx = i % 3;
//   const gy = Math.floor(i / 3) % 3;
//   const gz = Math.floor(i / 9);
//   const f2: CubeTransform = isAccent
//     ? {
//         pos: [2.1, 2.75, 0],
//         rot: [0, 0, 0],
//         scale: [1.35, 0.42, 1.35],
//       }
//     : {
//         pos: [2.1 + (gx - 1) * 0.86, 0.55 + gy * 0.86, (gz - 1) * 0.86],
//         rot: [0, 0, 0],
//         scale: [0.82, 0.82, 0.82],
//       };
// 
//   // --- Formation 3: 4 Hub Clusters around Central Accent Cube ---
//   const clusterCenters: [number, number, number][] = [
//     [0.2, 0.5, -1.6], // Web App (top-left)
//     [4.0, 0.5, -1.6], // Mobile / Voice AI (top-right)
//     [0.2, 0.5, 1.8], // Integrations (bottom-left)
//     [4.0, 0.5, 1.8], // Cloud AWS (bottom-right)
//   ];
//   let f3: CubeTransform;
//   if (isAccent) {
//     f3 = {
//       pos: [2.1, 0.7, 0.1],
//       rot: [0, 0, 0],
//       scale: [1.25, 1.15, 1.25],
//     };
//   } else {
//     const idx = i - 1;
//     const clusterIdx = idx % 4;
//     const localIdx = Math.floor(idx / 4); // 0..6
//     const c = clusterCenters[clusterIdx];
//     const lx = (localIdx % 2) * 0.65 - 0.32;
//     const ly = Math.floor(localIdx / 4) * 0.65;
//     const lz = (Math.floor(localIdx / 2) % 2) * 0.65 - 0.32;
//     f3 = {
//       pos: [c[0] + lx, c[1] + ly, c[2] + lz],
//       rot: [0, 0, 0],
//       scale: [0.6, 0.6, 0.6],
//     };
//   }
// 
//   // --- Formation 4: Spread Showcase Grid ---
//   const gridCol = i % 9;
//   const gridRow = Math.floor(i / 9);
//   const f4: CubeTransform = isAccent
//     ? {
//         pos: [1.3, 0.8, 0.4],
//         rot: [0, 0, 0],
//         scale: [1.05, 1.3, 1.05],
//       }
//     : {
//         pos: [-1.4 + gridCol * 0.92, 0.45, -1.1 + gridRow * 1.1],
//         rot: [0, 0, 0],
//         scale: [0.7, 0.7, 0.7],
//       };
// 
//   // --- Formation 5: Solid Architectural Wall ---
//   const wallCol = i % 9;
//   const wallRow = Math.floor(i / 9);
//   const f5: CubeTransform = isAccent
//     ? {
//         pos: [1.5, 2.25, 0],
//         rot: [0, 0, 0],
//         scale: [1.45, 0.95, 0.95],
//       }
//     : {
//         pos: [
//           -2.1 + wallCol * 0.92 + (wallRow % 2 === 1 ? 0.35 : 0),
//           0.48 + wallRow * 0.82,
//           0,
//         ],
//         rot: [0, 0, 0],
//         scale: [0.88, 0.78, 0.85],
//       };
// 
//   return {
//     id: i,
//     color: COLORS[i % COLORS.length],
//     isAccent,
//     formations: [f0, f1, f2, f3, f4, f5],
//   };
// });
// 
// export interface EncircleStageCopy {
//   index: number;
//   eyebrow: string;
//   headline: string;
//   subtext: string;
//   tag: string;
// }
// 
// export const ENCIRCLE_STAGES: EncircleStageCopy[] = [
//   {
//     index: 0,
//     eyebrow: "Vashu Mandora Â· Full-Stack & AI Developer",
//     headline: "We make complex software simple.",
//     subtext:
//       "Building full-stack web apps, AI chatbots, Voice AI, and AWS cloud workflows. Less friction, cleaner architecture.",
//     tag: "React Â· Next.js Â· FastAPI Â· OpenAI Â· AWS",
//   },
//   {
//     index: 1,
//     eyebrow: "01 Â· Automated Workflows",
//     headline: "AI does the repeat work.",
//     subtext:
//       "From Python-based document extraction and LLM chatbots to Sarvam AI & ElevenLabs voice pipelines â€” automated end-to-end.",
//     tag: "AI Agents & Voice Automation",
//   },
//   {
//     index: 2,
//     eyebrow: "02 Â· Unified Architecture",
//     headline: "Your systems work as one.",
//     subtext:
//       "Next.js, Node.js, FastAPI, PostgreSQL, and Socket.IO locked into a single real-time foundation.",
//     tag: "Full-Stack Engineering",
//   },
//   {
//     index: 3,
//     eyebrow: "03 Â· Connected Ecosystem",
//     headline: "Software that fits your stack.",
//     subtext:
//       "Meta WhatsApp Cloud API, Razorpay & Stripe payments, Twilio voice, and Firebase â€” all wired around your users.",
//     tag: "Third-Party Integrations",
//   },
//   {
//     index: 4,
//     eyebrow: "04 Â· Production Delivery",
//     headline: "Built to ship and scale.",
//     subtext:
//       "Shipped Corporate Governance platforms and WhatsApp Slot Booking systems at Woyce AI LLP with real users.",
//     tag: "Woyce AI LLP Â· CloudPeak",
//   },
//   {
//     index: 5,
//     eyebrow: "05 Â· Cloud Reliability",
//     headline: "And it keeps running.",
//     subtext:
//       "Deployed on AWS EC2, dynamic S3 buckets, Lambda email automation, and SSL Certificate Manager.",
//     tag: "AWS Cloud & DevOps",
//   },
// ];
export {};
