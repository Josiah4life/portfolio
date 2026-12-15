"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SketchPreview } from "@/frontend/components/work/sketch-preview";
import { PROJECTS } from "@/shared/constants/projects";

function CornerTicks({ color, active }: { color: string; active: boolean }) {
  const borderColor = active ? color : "rgba(255, 255, 255, 0.25)";
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20 h-2.5 w-2.5 border-l border-t transition-colors duration-300"
        style={{ borderColor }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-20 h-2.5 w-2.5 border-r border-t transition-colors duration-300"
        style={{ borderColor }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-20 h-2.5 w-2.5 border-b border-l transition-colors duration-300"
        style={{ borderColor }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-20 h-2.5 w-2.5 border-b border-r transition-colors duration-300"
        style={{ borderColor }}
      />
    </>
  );
}

export function WorkSection() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [visibleSlugs, setVisibleSlugs] = useState<Record<string, boolean>>({});
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const slug = entry.target.getAttribute("data-slug");
          if (slug && entry.isIntersecting) {
            setVisibleSlugs((prev) =>
              prev[slug] ? prev : { ...prev, [slug]: true }
            );
          }
        });
      },
      { threshold: 0.35 }
    );

    Object.values(cardRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl border-t border-white/10 px-5 py-20 sm:px-8"
    >
      <div className="mb-10">
        <h2 className="text-3xl font-extrabold tracking-tight text-[#eaf0f6] sm:text-4xl">
          Things I’ve built
        </h2>
        <p className="mt-2 max-w-xl text-base text-[#8a96a3]">
          Client platforms, full-stack products, and interactive experiments.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((project) => {
          const isActive =
            hoveredSlug === project.slug || Boolean(visibleSlugs[project.slug]);

          return (
            <article
              key={project.slug}
              ref={(el) => {
                cardRefs.current[project.slug] = el;
              }}
              data-slug={project.slug}
              onMouseEnter={() => setHoveredSlug(project.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-dashed border-white/15 bg-[#0e1219] transition-colors duration-200 hover:border-white/30"
            >
              <CornerTicks color={project.accent} active={isActive} />

              <SketchPreview project={project} active={isActive} />

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#eaf0f6]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[#8a96a3]">
                    {project.role}
                  </p>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#8a96a3]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-[#8a96a3]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center gap-4 pt-6">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-sm font-semibold text-[#eaf0f6] transition-all duration-150 hover:border-[#4cc9ff] hover:text-[#4cc9ff] active:scale-[0.97]"
                  >
                    {project.status === "Interactive Concept"
                      ? "Open interactive lab"
                      : "Read case study"}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#8a96a3] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#eaf0f6]"
                    >
                      Live site
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
