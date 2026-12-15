export type ProjectPreviewMedia = {
  webm: string;
  mp4: string;
  poster: string;
  playbackRate?: number;
};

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
  previewMedia?: ProjectPreviewMedia;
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
    status: "Live",
    featured: true,
    liveUrl: "https://hopeflow-donation.vercel.app/",
    previewMedia: {
      webm: "/record-site/hopeflow/hopeflow.webm",
      mp4: "/record-site/hopeflow/hopeflow.mp4",
      poster: "/record-site/hopeflow/hopeflow.jpg",
      playbackRate: 1,
    },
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
    tag: "Church Platform",
    status: "Live",
    liveUrl: "https://www.goodwillbaptistchurchogba.org.ng/",
    previewMedia: {
      webm: "/record-site/goodwill/goodwillbaptistchurch.webm",
      mp4: "/record-site/goodwill/goodwillbaptistchurch.mp4",
      poster: "/record-site/goodwill/goodwillbaptistchurch.jpg",
      playbackRate: 1,
    },
    summary:
      "A full-stack church platform built from scratch on Next.js for sermons, livestreams, events, study materials, and media management.",
    role: "Full-Stack Developer & Designer",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "Cloudinary", "Tailwind CSS"],
    accent: "#ffb454",
    surfaceTint: "rgba(255, 180, 84, 0.12)",
    challenge:
      "The church needed one fast, mobile-friendly home where visitors can watch sermons, follow livestreams, and check upcoming programs while admins manage media effortlessly.",
    solution:
      "Built an integrated Next.js App Router platform with an admin dashboard, Cloudinary media pipelines, and clean SEO metadata.",
    highlights: [
      "Full-stack Next.js architecture with public portal and admin dashboard",
      "Admin media management for sermons, study materials, programs, and gallery",
      "SEO metadata, OpenGraph sharing, and Core Web Vitals tracking",
    ],
  },
  {
    slug: "yumeflow",
    title: "YumeFlow",
    tag: "Luxury E-Commerce",
    status: "In Progress",
    previewMedia: {
      webm: "/record-site/yumeflow/yumeflow.webm",
      mp4: "/record-site/yumeflow/yumeflow.mp4",
      poster: "/record-site/yumeflow/yumeflow.jpg",
      playbackRate: 1,
    },
    summary:
      "A custom luxury streetwear storefront built from scratch with social commerce feeds, admin order management, and Paystack/Flutterwave payments.",
    role: "Full-Stack & UI Engineer",
    stack: ["Next.js", "TypeScript", "Motion", "Prisma", "PostgreSQL", "Resend"],
    accent: "#4cc9ff",
    surfaceTint: "rgba(76, 201, 255, 0.12)",
    challenge:
      "Most e-commerce builds rely on Shopify or WordPress templates that limit custom interactions, social storytelling, and full ownership of the checkout and admin flow.",
    solution:
      "Engineered a ground-up Next.js + PostgreSQL storefront with Instagram/TikTok social integration, full inventory and order fulfillment tools, CSRF/Zod security, and automated confirmation emails.",
    highlights: [
      "Built 100% from scratch with zero Shopify, WordPress, or template lock-in",
      "Planned Instagram and TikTok social feeds, Paystack/Flutterwave payments, and full admin order management",
      "CSRF protection, typed error handling, structured JSON-LD SEO, and Resend email flows",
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
