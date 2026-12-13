export interface SkillCategory {
  id: string;
  systemName: string;
  code: string;
  domain: string;
  description: string;
  hotspot: { x: number; y: number };
  image: string;
  telemetrySpec: string;
  skills: {
    name: string;
    short: string;
    role: string;
  }[];
}

export interface ProjectEntry {
  id: string;
  gpNumber: string;
  circuitCode: string;
  name: string;
  subtitle: string;
  description: string;
  problemsSolved: string;
  keyFeatures: string[];
  techStack: string[];
  githubUrl: string;
  githubAvailable: boolean;
  liveUrl: string;
  liveAvailable: boolean;
  statusNote?: string;
  image: string;
  accentLabel: string;
  previewType: "cognify" | "ai-summarizer" | "stock";
}

export interface JourneyCheckpoint {
  id: string;
  sector: string;
  year: string;
  title: string;
  organization: string;
  category: "Education" | "Experience";
  metric?: string;
  description: string;
  tech?: string[];
  circuitPoint: { x: number; y: number };
}

export interface TrophyItem {
  id: string;
  position: string;
  category: string;
  title: string;
  issuer: string;
  period: string;
  metric: string;
  detail: string;
  image: string;
}

export const DRIVER_PROFILE = {
  name: "GOMATHYSANKAR R",
  shortName: "GOMATHYSANKAR",
  monogram: "GS",
  carNumber: "46",
  designation: "Full Stack Developer | Building Scalable Web Apps",
  secondaryRole: "BE CSE Student · AI Enthusiast",
  slogan: "ENGINEERED FOR PERFORMANCE. BUILT FOR THE FUTURE.",
  heroIntro:
    "I'm a CSE student passionate about creating innovative solutions. Specializing in modern web technologies and cloud-native applications.",
  aboutBio:
    "I'm a passionate Full Stack Developer and CSE Final year student with a strong focus on building scalable, user-friendly web applications. I love turning complex problems into simple, beautiful, and intuitive solutions.",
  githubBioNote:
    "Currently sharpening Data Structures & Algorithms, integrating AI into full-stack workflows, and exploring IoT systems. Off-track: I play keyboard.",
  photo: "/images/driver-profile.webp",
  email: "gomathysankar2005@gmail.com",
  github: "https://github.com/Sankar-web-dev",
  linkedin: "https://www.linkedin.com/in/gomathysankar-r/",
  portfolioUrl: "https://sankar-dev.me/",
  stats: [
    { label: "B.E. CSE CGPA", value: "9.01", unit: "/ 10.0", detail: "S.A Engineering College" },
    { label: "HSC SCORE", value: "509", unit: "/ 600", detail: "Maths & Computer Science" },
    { label: "PUBLIC REPOS", value: "18", unit: "REPOS", detail: "GitHub Pro · 52+ Yearly Commits" },
    { label: "ACTIVE GRID", value: "INTERN", unit: "DEC 2024+", detail: "Webzenith Solutions" },
  ],
};

