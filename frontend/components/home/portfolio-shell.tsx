"use client";

import { useCallback, useState } from "react";
import { HeroSection } from "@/frontend/components/hero/hero-section";
import { Navbar } from "@/frontend/components/layout/navbar";

export function PortfolioShell() {
  const [introDone, setIntroDone] = useState(false);
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);

  const handleIntroDone = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleToggleNeed = useCallback((id: string) => {
    setSelectedNeeds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#080a0f] text-[#eaf0f6]">
      <Navbar introDone={introDone} />

      <main className="flex-1">
        <HeroSection
          introDone={introDone}
          selectedNeeds={selectedNeeds}
          onIntroDone={handleIntroDone}
          onToggleNeed={handleToggleNeed}
        />

        {/* Phase 2 & Phase 3 sections will replace these anchors */}
        <section
          id="work"
          className="mx-auto max-w-6xl border-t border-white/10 px-5 py-20 sm:px-8"
        >
          <h2 className="text-3xl font-extrabold tracking-tight">
            Selected Work
          </h2>
          <p className="mt-2 text-sm text-[#8a96a3]">
            Phase 2 showcase coming next.
          </p>
        </section>

        <section
          id="about"
          className="mx-auto max-w-6xl border-t border-white/10 px-5 py-20 sm:px-8"
        >
          <h2 className="text-3xl font-extrabold tracking-tight">About</h2>
        </section>

        <section
          id="skills"
          className="mx-auto max-w-6xl border-t border-white/10 px-5 py-20 sm:px-8"
        >
          <h2 className="text-3xl font-extrabold tracking-tight">Toolbox</h2>
        </section>

        <section
          id="contact"
          className="mx-auto max-w-6xl border-t border-white/10 px-5 py-20 sm:px-8"
        >
          <h2 className="text-3xl font-extrabold tracking-tight">
            Let’s Talk
          </h2>
        </section>
      </main>
    </div>
  );
}
