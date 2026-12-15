import type { ProjectItem } from "@/shared/constants/projects";

type SketchPreviewProps = {
  project: ProjectItem;
  active: boolean;
};

export function SketchPreview({ project, active }: SketchPreviewProps) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0b0e14]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(circle at 75% 25%, ${project.surfaceTint}, transparent 68%)`,
        }}
      />

      <div
        className={`relative z-10 flex h-full w-full flex-col justify-between p-5 transition-all duration-500 ease-out ${
          active ? "grayscale-0 saturate-100" : "grayscale saturate-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <span
            className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition-colors duration-300"
            style={{
              borderColor: active
                ? project.accent
                : "rgba(255, 255, 255, 0.14)",
              color: active ? project.accent : "#8a96a3",
              backgroundColor: "rgba(8, 10, 15, 0.72)",
            }}
          >
            {project.status}
          </span>

          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span
              className="h-2 w-2 rounded-full transition-colors duration-300"
              style={{
                backgroundColor: active
                  ? project.accent
                  : "rgba(255, 255, 255, 0.2)",
              }}
            />
          </div>
        </div>

        {/* Wireframe-to-color UI miniature */}
        <div className="mx-auto my-auto w-full max-w-[88%] rounded-xl border border-white/10 bg-[#0e1219]/90 p-3.5 shadow-lg transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-sm transition-colors duration-300"
                style={{
                  backgroundColor: active ? project.accent : "#4b5563",
                }}
              />
              <span className="font-mono text-xs font-medium text-[#eaf0f6]">
                {project.title}
              </span>
            </div>
            <span className="h-2 w-12 rounded-full bg-white/10" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div
              className="col-span-2 h-14 rounded-lg border border-white/10 p-2 transition-colors duration-500"
              style={{
                backgroundColor: active
                  ? project.surfaceTint
                  : "rgba(255,255,255,0.03)",
              }}
            >
              <div
                className="h-2 w-16 rounded-full transition-colors duration-300"
                style={{
                  backgroundColor: active
                    ? project.accent
                    : "rgba(255,255,255,0.22)",
                }}
              />
              <div className="mt-2 h-1.5 w-24 rounded-full bg-white/15" />
              <div className="mt-1.5 h-1.5 w-14 rounded-full bg-white/10" />
            </div>
            <div className="flex flex-col gap-2">
              <div className="h-6 rounded-md border border-white/10 bg-white/[0.03]" />
              <div className="h-6 rounded-md border border-white/10 bg-white/[0.03]" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-[#8a96a3]">
          <span>{project.tag}</span>
          <span
            className="transition-opacity duration-300"
            style={{ opacity: active ? 1 : 0.45 }}
          >
            {project.stack.slice(0, 3).join(" · ")}
          </span>
        </div>
      </div>
    </div>
  );
}