export const GARAGE_SYSTEMS: SkillCategory[] = [
  {
    id: "engine",
    systemName: "ENGINE",
    code: "ICE-01",
    domain: "Programming Languages",
    description:
      "Core runtime combustion powering full-stack architectures, algorithmic problem solving, and systems fundamentals.",
    hotspot: { x: 60, y: 50 },
    image: "/images/carbon-engine.webp",
    telemetrySpec: "MULTI-PARADIGM RUNTIME // TYPED & SYSTEMS",
    skills: [
      { name: "TypeScript", short: "TS", role: "Type-safe full-stack development" },
      { name: "JavaScript", short: "JS", role: "Async browser & server execution" },
      { name: "Python", short: "PY", role: "Django backends & AI workflows" },
      { name: "Java", short: "JV", role: "Object-oriented & DSA foundations" },
      { name: "C", short: "C", role: "Low-level memory & systems logic" },
      // { name: "C++", short: "C++", role: "Competitive algorithms & speed" },
    ],
  },
  {
    id: "aerodynamics",
    systemName: "AERODYNAMICS",
    code: "AERO-02",
    domain: "Frontend Development",
    description:
      "Precision surface sculpting and zero-drag user interfaces engineered for responsive speed and visual clarity.",
    hotspot: { x: 18, y: 66 },
    image: "/images/hero-car.webp",
    telemetrySpec: "APP ROUTER // SSR & MOTION PIPELINE",
    skills: [
      { name: "React", short: "RE", role: "Component state & interactive UI" },
      { name: "Next.js", short: "NX", role: "App Router, SSR & edge optimization" },
      { name: "Tailwind CSS", short: "TW", role: "Utility-first design systems" },
      { name: "shadcn/ui", short: "UI", role: "Accessible Radix primitives" },
      { name: "HTML5", short: "H5", role: "Semantic document architecture" },
      { name: "CSS3", short: "C3", role: "Modern grid, flex & motion" },
      { name: "Bootstrap", short: "BS", role: "Rapid responsive layouts" },
    ],
  },
  {
    id: "powertrain",
    systemName: "POWERTRAIN",
    code: "MGU-03",
    domain: "Backend Development",
    description:
      "High-torque API delivery, authentication guards, server routes, and AI inference orchestration.",
    hotspot: { x: 70, y: 56 },
    image: "/images/dark-garage.webp",
    telemetrySpec: "API ROUTES // AUTH & AI ORCHESTRATION",
    skills: [
      { name: "Node.js", short: "ND", role: "Event-driven backend services" },
      { name: "Express.js", short: "EX", role: "RESTful routing & middleware" },
      { name: "Django", short: "DJ", role: "Batteries-included Python APIs" },
      { name: "TanStack Query", short: "TQ", role: "Server-state caching & sync" },
      { name: "NestJS", short: "NS", role: "Modular TypeScript backend" },
    ],
  },
  {
    id: "fuel",
    systemName: "FUEL SYSTEM",
    code: "FUEL-04",
    domain: "Databases & Persistence",
    description:
      "Structured relational storage, real-time document sync, and row-level secured persistence.",
    hotspot: { x: 49, y: 62 },
    image: "/images/racing-tyres.webp",
    telemetrySpec: "SQL & NOSQL // REALTIME PERSISTENCE",
    skills: [
      { name: "PostgreSQL", short: "PG", role: "Relational schemas & integrity" },
      { name: "Supabase", short: "SB", role: "Postgres, Auth & SSR middleware" },
      { name: "MongoDB", short: "MG", role: "Flexible document collections" },
      { name: "Firebase", short: "FB", role: "Realtime sync & cloud auth" },
      { name: "MySQL", short: "MY", role: "Structured relational queries" },
    ],
  },
  {
    id: "telemetry",
    systemName: "TELEMETRY",
    code: "TEL-05",
    domain: "Cloud & Deployment",
    description:
      "Automated CI/CD pipelines, containerized parity, and zero-downtime edge deployments.",
    hotspot: { x: 43, y: 40 },
    image: "/images/cockpit-wheel.webp",
    telemetrySpec: "CI/CD // CONTAINERS & EDGE HOSTING",
    skills: [
      { name: "Docker", short: "DK", role: "Reproducible container builds" },
      { name: "Vercel", short: "VC", role: "Edge & Next.js production hosting" },
      { name: "GitHub Actions", short: "GA", role: "Automated build & test workflows" },
      { name: "Netlify", short: "NF", role: "Static & serverless deployments" },
    ],
  },
  {
    id: "pitcrew",
    systemName: "PIT CREW",
    code: "PIT-06",
    domain: "Development Tools",
    description:
      "Version control, API diagnostics, UI prototyping, and engineering workflow tooling.",
    hotspot: { x: 82, y: 44 },
    image: "/images/pit-lane.webp",
    telemetrySpec: "VCS // API TESTING & DESIGN OPS",
    skills: [
      { name: "Git", short: "GT", role: "Branching, merges & history" },
      { name: "VS Code", short: "VS", role: "Primary IDE & debugging environment" },
      { name: "Postman", short: "PM", role: "Endpoint testing & payload inspection" },
      { name: "Figma", short: "FG", role: "Interface wireframes & systems" },
      { name: "Notion", short: "NT", role: "Engineering docs & sprint planning" },
    ],
  },
];

