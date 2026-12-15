"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { CONTACT_INFO, EXPERIENCE_COMMITS } from "@/shared/constants/portfolio";

export function AboutSection() {
  const [activeId, setActiveId] = useState(EXPERIENCE_COMMITS[0].id);

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        {/* Clean cutout on dark blueprint grid */}
        <div className="group relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-xl border border-dashed border-white/15 bg-[#0e1219] lg:mx-0">
          {/* Corner ticks */}
          <span aria-hidden="true" className="pointer-events-none absolute -left-px -top-px z-20 h-3 w-3 rounded-tl-xl border-l-2 border-t-2 border-white/25" />
          <span aria-hidden="true" className="pointer-events-none absolute -right-px -top-px z-20 h-3 w-3 rounded-tr-xl border-r-2 border-t-2 border-white/25" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-px z-20 h-3 w-3 rounded-bl-xl border-b-2 border-l-2 border-white/25" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-px z-20 h-3 w-3 rounded-br-xl border-b-2 border-r-2 border-white/25" />

          {/* Blueprint grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Subtle rim glow so dark shirt separates cleanly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 42%, rgba(76, 201, 255, 0.14), rgba(255, 180, 84, 0.05) 45%, transparent 72%)",
            }}
          />

          <Image
            src="/about/josiah-smiling-cutout.webp"
            alt="Josiah Olaoye"
            fill
            sizes="(max-width: 1024px) 380px, 420px"
            className="z-10 object-contain object-bottom pt-4 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-[#0e1219] via-[#0e1219]/60 to-transparent"
          />
        </div>

        {/* Personal story + Git-branch experience */}
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#eaf0f6] sm:text-4xl">
            About me
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#8a96a3]">
            I build websites, web apps, dashboards, and online stores from
            scratch, pairing smooth animations with reliable databases and clean
            code.
          </p>
          <p className="mt-3 text-base leading-relaxed text-[#8a96a3]">
            Whether it is a simple brand site or a full multi-user platform, I
            care about making things fast, easy to use, and built to last.
          </p>

          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between gap-2 font-mono text-xs text-[#8a96a3]">
              <span className="inline-flex items-center gap-2">
                <GitBranch className="h-3.5 w-3.5 text-[#4cc9ff]" aria-hidden="true" />
                <span>Experience</span>
              </span>
              <a
                href={CONTACT_INFO.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4cc9ff] transition-colors hover:underline"
              >
                View CV
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="relative space-y-3 pl-5">
              <span
                aria-hidden="true"
                className="absolute bottom-3 left-[7px] top-3 w-px bg-white/15"
              />

              {EXPERIENCE_COMMITS.map((item) => {
                const isSelected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`relative block w-full cursor-pointer rounded-xl border p-4 text-left transition-all duration-150 active:scale-[0.99] ${
                      isSelected
                        ? "border-white/25 bg-[#0e1219]"
                        : "border-white/10 bg-transparent hover:border-white/20"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[18px] top-5 h-2.5 w-2.5 rounded-full border-2 border-[#080a0f]"
                      style={{
                        backgroundColor: isSelected ? item.accent : "#4b5563",
                      }}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[#eaf0f6]">
                        {item.role}
                      </span>
                      <span className="font-mono text-xs text-[#8a96a3]">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-0.5 font-mono text-xs text-[#8a96a3]">
                      {item.org}
                    </p>

                    {isSelected && (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#8a96a3]">
                        {item.summary}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
