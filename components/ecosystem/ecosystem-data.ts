export interface EcosystemNode {
  id: string;
  code: string;
  title: string;
  shortDesc: string;
  techStack: string[];
  iconName:
    | "plug"
    | "sparkles"
    | "bot"
    | "cpu"
    | "database"
    | "palette"
    | "wrench"
    | "cloud";
  /** Desktop percentage positioning inside the 1200x820 stage */
  desktopPos: {
    left: string;
    top: string;
    width: string;
  };
  /** SVG circuit path inside 1200x820 viewBox from central processor to card port */
  circuitPath: string;
  /** Port dot coordinates at the card end of the circuit */
  port: { x: number; y: number };
  /** Delay index for staggered draw-out animation */
  order: number;
}

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: "ai-integrations",
    code: "01",
    title: "AI, WhatsApp & LLM Integrations",
    shortDesc:
      "OpenAI, Claude API, Meta WhatsApp Cloud API, Voice AI, Twilio, ElevenLabs, Sarvam AI, Razorpay, Stripe, Webhooks, and third-party API integrations.",
    techStack: [
      "OpenAI & Claude API",
      "Meta WhatsApp Cloud",
      "Sarvam AI & ElevenLabs",
      "Razorpay & Stripe",
      "Twilio & Webhooks",
    ],
    iconName: "plug",
    desktopPos: { left: "1.5%", top: "3%", width: "23%" },
    circuitPath: "M 488 345 L 352 345 L 352 96 L 298 96",
    port: { x: 298, y: 96 },
    order: 0,
  },
  {
    id: "next-gen-web",
    code: "02",
    title: "Next-Gen Web Development",
    shortDesc:
      "React.js, Next.js, TypeScript, Framer Motion, GSAP, Three.js, responsive interfaces, and high-performance web experiences.",
    techStack: [
      "Next.js & React.js",
      "TypeScript",
      "Framer Motion & GSAP",
      "Three.js & WebGL",
      "Responsive Systems",
    ],
    iconName: "sparkles",
    desktopPos: { left: "38%", top: "1%", width: "24%" },
    circuitPath: "M 600 296 L 600 156",
    port: { x: 600, y: 156 },
    order: 1,
  },
  {
    id: "agentic-websites",
    code: "03",
    title: "Agentic Websites",
    shortDesc:
      "AI-powered websites, autonomous AI agents, tool calling, intelligent chatbots, generative UI, and real-time AI interactions.",
    techStack: [
      "Autonomous AI Agents",
      "Tool Calling & MCP",
      "Intelligent Chatbots",
      "Generative UI",
      "Real-Time Streaming",
    ],
    iconName: "bot",
    desktopPos: { left: "74.5%", top: "4.5%", width: "24%" },
    circuitPath: "M 712 345 L 826 345 L 826 108 L 892 108",
    port: { x: 892, y: 108 },
    order: 2,
  },
  {
    id: "application-logic",
    code: "04",
    title: "Application Logic",
    shortDesc:
      "Node.js, Python, FastAPI, backend architecture, business logic, database management, PostgreSQL, validations, and real-time workflows.",
    techStack: [
      "Node.js & Express",
      "Python & FastAPI",
      "PostgreSQL & MongoDB",
      "Socket.IO Real-Time",
      "API Architecture",
    ],
    iconName: "cpu",
    desktopPos: { left: "1%", top: "41%", width: "23%" },
    circuitPath: "M 488 410 L 292 410",
    port: { x: 292, y: 410 },
    order: 3,
  },
  {
    id: "rag-solutions",
    code: "05",
    title: "RAG Solutions",
    shortDesc:
      "Vector databases, embeddings, semantic search, document processing, knowledge retrieval, and AI-powered data extraction.",
    techStack: [
      "Vector Databases",
      "Semantic Embeddings",
      "AI Doc Extraction",
      "Hybrid Search",
      "Knowledge Retrieval",
    ],
    iconName: "database",
    desktopPos: { left: "75.5%", top: "42.5%", width: "23.5%" },
    circuitPath: "M 712 410 L 904 410",
    port: { x: 904, y: 410 },
    order: 4,
  },
  {
    id: "ui-ux-creative",
    code: "06",
    title: "UI/UX & Creative Development",
    shortDesc:
      "Figma, modern UI/UX, responsive layouts, accessibility, micro-interactions, motion design, and premium visual experiences.",
    techStack: [
      "Figma & Prototyping",
      "Design Systems",
      "Micro-Interactions",
      "Motion Choreography",
      "Accessibility",
    ],
    iconName: "palette",
    desktopPos: { left: "2%", top: "76%", width: "23.5%" },
    circuitPath: "M 488 475 L 358 475 L 358 696 L 308 696",
    port: { x: 308, y: 696 },
    order: 5,
  },
  {
    id: "maintenance-qa",
    code: "07",
    title: "Maintenance & QA",
    shortDesc:
      "Playwright, E2E testing, debugging, performance optimization, bug fixing, continuous maintenance, and application reliability.",
    techStack: [
      "Playwright E2E",
      "Perf Optimization",
      "API & UI Debugging",
      "Zero-Downtime Updates",
      "Reliability Audits",
    ],
    iconName: "wrench",
    desktopPos: { left: "38.5%", top: "79%", width: "23.5%" },
    circuitPath: "M 600 524 L 600 646",
    port: { x: 600, y: 646 },
    order: 6,
  },
  {
    id: "aws-cloud",
    code: "08",
    title: "AWS & Cloud Hosting",
    shortDesc:
      "AWS EC2, S3, Lambda, deployment pipelines, SSL management, cloud infrastructure, and production hosting.",
    techStack: [
      "AWS EC2 & S3",
      "AWS Lambda",
      "Certificate Manager",
      "CI/CD Pipelines",
      "Production Hosting",
    ],
    iconName: "cloud",
    desktopPos: { left: "73.5%", top: "75%", width: "25%" },
    circuitPath: "M 712 475 L 820 475 L 820 688 L 880 688",
    port: { x: 880, y: 688 },
    order: 7,
  },
];
