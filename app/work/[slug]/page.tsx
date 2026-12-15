import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { KineticLabDemo } from "@/frontend/components/work/kinetic-lab-demo";
import { CONTACT_INFO } from "@/shared/constants/portfolio";
import { PROJECTS } from "@/shared/constants/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function ProjectCaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hi Josiah, I checked your ${project.title} case study and want to talk about a project.`
  )}`;

  return (
    <div className="min-h-screen bg-[#080a0f] text-[#eaf0f6]">
      <main className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-[#8a96a3] transition-colors hover:text-[#eaf0f6]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Selected Work
        </Link>

        <div className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="rounded-full border px-3 py-0.5 font-mono text-xs"
              style={{
                borderColor: project.accent,
                color: project.accent,
              }}
            >
              {project.status}
            </span>
            <span className="font-mono text-xs text-[#8a96a3]">
              {project.tag}
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 font-mono text-sm text-[#8a96a3]">
            Role: {project.role}
          </p>
          <p className="mt-5 text-lg leading-relaxed text-[#eaf0f6]/90">
            {project.summary}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-[#0e1219] px-3 py-1 font-mono text-xs text-[#8a96a3]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[#0e1219] p-6">
            <h2 className="text-lg font-bold text-[#eaf0f6]">The Challenge</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#8a96a3]">
              {project.challenge}
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#0e1219] p-6">
            <h2 className="text-lg font-bold text-[#eaf0f6]">What I Built</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#8a96a3]">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-[#0e1219] p-6">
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

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-[#0e1219] p-6">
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
      </main>
    </div>
  );
}
