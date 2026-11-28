// All portfolio content lives here, separate from the UI components.
// Configured for Sayanth KV — MERN Stack Developer

export const profile = {
  name: "Sayanth KV",
  wordmark: "SAYANTH.KV",
  role: "MERN Stack Developer",
  status: "BCA Graduate | MERN Stack Developer | Fresher",
  careerObjective:
    "Seeking MERN Stack Developer opportunities, including junior developer positions and internships.",
  location: "Kannur, Kerala, India",
  email: "Sayanthsajeev363@gmail.com",
  phone: "+91 8592098078",
  phoneHref: "tel:+918592098078",
  linkedin: "https://www.linkedin.com/in/sayanth-thedeveloper",
  github: "https://github.com/sayanthkv",
  resumePdf: "/Sayanth_KV_Resume.pdf",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export type ProjectLink = {
  label: string;
  href: string;
  isExternal?: boolean;
};

export type ProjectTier = "Flagship" | "Core" | "Archive";

export type Project = {
  id: string;
  number: string;
  tier: ProjectTier;
  title: string;
  category: string;
  subtitle: string;
  type: string;
  overview: string;
  description: string;
  image?: string;
  displayUrl?: string;
  technologies: string[];
  portals?: { name: string; badge?: string; features: string[] }[];
  features: string[];
  engineeringHighlights: string[];
  links: ProjectLink[];
  flagship?: boolean;
};

export const projects: Project[] = [
  {
    id: "softroniics-sms",
    number: "01",
    tier: "Flagship",
    flagship: true,
    title: "SoftroniicsSMS",
    category: "Multi-Role LMS / Student Management System",
    subtitle: "Institutional Operations & Academic Workflow Platform.",
    type: "Multi-Role Learning & Student Management System",
    image: "/projects/softroniics-sms.png",
    displayUrl: "softroniics-sms.internal",
    overview:
      "Collaborative production-grade system built for Softroniics (Calicut) to manage institutional operations across branches, batches, and academic workflows.",
    description:
      "Architected around three dedicated user portals (Admin, Mentor, and Intern) with strict Role-Based Access Control (RBAC). Tracks branch-level cohorts (e.g., Batch MERN-01 at Calicut), assigned courses (MERN FULLSTACK 6-MONTHS), and sequential intern IDs (INT-2026-0001) through end-to-end attendance, syllabus, and task grading pipelines.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Authentication",
      "RBAC",
    ],
    portals: [
      {
        name: "Admin Portal",
        badge: "9 Modules",
        features: [
          "Dashboard",
          "Administration",
          "Course Management",
          "Syllabus Management",
          "Task Management",
          "Schedule",
          "Attendance",
          "Reports",
          "Settings",
        ],
      },
      {
        name: "Mentor Portal",
        badge: "4 Modules",
        features: [
          "Dashboard",
          "Attendance",
          "Task Management",
          "Weekly Schedule",
        ],
      },
      {
        name: "Intern Portal",
        badge: "8 Modules",
        features: [
          "My Attendance",
          "Weekly Schedule",
          "Weekly Card",
          "Monthly Card",
          "Task Submission",
          "Material List",
          "Leave Request",
          "Notifications",
        ],
      },
    ],
    features: [
      "3 dedicated role-based portals (Admin, Mentor, Intern)",
      "Branch-level cohort tracking (Batch MERN-01 · Calicut) & course mapping",
      "Sequential intern identifier generation (e.g., INT-2026-0001)",
      "End-to-end attendance logging with weekly & monthly performance cards",
      "Syllabus distribution, task submission, and mentor grading pipelines",
    ],
    engineeringHighlights: [
      "3-Portal RBAC Architecture: Enforces strict JWT route guards separating Admin (9 modules), Mentor (4 modules), and Intern (8 modules) capabilities.",
      "Cohort & Identity Lifecycle: Models branch-to-batch-to-course relationships with deterministic sequential intern IDs (INT-2026-0001).",
      "Academic Workflow Pipelines: Synchronizes daily attendance, leave requests, syllabus materials, and weekly/monthly evaluation cards.",
      "Collaborative Production Engineering: Built as a multi-developer institutional platform for live Calicut branch operations.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/sayanthkv", isExternal: true },
    ],
  },
  {
    id: "repolens",
    number: "02",
    tier: "Flagship",
    flagship: true,
    title: "RepoLens",
    category: "AI Codebase Intelligence & RAG Analyzer",
    subtitle: "Natural-Language Repository Intelligence.",
    type: "AI-Assisted Repository Security & Architecture",
    image: "/projects/repolens.jpg",
    displayUrl: "repolensdev.vercel.app",
    overview:
      "AI-assisted repository security & architecture platform combining Shannon entropy secret detection, OSV.dev CVE intelligence, RAG codebase querying, and 1-click GitHub Fix PRs.",
    description:
      "Connects GitHub repositories via OAuth & REST APIs to run AST & entropy secret scanning, live SBOM/CVE checks, and Gemini-powered (@google/genai) architectural analysis with Recharts metrics and Supertest-verified API security.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Gemini API",
      "RAG",
      "GitHub OAuth",
      "Recharts",
      "Docker",
      "Supertest",
    ],
    features: [
      "Shannon entropy + AST secret & pattern scanning across commits",
      "OSV.dev + SBOM live CVE and license intelligence",
      "1-Click GitHub Fix PRs with automated patch branches",
      "RAG codebase query interface for architectural summaries & explanations",
      "Interactive Recharts analytics, Docker build & Supertest security suites",
    ],
    engineeringHighlights: [
      "Entropy + AST Secret Scanner: Detects high-entropy keys and hardcoded secrets before they ship to production.",
      "OSV.dev & SBOM CVE Intelligence: Surfaces live dependency vulnerabilities and license risks without alert noise.",
      "1-Click GitHub Fix PRs: Automatically generates remediation branches and pull requests directly from findings.",
      "RAG & Containerized Backend: Indexes repository files for Gemini (@google/genai) Q&A, verified with Supertest and Docker.",
    ],
    links: [
      { label: "Live Demo", href: "https://repolensdev.vercel.app", isExternal: true },
      { label: "GitHub", href: "https://github.com/sayanthkv/Repolens", isExternal: true },
    ],
  },
  {
    id: "hirezone",
    number: "03",
    tier: "Core",
    title: "HireZone",
    category: "Full-Stack Recruitment & Skill-Matching Portal",
    subtitle: "Skill-Matched Job Portal & Real-Time ATS.",
    type: "Full-Stack Recruitment & Skill-Matching Job Portal",
    image: "/projects/hirezone.png",
    displayUrl: "hire-zone-eight.vercel.app",
    overview:
      "Full-stack recruitment platform connecting students and recruiters with automated skill-matching, an ATS Kanban pipeline, and real-time WebSocket chat.",
    description:
      "Features dual dashboards for Job Seekers and Recruiters backed by hybrid JWT + Google OAuth 2.0 authentication. Automatically ranks job feeds by candidate skill overlap and powers recruiter-applicant messaging via Socket.io.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Socket.io",
      "JWT",
      "Google OAuth 2.0",
    ],
    features: [
      "Dual tailored dashboards for Students / Job Seekers and Recruiters",
      "Skill-matching algorithm ranking job listings by candidate skill overlap",
      "Recruiter ATS Kanban board (RecruiterApplicants) with AI scoring status",
      "Real-time WebSocket chat (ChatModal) between recruiters and applicants",
      "Hybrid authentication supporting email/password JWT and Google OAuth 2.0",
    ],
    engineeringHighlights: [
      "Skill-Overlap Ranking Engine: Scores and prioritizes relevant job listings at the top of each student's feed based on profile skills.",
      "ATS Kanban & Pipeline Stages: Structured RecruiterApplicants workflow tracking candidate progression and AI scoring status.",
      "Real-Time Socket.io Messaging: Low-latency ChatModal connecting recruiters and applicants directly inside the hiring pipeline.",
      "Hybrid Cloud Deployment: Frontend on Vercel, Express/Socket.io API on Render, and persistence on MongoDB Atlas.",
    ],
    links: [
      { label: "Live Demo", href: "https://hire-zone-eight.vercel.app/", isExternal: true },
      { label: "GitHub", href: "https://github.com/sayanthkv/HireZone", isExternal: true },
    ],
  },
  {
    id: "llm-resume-extraction",
    number: "04",
    tier: "Core",
    title: "CoreAI Studio — LLM Chat & Extractor",
    category: "AI Streaming Chat & Resume Extraction",
    subtitle: "Real-Time Gemini Streaming & Zod Extraction.",
    type: "AI Streaming Chat & Resume Extraction Platform",
    image: "/projects/llm-chatbot.jpg",
    displayUrl: "llm-chatbot-navy.vercel.app",
    overview:
      "Full-stack AI workspace (CoreAI Studio) featuring multi-session real-time token streaming via Gemini 2.5 Flash alongside a structured resume Extractor enforcing strict Zod schemas.",
    description:
      "Built with React, TypeScript, Express.js, Mongoose, Zod, and the Google GenAI SDK (@google/genai). Supports persistent conversation history, natural-language candidate filtering, and automatic model failover for 429 rate limits and 503 high-demand states.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Zod",
      "@google/genai",
    ],
    features: [
      "CoreAI Studio UI with dedicated Chat & Extractor modes and session history",
      "Real-time token streaming powered by Gemini 2.5 Flash (@google/genai)",
      "Structured resume parsing into deterministic JSON candidate profiles via Zod",
      "Mongoose Extraction collection supporting structured & NL candidate search",
      "Automatic model failover handling for 429 rate-limit and 503 demand spikes",
    ],
    engineeringHighlights: [
      "Deterministic Schema Enforcement: Pairs @google/genai structured output with Zod validation to guarantee clean candidate JSON records.",
      "Resilient Model Failover: Detects upstream 429 and 503 responses and seamlessly falls back across Gemini models without dropping requests.",
      "Searchable Extraction Store: Persists parsed profiles in a Mongoose Extraction collection for fast structured and natural-language filtering.",
      "Real-Time Streaming Architecture: Delivers low-latency multi-turn conversational responses with persistent session history.",
    ],
    links: [
      { label: "Live Demo", href: "https://llm-chatbot-navy.vercel.app", isExternal: true },
      { label: "GitHub", href: "https://github.com/sayanthkv/LLM-Chat-bot", isExternal: true },
    ],
  },
  {
    id: "personal-portfolio",
    number: "05",
    tier: "Core",
    title: "Personal Developer Portfolio",
    category: "Interactive 3D & Motion Showcase",
    subtitle: "Custom WebGL2 Shaders & Editorial Motion.",
    type: "Interactive 3D & Motion Developer Showcase",
    image: "/projects/portfolio.png",
    displayUrl: "sayanthkv.dev",
    overview:
      "Editorial developer showcase built with React, TypeScript, Tailwind CSS, Framer Motion, and custom WebGL2 GLSL fragment shaders.",
    description:
      "Designed around a minimalist dark-slate and emerald token system with custom WebGL components (LightTunnel.tsx) featuring Strict Mode context lifecycle management, tiered project architecture, and masked LineReveal typography.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "WebGL2",
      "GLSL Shaders",
    ],
    features: [
      "Custom WebGL2 LightTunnel.tsx shader with mouse interaction & click surge",
      "React Strict Mode-safe WebGL context, buffer & animation frame cleanup",
      "Tiered project showcase (Flagship, Core, Archive) with interactive tabs",
      "Custom Framer Motion LineReveal, ImageReveal & smooth loader transition",
      "Editorial dark-slate and emerald design token system",
    ],
    engineeringHighlights: [
      "Custom GLSL Shader Pipeline: Renders procedural light cables, depth fog, and interactive pointer steering at 60fps in WebGL2.",
      "Strict Mode Lifecycle Safety: Properly disposes WebGL programs, VAOs, buffers, and ResizeObserver listeners on unmount.",
      "Motion Choreography: Coordinates Framer Motion AnimatePresence loader melting seamlessly into the dark hero canvas.",
      "Modular Content Architecture: Separates structured portfolio data cleanly from presentational and shader components.",
    ],
    links: [
      { label: "Live Demo", href: "#top" },
      { label: "GitHub", href: "https://github.com/sayanthkv/Portfolio-latest", isExternal: true },
    ],
  },
];

