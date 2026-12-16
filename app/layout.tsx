import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import { SITE_URL } from "@/shared/constants/portfolio";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Josiah Olaoye | Full-Stack & Design Engineer",
    template: "%s | Josiah Olaoye",
  },
  description:
    "Full-stack and design engineer in Lagos, Nigeria. I build custom websites, web apps, and AI features with clean architecture and thoughtful motion.",
  keywords: [
    "Josiah Olaoye",
    "Olaoye Josiah",
    "Full-Stack Engineer",
    "Design Engineer",
    "Next.js Developer",
    "Web Developer Lagos",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Josiah Olaoye",
    title: "Josiah Olaoye | Full-Stack & Design Engineer",
    description:
      "Full-stack and design engineer in Lagos, Nigeria. I build custom websites, web apps, and AI features with clean architecture and thoughtful motion.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Josiah Olaoye — Full-Stack & Design Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Josiah Olaoye | Full-Stack & Design Engineer",
    description:
      "Full-stack and design engineer in Lagos, Nigeria. I build custom websites, web apps, and AI features with clean architecture and thoughtful motion.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Josiah Olaoye",
    jobTitle: "Full-Stack & Design Engineer",
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
  };

  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${ibmMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#080a0f] text-[#eaf0f6]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
