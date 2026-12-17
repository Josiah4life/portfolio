import Image from "next/image";
import { Cloud, Layers, Mail, ShieldCheck, Sparkles } from "lucide-react";

const ICON_MAP: Record<string, string> = {
  "Next.js": "/icons/nextdotjs.svg",
  React: "/icons/react.svg",
  TypeScript: "/icons/typescript.svg",
  JavaScript: "/icons/javascript.svg",
  "Tailwind CSS": "/icons/tailwindcss.svg",
  Prisma: "/icons/prisma.svg",
  PostgreSQL: "/icons/postgresql.svg",
  MongoDB: "/icons/mongodb.svg",
  "Node.js": "/icons/nodedotjs.svg",
  Express: "/icons/express.svg",
  Python: "/icons/python.svg",
  Go: "/icons/go.svg",
  Docker: "/icons/docker.svg",
  Kubernetes: "/icons/kubernetes.svg",
  Git: "/icons/git.svg",
  GitHub: "/icons/github.svg",
  Figma: "/icons/figma.svg",
  Vercel: "/icons/vercel.svg",
  Postman: "/icons/postman.svg",
  pnpm: "/icons/pnpm.svg",
  "shadcn/ui": "/icons/shadcnui.svg",
  Motion: "/icons/framer.svg",
};

type TechPillProps = {
  name: string;
  highlighted?: boolean;
};

export function TechPill({ name, highlighted = false }: TechPillProps) {
  const iconSrc = ICON_MAP[name];

  const renderFallbackIcon = () => {
    if (name === "Zod") {
      return <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />;
    }
    if (name === "Cloudinary") {
      return <Cloud className="h-3 w-3 shrink-0" aria-hidden="true" />;
    }
    if (name === "Resend") {
      return <Mail className="h-3 w-3 shrink-0" aria-hidden="true" />;
    }
    if (name === "GSAP") {
      return <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />;
    }
    if (name === "AWS") {
      return <Cloud className="h-3 w-3 shrink-0" aria-hidden="true" />;
    }
    if (name === "Zustand") {
      return <Layers className="h-3 w-3 shrink-0" aria-hidden="true" />;
    }
    return null;
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors duration-150 ${
        highlighted
          ? "border-[#4cc9ff]/50 bg-[#4cc9ff]/10 text-[#eaf0f6]"
          : "border-white/10 bg-white/[0.02] text-[#8a96a3]"
      }`}
    >
      {iconSrc ? (
        <Image
          src={iconSrc}
          alt=""
          width={12}
          height={12}
          className="h-3 w-3 shrink-0 brightness-0 invert opacity-75"
        />
      ) : (
        renderFallbackIcon()
      )}
      <span>{name}</span>
    </span>
  );
}
