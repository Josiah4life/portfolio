export type ServiceNeed = {
  id: string;
  label: string;
  phrase: string;
  hint: string;
  relatedTools: string[];
};

export const SITE_URL =
  process.env.SITE_URL || "https://josiah-ps-portfolio.vercel.app";

export const CONTACT_INFO = {
  name: "Josiah Olaoye",
  role: "Full-Stack & Design Engineer",
  location: "Lagos, Nigeria",
  whatsappNumber: "2347067934536",
  email: "Horluwasegun4life@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/josiah-olaoye",
  githubUrl: "https://github.com/Josiah4life",
  cvUrl: "/cv/josiah-olaoye-fullstack.pdf",
} as const;

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export const SERVICE_NEEDS: ServiceNeed[] = [
  {
    id: "website",
    label: "Website",
    phrase: "a website",
    hint: "A fast, custom site built around your brand, not a generic template.",
    relatedTools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "Figma"],
  },
  {
    id: "webapp",
    label: "Web app",
    phrase: "a web app",
    hint: "Dashboards, portals, and full-stack platforms with clean auth and reliable data.",
    relatedTools: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Docker"],
  },
  {
    id: "store",
    label: "Online store",
    phrase: "an online store",
    hint: "Editorial storefront with smooth browsing, clear checkout, and zero bloat.",
    relatedTools: ["Next.js", "Tailwind CSS", "Prisma", "PostgreSQL", "Vercel"],
  },
  {
    id: "ai",
    label: "AI feature",
    phrase: "an AI feature",
    hint: "Practical AI workflows, smart search, or automation wired cleanly into your product.",
    relatedTools: ["TypeScript", "Python", "Next.js", "Node.js", "PostgreSQL"],
  },
  {
    id: "other",
    label: "Something else",
    phrase: "",
    hint: "Fixing an existing site, speeding up a slow page, or building something custom.",
    relatedTools: ["TypeScript", "Next.js", "Node.js", "Git", "Vercel"],
  },
];

export type ExperienceCommit = {
  id: string;
  branch: string;
  period: string;
  role: string;
  org: string;
  summary: string;
  accent: string;
};

export const EXPERIENCE_COMMITS: ExperienceCommit[] = [
  {
    id: "freelance",
    branch: "main",
    period: "2024 to Present",
    role: "Full-Stack & Design Engineer",
    org: "Independent / Freelance",
    summary:
      "I design and build custom websites, web apps, dashboards, and smooth animations with clean databases behind them.",
    accent: "#4cc9ff",
  },
  {
    id: "security",
    branch: "security",
    period: "2023 to 2024",
    role: "Enterprise Security Intern (NYSC)",
    org: "Ministry of Science & Technology, Lagos",
    summary:
      "Supported IT security frameworks, ran vulnerability and accessibility checks on internal web portals, and helped enforce data protection policies.",
    accent: "#5ce1a6",
  },
  {
    id: "bsc",
    branch: "education",
    period: "2023",
    role: "B.Sc. Computer Science",
    org: "Adeleke University",
    summary:
      "Studied algorithms, relational databases, software engineering, and systems architecture.",
    accent: "#ffb454",
  },
];

export type ToolboxLane = {
  category: string;
  tools: string[];
};

export const TOOLBOX_LANES: ToolboxLane[] = [
  {
    category: "Frontend & Motion",
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Motion",
      "GSAP",
      "Figma",
    ],
  },
  {
    category: "Backend & Data",
    tools: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "MongoDB",
      "Python",
      "Go",
      "Zod",
    ],
  },
  {
    category: "Cloud & Shipping",
    tools: [
      "AWS",
      "Docker",
      "Kubernetes",
      "Vercel",
      "Git",
      "GitHub",
      "Postman",
      "pnpm",
    ],
  },
];