export const archiveProjects: Project[] = [
  {
    id: "fragranzia",
    number: "06",
    tier: "Archive",
    title: "Fragranzia",
    category: "Full-Stack E-Commerce Platform",
    subtitle: "Perfume Storefront & Admin Panel.",
    type: "Full-Stack E-Commerce Storefront",
    image: "/projects/fragranzia.png",
    displayUrl: "fragranziaperfumes.vercel.app",
    overview:
      "Perfume e-commerce platform with Google OAuth login, search & category filtering, persistent cart, order placement, and an Admin Dashboard with Cloudinary media management.",
    description:
      "Built with React, Bootstrap, Node.js, Express.js, and MongoDB. Features full inventory CRUD, order status workflows, and automated Cloudinary image optimization.",
    technologies: [
      "React",
      "Bootstrap",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Cloudinary",
      "Google OAuth 2.0",
    ],
    features: [
      "Perfume product catalog with search & category filtering",
      "Shopping cart state management & order placement",
      "Google OAuth 2.0 customer authentication",
      "Admin dashboard with full inventory CRUD & order tracking",
      "Automated product image upload & optimization via Cloudinary",
    ],
    engineeringHighlights: [
      "Customer Storefront & Cart: Responsive catalog with search, filtering, and persistent cart workflows.",
      "Admin Inventory CRUD: Role-protected dashboard for managing products, stock, and order statuses.",
      "Cloudinary Media Pipeline: Automated image uploads and optimized delivery across product views.",
    ],
    links: [
      { label: "Live Demo", href: "https://fragranziaperfumes.vercel.app", isExternal: true },
      { label: "GitHub", href: "https://github.com/sayanthkv/Fragranzia-react", isExternal: true },
    ],
  },
  {
    id: "parkora",
    number: "07",
    tier: "Archive",
    title: "Parkora",
    category: "Smart Parking Reservation App",
    subtitle: "Smart Parking Discovery & Booking.",
    type: "Smart Parking Slot Discovery App",
    image: "/projects/parkora.jpg",
    displayUrl: "parkora-kannur.vercel.app",
    overview:
      "Foundational MERN stack parking application enabling drivers to locate available parking spaces and reserve time-bound parking slots.",
    description:
      "Built with MongoDB, Express.js, React, and Node.js to streamline urban parking discovery and slot booking (supersedes the earlier discontinued ParkPulse prototype).",
    technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    features: [
      "Real-time parking space discovery across locations",
      "Time-bound parking slot reservation workflow",
      "RESTful Express & MongoDB backend persistence",
    ],
    engineeringHighlights: [
      "Real-Time Slot Discovery: Helps drivers locate nearby available parking spaces quickly.",
      "Time-Bound Reservations: Structured booking workflow for reserving slots by time window.",
      "MERN Full-Stack Foundation: End-to-end React client backed by Node.js, Express, and MongoDB.",
    ],
    links: [
      { label: "Live Demo", href: "https://parkora-kannur.vercel.app/", isExternal: true },
      { label: "GitHub", href: "https://github.com/sayanthkv/Parkora", isExternal: true },
    ],
  },
];

