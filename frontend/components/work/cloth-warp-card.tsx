"use client";

import { useId, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

export function ClothWarpCard() {
  const filterId = useId().replace(/:/g, "");
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [warpScale, setWarpScale] = useState(0);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 220, damping: 18 });
  const springY = useSpring(rawY, { stiffness: 220, damping: 18 });

  const rotateX = useTransform(springY, [-60, 60], [10, -10]);
  const rotateY = useTransform(springX, [-60, 60], [-12, 12]);
  const skewX = useTransform(springX, [-60, 60], [-4, 4]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 120;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 120;
    rawX.set(dragging ? dx : dx * 0.45);
    rawY.set(dragging ? dy : dy * 0.45);
    setWarpScale(dragging ? 16 : 6);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setWarpScale(18);
  };

  const handleReset = () => {
    setDragging(false);
    rawX.set(0);
    rawY.set(0);
    setWarpScale(0);
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#0e1219] p-6">
      <h3 className="text-lg font-bold text-[#eaf0f6]">
        1. Draggable Cloth &amp; Warp Card
      </h3>
      <p className="mt-1 text-sm text-[#8a96a3]">
        Grab and drag the card below. Spring physics and an SVG displacement
        filter bend the surface like fabric, then snap it back.
      </p>

      <svg className="h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.032"
              numOctaves={2}
              seed={4}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={warpScale}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div
        className="mt-5 flex items-center justify-center rounded-lg border border-dashed border-white/10 bg-[#080a0f] p-6"
        style={{ perspective: 900 }}
      >
        <motion.div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerDown}
          onPointerUp={handleReset}
          onPointerCancel={handleReset}
          onPointerLeave={handleReset}
          style={{
            rotateX,
            rotateY,
            skewX,
            x: springX,
            y: springY,
            filter: warpScale > 0 ? `url(#${filterId})` : "none",
          }}
          className={`w-full max-w-[300px] select-none touch-none rounded-lg border border-white/15 bg-[#121824] p-4 shadow-xl transition-[border-color] duration-150 ${
            dragging
              ? "cursor-grabbing border-[#5ce1a6]/60"
              : "cursor-grab hover:border-white/30"
          }`}
        >
          {/* Stitched top anchor */}
          <div className="mb-3 border-b border-dashed border-white/20 pb-2 font-mono text-[10px] text-[#8a96a3]">
            pinned, drag to warp
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[#eaf0f6]">
              Josiah Olaoye
            </span>
            <span className="rounded bg-[#5ce1a6]/15 px-2 py-0.5 font-mono text-[10px] text-[#5ce1a6]">
              60fps
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#8a96a3]">
            Full-stack systems paired with tactile, spring-driven interfaces.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
