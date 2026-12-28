/** A region of the project screenshot to zoom into and label, in % of the image. */
export interface ProjectHotspot {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Which side of the region the label sits on. Defaults to the top. */
  labelSide?: "top" | "bottom";
}

/**
 * Whether a project is mine or someone else's product that I worked on.
 * "own": I planned and built it myself. "client": I contributed to it.
 */
export type ProjectOwnership = "own" | "client";

/** Wording for the two kinds of project, used wherever a project is shown. */
export const OWNERSHIP: Record<
  ProjectOwnership,
  { label: string; short: string; note: string }
> = {
  own: {
    label: "My own project",
    short: "Own project",
    note: "This is my own project. I planned, designed and built it myself, end to end.",
  },
  client: {
    label: "Client project · My contribution",
    short: "Client project",
    note: "This is a client project that I contributed to. I do not own the product; this page covers the parts I worked on.",
  },
};

export interface Project {
  id: string;
  title: string;
  /** Required, so every project states whether it is mine or a contribution. */
  ownership: ProjectOwnership;
  /** One-line summary of what the product is. */
  tagline?: string;
  description: string;
  longDescription: string;
  category: string;
  image: string;
  /** Pixel size of `image`, used to keep screenshot hotspots aligned. */
  imageSize?: { width: number; height: number };
  video?: string;
  liveLink?: string;
  /** Link to the design file, for design-led projects. */
  designLink?: string;
  tags: string[];
  /**
   * `icon` is a file name inside /assets/projects-tech-img/<id>/, or an
   * absolute path (starting with "/") to reuse a shared icon.
   */
  technologies: { name: string; icon: string }[];

  /** Shown in the scroll-driven showcase on the home page. */
  featured?: boolean;
  /** The extent of my involvement, in one line. */
  role?: string;
  /** What I personally built or worked on. */
  contributions?: string[];
  /** What the product does. */
  highlights?: string[];
  skills?: string[];
  hotspots?: ProjectHotspot[];
}

const tech = (name: string, file: string) => ({
  name,
  icon: `/assets/myTechStack/${file}`,
});

/**
 * Builds the long-form case study shown on /work/[id] from the same facts the
 * showcase uses, so the two can never disagree about what I worked on.
 */
function caseStudy(p: {
  overview: string[];
  role: string;
  contributions: string[];
  highlights: string[];
  technologies: { name: string }[];
  skills: string[];
  /** True for my own projects, where "contribution" would be the wrong word. */
  own?: boolean;
}): string {
  const bullets = (items: string[]) => items.map((item) => `• ${item}  `).join("\n");
  const sections = [
    `#### 🧭 Project Overview\n\n${p.overview.join("\n\n")}`,
    `#### 🛠️ ${p.own ? "What I Built" : "My Role & Contribution"}\n\n${p.role}\n\n${bullets(p.contributions)}`,
    `#### ✨ What the Product Does\n\n${bullets(p.highlights)}`,
  ];
  const stack = [
    p.technologies.length
      ? `• Technologies: ${p.technologies.map((t) => t.name).join(", ")}  `
      : "",
    p.skills.length ? `• Skills: ${p.skills.join(", ")}  ` : "",
  ].filter(Boolean);
  if (stack.length) {
    sections.push(`#### ⚙️ Technologies & Skills\n\n${stack.join("\n")}`);
  }
  return `\n${sections.join("\n\n---\n\n")}\n`;
}

/* -------------------------------------------------------------------------- */
/*  Client projects (ownership: "client")                                     */
/*  Products that belong to someone else and that I contributed to.           */
/*  Screenshots live in /public/assets/project. To add a project, drop its    */
/*  screenshot there and add an entry below.                                  */
/* -------------------------------------------------------------------------- */

