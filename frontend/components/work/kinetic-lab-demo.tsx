"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { z } from "zod";
import { RequestValidationError, toActionError } from "@/backend/lib/errors";
import { ClothWarpCard } from "@/frontend/components/work/cloth-warp-card";
import {
  ElasticStringCard,
  HoloTiltCard,
  MagneticDockCard,
  ScrambleTextCard,
} from "@/frontend/components/work/kinetic-lab-widgets";
import { ParticleFieldCanvas } from "@/frontend/components/work/particle-field-canvas";

const DemoInquirySchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  budgetNote: z
    .string()
    .trim()
    .min(6, "Share at least 6 characters about your idea."),
});

type CurveMode = "ease-out" | "spring" | "linear";

export function KineticLabDemo() {
  const [curve, setCurve] = useState<CurveMode>("ease-out");
  const [openCard, setOpenCard] = useState(false);
  const [email, setEmail] = useState("");
  const [budgetNote, setBudgetNote] = useState("");
  const [validationResult, setValidationResult] = useState<string | null>(null);
  const [validationOk, setValidationOk] = useState(false);

  const handleTestValidation = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = DemoInquirySchema.safeParse({ email, budgetNote });
    if (!parsed.success) {
      const sanitized = toActionError(
        new RequestValidationError(parsed.error),
        "Please check your inputs."
      );
      setValidationOk(false);
      setValidationResult(sanitized.message);
      return;
    }

    setValidationOk(true);
    setValidationResult(
      "Validated cleanly. No internal stack details or raw errors are ever exposed."
    );
  };

  return (
    <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
      <ClothWarpCard />
      <ParticleFieldCanvas />

      {/* Tactile motion curve comparison */}
      <div className="rounded-xl border border-white/10 bg-[#0e1219] p-6">
        <h3 className="text-lg font-bold text-[#eaf0f6]">
          3. Motion Easing Feel
        </h3>
        <p className="mt-1 text-sm text-[#8a96a3]">
          Compare how UI entrances feel when you switch from robotic linear
          timing to snappy ease-out or spring physics.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {(["ease-out", "spring", "linear"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setCurve(mode)}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all duration-200 active:scale-[0.97] ${
                curve === mode
                  ? "border-[#5ce1a6] bg-[#5ce1a6] text-[#080a0f] font-semibold"
                  : "border-white/15 text-[#8a96a3] hover:border-white/30 hover:text-[#eaf0f6]"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-lg border border-white/10 bg-[#080a0f] p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-[#8a96a3]">
              Preview drawer
            </span>
            <button
              type="button"
              onClick={() => setOpenCard((prev) => !prev)}
              className="cursor-pointer rounded-full bg-[#eaf0f6] px-4 py-1.5 text-xs font-semibold text-[#080a0f] transition-transform duration-150 hover:bg-[#5ce1a6] active:scale-[0.97]"
            >
              {openCard ? "Reset" : "Trigger entrance"}
            </button>
          </div>

          <div className="mt-4 h-24 overflow-hidden">
            {openCard && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={
                  curve === "spring"
                    ? { type: "spring", stiffness: 360, damping: 24 }
                    : curve === "ease-out"
                      ? { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
                      : { duration: 0.35, ease: "linear" }
                }
                className="rounded-lg border border-[#5ce1a6]/30 bg-[#0e1219] p-4"
              >
                <p className="text-sm font-semibold text-[#eaf0f6]">
                  Starts at scale(0.95), never scale(0)
                </p>
                <p className="mt-0.5 text-xs text-[#8a96a3]">
                  Mode: {curve}. Responsive and interruptible.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Typed error boundary demo */}
      <div className="rounded-xl border border-white/10 bg-[#0e1219] p-6">
        <h3 className="text-lg font-bold text-[#eaf0f6]">
          4. Zero-Leakage Validation
        </h3>
        <p className="mt-1 text-sm text-[#8a96a3]">
          Try submitting invalid inputs below. All feedback is sanitized through
          typed custom errors and Zod.
        </p>

        <form onSubmit={handleTestValidation} className="mt-4 space-y-3">
          <input
            id="lab-email"
            name="email"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-white/10 bg-[#080a0f] px-3.5 py-2.5 text-sm text-[#eaf0f6] placeholder:text-[#8a96a3]/60"
          />
          <input
            id="lab-note"
            name="budgetNote"
            type="text"
            value={budgetNote}
            onChange={(e) => setBudgetNote(e.target.value)}
            placeholder="Brief project note..."
            className="w-full rounded-xl border border-white/10 bg-[#080a0f] px-3.5 py-2.5 text-sm text-[#eaf0f6] placeholder:text-[#8a96a3]/60"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-[#eaf0f6] transition-all duration-150 hover:border-[#5ce1a6] hover:text-[#5ce1a6] active:scale-[0.97]"
          >
            Test validation
          </button>
        </form>

        {validationResult && (
          <p
            className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs ${
              validationOk
                ? "border-[#5ce1a6]/40 bg-[#5ce1a6]/10 text-[#5ce1a6]"
                : "border-[#ffb454]/40 bg-[#ffb454]/10 text-[#ffb454]"
            }`}
          >
            {validationResult}
          </p>
        )}
      </div>

      <ElasticStringCard />
      <MagneticDockCard />
      <HoloTiltCard />
      <ScrambleTextCard />
    </div>
  );
}
