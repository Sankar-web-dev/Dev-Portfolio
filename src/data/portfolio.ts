import { BASE_PATH } from "@/lib/base-path";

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
  githubUrl?: string;
  liveUrl?: string;
  image: string;
  accentLabel: string;
}

export interface JourneyCheckpoint {
  id: string;
  sector: string;
  year: string;
  title: string;
  organization: string;
  location?: string;
  category: "Education" | "Experience";
  metric?: string;
  description: string;
  highlights?: string[];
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
  name: "GOMATHY SANKAR R",
  shortName: "GOMATHY SANKAR",
  monogram: "GS",
  carNumber: "46",
  designation: "Full-Stack Developer | Building Scalable & Secure Web Apps",
  secondaryRole: "B.E. CSE (9.01 CGPA) · Webzenith Solutions Intern",
  location: "Chennai, Tamil Nadu",
  phone: "+91 93639 97191",
  slogan: "ENGINEERED FOR PERFORMANCE. BUILT FOR THE FUTURE.",
  heroIntro:
    "Passionate Full-Stack Developer with hands-on experience building scalable, secure, and user-friendly web applications using Next.js, TypeScript, Node.js, Python, and modern databases.",
  aboutBio:
    "Passionate Full-Stack Developer with hands-on experience in building scalable, secure, and user-friendly web applications using modern frontend and backend technologies. Skilled in developing end-to-end features, integrating authentication and database systems, and implementing role-based access control workflows.",
  githubBioNote:
    "Strong problem-solving abilities (120+ LeetCode problems solved) with a commitment to writing maintainable code, continuous learning, and delivering reliable solutions. Off-track: I play keyboard.",
  photo: `${BASE_PATH}/images/driver-f1-portrait.webp`,
  resumePdfUrl: `${BASE_PATH}/resume.pdf`,
  email: "gomathysankar2005@gmail.com",
  github: "https://github.com/Sankar-web-dev",
  linkedin: "https://www.linkedin.com/in/gomathysankar-r/",
  portfolioUrl: "https://sankar-dev.me/",
  stats: [
    { label: "B.E. CSE CGPA", value: "9.01", unit: "/ 10.0", detail: "S.A. Engineering College (2023–2027)" },
    { label: "LEETCODE", value: "120+", unit: "SOLVED", detail: "DSA & Problem Solving" },
    { label: "HACKATHON", value: "2ND", unit: "PLACE", detail: "Intra-College Hackathon" },
    { label: "MENTORSHIP", value: "100", unit: "DAYS", detail: "Webzenith Bootcamp Mentor" },
  ],
};