const corprite = {
  role: "Full-stack developer: frontend, backend, admin portal and deployment",
  contributions: [
    "Built the React.js firm dashboard and the separate React.js admin portal, and worked on the landing page.",
    "Worked across the backend and the frontend to deliver features end to end.",
    "Implemented subdomain-based login, so each firm signs in on its own workspace.",
    "Built the PDF drafting and signature flow: draft a document, send it to a user and collect their signature.",
    "Integrated the OpenAI API to power the platform's AI document features.",
    "Took the site live on AWS with EC2, S3 and Secrets Manager behind a deployment pipeline.",
  ],
  highlights: [
    "AI drafts, sorts and extracts legal documents.",
    "Minute books, shareholders, directors and corporate records in one place.",
    "Share issuance, transfers, stock options and cap tables.",
    "Compliance tracking, e-signatures, document exports and audit logs.",
  ],
  technologies: [
    tech("React.js", "react.svg"),
    tech("Next.js", "nextjs.svg"),
    tech("Tailwind CSS", "tailwindcss.svg"),
    tech("Node.js", "nodejs.svg"),
    tech("PostgreSQL", "postgresql.svg"),
    tech("OpenAI API", "openai.svg"),
    tech("AWS EC2", "aws-ec2.svg"),
    tech("AWS S3", "aws-s3.svg"),
    tech("AWS Secrets Manager", "aws.svg"),
  ],
  skills: [
    "Full-stack development",
    "Subdomain-based authentication",
    "Admin portal",
    "PDF drafting",
    "E-signature workflow",
    "AI integration",
    "CI/CD pipeline",
  ],
};

const sydon = {
  role: "Frontend developer: dashboard, onboarding, landing page and deployment",
  contributions: [
    "Built Next.js dashboard modules for the AI agents that handle PPC campaigns, product listings and inventory.",
    "Developed the Next.js onboarding flow.",
    "Built the landing page in Webflow with modern, animation-led interactions.",
    "Took the application live on AWS EC2.",
  ],
  highlights: [
    "Manages Amazon, Shopify, WooCommerce and TikTok Shop from one place.",
    "AI agents handle PPC campaigns, product listings, inventory, pricing and buyer messages.",
    "Automates returns, refunds, lost-inventory claims and profit tracking.",
    "Commerce Engineers and partners take the complex tasks, while the owner makes the important decisions.",
  ],
  technologies: [
    tech("Next.js", "nextjs.svg"),
    tech("React", "react.svg"),
    tech("Tailwind CSS", "tailwindcss.svg"),
    tech("Webflow", "webflow.svg"),
    tech("AWS EC2", "aws-ec2.svg"),
    tech("Nginx", "nginx.svg"),
  ],
  skills: [
    "AI agent dashboards",
    "Onboarding flows",
    "Landing page animation",
    "Responsive UI",
    "Cloud deployment",
  ],
};

const nivara = {
  role: "Developer: dashboard, authentication and WhatsApp integration",
  contributions: [
    "Worked on the full Next.js dashboard.",
    "Built login and authentication for the Patient, Practice, Hospital and Platform Admin roles.",
    "Integrated WhatsApp so patients can check their information straight from chat.",
    "Shaped the WhatsApp experience as a guided, step-by-step flow.",
  ],
  highlights: [
    "A healthcare platform with four user roles: Patient, Practice, Hospital and Platform Admin.",
    "Each role signs in to its own portal.",
    "Patients can check their details on WhatsApp by following a step-by-step guide.",
  ],
  technologies: [
    tech("Next.js", "nextjs.svg"),
    tech("React", "react.svg"),
    tech("Node.js", "nodejs.svg"),
    tech("WhatsApp Cloud API (Meta)", "whatsapp.svg"),
    tech("Postman", "postman.svg"),
  ],
  skills: [
    "Authentication",
    "OTP verification",
    "Role-based access",
    "Dashboard development",
    "Messaging integration",
  ],
};

const vagmi = {
  role: "Full-stack developer: dashboards, backend, voice AI and deployment",
  contributions: [
    "Built the admin dashboard and the client dashboard in React with Vite.",
    "Worked on the Node.js backend.",
    "Implemented the Sarvam AI integration.",
    "Took the site live on AWS EC2, with an S3 bucket for storage.",
  ],
  highlights: [
    "Answers incoming patient calls automatically, 24/7.",
    "Handles appointment booking, rescheduling and cancellation.",
    "Sends booking confirmations, reminders and clinic details on WhatsApp.",
    "Supports Hindi, English, Marathi and Konkani.",
  ],
  technologies: [
    tech("React", "react.svg"),
    tech("Vite", "vite.svg"),
    tech("Node.js", "nodejs.svg"),
    tech("Sarvam AI", "sarvam-ai.svg"),
    tech("AWS EC2", "aws-ec2.svg"),
    tech("AWS S3", "aws-s3.svg"),
  ],
  skills: [
    "Admin & client dashboards",
    "Backend development",
    "Voice AI integration",
    "Cloud deployment",
  ],
};

