export type ServiceNeed = {
  id: string;
  label: string;
  phrase: string;
  hint: string;
  relatedTools: string[];
};

export const CONTACT_INFO = {
  name: "Josiah Olaoye",
  role: "Full-Stack & Design Engineer",
  location: "Lagos, Nigeria",
  whatsappNumber: "2347067934536",
  email: "Horluwasegun4life@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/josiah-olaoye",
  githubUrl: "https://github.com/Josiah4life",
} as const;

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Toolbox", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export const SERVICE_NEEDS: ServiceNeed[] = [
  {
    id: "website",
    label: "Website",
    phrase: "a website",
    hint: "Fast, custom-designed site built around your brand—not a cookie-cutter template.",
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
    hint: "Fixing an existing build, speeding up a slow site, or scoping something custom.",
    relatedTools: ["TypeScript", "Next.js", "Node.js", "Git", "Vercel"],
  },
];
