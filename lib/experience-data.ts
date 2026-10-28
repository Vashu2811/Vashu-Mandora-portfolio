export interface ExperienceMilestone {
  title: string;
  description: string;
  impact?: string;
  period?: string;
}

export interface ExperienceStat {
  label: string;
  value: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  type: "Internship" | "Education" | "Work";
  category: "all" | "ai" | "academics";
  badge: string;
  tagline: string;
  shortDescription: string;
  coverImage: string;
  skills: string[];
  readingTime: string;
  stats: ExperienceStat[];
  highlights: string[];
  content: {
    overview: string;
    whatIExperienced: string[];
    technicalDeepDive: {
      title: string;
      description: string;
      technologies: string[];
      keyArchitecturePoints: string[];
    };
    milestones: ExperienceMilestone[];
    keyTakeaways: string[];
    reflectionQuote: string;
  };
}

export const experiencesData: ExperienceItem[] = [
  {
    id: "woyce-ai-fullstack",
    company: "Woyce AI LLP",
    role: "Full-Stack Developer",
    period: "January 2025 — Present",
    duration: "Present",
    location: "Rajkot, India",
    type: "Work",
    category: "ai",
    badge: "Full-Time",
    tagline: "Developing full-stack web applications, AI chatbots, voice AI, and AWS deployments.",
    shortDescription:
      "Develop and maintain full-stack web applications using React.js, Next.js, Node.js, Python, and FastAPI. Integrating AI chatbots, voice AI, WhatsApp Cloud API, Razorpay, and AWS cloud workflows.",
    coverImage: "/assets/experience/ibm.jpg",
    readingTime: "3 min read",
    skills: [
      "React.js",
      "Next.js",
      "Node.js",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Socket.IO",
      "Meta WhatsApp API",
      "Razorpay",
      "AWS Lambda & EC2",
    ],
    stats: [
      { label: "Role Type", value: "Full-Stack Developer" },
      { label: "Key Stack", value: "React, Next, FastAPI, AWS" },
      { label: "AI & Voice", value: "LLMs, ElevenLabs, Sarvam" },
      { label: "Period", value: "Jan 2025 — Present" },
    ],
    highlights: [
      "Develop and maintain full-stack web applications using React.js, Next.js, Node.js, Python, and FastAPI.",
      "Work with PostgreSQL, MySQL, MongoDB, and Firebase to manage application data and backend workflows.",
      "Develop real-time features and communication workflows using Socket.IO and WhatsApp Cloud API.",
      "Implement payment gateway integrations using Razorpay and event-driven email workflows using AWS Lambda.",
      "Deploy and maintain production applications on AWS using EC2, S3, and Certificate Manager.",
    ],
    content: {
      overview:
        "At Woyce AI LLP, I engineer end-to-end web applications and intelligent backend workflows. My responsibilities span responsive user interface development in React/Next.js, high-throughput REST API implementation with FastAPI and Node.js, AI integrations including LLMs and voice services, and production deployment on AWS.",
      whatIExperienced: [
        "Architected scalable backend APIs and business logic connecting to PostgreSQL, MongoDB, and Firebase.",
        "Integrated Meta WhatsApp Cloud API to automate customer communication, transaction alerts, and scheduling.",
        "Developed voice AI and conversational chatbot pipelines using Sarvam AI and ElevenLabs.",
        "Implemented seamless payment processing using Razorpay checkout and webhook verification.",
        "Managed cloud infrastructure on AWS, setting up EC2 instances, S3 storage buckets, and Lambda triggers.",
      ],
      technicalDeepDive: {
        title: "AI Integration & Cloud Backend Architecture",
        description:
          "Engineered modular services connecting reactive frontends with asynchronous Python AI workers and transactional databases.",
        technologies: ["React.js", "Next.js", "FastAPI", "PostgreSQL", "Socket.IO", "AWS"],
        keyArchitecturePoints: [
          "Real-time bidirectional event handling with Socket.IO for interactive workflows.",
          "Decoupled microservice architecture utilizing AWS Lambda for background email automation.",
          "Secure credential handling, CORS configuration, and SSL provisioning via AWS Certificate Manager.",
        ],
      },
      milestones: [
        {
          title: "Full-Stack Platform Delivery",
          description: "Delivered core features including real-time messaging, database schema design, and API routing.",
          impact: "Reliable production performance with scalable cloud deployment.",
          period: "Q1 2025",
        },
        {
          title: "AI & Messaging Automation",
          description: "Implemented Meta WhatsApp Business platform notifications and voice AI pipelines.",
          impact: "Automated user communication and reduced manual operational overhead.",
          period: "Ongoing",
        },
      ],
      keyTakeaways: [
        "Combining modern frontend frameworks with lightweight Python/Node APIs provides unmatched development speed.",
        "Robust error boundaries and webhook validation are essential for reliable third-party integrations.",
        "Automated cloud infrastructure simplifies maintenance and ensures uptime for production apps.",
      ],
      reflectionQuote:
        "Building real-world products where voice AI, messaging APIs, and reliable backend systems unite is both technically demanding and deeply rewarding.",
    },
  },
  {
    id: "cloudpeak-frontend-intern",
    company: "CloudPeak Technology",
    role: "Frontend Developer & UI/UX Design Intern",
    period: "May 2024 — December 2024",
    duration: "8 Months",
    location: "Rajkot, India",
    type: "Internship",
    category: "ai",
    badge: "Internship",
    tagline: "Responsive web interfaces, Figma layouts, smooth animations, and UI/UX design.",
    shortDescription:
      "Developed responsive and interactive web interfaces using modern frontend technologies, designed website layouts and prototypes in Figma, and implemented smooth website animations.",
    coverImage: "/assets/experience/microsoft.jpg",
    readingTime: "2 min read",
    skills: [
      "Frontend Development",
      "Figma",
      "UI/UX Design",
      "React.js",
      "Responsive Layouts",
      "CSS Animations",
      "Cross-Browser Testing",
    ],
    stats: [
      { label: "Role Type", value: "Frontend & UI/UX Intern" },
      { label: "Design", value: "Figma Prototyping" },
      { label: "Engineering", value: "React & Animated UI" },
      { label: "Duration", value: "May — Dec 2024" },
    ],
    highlights: [
      "Developed responsive and interactive web interfaces using modern frontend technologies.",
      "Designed website layouts, user interfaces, and prototypes using Figma.",
      "Worked on animated websites with an emphasis on visual quality, usability, and smooth interactions.",
      "Implemented website animations and interactive UI components to enhance user experience.",
      "Collaborated on frontend development tasks, UI improvements, and responsive design implementation.",
    ],
    content: {
      overview:
        "During my 8-month internship at CloudPeak Technology, I bridged the gap between creative UI/UX design in Figma and front-end implementation in modern web frameworks. I focused on building fluid, responsive layouts and rich micro-interactions that elevate user engagement.",
      whatIExperienced: [
        "Transformed Figma prototypes and design wireframes into pixel-perfect web components.",
        "Implemented smooth interactive transitions and CSS/JavaScript animations.",
        "Conducted cross-browser and cross-device testing to ensure uniform responsiveness.",
        "Collaborated with senior developers on code reviews and styling consistency.",
      ],
      technicalDeepDive: {
        title: "Design System Implementation & Interactive Motion",
        description:
          "Focused on creating reusable UI component libraries and responsive layout architectures.",
        technologies: ["React.js", "Figma", "HTML5/CSS3", "JavaScript", "Tailwind CSS"],
        keyArchitecturePoints: [
          "Component-driven development with isolated, reusable design elements.",
          "Mobile-first responsive grids and media queries avoiding layout shifting.",
          "Optimized asset loading and lightweight animations ensuring 60fps rendering.",
        ],
      },
      milestones: [
        {
          title: "Interactive UI Library",
          description: "Designed and coded responsive component sets in Figma and React.",
          impact: "Accelerated prototyping and improved visual consistency across client projects.",
          period: "Month 1 — 4",
        },
        {
          title: "Responsive Optimization",
          description: "Audited and resolved UI responsiveness issues across diverse tablet and mobile viewports.",
          impact: "Flawless rendering across target devices and browsers.",
          period: "Month 5 — 8",
        },
      ],
      keyTakeaways: [
        "A strong design foundation in Figma leads directly to cleaner, more maintainable code.",
        "Attention to micro-interactions and spacing makes software feel natural and premium.",
      ],
      reflectionQuote:
        "Good design is not just how it looks—it is how effortlessly it communicates and responds to the user.",
    },
  },
  {
    id: "be-computer-engineering",
    company: "BE Computer",
    role: "B.E. in Computer Engineering",
    period: "2022 — 2026",
    duration: "4 Years",
    location: "Rajkot, Gujarat",
    type: "Education",
    category: "academics",
    badge: "Degree",
    tagline: "Computer engineering fundamentals, full-stack architectures, databases, and AI systems.",
    shortDescription:
      "Bachelor of Engineering in Computer Engineering (2022–2026). In-depth study of computer science fundamentals, data structures, database design, and end-to-end web technologies.",
    coverImage: "/assets/experience/gec-rajkot.jpg",
    readingTime: "3 min read",
    skills: [
      "Data Structures",
      "Algorithms",
      "DBMS",
      "Operating Systems",
      "Python",
      "JavaScript / TypeScript",
      "Full-Stack Development",
    ],
    stats: [
      { label: "Degree", value: "B.E. Computer" },
      { label: "Years", value: "2022 — 2026" },
      { label: "Focus", value: "Full-Stack & AI Systems" },
      { label: "Location", value: "Rajkot, Gujarat" },
    ],
    highlights: [
      "Studied core CS concepts: Data Structures, Database Management, Operating Systems, and Networks.",
      "Built production-ready web platforms with Next.js, FastAPI, Node.js, and cloud databases.",
      "Developed AI-powered platforms with document extraction and WhatsApp integration.",
    ],
    content: {
      overview:
        "My Bachelor of Engineering in Computer Engineering provided strong computational fundamentals and analytical problem-solving skills. Alongside my academic curriculum, I developed and deployed modern full-stack systems, integrating AI APIs, cloud databases, and automated workflows.",
      whatIExperienced: [
        "Mastered database design, SQL querying, and relational integrity with PostgreSQL and MySQL.",
        "Built full-stack applications integrating modern frontend frameworks with RESTful APIs.",
        "Explored AI, machine learning concepts, LLMs, and voice processing technologies.",
        "Participated in collaborative team projects, technical presentations, and code discussions.",
      ],
      technicalDeepDive: {
        title: "From Computational Theory to Enterprise Web Systems",
        description:
          "Applied engineering principles to practical development, designing real-world projects such as the AI-Powered Corporate Governance Platform and WhatsApp-Based Slot Booking Platform.",
        technologies: ["Next.js", "Python", "FastAPI", "Node.js", "PostgreSQL", "Firebase"],
        keyArchitecturePoints: [
          "Relational database modeling with PostgreSQL for multi-entity governance data.",
          "Asynchronous Python workers for AI document processing and data extraction.",
          "Stateless REST APIs and token authentication for secure application workflows.",
        ],
      },
      milestones: [
        {
          title: "Corporate Governance Platform",
          description: "Engineered digital minute book management and Python document extraction.",
          impact: "Streamlined corporate record keeping and shareholder equity management.",
          period: "2024 — 2025",
        },
        {
          title: "WhatsApp Slot Booking System",
          description: "Developed automated reservation platform with WhatsApp Cloud API notifications.",
          impact: "Complete reservation flow with real-time Firebase synchronization.",
          period: "2024",
        },
      ],
      keyTakeaways: [
        "Solid theoretical grounding in databases and algorithms simplifies adopting any new technology.",
        "Self-directed building turns academic understanding into production-ready capability.",
      ],
      reflectionQuote:
        "Engineering school gave me the discipline to break down complex problems, and hands-on building taught me how to deliver real-world software solutions.",
    },
  },
  {
    id: "hsc-schooling",
    company: "Shri G.T. Sheth School",
    role: "Higher Secondary Education (Science Stream)",
    period: "July 2020 — May 2022",
    duration: "2 Years",
    location: "Rajkot, Gujarat",
    type: "Education",
    category: "academics",
    badge: "12th Science",
    tagline: "Higher secondary education in science stream with 94.23 percentile in JEE.",
    shortDescription:
      "Completed higher secondary education in the science stream with a strong focus on mathematics and physics. Achieved a JEE percentile of 94.23.",
    coverImage: "/assets/experience/foundations.jpg",
    readingTime: "2 min read",
    skills: ["Mathematics", "Physics", "Chemistry", "Analytical Thinking", "JEE Percentile: 94.23"],
    stats: [
      { label: "Stream", value: "Science Stream" },
      { label: "JEE Percentile", value: "94.23 %ile" },
      { label: "Period", value: "Jul 2020 — May 2022" },
      { label: "Location", value: "Rajkot, Gujarat" },
    ],
    highlights: [
      "Completed higher secondary education in the science stream at Shri G.T. Sheth School.",
      "Achieved a 94.23 percentile in the Joint Entrance Examination (JEE).",
      "Developed disciplined problem-solving methodologies in calculus, vectors, and physics.",
    ],
    content: {
      overview:
        "Completed higher secondary education in the Science stream at Shri G.T. Sheth School in Rajkot (July 2020 – May 2022). Achieved an impressive 94.23 percentile in the JEE examination, cementing a passion for engineering, mathematics, and technological innovation.",
      whatIExperienced: [
        "In-depth study of advanced calculus, linear algebra, coordinate geometry, and trigonometry.",
        "Comprehensive physics curriculum covering mechanics, electromagnetism, and modern physics.",
        "Rigorous competitive exam preparation honing speed, accuracy, and analytical deduction.",
      ],
      technicalDeepDive: {
        title: "Mathematical Foundations & Logic",
        description:
          "The analytical rigor cultivated during competitive exam preparation directly underpins algorithmic efficiency and data structure optimization in computer science.",
        technologies: ["Calculus", "Linear Algebra", "Analytical Reasoning", "Physics"],
        keyArchitecturePoints: [
          "Structured, step-by-step mathematical problem decomposition.",
          "High analytical precision under strict time constraints.",
        ],
      },
      milestones: [
        {
          title: "JEE Examination Success",
          description: "Achieved a 94.23 percentile in the Joint Entrance Examination (JEE).",
          impact: "Qualified for Computer Engineering admissions.",
          period: "May 2022",
        },
      ],
      keyTakeaways: [
        "Consistency, discipline, and systematic practice can conquer complex challenges.",
        "Strong mathematical intuition is the greatest asset in software engineering.",
      ],
      reflectionQuote:
        "Achieving 94.23 percentile in JEE proved that persistent dedication and structured problem-solving yield exceptional results.",
    },
  },
];