const aiva = {
  role: "Full-stack developer: landing page and dashboard features",
  contributions: [
    "Built the landing page.",
    "Developed dashboard features end to end, across the frontend, the backend and the database.",
    "Worked on the AI chatbot feature.",
    "Worked on booking management.",
  ],
  highlights: [
    "Lets a business create a professional website.",
    "Manages bookings and customer enquiries in one dashboard.",
    "AI chatbots and AI receptionists support customers 24/7.",
  ],
  technologies: [
    tech("Next.js", "nextjs.svg"),
    tech("React", "react.svg"),
    tech("Tailwind CSS", "tailwindcss.svg"),
    tech("Node.js", "nodejs.svg"),
    tech("OpenAI API", "openai.svg"),
  ],
  skills: [
    "Landing page",
    "Dashboard development",
    "Backend development",
    "Database design",
    "AI chatbot",
    "Booking management",
  ],
};

const aiCallCenter = {
  role: "Developer: voice integrations, dashboard UI and deployment",
  contributions: [
    "Integrated ElevenLabs and Twilio to place and run AI-driven calls.",
    "Built the dashboard UI for dialling out, agent instructions and call history.",
    "Deployed on AWS with EC2, S3 and Certificate Manager.",
  ],
  highlights: [
    "Start an AI call by entering a number, giving instructions and choosing a bot voice.",
    "Detailed call logs with full recordings.",
    "Automatically generated transcripts.",
    "Concise call summaries for monitoring quality and performance.",
  ],
  technologies: [
    tech("ElevenLabs", "elevenlabs.svg"),
    tech("Twilio", "twilio.svg"),
    tech("OpenAI API", "openai.svg"),
    tech("AWS EC2", "aws-ec2.svg"),
    tech("AWS S3", "aws-s3.svg"),
    tech("AWS Certificate Manager", "aws.svg"),
  ],
  skills: [
    "Voice AI integration",
    "Telephony",
    "Dashboard UI",
    "Call logs & transcripts",
    "Cloud deployment",
  ],
};

const vetwise = {
  role: "Frontend developer: video consultations and dashboard UI",
  contributions: [
    "Implemented the video-call functionality used for pet consultations.",
    "Worked on the dashboard UI.",
  ],
  highlights: [
    "Pet registration and medical history.",
    "Vaccination reminders.",
    "Invoice generation.",
    "One tool for the full client and patient lifecycle.",
  ],
  technologies: [tech("Bubble", "bubble.svg")],
  skills: ["Video calling", "Online consultations", "Dashboard UI", "Frontend development"],
};

const advancedCare = {
  role: "UI/UX designer and frontend developer",
  contributions: [
    "Designed the UI/UX in Figma.",
    "Worked on the dashboard in AngularJS.",
    "Integrated the chatbot.",
  ],
  highlights: [
    "Built for hospital networks with hundreds of providers and thousands of daily patient encounters.",
    "Unifies clinical documentation, revenue cycle management and patient engagement.",
    "Scalable multi-tenant architecture.",
  ],
  technologies: [
    tech("Figma", "figma.svg"),
    tech("AngularJS", "angularjs.svg"),
    tech("JavaScript", "javascript.svg"),
    tech("HTML5", "html5.svg"),
    tech("CSS3", "css3.svg"),
  ],
  skills: ["UI/UX design", "Dashboard UI", "Chatbot integration", "Design-to-code handoff"],
};

const reknew = {
  role: "Frontend developer: landing page only",
  contributions: [
    "Built the landing page, which was my only contribution to this project.",
    "Made it fully responsive across screen sizes.",
    "Kept the experience modern and user-friendly.",
  ],
  highlights: [
    "Next-generation website design.",
    "Responsive on every device.",
    "User-friendly navigation and layout.",
  ],
  technologies: [
    tech("HTML5", "html5.svg"),
    tech("CSS3", "css3.svg"),
    tech("JavaScript", "javascript.svg"),
  ],
  skills: [
    "Landing page",
    "Responsive design",
    "Scroll animations",
    "Light & dark themes",
    "User-friendly UI",
  ],
};

