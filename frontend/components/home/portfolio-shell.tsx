"use client";

import { useCallback, useState } from "react";
import { AboutSection } from "@/frontend/components/about/about-section";
import { ContactSection } from "@/frontend/components/contact/contact-section";
import { HeroSection } from "@/frontend/components/hero/hero-section";
import { Navbar } from "@/frontend/components/layout/navbar";
import { MobileFloatingNav } from "@/frontend/components/layout/mobile-floating-nav";
import { ToolboxSection } from "@/frontend/components/toolbox/toolbox-section";
import { SectionDivider } from "@/frontend/components/ui/section-divider";
import { WorkSection } from "@/frontend/components/work/work-section";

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

        <SectionDivider />
        <WorkSection />

        <SectionDivider />
        <AboutSection />

        <SectionDivider />
        <ToolboxSection selectedNeeds={selectedNeeds} />

        <SectionDivider />
        <ContactSection />
      </main>

      <MobileFloatingNav />
    </div>
  );
}