export const GRAND_PRIX_PROJECTS: ProjectEntry[] = [
  {
    id: "cognify",
    gpNumber: "GP 01",
    circuitCode: "ROUND 01 // ED-TECH AI",
    name: "COGNIFY",
    subtitle: "Intelligent Assessment & Timed Student Exam Portal",
    description:
      "A comprehensive full-stack educational platform that dynamically generates customized test questions and provides an interactive environment for students to answer and receive instant feedback.",
    problemsSolved:
      "Replaces static manual assessments with authenticated test distribution, tracks attempted vs. unattempted exams per domain and difficulty, and keeps timed assessments fair using a deterministic 10-second per-question timer.",
    keyFeatures: [
      "Supabase SSR authentication with protected middleware routing",
      "Attempted vs. Unattempted exam separation with domain & difficulty metadata",
      "Timed MCQ runner (10s per-question countdown, progress bar & radio selection)",
      "TanStack React Query + React Hook Form & Zod schema validation",
    ],
    techStack: ["Next.js", "Supabase", "shadcn/ui", "TanStack Query", "Python / AI"],
    githubUrl: "https://github.com/Sankar2316046/cognify-student",
    githubAvailable: true,
    liveUrl: "https://cognify-teacher.vercel.app",
    liveAvailable: true,
    image: "/images/night-circuit.webp",
    accentLabel: "AI EXAM ENGINE",
    previewType: "cognify",
  },
  {
    id: "ai-summariser",
    gpNumber: "GP 02",
    circuitCode: "ROUND 02 // GEN-AI NLP",
    name: "AI SUMMARISER",
    subtitle: "Multi-Mode AI Text Transformer (Summarize, Translate & Rewrite)",
    description:
      "An AI-powered text summarization and translation tool that condenses lengthy and complex documents into concise summaries and translates content across Tamil and English.",
    problemsSolved:
      "Eliminates reading bottlenecks for long-form technical or business copy by delivering 5-bullet structured summaries, proper-noun-preserving translations, and selectable tone rewrites in a split-pane workspace.",
    keyFeatures: [
      "Three dedicated AI modes: Summarize (5-bullet cap), Translate (Tamil / English), Rewrite",
      "Tone selector supporting Simple, Professional, Friendly, and Funny rewrites",
      "OpenRouter Chat Completions API backend (openai/gpt-4o-mini)",
      "Quick sample text loader, error feedback, and one-click clipboard copy",
    ],
    techStack: ["Next.js", "React", "Tailwind CSS", "OpenRouter / GPT-4o-mini", "shadcn/ui"],
    githubUrl: "https://github.com/Sankar2316046/ai-summarizer",
    githubAvailable: true,
    liveUrl: "https://ai-summarizer-rho-two.vercel.app/",
    liveAvailable: true,
    image: "/images/pit-lane.webp",
    accentLabel: "OPENROUTER PIPELINE",
    previewType: "ai-summarizer",
  },
  {
    id: "stock-management",
    gpNumber: "GP 03",
    circuitCode: "ROUND 03 // OPERATIONS",
    name: "STOCK MANAGEMENT SYSTEM",
    subtitle: "Full-Stack Inventory & Operations Architecture",
    description:
      "A Next.js and Supabase full-stack inventory management application built with shadcn/ui and TanStack tooling for structured stock tracking and data tables.",
    problemsSolved:
      "Designed to organize real-time inventory records, tabular filtering, and relational database updates using typed React views backed by Supabase.",
    keyFeatures: [
      "Next.js App Router frontend paired with Supabase persistence",
      "Structured data tables powered by TanStack & shadcn/ui components",
      "Note: Source repository is private/archived and Vercel deployment currently returns 404",
    ],
    techStack: ["Next.js", "Supabase", "shadcn/ui", "TanStack"],
    githubUrl: "https://github.com/Sankar2316046/stock-management-system",
    githubAvailable: false,
    liveUrl: "https://stock-management-system.vercel.app/",
    liveAvailable: false,
    statusNote: "Repository private / Live deployment currently offline (404)",
    image: "/images/dark-garage.webp",
    accentLabel: "ARCHIVE SPEC",
    previewType: "stock",
  },
];

