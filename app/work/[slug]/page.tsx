import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { TechPill } from "@/frontend/components/ui/tech-pill";
import { KineticLabDemo } from "@/frontend/components/work/kinetic-lab-demo";
import { CONTACT_INFO } from "@/shared/constants/portfolio";
import { PROJECTS } from "@/shared/constants/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  const ogImage =
    project.previewMedia?.poster ?? "/og-image.png";

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Josiah Olaoye`,
      description: project.summary,
      images: [
        {
          url: ogImage,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Josiah Olaoye`,
      description: project.summary,
      images: [ogImage],
    },
  };
}

export default function ProjectCaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  return (
    <div className="min-h-screen bg-[#080a0f] text-[#eaf0f6]">
      <Suspense
        fallback={
          <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-16">
            <div className="h-5 w-36 animate-pulse rounded bg-white/10" />
            <div className="mt-8 h-10 w-64 animate-pulse rounded bg-white/10" />
            <div className="mt-4 h-20 w-full animate-pulse rounded-xl bg-white/5" />
          </main>
        }
      >
        <CaseStudyContent params={params} />
      </Suspense>
    </div>
  );
}

async function CaseStudyContent({
  params,
}: {
  params: PageProps<"/work/[slug]">["params"];
}) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  if (!project) {
    notFound();
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hi Josiah, I checked your ${project.title} case study and want to talk about a project.`
  )}`;

  return (
    <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-16">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-[#8a96a3] transition-colors hover:text-[#eaf0f6]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Selected Work
        </Link>

        <div className="mt-8">
          <span
            className="font-mono text-xs uppercase tracking-wider"
            style={{ color: project.accent }}
          >
            {project.tag}
          </span>

          <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-1.5 font-mono text-xs text-[#8a96a3] sm:text-sm">
            Role: {project.role}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#eaf0f6]/90 sm:text-lg">
            {project.summary}
          </p>

          {project.liveUrl && (
            <div className="mt-5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0e1219] px-4 py-2 text-xs font-medium text-[#eaf0f6] transition-colors hover:border-[#4cc9ff] hover:text-[#4cc9ff]"
              >
                Visit live site
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <TechPill key={tech} name={tech} />
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#0e1219] p-6">
            <h2 className="text-lg font-bold text-[#eaf0f6]">The Challenge</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#8a96a3]">
              {project.challenge}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0e1219] p-6">
            <h2 className="text-lg font-bold text-[#eaf0f6]">What I Built</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#8a96a3]">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-white/10 bg-[#0e1219] p-6">
          <h2 className="text-lg font-bold text-[#eaf0f6]">Key Highlights</h2>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[#8a96a3]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: project.accent }}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {project.slug === "kinetic-ui-lab" && <KineticLabDemo />}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0e1219] p-6">
          <div>
            <h2 className="text-lg font-bold text-[#eaf0f6]">
              Want something built with this level of care?
            </h2>
            <p className="mt-1 text-sm text-[#8a96a3]">
              Send a quick message and we can scope your idea together.
            </p>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#4cc9ff] px-5 py-2.5 text-sm font-semibold text-[#080a0f] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.97]"
          >
            Chat on WhatsApp
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6 text-sm">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-[#8a96a3] transition-colors hover:text-[#eaf0f6]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All projects
          </Link>
          <Link
            href={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-1.5 font-medium text-[#eaf0f6] transition-colors hover:text-[#4cc9ff]"
          >
            Next: {nextProject.title}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </main>
  );
}
