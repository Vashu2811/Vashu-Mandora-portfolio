export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  image: string;
  video?: string;
  liveLink?: string;
  tags: string[];
  technologies: { name: string; icon: string }[];
}

export const projects: Project[] = [
  {
    id: "corporate-governance-platform",
    title: "AI-Powered Corporate Governance Platform",
    description:
      "A corporate governance platform for digital minute books, corporate records, share classes, shareholders, and equity management with AI document extraction.",
    longDescription: `
#### 🏛️ Corporate Governance Platform Overview

A full-stack enterprise corporate governance system built to modernize how organizations manage digital minute books, corporate legal records, share classes, and shareholder equity registries.

The application centralizes governance compliance, providing organized, auditable documentation and structured data workflows for stakeholders, directors, and legal counsels.

---

#### 🤖 AI-Powered Document Extraction & Structuring

At the heart of the platform is an intelligent document processing engine that extracts critical corporate data from dense legal files and scanned paperwork.

• Python-based AI document extraction and optical entity parsing  
• Automated data normalization and structured schema mapping  
• Integration with Node.js APIs for seamless backend data validation  
• Reduction of manual data entry errors and verification time  

---

#### 📊 Digital Minute Books & Shareholder Management

The platform digitizes traditional physical minute books into structured, searchable digital records with role-based governance tools.

• Complete digital minute book storage and chronological record-keeping  
• Share classes, authorized issuance, and cap table tracking  
• Shareholder registry, voting rights records, and equity ownership  
• Transaction history and corporate resolution archiving  

---

#### ⚙️ Modern Full-Stack Architecture

Engineered with high performance and data security at the forefront, utilizing a dual-engine architecture combining React/Next.js frontend components with Node.js and Python microservices.

• Next.js and React.js modern interactive UI with responsive layouts  
• Node.js RESTful APIs orchestrating business logic and auth  
• Python & FastAPI microservices handling heavy AI document processing  
• PostgreSQL relational database design for relational integrity and fast querying  
    `,
    category: "Full-Stack & AI",
    image: "/assets/project-video/mind-movie-ai.png",
    video: "/assets/project-video/mind-movie-ai.mp4",
    tags: ["Next.js", "React.js", "Node.js", "Python", "FastAPI", "PostgreSQL"],
    technologies: [
      { name: "Next.js", icon: "nextjs.svg" },
      { name: "React", icon: "react.svg" },
      { name: "Python", icon: "python.svg" },
      { name: "FastAPI", icon: "fastapi.svg" },
      { name: "PostgreSQL", icon: "postgresql.svg" },
    ],
  },

  {
    id: "whatsapp-slot-booking",
    title: "WhatsApp-Based Slot Booking Platform",
    description:
      "An automated slot booking platform with real-time scheduling, automated Meta WhatsApp Cloud API notifications, and Firebase data management.",
    longDescription: `
#### 📅 Automated Slot Booking Platform

A streamlined web booking application paired with real-time conversational messaging that allows clients to browse availability, select convenient time slots, and receive instant scheduling confirmations directly on WhatsApp.

Eliminates scheduling friction by connecting web reservations with the messaging app people use every day.

---

#### 💬 Meta WhatsApp Cloud API Automation

Deep integration with the official Meta WhatsApp Business Platform enables automated, interactive notification workflows throughout the booking lifecycle.

• Instant automated booking confirmation messages sent directly to WhatsApp  
• Scheduled appointment reminders to minimize client no-shows  
• Real-time booking status updates and cancellation notifications  
• Interactive message templates and webhook verification  

---

#### ⚡ Real-Time Scheduling & Firebase Integration

Built on a flexible cloud data infrastructure to handle concurrent bookings without double-booking conflicts.

• Real-time slot availability sync and conflict prevention  
• Firebase database management for fast document reads and event triggers  
• Node.js backend services handling reservation validation and webhooks  
• Secure client data persistence and audit logging  

---

#### 🎨 Responsive & Frictionless User Experience

Designed for optimal ease of use across mobile and desktop devices with clear visual cues and quick completion times.

• Clean, responsive React.js user interface  
• Intuitive calendar selection and time slot picker  
• Instant client feedback with animated state transitions  
    `,
    category: "Web Application & Messaging",
    image: "/assets/project-video/yt-playlist.png",
    video: "/assets/project-video/yt-playlist.mp4",
    tags: ["React.js", "Node.js", "Firebase", "Meta WhatsApp API", "Automation"],
    technologies: [
      { name: "React", icon: "react.svg" },
      { name: "Tailwind CSS", icon: "tailwind.svg" },
      { name: "Firebase", icon: "firebase.svg" },
      { name: "WhatsApp API", icon: "whatsapp-api.svg" },
    ],
  },

  {
    id: "ai-voice-integrations",
    title: "AI, Voice & Third-Party Integrations",
    description:
      "A suite of intelligent production integrations combining Sarvam AI, ElevenLabs, OpenAI LLMs, Razorpay payments, Twilio, and AWS Lambda workflows.",
    longDescription: `
#### 🎙️ AI, Voice & Third-Party Integration Suite

A comprehensive showcase of production-ready integrations built to power interactive, voice-enabled, and payment-driven web applications.

Focuses on connecting advanced external AI and communication APIs with reliable backend architectures.

---

#### 🗣️ Speech-to-Text & Multilingual Voice Capabilities

Implemented cutting-edge voice AI solutions enabling natural spoken interaction in multilingual contexts.

• Sarvam AI integration for accurate speech-to-text (STT) and text-to-speech (TTS) in regional languages  
• ElevenLabs voice cloning and high-fidelity expressive voice synthesis  
• Audio stream processing and real-time audio playback workflows  

---

#### 🤖 Conversational AI & LLM Integrations

Connected large language models with internal application APIs to drive automated, context-aware user conversations.

• OpenAI API integration with structured prompt engineering and function calling  
• Conversational chatbots with automated fallback handling and context memory  
• Document data extraction pipelines translating unstructured text into structured payloads  

---

#### 💳 Payments, Messaging & Cloud Workflows

Engineered reliable transactional workflows for business operations and customer communications.

• Razorpay payment gateway integration with server-side signature verification  
• Meta WhatsApp Cloud API and Twilio integration for automated communication  
• Event-driven AWS Lambda microservices for automated email dispatch and notifications  
• Cloud deployment on AWS (EC2, S3, Certificate Manager) with dynamic bucket handling  
    `,
    category: "AI & Cloud Integrations",
    image: "/assets/project-video/ai-tutor.png",
    video: "/assets/project-video/ai-tutor.mp4",
    tags: ["Sarvam AI", "ElevenLabs", "OpenAI API", "AWS Lambda", "Razorpay", "Twilio"],
    technologies: [
      { name: "Python", icon: "python.svg" },
      { name: "FastAPI", icon: "fastapi.svg" },
      { name: "AI & LLMs", icon: "ai.svg" },
      { name: "AWS Cloud", icon: "aws.svg" },
    ],
  },
];