export const skillGroups = [
  {
    label: "Frontend Development",
    items: ["HTML", "CSS", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    label: "Backend Development",
    items: ["Node.js", "Express.js", "REST APIs", "Socket.io"],
  },
  {
    label: "Database",
    items: ["MongoDB", "Mongoose", "Database Transactions"],
  },
  {
    label: "Auth & Security",
    items: [
      "JWT Authentication",
      "Google OAuth 2.0",
      "Role-Based Access Control (RBAC)",
      "OWASP Top 10",
    ],
  },
  {
    label: "AI Integration",
    items: ["Gemini API", "RAG", "Structured Data Extraction"],
  },
  {
    label: "Tools & Deployment",
    items: ["Git", "GitHub", "Postman", "Docker", "Vercel", "Render"],
  },
];

export type ArchitecturePractice = {
  number: string;
  domain: string;
  title: string;
  summary: string;
  highlights: string[];
};

export const architecturePractices: ArchitecturePractice[] = [
  {
    number: "01",
    domain: "Concurrency & Integrity",
    title: "Atomic Transactions & Race Condition Handling",
    summary:
      "Preventing double-booking and data collision during concurrent user actions through isolated MongoDB multi-document session transactions.",
    highlights: ["MongoDB Session Transactions", "ACID Guarantees", "Conflict Resolution"],
  },
  {
    number: "02",
    domain: "Security & Access",
    title: "Role-Based Access Control (RBAC) & Route Guards",
    summary:
      "Custom authentication middleware validating signed JWT payloads to strictly partition customer, staff, and admin privileges across endpoints.",
    highlights: ["JWT Token Verification", "Custom Auth Middleware", "Protected API Routes"],
  },
  {
    number: "03",
    domain: "System Architecture",
    title: "Multi-Portal Workflows & Domain Separation",
    summary:
      "Decoupling distinct user experiences—customer self-service, real-time gate staff scanning, and administrative analytics—over a shared, unified backend.",
    highlights: ["Role Separation", "Unified Database Schema", "Targeted Portals"],
  },
  {
    number: "04",
    domain: "API Engineering",
    title: "Modular REST APIs & Centralized Error Handling",
    summary:
      "Structured Express 5 controller pipelines with server-side validation, deterministic HTTP status codes, and centralized error handling middleware.",
    highlights: ["Modular Route Architecture", "Error Boundary Middleware", "Clean Response Schemas"],
  },
  {
    number: "05",
    domain: "Database Modeling",
    title: "Mongoose Schema Design & Query Indexing",
    summary:
      "Designing relational integrity in document collections, leveraging compound indexes for fast search and paginated data retrieval.",
    highlights: ["Compound Indexing", "Data Relationships", "Paginated Queries"],
  },
  {
    number: "06",
    domain: "Cloud Delivery",
    title: "Full-Stack Deployment & Production Pipelines",
    summary:
      "Configuring automated continuous deployment environments across Vercel for client applications and Render for backend web services.",
    highlights: ["Vercel SPA Hosting", "Render Backend Services", "Atlas Cloud Clustering"],
  },
];

export const journey = [
  {
    kind: "Internship",
    title: "Full-Stack MERN Developer Intern",
    place: "Softroniics",
    location: "Calicut, Kerala",
    period: "Jul 2026 – Nov 2026",
    description:
      "Developed production-grade full-stack MERN applications including SoftroniicsSMS (3-role LMS/SMS). Built React frontends, Express.js REST APIs, MongoDB schemas, JWT/RBAC authentication, and institutional workflow modules.",
  },
  {
    kind: "Education",
    title: "Bachelor of Computer Applications (BCA)",
    place: "Yenepoya (Deemed to be) University",
    location: "Bengaluru",
    period: "2023 – 2026",
    description:
      "Graduated with a strong foundation in computer science, software engineering, data structures, databases, and full-stack web technologies.",
  },
];

export const philosophyQuote = {
  quote:
    "I believe good software is more than making something work. It's about understanding the problem, designing the right solution, and building something reliable.",
  interests: [
    "Building full-stack applications",
    "Understanding backend architecture",
    "Designing practical application workflows",
    "Working with databases and APIs",
    "Solving implementation problems",
    "Learning new development technologies",
  ],
};

export const aboutContent = {
  foundation: [
    "I'm Sayanth KV, a BCA graduate and MERN Stack Developer from Kerala, India.",
    "I enjoy building full-stack web applications and transforming practical ideas into functional digital products.",
    "My development experience includes working with React, JavaScript, Node.js, Express.js and MongoDB, along with implementing REST APIs, authentication, authorization and database operations.",
    "I've worked on projects involving real-world workflows, multiple user roles, application architecture and deployment.",
    "I'm continuously improving my development skills and looking for opportunities where I can contribute, learn from experienced developers and grow as a software engineer.",
  ],
};

export const stackMarquee = [
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "JavaScript",
  "Tailwind CSS",
  "JWT Auth",
  "OAuth 2.0",
  "Socket.io",
  "Gemini API",
  "Docker",
  "Git & GitHub",
];