const yellowpad = {
  role: "UI/UX designer: website design in Figma",
  contributions: [
    "Designed the website in Figma, which was my contribution to this project.",
    "Laid out the hero section, the navigation and the primary call to action.",
    "Set a dark, legal-themed visual direction with a yellow accent.",
  ],
  highlights: [
    "A legal AI copilot for personal injury lawyers.",
    "Automates lower-level legal work.",
    "Helps lawyers manage workloads and streamline paperwork.",
    "Saves time on tedious tasks and reduces the risk of errors.",
  ],
  technologies: [tech("Figma", "figma.svg")],
  skills: [
    "UI/UX design",
    "Landing page design",
    "Visual design",
    "Layout & typography",
  ],
};

/* -------------------------------------------------------------------------- */
/*  My own projects (ownership: "own")                                        */
/* -------------------------------------------------------------------------- */

const playx = {
  role: "Sole developer: booking website, slot-booking system and admin panel",
  contributions: [
    "Built the customer-facing booking website in Next.js.",
    "Built the slot-booking system for PlayStation 5, PC and VR gaming stations.",
    "Built the admin panel the owner uses to manage bookings and slots.",
    "Used Firebase as the backend for the application's data.",
    "Integrated the WhatsApp API into the booking flow.",
    "Applied modern Next.js rendering techniques to keep the pages fast.",
  ],
  highlights: [
    "Customers book gaming slots online for PlayStation 5, PC and VR stations.",
    "The owner manages bookings and slots from an admin panel.",
    "Hourly pricing, membership plans and a gallery of the café.",
    "A smooth, straightforward booking experience.",
  ],
  technologies: [
    tech("Next.js", "nextjs.svg"),
    tech("React", "react.svg"),
    tech("Firebase", "firebase.svg"),
    tech("WhatsApp API", "whatsapp.svg"),
    tech("Tailwind CSS", "tailwindcss.svg"),
    tech("GSAP", "gsap.svg"),
  ],
  skills: [
    "Full-stack development",
    "Slot-booking system",
    "Admin panel",
    "Messaging integration",
    "Animated UI",
  ],
};

const nodeMailer = {
  role: "Sole developer: backend email service",
  contributions: [
    "Built the mail service on Node.js with Nodemailer.",
    "Sends through an authenticated SMTP transport, with the credentials kept in environment variables.",
    "Validates the incoming fields before anything is sent.",
    "Sends every message as both HTML and plain text.",
    "Sets the reply-to address to the sender, so a reply goes straight back to them.",
    "Returns a clear success or error state to the caller.",
  ],
  highlights: [
    "Turns a form submission or an API request into a delivered email.",
    "HTML and plain-text versions of every message.",
    "Replies go directly to the person who wrote in.",
    "The same approach powers the contact form on this portfolio.",
  ],
  technologies: [
    tech("Node.js", "nodejs.svg"),
    tech("Nodemailer", "nodemailer.svg"),
    tech("Gmail SMTP", "gmail.svg"),
    tech("JavaScript", "javascript.svg"),
    tech("HTML5", "html5.svg"),
  ],
  skills: [
    "Backend development",
    "Transactional email",
    "SMTP",
    "Input validation",
    "Error handling",
  ],
};