export const GARAGE_SYSTEMS: SkillCategory[] = [
  {
    id: "engine",
    systemName: "ENGINE",
    code: "ICE-01",
    domain: "Programming Languages",
    description:
      "Core runtime languages powering scalable web servers, typed frontends, Python AI services, and algorithmic DSA problem solving.",
    hotspot: { x: 60, y: 50 },
    image: `${BASE_PATH}/images/carbon-engine.webp`,
    telemetrySpec: "MULTI-PARADIGM RUNTIME // TYPED & OBJECT-ORIENTED",
    skills: [
      { name: "Java", short: "JV", role: "OOP & Data Structures / Algorithms" },
      { name: "Python", short: "PY", role: "Flask backends & AI processing" },
      { name: "JavaScript", short: "JS", role: "Full-stack web & async systems" },
      { name: "TypeScript", short: "TS", role: "End-to-end static type safety" },
    ],
  },
  {
    id: "aerodynamics",
    systemName: "AERODYNAMICS",
    code: "AERO-02",
    domain: "Frontend Development",
    description:
      "Precision interface engineering for fast, responsive, accessible web and desktop user experiences.",
    hotspot: { x: 18, y: 66 },
    image: `${BASE_PATH}/images/hero-car.webp`,
    telemetrySpec: "NEXT.JS APP ROUTER // REACT & TAILWIND",
    skills: [
      { name: "Next.js", short: "NX", role: "SSR, App Router & full-stack apps" },
      { name: "React.js", short: "RE", role: "Modular component architecture" },
      { name: "Tailwind CSS", short: "TW", role: "Responsive design systems" },
      { name: "shadcn/ui", short: "UI", role: "Accessible UI primitives" },
      { name: "HTML / CSS", short: "H5", role: "Semantic markup & modern CSS" },
    ],
  },
  {
    id: "powertrain",
    systemName: "POWERTRAIN",
    code: "MGU-03",
    domain: "Backend Development",
    description:
      "Secure REST APIs, multi-level RBAC/PBAC authorization workflows, and Python/Node service architectures.",
    hotspot: { x: 70, y: 56 },
    image: `${BASE_PATH}/images/dark-garage.webp`,
    telemetrySpec: "REST APIS // RBAC & AUTHENTICATION",
    skills: [
      { name: "Node.js", short: "ND", role: "Scalable server runtime" },
      { name: "Express.js", short: "EX", role: "REST APIs & RBAC middleware" },
      { name: "NestJS", short: "NS", role: "Structured enterprise backend" },
      { name: "Flask", short: "FL", role: "Python AI processing APIs" },
      { name: "REST APIs", short: "API", role: "Auth, RBAC & PBAC workflows" },
    ],
  },
  {
    id: "fuel",
    systemName: "FUEL SYSTEM",
    code: "FUEL-04",
    domain: "Databases & ORMs",
    description:
      "Relational, NoSQL, embedded offline SQLite, caching with Redis, and type-safe Prisma & Drizzle ORM layers.",
    hotspot: { x: 49, y: 62 },
    image: `${BASE_PATH}/images/racing-tyres.webp`,
    telemetrySpec: "SQL, NOSQL & REDIS // PRISMA & DRIZZLE",
    skills: [
      { name: "PostgreSQL", short: "PG", role: "Relational schemas & integrity" },
      { name: "MongoDB / Mongoose", short: "MG", role: "Document schemas & aggregations" },
      { name: "MySQL", short: "MY", role: "Structured RDBMS queries" },
      { name: "SQLite", short: "SQ", role: "Offline Electron local storage" },
      { name: "Redis", short: "RD", role: "High-speed caching & state" },
      { name: "Prisma / Drizzle ORM", short: "ORM", role: "Type-safe database modeling" },
    ],
  },
  {
    id: "telemetry",
    systemName: "TELEMETRY",
    code: "TEL-05",
    domain: "Cloud & Deployment",
    description:
      "Cloud infrastructure, managed auth/realtime backends, containerization, and edge deployments.",
    hotspot: { x: 43, y: 40 },
    image: `${BASE_PATH}/images/cockpit-wheel.webp`,
    telemetrySpec: "AWS // SUPABASE, DOCKER & VERCEL",
    skills: [
      { name: "AWS", short: "AWS", role: "Cloud Practitioner certified workflows" },
      { name: "Supabase", short: "SB", role: "Auth, Postgres & realtime sync" },
      { name: "Firebase", short: "FB", role: "Realtime & app services" },
      { name: "Docker", short: "DK", role: "Consistent containerized environments" },
      { name: "Vercel / Netlify", short: "VC", role: "Production CI/CD hosting" },
    ],
  },
  {
    id: "pitcrew",
    systemName: "PIT CREW",
    code: "PIT-06",
    domain: "Tools & Core CS",
    description:
      "Developer tooling, API diagnostics, version control, and computer science engineering fundamentals.",
    hotspot: { x: 82, y: 44 },
    image: `${BASE_PATH}/images/pit-lane.webp`,
    telemetrySpec: "GIT, POSTMAN // DSA, OOP, DBMS & RBAC",
    skills: [
      { name: "Git & GitHub", short: "GT", role: "Version control & collaboration" },
      { name: "Postman", short: "PM", role: "REST API testing & contracts" },
      { name: "DSA & OOP", short: "DSA", role: "Algorithms & clean architecture" },
      { name: "DBMS & RBAC", short: "SEC", role: "Auth, RBAC & PBAC design" },
    ],
  },
];

