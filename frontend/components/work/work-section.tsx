"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SketchPreview } from "@/frontend/components/work/sketch-preview";
import { PROJECTS } from "@/shared/constants/projects";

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
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#eaf0f6] sm:text-4xl">
            Selected Work
          </h2>
          <p className="mt-2 max-w-xl text-base text-[#8a96a3]">
            Full-stack systems and interfaces built from scratch—each one moves
            from rough wireframe to full color as you inspect it.
          </p>
        </div>
        <span className="font-mono text-xs text-[#8a96a3]">
          {PROJECTS.length} curated builds
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((project, index) => {
          const isActive =
            hoveredSlug === project.slug || Boolean(visibleSlugs[project.slug]);
          const isWide = index === 0 || index === PROJECTS.length - 1;

          return (
            <article
              key={project.slug}
              ref={(el) => {
                cardRefs.current[project.slug] = el;
              }}
              data-slug={project.slug}
              onMouseEnter={() => setHoveredSlug(project.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
              className={`group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0e1219] transition-colors duration-300 hover:border-white/20 ${
                isWide ? "md:col-span-1" : ""
              }`}
            >
              <SketchPreview project={project} active={isActive} />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#eaf0f6]">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-mono text-[#8a96a3]">
                      {project.role}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#8a96a3]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[11px] text-[#8a96a3]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center gap-3 pt-6">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-[#eaf0f6] transition-all duration-200 hover:border-[#4cc9ff] hover:text-[#4cc9ff] active:scale-[0.97]"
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
