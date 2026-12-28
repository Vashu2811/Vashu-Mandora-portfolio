import {
  AudioLines,
  Bot,
  Braces,
  BrainCircuit,
  DatabaseZap,
  FileSearch,
  Orbit,
  type LucideIcon,
} from "lucide-react";

export interface Tech {
  name: string;
  /** Shown beside the name in the tooltip. */
  group: "Frontend" | "Backend" | "Database" | "AI engineering" | "AI tools" | "Tools" | "Browsers";
  /** A brand logo from /public/assets/myTechStack, */
  logo?: string;
  /** or, for a practice or a tool that has no logo here, an icon. */
  icon?: LucideIcon;
}

/**
 * Everything that rains, in the order it first falls. Small screens only
 * get the start of the list, so what matters most comes first, and the
 * groups, logos and icons are mixed so that neighbours differ. To add one,
 * drop its SVG in /public/assets/myTechStack and add a row here.
 */
export const TECH: Tech[] = [
  { name: "React", group: "Frontend", logo: "react.svg" },
  { name: "Claude & Claude API", group: "AI engineering", logo: "claude.svg" },
  { name: "Next.js", group: "Frontend", logo: "nextjs.svg" },
  { name: "RAG", group: "AI engineering", icon: FileSearch },
  { name: "Node.js", group: "Backend", logo: "nodejs.svg" },
  { name: "WhatsApp API", group: "AI engineering", logo: "whatsapp.svg" },
  { name: "TypeScript", group: "Frontend", logo: "typescript.svg" },
  { name: "AI Agents", group: "AI engineering", icon: Bot },
  { name: "Python", group: "Backend", logo: "python.svg" },
  { name: "PostgreSQL", group: "Database", logo: "postgresql.svg" },
  { name: "Voice AI", group: "AI engineering", icon: AudioLines },
  { name: "FastAPI", group: "Backend", logo: "fastapi.svg" },
  { name: "JavaScript", group: "Frontend", logo: "javascript.svg" },
  { name: "LLM Integration", group: "AI engineering", icon: BrainCircuit },
  { name: "MongoDB", group: "Database", logo: "mongodb.svg" },
  { name: "Tailwind CSS", group: "Frontend", logo: "tailwindcss.svg" },
  { name: "ElevenLabs", group: "AI engineering", logo: "elevenlabs.svg" },
  { name: "GitHub", group: "Tools", logo: "github.svg" },
  { name: "REST API", group: "Backend", icon: Braces },
  { name: "Sarvam AI", group: "AI engineering", logo: "sarvam-ai.svg" },
  { name: "VS Code", group: "Tools", logo: "vscode.svg" },
  { name: "Express.js", group: "Backend", logo: "express.svg" },
  { name: "ChatGPT", group: "AI tools", logo: "openai.svg" },
  { name: "Vector Databases", group: "Database", icon: DatabaseZap },
  { name: "Git", group: "Tools", logo: "git.svg" },
  { name: "HTML5", group: "Frontend", logo: "html5.svg" },
  { name: "Gemini", group: "AI tools", logo: "gemini.svg" },
  { name: "MySQL", group: "Database", logo: "mysql.svg" },
  { name: "Google Chrome", group: "Browsers", logo: "chrome.svg" },
  { name: "Redux", group: "Frontend", logo: "redux.svg" },
  { name: "Antigravity", group: "Tools", icon: Orbit },
  { name: "Socket.IO", group: "Backend", logo: "socketio.svg" },
  { name: "CSS3", group: "Frontend", logo: "css3.svg" },
  { name: "Prisma", group: "Database", logo: "prisma.svg" },
  { name: "Postman", group: "Tools", logo: "postman.svg" },
  { name: "Mozilla Firefox", group: "Browsers", logo: "firefox.svg" },
  { name: "TanStack Query", group: "Frontend", logo: "react-query.svg" },
  { name: "Figma", group: "AI tools", logo: "figma.svg" },
  { name: "Microsoft Edge", group: "Browsers", logo: "edge.svg" },
  { name: "Brave", group: "Browsers", logo: "brave.svg" },
];
