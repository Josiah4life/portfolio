export type ProjectItem = {
  slug: string;
  title: string;
  tag: string;
  status: "Live" | "Case Study" | "In Progress" | "Interactive Concept";
  summary: string;
  role: string;
  stack: string[];
  accent: string;
  surfaceTint: string;
  liveUrl?: string;
  featured?: boolean;
  challenge: string;
  solution: string;
  highlights: string[];
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "hopeflow",
    title: "HopeFlow",
    tag: "Health-Tech Platform",
    status: "Case Study",
    featured: true,
    summary:
      "A 5-portal blood donation ecosystem connecting donors, blood banks, hospitals, and admins with strict role-based access.",
    role: "Full-Stack Engineer & System Architect",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Zod", "Tailwind CSS"],
    accent: "#ff5c77",
    surfaceTint: "rgba(255, 92, 119, 0.12)",
    challenge:
      "Five different user groups needed isolated dashboards and real-time blood inventory tracking without exposing sensitive donor or hospital records across tenants.",
    solution:
      "Built a multi-tenant Next.js + PostgreSQL architecture with Zod-validated APIs, QR-based donor verification, and indexed inventory queries.",
    highlights: [
      "5 isolated role portals: Admin, Users, Donors, Blood Banks, and Hospitals",
      "Strict Role-Based Access Control (RBAC) with Zod validation at every boundary",
      "QR scanner & pass generation for faster donation check-ins",
    ],
  },
  {
    slug: "goodwill",
    title: "GoodWill Baptist Church",
    tag: "Community Platform Redesign",
    status: "Case Study",
    summary:
      "A ground-up redesign replacing an older Vite/Express site with a faster Next.js platform for sermons, events, livestreams, and media.",
    role: "Lead Developer & Designer",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "Cloudinary", "Tailwind CSS"],
    accent: "#ffb454",
    surfaceTint: "rgba(255, 180, 84, 0.12)",
    challenge:
      "The legacy site split frontend and backend across separate servers, felt dated on mobile, and made updating sermons and gallery media cumbersome for admins.",
    solution:
      "Unified the app on Next.js App Router with an integrated admin dashboard, Cloudinary media pipelines, and cleaner mobile-first navigation.",
    highlights: [
      "Unified Next.js full-stack build replacing separate Vite + Express repos",
      "Admin media management for sermons, study materials, programs, and gallery",
      "SEO metadata, OpenGraph sharing, and Core Web Vitals tracking",
    ],
  },
  {
    slug: "yumeflow",
    title: "YumeFlow",
    tag: "Luxury E-Commerce",
    status: "In Progress",
    summary:
      "An editorial storefront for luxury footwear and apparel built from scratch with custom Server Actions, security checks, and motion.",
    role: "Full-Stack & UI Engineer",
    stack: ["Next.js", "TypeScript", "Motion", "Prisma", "PostgreSQL", "Resend"],
    accent: "#4cc9ff",
    surfaceTint: "rgba(76, 201, 255, 0.12)",
    challenge:
      "Most e-commerce templates feel generic and rely on heavy third-party storefront SDKs that limit custom interaction and security control.",
    solution:
      "Engineered a custom storefront with runtime Zod parsing, CSRF verification, email token flows via Resend, and interactive product inspection views.",
    highlights: [
      "Zero third-party storefront lock-in—custom cart, filtering, and auth",
      "CSRF protection, typed error handling, and transactional Server Actions",
      "Structured JSON-LD product metadata and Lighthouse-tuned asset loading",
    ],
  },
  {
    slug: "kinetic-ui-lab",
    title: "Kinetic UI & Security Lab",
    tag: "Interactive Concept",
    status: "Interactive Concept",
    featured: true,
    summary:
      "A live interactive playground demonstrating how I pair smooth, interruptible UI motion with zero-leakage server validation.",
    role: "Design Engineer",
    stack: ["Next.js", "Motion", "GSAP", "TypeScript", "Zod"],
    accent: "#5ce1a6",
    surfaceTint: "rgba(92, 225, 166, 0.12)",
    challenge:
      "Clients often ask how custom motion and strict backend validation feel together in a real product before starting a build.",
    solution:
      "Built an interactive micro-lab right inside this portfolio where you can test tactile spring controls, sketch-to-color transitions, and live Zod error sanitization.",
    highlights: [
      "Interactive motion curves and tactile press states you can test live",
      "Live demonstration of typed CustomError sanitization without leaking internals",
      "60fps GPU-composited transforms with prefers-reduced-motion support",
    ],
  },
];
