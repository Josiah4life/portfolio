"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { CONTACT_INFO, EXPERIENCE_COMMITS } from "@/shared/constants/portfolio";

export function AboutSection() {
  const [activeId, setActiveId] = useState(EXPERIENCE_COMMITS[0].id);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        {/* Editorial poster + parallax depth cutout */}
        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="group relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-xl border border-dashed border-white/15 bg-[#0b0e14] lg:mx-0"
        >
          {/* Corner ticks */}
          <span aria-hidden="true" className="pointer-events-none absolute -left-px -top-px z-30 h-3 w-3 rounded-tl-xl border-l-2 border-t-2 border-white/25" />
          <span aria-hidden="true" className="pointer-events-none absolute -right-px -top-px z-30 h-3 w-3 rounded-tr-xl border-r-2 border-t-2 border-white/25" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-px z-30 h-3 w-3 rounded-bl-xl border-b-2 border-l-2 border-white/25" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-px z-30 h-3 w-3 rounded-br-xl border-b-2 border-r-2 border-white/25" />

          {/* Diagonal studio spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 65% at 50% 34%, rgba(76, 201, 255, 0.16), rgba(255, 180, 84, 0.06) 45%, transparent 74%)",
            }}
          />

          {/* Layer 1: Giant cropped poster typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex select-none flex-col justify-between overflow-hidden px-3 py-5 transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${tilt.x * -8}px, ${tilt.y * -6}px, 0)`,
            }}
          >
            <span className="text-[4.75rem] font-extrabold leading-[0.84] tracking-tighter text-white/[0.045]">
              JOSIAH
            </span>
            <span
              className="self-end text-[4.5rem] font-extrabold leading-[0.84] tracking-tighter text-transparent"
              style={{ WebkitTextStroke: "1px rgba(255, 255, 255, 0.08)" }}
            >
              BUILD
            </span>
            <span className="text-[4.5rem] font-extrabold leading-[0.84] tracking-tighter text-white/[0.035]">
              CRAFT
            </span>
          </div>

          {/* Layer 2: Floating wireframe UI chips behind shoulders */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${tilt.x * -14}px, ${tilt.y * -10}px, 0)`,
            }}
          >
            <div className="absolute left-4 top-6 rounded-lg border border-white/10 bg-[#0e1219]/80 px-2.5 py-1.5 font-mono text-[10px] text-[#4cc9ff]/80 backdrop-blur-sm">
              {"<UI />"}
            </div>
            <div className="absolute right-4 top-14 rounded-lg border border-white/10 bg-[#0e1219]/80 px-2.5 py-1.5 font-mono text-[10px] text-[#5ce1a6]/80 backdrop-blur-sm">
              API · 200 OK
            </div>
            <div className="absolute bottom-24 left-4 rounded-lg border border-white/10 bg-[#0e1219]/75 px-2.5 py-1.5 font-mono text-[10px] text-[#ffb454]/80 backdrop-blur-sm">
              motion.spring
            </div>
          </div>

          {/* Layer 3: Foreground cutout */}
          <div
            className="relative z-20 h-full w-full transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${tilt.x * 6}px, ${tilt.y * 4}px, 0)`,
            }}
          >
            <Image
              src="/about/josiah-smiling-cutout.webp"
              alt="Josiah Olaoye"
              fill
              sizes="(max-width: 1024px) 380px, 420px"
              className="object-contain object-bottom pt-4 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#0b0e14] via-[#0b0e14]/60 to-transparent"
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