export const CAREER_CHECKPOINTS: JourneyCheckpoint[] = [
  {
    id: "sslc",
    sector: "SECTOR 01",
    year: "2021",
    title: "SSLC — 10th Grade",
    organization: "Jaya Matric Hr Sec School",
    category: "Education",
    metric: "ALL SUBJECTS PASSED",
    description:
      "Completed 10th grade (SSLC) with all subjects passed, laying a strong foundation in mathematics, science, and languages.",
    circuitPoint: { x: 110, y: 230 },
  },
  {
    id: "hsc",
    sector: "SECTOR 02",
    year: "2023",
    title: "HSC — 12th Grade",
    organization: "Jaya Matric Hr Sec School",
    category: "Education",
    metric: "509 / 600 MARKS",
    description:
      "Completed 12th grade (HSC) with 509/600 marks, focusing on mathematics and computer science.",
    circuitPoint: { x: 355, y: 92 },
  },
  {
    id: "college",
    sector: "SECTOR 03",
    year: "2023 – PRESENT",
    title: "B.E. Computer Science & Engineering",
    organization: "S.A Engineering College",
    category: "Education",
    metric: "CGPA 9.04 · 3RD YEAR",
    description:
      "Pursuing Bachelor of Engineering in Computer Science at S.A Engineering College with a current CGPA of 9.04, specializing in software development and modern technologies.",
    tech: ["DSA", "Full Stack", "Cloud-Native", "IoT"],
    circuitPoint: { x: 645, y: 226 },
  },
  {
    id: "webzenith",
    sector: "SECTOR 04",
    year: "DEC 2025 – NOW",
    title: "Full Stack Developer Intern",
    organization: "Webzenith Solutions",
    category: "Experience",
    metric: "ACTIVE PRODUCTION",
    description:
      "Built scalable web applications using React and Node.js. Collaborated with cross-functional teams to deliver high-quality features.",
    tech: ["React", "Node.js", "Team Collaboration"],
    circuitPoint: { x: 895, y: 112 },
  },
];

export const PODIUM_TROPHIES: TrophyItem[] = [
  {
    id: "cgpa-pole",
    position: "P1",
    category: "ACADEMIC PERFORMANCE",
    title: "9.04 CGPA — B.E. Computer Science",
    issuer: "S.A Engineering College",
    period: "2023 – Present (3rd Year)",
    metric: "9.04 / 10.0",
    detail:
      "Sustained top-tier academic telemetry across core computer science, software engineering, and systems coursework.",
    image: "/images/racing-helmet.webp",
  },
  {
    id: "webzenith-grid",
    position: "P2",
    category: "INDUSTRY EXPERIENCE",
    title: "Full Stack Developer Intern",
    issuer: "Webzenith Solutions",
    period: "Dec 2025 – Present",
    metric: "REACT + NODE.JS",
    detail:
      "Shipping scalable production web features alongside cross-functional engineering teams.",
    image: "/images/pit-lane.webp",
  },
  {
    id: "hsc-distinction",
    position: "P3",
    category: "HIGHER SECONDARY HONOUR",
    title: "509 / 600 — HSC Mathematics & CS",
    issuer: "Jaya Matric Hr Sec School",
    period: "Class of 2023",
    metric: "84.8% SCORE",
    detail:
      "Completed higher secondary schooling with a concentrated track in mathematics and computer science.",
    image: "/images/carbon-engine.webp",
  },
  {
    id: "github-pro",
    position: "CONSTRUCTOR",
    category: "OPEN SOURCE & DEPLOYMENT",
    title: "GitHub Pro · 18 Public Repositories",
    issuer: "GitHub (@Sankar2316046)",
    period: "52+ Yearly Contributions",
    metric: "18 REPOS",
    detail:
      "Active builder across Next.js, AI tools, LMS, and hackathon prototypes including Cognify, AI Text Transformer, Eduvents, and DailyQuest.",
    image: "/images/cockpit-wheel.webp",
  },
];

export const NAV_ITEMS = [
  { id: "starting-grid", f1Label: "Starting Grid", roleLabel: "Home" },
  { id: "driver", f1Label: "Driver", roleLabel: "About" },
  { id: "garage", f1Label: "Garage", roleLabel: "Skills" },
  { id: "grand-prix", f1Label: "Grand Prix", roleLabel: "Projects" },
  { id: "circuit", f1Label: "Circuit", roleLabel: "Experience" },
  { id: "podium", f1Label: "Podium", roleLabel: "Highlights" },
  { id: "pit-wall", f1Label: "Pit Wall", roleLabel: "Interactive" },
  { id: "finish-line", f1Label: "Finish Line", roleLabel: "Contact" },
] as const;
