"use client";

import { useMemo } from "react";
import { TechPill } from "@/frontend/components/ui/tech-pill";
import { SERVICE_NEEDS, TOOLBOX_LANES } from "@/shared/constants/portfolio";

type ToolboxSectionProps = {
  selectedNeeds: string[];
};

export function ToolboxSection({ selectedNeeds }: ToolboxSectionProps) {
  const highlightedTools = useMemo(() => {
    const set = new Set<string>();
    SERVICE_NEEDS.forEach((need) => {
      if (selectedNeeds.includes(need.id)) {
        need.relatedTools.forEach((tool) => set.add(tool));
      }
    });
    return set;
  }, [selectedNeeds]);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-3xl font-extrabold tracking-tight text-[#eaf0f6] sm:text-4xl">
          Tech stack
        </h2>

        {highlightedTools.size > 0 && (
          <span className="font-mono text-xs text-[#4cc9ff]">
            Highlighting tools for your selection
          </span>
        )}
      </div>

      <div className="divide-y divide-white/10 rounded-xl border border-dashed border-white/15 bg-[#0e1219]">
        {TOOLBOX_LANES.map((lane) => (
          <div
            key={lane.category}
            className="grid grid-cols-1 gap-4 p-5 sm:p-6 md:grid-cols-[210px_1fr] md:items-center"
          >
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#8a96a3]">
              {lane.category}
            </h3>

            <div className="flex flex-wrap gap-2">
              {lane.tools.map((tool) => (
                <TechPill
                  key={tool}
                  name={tool}
                  highlighted={highlightedTools.has(tool)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
