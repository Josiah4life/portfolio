"use client";

import { useEffect, useRef } from "react";

type Ripple = {
  x: number;
  y: number;
  radius: number;
  alpha: number;
};

export function ParticleFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const pointer = { x: -999, y: -999, active: false };
    const ripples: Ripple[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const spacing = 22;
      for (let gx = spacing / 2; gx < width; gx += spacing) {
        for (let gy = spacing / 2; gy < height; gy += spacing) {
          let drawX = gx;
          let drawY = gy;
          let radius = 1.3;
          let alpha = 0.28;

          if (pointer.active && !prefersReduced) {
            const dx = gx - pointer.x;
            const dy = gy - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 85 && dist > 0.1) {
              const push = (1 - dist / 85) * 12;
              drawX += (dx / dist) * push;
              drawY += (dy / dist) * push;
              radius = 1.3 + (1 - dist / 85) * 1.4;
              alpha = 0.28 + (1 - dist / 85) * 0.6;
            }
          }

          for (const r of ripples) {
            const d = Math.hypot(gx - r.x, gy - r.y);
            if (Math.abs(d - r.radius) < 18) {
              alpha = Math.min(1, alpha + r.alpha * 0.7);
              radius = Math.max(radius, 2.3);
            }
          }

          ctx.fillStyle = `rgba(76, 201, 255, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        ctx.strokeStyle = `rgba(76, 201, 255, ${(r.alpha * 0.45).toFixed(2)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();

        r.radius += 3.2;
        r.alpha *= 0.95;
        if (r.alpha < 0.03) ripples.splice(i, 1);
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    const handleDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 4,
        alpha: 0.9,
      });
    };

    canvas.addEventListener("pointermove", handleMove);
    canvas.addEventListener("pointerleave", handleLeave);
    canvas.addEventListener("pointerdown", handleDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", handleMove);
      canvas.removeEventListener("pointerleave", handleLeave);
      canvas.removeEventListener("pointerdown", handleDown);
    };
  }, []);

  return (
    <div className="rounded-xl border border-white/10 bg-[#0e1219] p-6">
      <h3 className="text-lg font-bold text-[#eaf0f6]">
        2. Interactive Ripple Field
      </h3>
      <p className="mt-1 text-sm text-[#8a96a3]">
        Move your cursor or finger across the canvas to repel the grid, and tap
        anywhere to send a wave through it.
      </p>

      <div className="mt-5 overflow-hidden rounded-lg border border-white/10 bg-[#080a0f]">
        <canvas
          ref={canvasRef}
          className="block h-44 w-full cursor-crosshair touch-none"
        />
      </div>
    </div>
  );
}