export const projects: Project[] = [
  {
    id: "corprite",
    title: "CorpRite",
    tagline: "AI-powered corporate records management for law firms and legal teams",
    description:
      "An AI-powered corporate records platform for law firms, covering minute books, equity actions, AI document drafting and e-signatures. I worked across the whole product: the React dashboard and admin portal, the backend, subdomain-based login, the PDF signature flow and the AWS deployment.",
    longDescription: caseStudy({
      overview: [
        "CorpRite is an AI-powered corporate records management platform built for law firms and legal teams. It uses AI to draft, sort and extract legal documents, and manages each company's minute books, shareholders, directors and corporate records.",
        "It also handles equity actions such as share issuance, transfers, stock options and cap tables, and provides compliance tracking, e-signatures, document exports and audit logs. The result is automated legal work, simpler record-keeping and companies that stay audit-ready.",
      ],
      ...corprite,
    }),
    category: "Full-Stack · LegalTech AI",
    image: "/assets/project/CorpRite.png",
    imageSize: { width: 1600, height: 893 },
    liveLink: "https://corprite.co/",
    tags: ["React.js", "Next.js", "Node.js", "OpenAI API", "AWS", "E-signatures"],
    featured: true,
    ownership: "client",
    ...corprite,
    hotspots: [
      { label: "PDF drafting", x: 25, y: 27, w: 42.7, h: 45 },
      { label: "AI document assistant", x: 80.4, y: 42, w: 18.6, h: 29 },
      { label: "Send for signature", x: 80, y: 85.5, w: 19, h: 7 },
    ],
  },

  {
    id: "sydon",
    title: "Sydon",
    tagline: "AI agents that run e-commerce operations for brand owners",
    description:
      "An AI-powered e-commerce management platform that automates a brand owner's daily operations across Amazon, Shopify, WooCommerce and TikTok Shop. I built Next.js dashboard modules for PPC campaigns, product listings and inventory, the onboarding flow, the animated Webflow landing page, and the AWS EC2 deployment.",
    longDescription: caseStudy({
      overview: [
        "Sydon is an AI-powered e-commerce management platform that automates the daily business operations of brand owners. It helps manage platforms such as Amazon, Shopify, WooCommerce and TikTok Shop.",
        "AI agents handle PPC campaigns, product listings, inventory, pricing and buyer messages, and the platform also automates returns, refunds, lost-inventory claims and profit tracking. Commerce Engineers and partners handle the complex tasks while the owner makes the important decisions, so manual work goes down and the brand can grow.",
      ],
      ...sydon,
    }),
    category: "Frontend & Cloud · E-commerce AI",
    image: "/assets/project/Sydon-4k.png",
    imageSize: { width: 3840, height: 1974 },
    liveLink: "https://sydon.ai/",
    tags: ["Next.js", "Tailwind CSS", "Webflow", "AWS EC2", "Dashboard", "Onboarding"],
    featured: true,
    ownership: "client",
    ...sydon,
    hotspots: [
      { label: "Sign-in and onboarding", x: 13.5, y: 21, w: 20, h: 68.9 },
      { label: "Product listing agent", x: 77.3, y: 8.3, w: 20.6, h: 19.3 },
      { label: "PPC campaign agent", x: 70.8, y: 73.8, w: 20.6, h: 15.6 },
    ],
  },

  {
    id: "nivara-care",
    title: "Nivara Care",
    tagline: "A connected healthcare platform with role-based portals and WhatsApp access",
    description:
      "A healthcare platform with separate portals for patients, practices, hospitals and platform admins. I worked on the full Next.js dashboard, the login and authentication, and the WhatsApp integration that lets patients check their information through a guided, step-by-step flow.",
    longDescription: caseStudy({
      overview: [
        "Nivara Care is a healthcare platform that serves four kinds of user from one product: patients, practices, hospitals and platform admins.",
        "Alongside the web dashboard, patients can use WhatsApp to check their information by following a guided, step-by-step flow.",
      ],
      ...nivara,
    }),
    category: "Web App & Messaging · HealthTech",
    image: "/assets/project/Nivara-4k.png",
    imageSize: { width: 3840, height: 1972 },
    liveLink: "https://app.nivaracare.in/login",
    tags: ["Next.js", "React", "WhatsApp API", "Authentication", "Role-Based Access"],
    featured: true,
    ownership: "client",
    ...nivara,
    hotspots: [
      { label: "Four role-based portals", x: 27.1, y: 38.6, w: 8.9, h: 22.7 },
      { label: "Login and verification", x: 55.5, y: 46.1, w: 25, h: 17.3 },
      { label: "Provider onboarding", x: 55.5, y: 67, w: 25, h: 5, labelSide: "bottom" },
    ],
  },

  {
    id: "vagmi-ai",
    title: "Vagmi AI",
    tagline: "An AI voice assistant for clinics, hospitals and diagnostic centres",
    description:
      "An AI voice assistant that answers patient calls around the clock, manages appointments and sends WhatsApp confirmations in four languages. I built the admin and client dashboards in React and Vite, worked on the Node.js backend, implemented the Sarvam AI integration and took the site live on AWS EC2 and S3.",
    longDescription: caseStudy({
      overview: [
        "Vagmi AI is an AI-powered voice assistant platform built for clinics, hospitals and diagnostic centres. It answers incoming patient calls automatically, 24/7, and handles appointment booking, rescheduling and cancellation.",
        "It sends booking confirmations, reminders and clinic details on WhatsApp, and supports Hindi, English, Marathi and Konkani. Overall it takes the repetitive workload off the reception desk and makes patient communication faster and more efficient.",
      ],
      ...vagmi,
    }),
    category: "Full-Stack & Cloud · Voice AI",
    image: "/assets/project/Vagmi-4k.png",
    imageSize: { width: 3840, height: 1960 },
    liveLink: "https://vagmiai.in/",
    tags: ["React", "Vite", "Node.js", "Sarvam AI", "AWS EC2", "AWS S3"],
    featured: true,
    ownership: "client",
    ...vagmi,
    hotspots: [
      { label: "24/7 AI voice front desk", x: 34, y: 24, w: 32, h: 24.5 },
      { label: "Four spoken languages", x: 50.4, y: 53, w: 13.6, h: 17.9, labelSide: "bottom" },
      { label: "Every call answered", x: 21.5, y: 53, w: 13.6, h: 17.9, labelSide: "bottom" },
    ],
  },

  {
    id: "aiva-chat",
    title: "Aiva Chat",
    tagline: "AI chatbots, AI receptionists and bookings for growing businesses",
    description:
      "An AI-powered platform that helps businesses grow online with professional websites, bookings, enquiry handling and 24/7 AI chatbots and receptionists. I built the landing page and developed dashboard features end to end across the frontend, backend and database, including the chatbot and booking management.",
    longDescription: caseStudy({
      overview: [
        "Aiva Chat is an AI-powered platform that helps businesses grow online. It lets them create professional websites, manage bookings and handle customer enquiries.",
        "It also provides AI chatbots and AI receptionists that support customers 24/7.",
      ],
      ...aiva,
    }),
    category: "Full-Stack · AI SaaS",
    image: "/assets/project/Aiva-4k.png",
    imageSize: { width: 3840, height: 1974 },
    liveLink: "https://aivachat.io/",
    tags: ["Next.js", "Tailwind CSS", "Node.js", "AI Chatbot", "Bookings", "Full-Stack"],
    featured: true,
    ownership: "client",
    ...aiva,
    hotspots: [
      { label: "Customer enquiries inbox", x: 20.8, y: 13.5, w: 17.6, h: 40 },
      { label: "AI chatbot replies", x: 38.8, y: 29.4, w: 25.2, h: 37.5 },
      { label: "Visitor details", x: 64.5, y: 14.2, w: 15.1, h: 35.5 },
    ],
  },

  {
    id: "ai-call-center",
    title: "AI Call Center",
    tagline: "AI telephony with call logs, recordings, transcripts and summaries",
    description:
      "An AI telephony dashboard: start an AI-driven call by entering a number, giving instructions and choosing a bot voice, then review call logs, recordings, transcripts and summaries. I integrated ElevenLabs and Twilio, built the dashboard UI and deployed it on AWS.",
    longDescription: caseStudy({
      overview: [
        "AI Call Center puts full-featured AI telephony in one dashboard. A call is started by entering a number, providing instructions and selecting a bot voice.",
        "Every interaction is then tracked through detailed call logs, full recordings and automatically generated transcripts, with concise call summaries that make it easy to monitor quality and performance across conversations.",
      ],
      ...aiCallCenter,
    }),
    category: "Voice AI & Integrations",
    image: "/assets/project/AiCallcenter.png",
    imageSize: { width: 1918, height: 985 },
    tags: ["ElevenLabs", "Twilio", "OpenAI API", "AWS EC2", "AWS S3", "Dashboard UI"],
    ownership: "client",
    ...aiCallCenter,
    hotspots: [
      { label: "Dial out with a chosen agent", x: 0.9, y: 7.9, w: 23.9, h: 36 },
      { label: "Agent instructions", x: 0.9, y: 45.7, w: 23.9, h: 50 },
      { label: "Recordings, transcripts and summaries", x: 65.2, y: 14, w: 28, h: 33 },
    ],
  },

  {
    id: "vetwise",
    title: "VetWise",
    tagline: "Veterinary practice management with online pet consultations",
    description:
      "A veterinary practice management platform covering pet registration, medical history, vaccination reminders and invoicing. I implemented the video-call functionality for pet consultations and worked on the dashboard UI.",
    longDescription: caseStudy({
      overview: [
        "VetWise is a purpose-built veterinary practice management platform that streamlines the day-to-day operations of veterinary clinics.",
        "From pet registration and medical history to vaccination reminders and invoice generation, it gives vet teams a single tool to manage the full client and patient lifecycle, including online pet consultations.",
      ],
      ...vetwise,
    }),
    category: "Frontend · Veterinary Platform",
    image: "/assets/project/VetWise.png",
    imageSize: { width: 1917, height: 987 },
    liveLink: "https://app.getvetwise.com/dashboard",
    tags: ["Bubble", "Video Calling", "Dashboard UI", "Frontend"],
    ownership: "client",
    ...vetwise,
    hotspots: [
      { label: "Pets, consults and invoices", x: 2.1, y: 12.6, w: 13.6, h: 28.5 },
      { label: "Consultation status", x: 17.7, y: 10, w: 36, h: 10 },
      { label: "Consult booking", x: 44.3, y: 39, w: 26.2, h: 60 },
    ],
  },

  {
    id: "advancedcare",
    title: "AdvancedCare",
    tagline: "An enterprise Electronic Health Record system for hospital networks",
    description:
      "An enterprise-grade Electronic Health Record system for hospital networks that unifies clinical documentation, revenue cycle management and patient engagement. I designed the UI/UX in Figma, worked on the AngularJS dashboard and integrated the chatbot.",
    longDescription: caseStudy({
      overview: [
        "AdvancedCare is an enterprise-grade Electronic Health Record system built for hospital networks managing hundreds of providers and thousands of daily patient encounters.",
        "It unifies clinical documentation, revenue cycle management and patient engagement in a scalable multi-tenant architecture.",
      ],
      ...advancedCare,
    }),
    category: "UI/UX Design · HealthTech",
    image: "/assets/project/AdvanceCare.png",
    imageSize: { width: 1903, height: 861 },
    designLink:
      "https://www.figma.com/design/PYnc8P75gd1UWohzvUB7MZ/advancedcare-v?node-id=0-1",
    tags: ["Figma", "AngularJS", "JavaScript", "UI/UX Design", "Chatbot Integration"],
    ownership: "client",
    ...advancedCare,
    hotspots: [
      { label: "Billing and credentialing modules", x: 0, y: 30, w: 16.7, h: 49 },
      { label: "Date filters and report export", x: 31.5, y: 19, w: 44.6, h: 9 },
      { label: "Credentialing history", x: 31.5, y: 33, w: 54.7, h: 47 },
    ],
  },

  {
    id: "reknew",
    title: "Reknew",
    tagline: "A next-generation, responsive landing page",
    description:
      "My contribution to Reknew was the landing page only: a next-generation website that is fully responsive and user-friendly.",
    longDescription: caseStudy({
      overview: [
        "Reknew's website is a next-generation landing page designed to be responsive and user-friendly.",
        "I worked only on the landing page for this project, so everything described here is limited to that page.",
      ],
      ...reknew,
    }),
    category: "Landing Page · Frontend",
    image: "/assets/project/Reknew-4k.png",
    imageSize: { width: 3840, height: 1970 },
    liveLink: "https://reknew.ai/",
    tags: ["HTML5", "CSS3", "JavaScript", "Landing Page", "Responsive Design"],
    ownership: "client",
    ...reknew,
    hotspots: [
      { label: "Hero section", x: 14.2, y: 13.2, w: 55.1, h: 28.4 },
      { label: "Calls to action", x: 61.9, y: 52.2, w: 23.9, h: 5.5 },
      { label: "Capability illustration", x: 33, y: 69, w: 36, h: 30 },
    ],
  },

  {
    id: "yellowpad-ai",
    title: "YellowPad AI",
    tagline: "Website design for a legal AI copilot for personal injury lawyers",
    description:
      "YellowPad is a legal AI copilot that helps personal injury lawyers automate their lower-level work. My contribution was the design: I created the website UI in Figma.",
    longDescription: caseStudy({
      overview: [
        "YellowPad is a legal AI copilot for personal injury lawyers. It helps them automate lower-level work, manage their workloads, streamline paperwork, save time on tedious tasks and reduce the risk of errors.",
        "I worked on this project as a designer in Figma, so everything described here is limited to the design.",
      ],
      ...yellowpad,
    }),
    category: "UI/UX Design · LegalTech AI",
    image: "/assets/project/YelloPedAi.png",
    imageSize: { width: 1917, height: 1073 },
    designLink:
      "https://www.figma.com/design/dg0kGTGcrjV44OgkFte9nH/YelloPedAi?node-id=0-1",
    tags: ["Figma", "UI/UX Design", "Landing Page Design", "LegalTech", "AI"],
    ownership: "client",
    ...yellowpad,
    hotspots: [
      { label: "Brand identity", x: 8.3, y: 3.3, w: 13.2, h: 17.7 },
      { label: "Hero message", x: 10.2, y: 32.2, w: 79.6, h: 33.5 },
      { label: "Primary call to action", x: 35.3, y: 73.9, w: 29.4, h: 9.8 },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /*  My own projects                                                         */
  /* ------------------------------------------------------------------------ */

  {
    id: "playx-gaming-cafe",
    title: "PlayX Gaming Cafe",
    tagline: "Online slot booking for a gaming café, with an admin panel for the owner",
    description:
      "My own project: a booking website I built for the owner of a gaming café. Customers book PlayStation 5, PC and VR gaming slots online, and the owner manages bookings and slots from an admin panel. Built with Next.js, Firebase and the WhatsApp API.",
    longDescription: caseStudy({
      overview: [
        "PlayX Gaming Cafe is a booking website for a shop owner who runs his own gaming café. Customers use it to book gaming slots for PlayStation 5, PC and VR gaming stations.",
        "It includes a slot-booking system for managing gaming sessions and an admin panel for managing bookings and slots, so customers get a smooth booking experience and the owner stays in control of the schedule.",
        "This is my own project: I built the website, the booking system and the admin panel myself.",
      ],
      own: true,
      ...playx,
    }),
    category: "Full-Stack · Booking Platform",
    image: "/assets/project/PlayX-4k.png",
    imageSize: { width: 3840, height: 1974 },
    liveLink: "https://www.playxgamingcafe.com/",
    tags: ["Next.js", "Firebase", "WhatsApp API", "Slot Booking", "Admin Panel"],
    ownership: "own",
    ...playx,
    hotspots: [
      { label: "Brand hero", x: 19.5, y: 24.5, w: 61, h: 26 },
      { label: "Slot booking", x: 44.3, y: 68.6, w: 11.4, h: 8 },
      { label: "Pricing and memberships", x: 49, y: 1.6, w: 33.5, h: 4.2, labelSide: "bottom" },
    ],
  },

  {
    id: "node-mailer",
    title: "Node Mailer",
    tagline: "A Node.js email service built on Nodemailer",
    description:
      "My own backend project: a Node.js email service built on Nodemailer. It takes a form submission or an API request, validates it, composes the message and sends it over SMTP, with replies routed straight back to the sender.",
    longDescription: caseStudy({
      overview: [
        "Node Mailer is a backend email service built on Node.js and Nodemailer. It takes a form submission or an API request, validates the fields, composes the message and sends it through an authenticated SMTP transport.",
        "Every message goes out as both HTML and plain text, with the reply-to address set to the sender, and the caller always gets a clear success or error state back.",
        "This is my own project. It has no public preview because it runs on the server, so the image on this page is an illustration of the flow with sample data.",
      ],
      own: true,
      ...nodeMailer,
    }),
    category: "Backend · Email Service",
    // An illustration of the flow, not a screenshot: the service has no UI.
    image: "/assets/project/NodeMailer-concept-4k.png",
    imageSize: { width: 3840, height: 1974 },
    tags: ["Node.js", "Nodemailer", "SMTP", "Backend", "Email"],
    ownership: "own",
    ...nodeMailer,
    hotspots: [
      { label: "SMTP transport and send", x: 9.9, y: 20.3, w: 28.1, h: 65.9 },
      { label: "Validate, compose, send", x: 40.4, y: 20.3, w: 17.2, h: 65.9 },
      { label: "Delivered, with reply-to set", x: 59.9, y: 20.3, w: 30.2, h: 65.9 },
    ],
  },

  {
    id: "ai-voice-integrations",
    title: "AI, Voice & Third-Party Integrations",
    ownership: "own",
    description:
      "My own project: a suite of AI, voice and third-party integrations combining Sarvam AI, ElevenLabs, OpenAI LLMs, Razorpay payments, Twilio and AWS Lambda workflows.",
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

  /* ------------------------------------------------------------------------ */
  /*  Earlier client entry                                                    */
  /* ------------------------------------------------------------------------ */

  {
    id: "corporate-governance-platform",
    title: "AI-Powered Corporate Governance Platform",
    ownership: "client",
    description:
      "A corporate governance platform for digital minute books, corporate records, share classes, shareholders, and equity management with AI document extraction. A client project that I contributed to.",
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
];