export const GRAND_PRIX_PROJECTS: ProjectEntry[] = [
  {
    id: "campus-connect",
    gpNumber: "GP 01",
    circuitCode: "ROUND 01 // RBAC & FULL-STACK",
    name: "CAMPUSCONNECT",
    subtitle: "College Club & Event Management System",
    description:
      "A full-stack platform built to streamline college club management, event organization, student registration, and attendance tracking.",
    problemsSolved:
      "Eliminated manual club coordination by implementing dynamic Role-Based (RBAC) and Policy-Based Access Control (PBAC) alongside multi-level faculty approval and automated certificate issuance workflows.",
    keyFeatures: [
      "Dynamic RBAC and PBAC enabling admins to create custom roles with granular permissions",
      "Multi-level workflows for event creation, faculty approval, registration, and attendance",
      "Automated participant management and certificate issuance backed by secure REST APIs",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    githubUrl: "https://github.com/Sankar-web-dev",
    image: `${BASE_PATH}/images/project-campusconnect.webp`,
    accentLabel: "RBAC + PBAC ENGINE",
  },
  {
    id: "cognify",
    gpNumber: "GP 02",
    circuitCode: "ROUND 02 // AI + FLASK + SUPABASE",
    name: "COGNIFY",
    subtitle: "AI Powered Question Generation System",
    description:
      "An AI-powered educational platform that generates assessment questions automatically from user-provided content for students and teachers.",
    problemsSolved:
      "Removed manual quiz authoring overhead by bridging a Python Flask AI processing backend with a dual student-teacher Next.js portal and Supabase persistence.",
    keyFeatures: [
      "Automatic question generation directly from user-provided study content",
      "Dedicated student-teacher workflow for authoring, managing, and attempting tests",
      "Python Flask backend for AI processing integrated with Supabase data management",
    ],
    techStack: ["Next.js", "Flask", "Python", "Supabase"],
    githubUrl: "https://github.com/Sankar2316046/cognify-student",
    liveUrl: "https://cognify-teacher.vercel.app",
    image: `${BASE_PATH}/images/project-cognify.webp`,
    accentLabel: "FLASK AI PIPELINE",
  },
  {
    id: "indian-navy-watch",
    gpNumber: "GP 03",
    circuitCode: "ROUND 03 // OFFLINE DESKTOP",
    name: "INDIAN NAVY WATCH STATION",
    subtitle: "Offline Watch Station Management System",
    description:
      "An offline desktop-based management system engineered with Electron.js and SQLite for reliable local storage and naval duty scheduling.",
    problemsSolved:
      "Replaced error-prone manual watch rosters with automated shift allocation constrained by personnel rank, experience, qualifications, and operational rules—working 100% offline.",
    keyFeatures: [
      "Automated watch-shift allocation engine driven by rank, experience & qualifications",
      "Offline-first desktop architecture using Electron.js and embedded SQLite database",
      "Responsive operational scheduling interface designed for mission-critical reliability",
    ],
    techStack: ["Electron.js", "SQLite", "Desktop UI", "Scheduling Engine"],
    image: `${BASE_PATH}/images/project-navywatch.webp`,
    accentLabel: "OFFLINE ELECTRON + SQLITE",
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
    metric: "FOUNDATION PASSED",
    description:
      "Completed 10th grade (SSLC) with all subjects passed, building core fundamentals in mathematics and science.",
    circuitPoint: { x: 110, y: 148 },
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
      "Completed 12th grade (HSC) with 509/600 marks, specializing in mathematics and computer science.",
    circuitPoint: { x: 355, y: 55 },
  },
  {
    id: "college",
    sector: "SECTOR 03",
    year: "2023 – 2027",
    title: "B.E. Computer Science & Engineering",
    organization: "S.A. Engineering College",
    location: "Chennai, Tamil Nadu",
    category: "Education",
    metric: "CGPA: 9.01 (PURSUING)",
    description:
      "Pursuing Bachelor of Engineering in Computer Science and Engineering with a 9.01 CGPA, active in hackathons, DSA (120+ LeetCode), and full-stack architecture.",
    tech: ["DSA", "OOP", "DBMS", "Full Stack"],
    circuitPoint: { x: 645, y: 148 },
  },
  {
    id: "webzenith",
    sector: "SECTOR 04",
    year: "DEC 2024 – NOV 2026",
    title: "Full Stack Developer Intern",
    organization: "Webzenith Solutions",
    location: "Chennai, Tamil Nadu",
    category: "Experience",
    metric: "ACTIVE INTERNSHIP + MENTOR",
    description:
      "Building responsive and scalable web applications with Next.js, Supabase, Firebase, and modern backend technologies, plus mentoring Webzenith's 100 Days Bootcamp.",
    tech: ["Next.js", "Supabase", "Firebase", "Full Stack"],
    circuitPoint: { x: 895, y: 69 },
  },
];

export const PODIUM_TROPHIES: TrophyItem[] = [
  {
    id: "cert-aws",
    position: "CERT 01",
    category: "CLOUD CERTIFICATION",
    title: "AWS Cloud Practitioner Certification",
    issuer: "Amazon Web Services",
    period: "Verified Credential",
    metric: "AWS CLOUD",
    detail:
      "Validated foundational cloud architecture, security, pricing, and core AWS deployment services.",
    image: `${BASE_PATH}/images/cockpit-wheel.webp`,
  },
  {
    id: "cert-amazon-fs",
    position: "CERT 02",
    category: "FULL-STACK CERTIFICATION",
    title: "Full Stack Certificate — Amazon",
    issuer: "Amazon",
    period: "Verified Credential",
    metric: "FULL STACK",
    detail:
      "Completed structured full-stack engineering certification covering frontend, backend APIs, and databases.",
    image: `${BASE_PATH}/images/carbon-engine.webp`,
  },
  {
    id: "cert-csc",
    position: "CERT 03",
    category: "DIPLOMA",
    title: "Diploma in Full Stack Web Development",
    issuer: "CSC",
    period: "Verified Credential",
    metric: "DIPLOMA",
    detail:
      "Comprehensive full-stack web development training spanning core languages, databases, and UI engineering.",
    image: `${BASE_PATH}/images/dark-garage.webp`,
  },
  {
    id: "ach-hackathon",
    position: "P2 PODIUM",
    category: "HACKATHON & MENTORSHIP",
    title: "2nd Place Hackathon & Bootcamp Mentor",
    issuer: "Intra-College Hackathon · Webzenith 100 Days",
    period: "120+ LeetCode Solved",
    metric: "2ND PLACE",
    detail:
      "Secured 2nd place in an intra-college hackathon, solved 120+ LeetCode problems, and mentored Webzenith's 100 Days Bootcamp.",
    image: `${BASE_PATH}/images/racing-helmet.webp`,
  },
];

export const NAV_ITEMS = [
  { id: "starting-grid", f1Label: "Starting Grid", roleLabel: "Home" },
  { id: "driver", f1Label: "Driver", roleLabel: "About" },
  { id: "garage", f1Label: "Garage", roleLabel: "Skills" },
  { id: "grand-prix", f1Label: "Grand Prix", roleLabel: "Projects" },
  { id: "circuit", f1Label: "Circuit", roleLabel: "Experience" },
  { id: "podium", f1Label: "Podium", roleLabel: "Certifications" },
  { id: "pit-wall", f1Label: "Pit Wall", roleLabel: "Interactive" },
  { id: "finish-line", f1Label: "Finish Line", roleLabel: "Contact" },
] as const;
