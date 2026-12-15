"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectItem } from "@/shared/constants/projects";

type SketchPreviewProps = {
  project: ProjectItem;
  active: boolean;
};

function RecordedSiteFrame({
  project,
  active,
}: {
  project: ProjectItem;
  active: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const media = project.previewMedia;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !media) return;
    video.playbackRate = media.playbackRate ?? 1;
  }, [media]);

  if (!media) return null;

  return (
    <div className="mx-auto my-auto flex h-full w-full max-w-[84%] items-center justify-center">
      <div
        className="relative h-full w-full overflow-hidden rounded-lg border bg-[#080a0f] shadow-xl transition-colors duration-300"
        style={{
          borderColor: active ? project.accent : "rgba(255,255,255,0.14)",
        }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={media.poster}
          className="h-full w-full object-cover object-top"
        >
          <source src={media.webm} type="video/webm" />
          <source src={media.mp4} type="video/mp4" />
        </video>
      </div>
    </div>
  );
}

function ProjectMiniScene({
  slug,
  accent,
  surfaceTint,
  active,
}: {
  slug: string;
  accent: string;
  surfaceTint: string;
  active: boolean;
}) {
  if (slug === "hopeflow") {
    return (
      <div className="mx-auto my-auto w-full max-w-[88%] rounded-lg border border-white/10 bg-[#0e1219]/95 p-3.5">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {["Donor", "Hospital", "Blood Bank", "Admin"].map((portal, i) => (
            <span
              key={portal}
              className="rounded-md border px-2 py-0.5 font-mono text-[10px] transition-colors duration-300"
              style={{
                borderColor:
                  i === 1 && active ? accent : "rgba(255,255,255,0.1)",
                color: i === 1 && active ? accent : "#8a96a3",
                backgroundColor: i === 1 && active ? surfaceTint : "transparent",
              }}
            >
              {portal}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["O+", "A-", "B+"].map((group, idx) => (
            <div
              key={group}
              className="rounded-md border border-white/10 bg-white/[0.02] p-2"
            >
              <span className="font-mono text-[10px] text-[#8a96a3]">
                {group}
              </span>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: idx === 0 ? "82%" : idx === 1 ? "46%" : "68%",
                    backgroundColor: active ? accent : "#6b7280",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slug === "goodwill") {
    return (
      <div className="mx-auto my-auto w-full max-w-[88%] rounded-lg border border-white/10 bg-[#0e1219]/95 p-3.5">
        <div className="grid grid-cols-[1.2fr_0.8fr] gap-2.5">
          <div
            className="flex flex-col justify-between rounded-md border border-white/10 p-2.5 transition-colors duration-500"
            style={{
              backgroundColor: active ? surfaceTint : "rgba(255,255,255,0.02)",
            }}
          >
            <span
              className="w-fit rounded px-1.5 py-0.5 font-mono text-[9px] uppercase"
              style={{
                backgroundColor: "rgba(8,10,15,0.65)",
                color: active ? accent : "#8a96a3",
              }}
            >
              Sunday Live
            </span>
            <div className="mt-4 space-y-1.5">
              <div className="h-2 w-4/5 rounded bg-white/25" />
              <div className="h-1.5 w-3/5 rounded bg-white/15" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="rounded-md border border-white/10 bg-white/[0.02] p-2">
              <div className="h-1.5 w-10 rounded bg-white/20" />
              <div className="mt-1.5 h-1.5 w-full rounded bg-white/10" />
            </div>
            <div className="rounded-md border border-white/10 bg-white/[0.02] p-2">
              <div className="h-1.5 w-12 rounded bg-white/20" />
              <div className="mt-1.5 h-1.5 w-4/5 rounded bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "yumeflow") {
    return (
      <div className="mx-auto my-auto w-full max-w-[88%] rounded-lg border border-white/10 bg-[#0e1219]/95 p-3.5">
        <div className="grid grid-cols-2 gap-2.5">
          {[0, 1].map((card) => (
            <div
              key={card}
              className="rounded-md border border-white/10 bg-white/[0.02] p-2.5"
            >
              <div
                className="h-12 rounded transition-colors duration-500"
                style={{
                  backgroundColor:
                    card === 0 && active
                      ? surfaceTint
                      : "rgba(255,255,255,0.03)",
                }}
              />
              <div className="mt-2 flex items-center justify-between">
                <span className="h-1.5 w-12 rounded bg-white/25" />
                <span
                  className="h-1.5 w-6 rounded transition-colors duration-300"
                  style={{
                    backgroundColor: active ? accent : "rgba(255,255,255,0.18)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return <KineticCardPreview accent={accent} surfaceTint={surfaceTint} active={active} />;
}

function KineticCardPreview({
  accent,
  surfaceTint,
  active,
}: {
  accent: string;
  surfaceTint: string;
  active: boolean;
}) {
  const [mode, setMode] = useState<"ease-out" | "spring">("ease-out");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      setTick((t) => (t + 1) % 2);
    }, 1800);
    return () => window.clearInterval(id);
  }, [active]);

  const path =
    mode === "ease-out"
      ? "M4,42 C28,42 32,8 116,8"
      : "M4,42 C24,42 38,-4 72,14 C92,24 102,6 116,8";

  return (
    <div className="mx-auto my-auto w-full max-w-[88%] rounded-lg border border-white/10 bg-[#0e1219]/95 p-3.5">
      <div className="flex items-center justify-between gap-4">
        <svg viewBox="0 0 120 48" className="h-12 w-28 overflow-visible">
          <path
            d={path}
            fill="none"
            stroke={active ? accent : "#6b7280"}
            strokeWidth="2.5"
            strokeLinecap="round"
            className="transition-all duration-300"
          />
          <circle
            cx={tick === 0 ? 4 : 116}
            cy={tick === 0 ? 42 : 8}
            r="4"
            fill={active ? accent : "#6b7280"}
            className="transition-all duration-700"
            style={{
              transitionTimingFunction:
                mode === "ease-out"
                  ? "cubic-bezier(0.22, 1, 0.36, 1)"
                  : "cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          />
        </svg>

        <div className="space-y-1.5 text-right font-mono text-[10px]">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setMode((prev) => (prev === "ease-out" ? "spring" : "ease-out"));
            }}
            className="cursor-pointer rounded border px-2 py-1 transition-colors duration-300"
            style={{
              borderColor: active ? accent : "rgba(255,255,255,0.12)",
              color: active ? accent : "#8a96a3",
              backgroundColor: active ? surfaceTint : "transparent",
            }}
          >
            {mode === "ease-out" ? "ease-out · 220ms" : "spring · bouncy"}
          </button>
          <div className="text-[#8a96a3]">Tap to switch · Zod</div>
        </div>
      </div>
    </div>
  );
}

export function SketchPreview({ project, active }: SketchPreviewProps) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden border-b border-dashed border-white/15 bg-[#0b0e14]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(circle at 75% 25%, ${project.surfaceTint}, transparent 70%)`,
        }}
      />

      <div
        className={`relative z-10 flex h-full w-full items-center justify-center p-5 transition-all duration-500 ease-out ${
          active ? "grayscale-0 saturate-100" : "grayscale saturate-0"
        }`}
      >
        {project.previewMedia ? (
          <RecordedSiteFrame project={project} active={active} />
        ) : (
          <ProjectMiniScene
            slug={project.slug}
            accent={project.accent}
            surfaceTint={project.surfaceTint}
            active={active}
          />
        )}
      </div>
    </div>
  );
}
