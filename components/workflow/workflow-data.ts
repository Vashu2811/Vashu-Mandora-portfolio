// KEY: ENSROLLWORKFLOW (Archived on-scroll 3D & morphing animation preset)
// export type OwnershipCategory =
//   | "core"
//   | "ai"
//   | "integration"
//   | "craft"
//   | "explore";
// 
// export interface SkillTile {
//   id: string;
//   label: string;
//   shortTag: string;
//   bucket:
//     | "Frontend"
//     | "Backend"
//     | "Databases"
//     | "AI & Voice"
//     | "Cloud AWS"
//     | "Integrations"
//     | "UI / UX"
//     | "DevTools";
//   stage:
//     | "Design"
//     | "Frontend"
//     | "Backend"
//     | "AI & Voice"
//     | "Integrations"
//     | "Cloud";
//   ownership: OwnershipCategory;
//   projectContext: string;
//   experienceAt: string;
// }
// 
// export interface OwnershipMeta {
//   id: OwnershipCategory;
//   label: string;
//   dotClass: string;
//   tileClass: string;
//   badgeClass: string;
// }
// 
// export const OWNERSHIP_LEGEND: OwnershipMeta[] = [
//   {
//     id: "core",
//     label: "Core full-stack",
//     dotClass: "bg-blue-600 dark:bg-blue-500",
//     tileClass:
//       "bg-blue-600/95 border-blue-500 text-white shadow-sm shadow-blue-500/20",
//     badgeClass: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
//   },
//   {
//     id: "ai",
//     label: "AI & voice systems",
//     dotClass: "bg-sky-400 dark:bg-sky-300",
//     tileClass:
//       "bg-sky-200/90 dark:bg-sky-400/25 border-sky-400/70 text-sky-950 dark:text-sky-100",
//     badgeClass: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-400/30",
//   },
//   {
//     id: "integration",
//     label: "Live integrations",
//     dotClass: "bg-emerald-500 dark:bg-emerald-400",
//     tileClass:
//       "bg-emerald-100/95 dark:bg-emerald-500/20 border-emerald-400/70 text-emerald-950 dark:text-emerald-100",
//     badgeClass:
//       "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
//   },
//   {
//     id: "craft",
//     label: "UI & motion craft",
//     dotClass: "bg-zinc-400 dark:bg-zinc-500",
//     tileClass:
//       "bg-zinc-200/90 dark:bg-zinc-700/70 border-zinc-400/60 dark:border-zinc-500 text-zinc-900 dark:text-zinc-100",
//     badgeClass: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300 border-zinc-500/30",
//   },
//   {
//     id: "explore",
//     label: "Scale & perf",
//     dotClass: "bg-zinc-900 dark:bg-white",
//     tileClass:
//       "bg-zinc-900 dark:bg-zinc-100 border-zinc-800 dark:border-white text-white dark:text-zinc-900",
//     badgeClass: "bg-zinc-900/10 dark:bg-white/15 text-zinc-900 dark:text-white border-zinc-500/30",
//   },
// ];
// 
// export const SKILL_TILES: SkillTile[] = [
//   {
//     id: "nextjs",
//     label: "Next.js & React",
//     shortTag: "NX",
//     bucket: "Frontend",
//     stage: "Frontend",
//     ownership: "core",
//     projectContext: "Corporate Governance Platform & Portfolio",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "typescript",
//     label: "TypeScript",
//     shortTag: "TS",
//     bucket: "Frontend",
//     stage: "Frontend",
//     ownership: "core",
//     projectContext: "Type-safe full-stack apps & API contracts",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "motion",
//     label: "Framer & GSAP",
//     shortTag: "FM",
//     bucket: "Frontend",
//     stage: "Frontend",
//     ownership: "craft",
//     projectContext: "Interactive scrollytelling & micro-interactions",
//     experienceAt: "CloudPeak Technology",
//   },
//   {
//     id: "nodejs",
//     label: "Node.js APIs",
//     shortTag: "ND",
//     bucket: "Backend",
//     stage: "Backend",
//     ownership: "core",
//     projectContext: "Slot Booking & Governance backend services",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "fastapi",
//     label: "Python & FastAPI",
//     shortTag: "FA",
//     bucket: "Backend",
//     stage: "Backend",
//     ownership: "core",
//     projectContext: "AI document extraction & data structuring",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "socketio",
//     label: "Socket.IO",
//     shortTag: "SO",
//     bucket: "Backend",
//     stage: "Backend",
//     ownership: "integration",
//     projectContext: "Real-time communication & live state sync",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "postgres",
//     label: "PostgreSQL",
//     shortTag: "PG",
//     bucket: "Databases",
//     stage: "Backend",
//     ownership: "core",
//     projectContext: "Equity, shareholders & minute books schema",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "vectordb",
//     label: "Vector DBs",
//     shortTag: "VD",
//     bucket: "Databases",
//     stage: "AI & Voice",
//     ownership: "ai",
//     projectContext: "AI-powered document retrieval & RAG",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "mongodb",
//     label: "Mongo & Firebase",
//     shortTag: "FB",
//     bucket: "Databases",
//     stage: "Backend",
//     ownership: "core",
//     projectContext: "Slot booking data & real-time sync",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "openai",
//     label: "OpenAI & LLMs",
//     shortTag: "AI",
//     bucket: "AI & Voice",
//     stage: "AI & Voice",
//     ownership: "ai",
//     projectContext: "Conversational chatbots & automated workflows",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "sarvam",
//     label: "Sarvam AI",
//     shortTag: "SV",
//     bucket: "AI & Voice",
//     stage: "AI & Voice",
//     ownership: "ai",
//     projectContext: "Multilingual Speech-to-Text & Text-to-Speech",
//     experienceAt: "AI & Voice Integrations",
//   },
//   {
//     id: "elevenlabs",
//     label: "ElevenLabs",
//     shortTag: "EL",
//     bucket: "AI & Voice",
//     stage: "AI & Voice",
//     ownership: "ai",
//     projectContext: "Natural voice AI synthesis pipelines",
//     experienceAt: "AI & Voice Integrations",
//   },
//   {
//     id: "whatsapp",
//     label: "WhatsApp Cloud",
//     shortTag: "WA",
//     bucket: "Integrations",
//     stage: "Integrations",
//     ownership: "integration",
//     projectContext: "Automated slot booking & instant alerts",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "razorpay",
//     label: "Razorpay & Stripe",
//     shortTag: "RP",
//     bucket: "Integrations",
//     stage: "Integrations",
//     ownership: "integration",
//     projectContext: "End-to-end payment checkout & webhooks",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "twilio",
//     label: "Twilio Voice",
//     shortTag: "TW",
//     bucket: "Integrations",
//     stage: "Integrations",
//     ownership: "integration",
//     projectContext: "Voice & programmable communication flows",
//     experienceAt: "Third-Party Integrations",
//   },
//   {
//     id: "aws-ec2",
//     label: "AWS EC2 & ACM",
//     shortTag: "EC2",
//     bucket: "Cloud AWS",
//     stage: "Cloud",
//     ownership: "core",
//     projectContext: "Production hosting & SSL certificate manager",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "aws-s3",
//     label: "Dynamic AWS S3",
//     shortTag: "S3",
//     bucket: "Cloud AWS",
//     stage: "Cloud",
//     ownership: "explore",
//     projectContext: "Dynamic bucket storage & document pipelines",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "aws-lambda",
//     label: "AWS Lambda",
//     shortTag: "Î»",
//     bucket: "Cloud AWS",
//     stage: "Cloud",
//     ownership: "integration",
//     projectContext: "Event-driven email & serverless automation",
//     experienceAt: "Woyce AI LLP",
//   },
//   {
//     id: "figma",
//     label: "Figma & UI/UX",
//     shortTag: "FG",
//     bucket: "UI / UX",
//     stage: "Design",
//     ownership: "craft",
//     projectContext: "Wireframes, prototypes & responsive systems",
//     experienceAt: "CloudPeak Technology",
//   },
//   {
//     id: "devtools",
//     label: "Git & Perf Audit",
//     shortTag: "GT",
//     bucket: "DevTools",
//     stage: "Cloud",
//     ownership: "explore",
//     projectContext: "Debugging, Postman API testing & optimization",
//     experienceAt: "Woyce AI LLP",
//   },
// ];
// 
// export const TOOL_BUCKETS: SkillTile["bucket"][] = [
//   "Frontend",
//   "Backend",
//   "Databases",
//   "AI & Voice",
//   "Cloud AWS",
//   "Integrations",
//   "UI / UX",
//   "DevTools",
// ];
// 
// export interface LifecycleStage {
//   id: SkillTile["stage"];
//   title: string;
//   question: string;
// }
// 
// export const LIFECYCLE_STAGES: LifecycleStage[] = [
//   {
//     id: "Design",
//     title: "Design",
//     question: "How does it look and feel?",
//   },
//   {
//     id: "Frontend",
//     title: "Frontend",
//     question: "How does it respond and animate?",
//   },
//   {
//     id: "Backend",
//     title: "Backend",
//     question: "How do APIs and data stay fast?",
//   },
//   {
//     id: "AI & Voice",
//     title: "AI & Voice",
//     question: "How does it think, extract, and speak?",
//   },
//   {
//     id: "Integrations",
//     title: "Integrations",
//     question: "How do payments and messages flow?",
//   },
//   {
//     id: "Cloud",
//     title: "Cloud & Ops",
//     question: "How does it ship and scale on AWS?",
//   },
// ];
// 
// export interface StoryStep {
//   step: number;
//   eyebrow: string;
//   title: string;
//   description: string;
//   highlight?: string;
// }
// 
// export const STORY_STEPS: StoryStep[] = [
//   {
//     step: 0,
//     eyebrow: "01 Â· The Full-Stack Reality",
//     title: "What shipping a modern AI product takes",
//     description:
//       "UI polish, type-safe APIs, vector retrieval, voice synthesis, WhatsApp webhooks, Razorpay checkouts, and AWS deployments. Every piece has to work together in production.",
//   },
//   {
//     step: 1,
//     eyebrow: "02 Â· Specialized Layers",
//     title: "Eight distinct domains in one stack",
//     description:
//       "From React, Next.js, and GSAP on the surface to FastAPI, PostgreSQL, OpenAI, Sarvam AI, and AWS Lambda underneath â€” each domain solves a specific part of the product.",
//   },
//   {
//     step: 2,
//     eyebrow: "03 Â· End-to-End Ownership",
//     title: "Between the tools, one engineer connects it all",
//     description:
//       "Instead of handoffs breaking between design, backend, AI, and DevOps, I bridge every layer â€” turning Figma prototypes into live, cloud-hosted AI systems.",
//   },
//   {
//     step: 3,
//     eyebrow: "04 Â· Production Mastery",
//     title: "Built and shipped across real products",
//     description:
//       "From Woyce AI LLP's Corporate Governance & WhatsApp Slot Booking platforms to CloudPeak's animated interfaces â€” every tile represents hands-on production delivery.",
//   },
//   {
//     step: 4,
//     eyebrow: "05 Â· Lifecycle Matrix",
//     title: "Now the whole engineering lifecycle",
//     description:
//       "Six stages, from first wireframe to AWS EC2 & S3. Hover or tap any capability on the right to inspect where it runs in my production work.",
//   },
// ];
export {};
