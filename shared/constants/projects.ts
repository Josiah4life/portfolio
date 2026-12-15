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
    role: "Full-Stack & Design Engineer",
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "Tailwind CSS",
      "Zustand",
      "Motion",
      "Cloudinary",
      "Resend",
    ],
    accent: "#ff5c77",
    surfaceTint: "rgba(255, 92, 119, 0.12)",
    challenge:
      "Finding matching blood donors is still largely manual, relying on phone calls, group messages, and paper logs with no clear view of blood type compatibility, live bank stock, or whether a donor will actually show up. At the same time, patients, donors, hospitals, blood banks, and admins all need separate workflows without exposing private records.",
    solution:
      "Built a 5-portal Next.js and PostgreSQL platform connecting patients, donors, hospitals, blood banks, and admins in one flow. Requests move from approval to active matching and reservation automatically, with blood-type and genotype tracking, live inventory updates, and QR verification at check-in.",
    highlights: [
      "5 isolated role portals for Patients/Users, Donors, Blood Banks, Hospitals, and Admins",
      "Request and pledge lifecycle with 24-hour expiry and overflow conversion into bank inventory",
      "QR and OTP verification so blood banks can confirm donations cleanly at check-in",
      "Live blood unit inventory tracking with email notifications via Resend",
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
    role: "Full-Stack & Design Engineer",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "Cloudinary",
      "Tailwind CSS",
      "Motion",
      "Zustand",
    ],
    accent: "#ffb454",
    surfaceTint: "rgba(255, 180, 84, 0.12)",
    challenge:
      "The church needed one fast, mobile-friendly home where visitors and members can watch sermons, follow livestreams, download study materials, and check upcoming programs, while church staff can update media and events without needing a developer.",
    solution:
      "Built a full-stack Next.js and PostgreSQL platform from scratch with public pages for sermons, livestreams, ministries, programs, and media, paired with an admin dashboard and Cloudinary upload pipeline for managing every section.",
    highlights: [
      "Public portal for sermons, livestreams, ministries, programs, and media",
      "Admin dashboard to publish and manage sermons, study materials, livestreams, events, and photo galleries",
      "Cloudinary media optimization paired with PostgreSQL and Prisma data models",
      "Structured SEO metadata, OpenGraph sharing, and Core Web Vitals tracking",
    ],
  },
  {
    slug: "yumeflow",
    title: "YumeFlow",
    tag: "Luxury E-Commerce",
    status: "In Progress",
    liveUrl: "https://yume-flow-five.vercel.app/",
    previewMedia: {
      webm: "/record-site/yumeflow/yumeflow.webm",
      mp4: "/record-site/yumeflow/yumeflow.mp4",
      poster: "/record-site/yumeflow/yumeflow.jpg",
      playbackRate: 1,
    },
    summary:
      "A custom luxury streetwear storefront built from scratch on Next.js and PostgreSQL, with product variants, cart and wishlist flows, authenticity checks, and order management.",
    role: "Full-Stack & Design Engineer",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "Tailwind CSS",
      "Motion",
      "Resend",
      "Zustand",
    ],
    accent: "#4cc9ff",
    surfaceTint: "rgba(76, 201, 255, 0.12)",
    challenge:
      "Most e-commerce builds rely on Shopify or WordPress templates that limit custom brand storytelling, product variant control, and ownership over checkout, support, and order workflows.",
    solution:
      "Built a custom Next.js and PostgreSQL storefront from scratch with shop, brand story, authenticity, and support pages, backed by a full commerce schema for variants, carts, wishlists, coupons, returns, and Resend email notifications.",
    highlights: [
      "Built 100% from scratch on Next.js and PostgreSQL with zero template lock-in",
      "Full commerce schema covering product variants, categories, reviews, coupons, and wishlists",
      "Built-in customer support tickets, return requests, and authenticity verification pages",
      "Next up: Paystack and Flutterwave checkout plus live Instagram and TikTok feed integration",
    ],
  },
  {
    slug: "kinetic-ui-lab",
    title: "Kinetic UI & Security Lab",
    tag: "Interactive Concept",
    status: "Interactive Concept",
    featured: true,
    summary:
      "An interactive playground inside this site where you can test cloth physics, particle canvases, motion curves, and safe form validation live.",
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
