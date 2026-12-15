"use client";

import { useEffect, useRef } from "react";

type HeroRippleBgProps = {
  active: boolean;
};

export function HeroRippleBg({ active }: HeroRippleBgProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const CELL_PX = 6;
    const DAMPING = 0.974;

    let cols = 0;
    let rows = 0;
    let prev = new Float32Array(0);
    let curr = new Float32Array(0);
    let offscreen: HTMLCanvasElement | null = null;
    let offCtx: CanvasRenderingContext2D | null = null;
    let imgData: ImageData | null = null;

    let rafId = 0;
    let inView = true;
    let lastAmbientDrop = performance.now();
    let lastWake = performance.now();

    const boat = {
      x: 120,
      y: 160,
      vx: 0.28,
      vy: 0.08,
      angle: 0.08,
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));

      cols = Math.max(60, Math.floor(rect.width / CELL_PX));
      rows = Math.max(40, Math.floor(rect.height / CELL_PX));

      prev = new Float32Array(cols * rows);
      curr = new Float32Array(cols * rows);

      offscreen = document.createElement("canvas");
      offscreen.width = cols;
      offscreen.height = rows;
      offCtx = offscreen.getContext("2d");
      if (offCtx) {
        imgData = offCtx.createImageData(cols, rows);
      }

      boat.x = Math.min(Math.max(boat.x, 40), Math.max(40, canvas.width - 40));
      boat.y = Math.min(Math.max(boat.y, 90), Math.max(90, canvas.height - 90));
    };

    const disturb = (cx: number, cy: number, radius: number, strength: number) => {
      if (cols === 0 || rows === 0) return;
      const gx = Math.floor((cx / canvas.width) * cols);
      const gy = Math.floor((cy / canvas.height) * rows);
      const rSq = radius * radius;

      for (let dy = -radius; dy <= radius; dy++) {
        const y = gy + dy;
        if (y <= 1 || y >= rows - 1) continue;
        for (let dx = -radius; dx <= radius; dx++) {
          const x = gx + dx;
          if (x <= 1 || x >= cols - 1) continue;
          const distSq = dx * dx + dy * dy;
          if (distSq <= rSq) {
            const falloff = 1 - Math.sqrt(distSq) / (radius + 0.5);
            curr[y * cols + x] += strength * falloff;
          }
        }
      }
    };

    const stepAndRender = (now: number) => {
      if (!inView) return;

      if (!document.hidden && now - lastAmbientDrop > 2800) {
        lastAmbientDrop = now;
        const rx = canvas.width * (0.15 + Math.random() * 0.7);
        const ry = canvas.height * (0.15 + Math.random() * 0.65);
        disturb(rx, ry, 3, 95);
      }

      if (offCtx && offscreen && imgData) {
        const data = imgData.data;

        for (let y = 1; y < rows - 1; y++) {
          const rowOffset = y * cols;
          for (let x = 1; x < cols - 1; x++) {
            const idx = rowOffset + x;
            const nextVal =
              ((curr[idx - 1] +
                curr[idx + 1] +
                curr[idx - cols] +
                curr[idx + cols]) *
                0.5 -
                prev[idx]) *
              DAMPING;

            prev[idx] = nextVal;
          }
        }

        // Swap buffers so `curr` holds the newly computed frame
        const temp = prev;
        prev = curr;
        curr = temp;

        for (let y = 1; y < rows - 1; y++) {
          const rowOffset = y * cols;
          for (let x = 1; x < cols - 1; x++) {
            const idx = rowOffset + x;
            const slopeX = curr[idx - 1] - curr[idx + 1];
            const slopeY = curr[idx - cols] - curr[idx + cols];
            const light = Math.max(0, slopeX * 0.6 + slopeY * 0.8);
            const crest = Math.min(1, light / 48);

            const p = idx * 4;
            if (crest > 0.015) {
              // Subtle cyan-tinted water specular highlight (#4cc9ff)
              data[p] = 76;
              data[p + 1] = 201;
              data[p + 2] = 255;
              data[p + 3] = Math.min(130, Math.floor(crest * 155));
            } else {
              data[p + 3] = 0;
            }
          }
        }

        offCtx.putImageData(imgData, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(offscreen, 0, 0, canvas.width, canvas.height);

        // Sample local water slope under the paper boat so ripples push and tilt it
        const gx = Math.min(
          cols - 2,
          Math.max(1, Math.floor((boat.x / canvas.width) * cols))
        );
        const gy = Math.min(
          rows - 2,
          Math.max(1, Math.floor((boat.y / canvas.height) * rows))
        );
        const bIdx = gy * cols + gx;
        const wavePushX = (curr[bIdx - 1] - curr[bIdx + 1]) * 0.0045;
        const wavePushY = (curr[bIdx - cols] - curr[bIdx + cols]) * 0.0045;

        boat.vx = boat.vx * 0.992 + wavePushX;
        boat.vy = boat.vy * 0.992 + wavePushY + Math.sin(now * 0.0012) * 0.002;

        // Keep gentle forward drift
        const speed = Math.hypot(boat.vx, boat.vy);
        if (speed < 0.22) {
          boat.vx += Math.cos(boat.angle) * 0.008;
          boat.vy += Math.sin(boat.angle) * 0.008;
        } else if (speed > 1.4) {
          boat.vx *= 0.96;
          boat.vy *= 0.96;
        }

        boat.x += boat.vx;
        boat.y += boat.vy;

        // Wrap smoothly around horizontal edges and softly bounce vertical bounds
        if (boat.x > canvas.width + 36) boat.x = -36;
        if (boat.x < -36) boat.x = canvas.width + 36;
        if (boat.y < 84) {
          boat.y = 84;
          boat.vy = Math.abs(boat.vy) * 0.7 + 0.05;
        } else if (boat.y > canvas.height - 84) {
          boat.y = canvas.height - 84;
          boat.vy = -Math.abs(boat.vy) * 0.7 - 0.05;
        }

        const targetAngle = Math.atan2(boat.vy, boat.vx);
        boat.angle += Math.sin(targetAngle - boat.angle) * 0.06;

        if (now - lastWake > 140) {
          lastWake = now;
          disturb(
            boat.x - Math.cos(boat.angle) * 14,
            boat.y - Math.sin(boat.angle) * 14,
            1,
            16
          );
        }

        // Draw minimalist hand-drawn origami paper boat
        const bob = Math.sin(now * 0.0025) * 1.6;
        const tilt = Math.sin(now * 0.002) * 0.05 + wavePushY * 1.4;
        ctx.save();
        ctx.translate(boat.x, boat.y + bob);
        ctx.rotate(boat.angle * 0.2 + tilt);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // Soft hull shadow on water
        ctx.fillStyle = "rgba(76, 201, 255, 0.07)";
        ctx.beginPath();
        ctx.ellipse(0, 7, 16, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        // Paper boat hull
        ctx.strokeStyle = "rgba(234, 240, 246, 0.42)";
        ctx.fillStyle = "rgba(14, 18, 25, 0.78)";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(-16, 1);
        ctx.lineTo(16, 1);
        ctx.lineTo(10, 7);
        ctx.lineTo(-10, 7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Center sail fold
        ctx.beginPath();
        ctx.moveTo(-11, 1);
        ctx.lineTo(0, -11);
        ctx.lineTo(11, 1);
        ctx.stroke();

        // Subtle warm crease accent
        ctx.strokeStyle = "rgba(255, 180, 84, 0.48)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -11);
        ctx.lineTo(0, 7);
        ctx.stroke();

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(stepAndRender);
    };

    resize();
    // Drop a gentle initial ripple on reveal
    disturb(canvas.width * 0.28, canvas.height * 0.45, 4, 120);
    rafId = window.requestAnimationFrame(stepAndRender);

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextInView = Boolean(entry?.isIntersecting);
        if (nextInView && !inView) {
          inView = true;
          rafId = window.requestAnimationFrame(stepAndRender);
        } else {
          inView = nextInView;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let lastMove = 0;
    const handleMove = (e: PointerEvent) => {
      if (!inView) return;
      const now = performance.now();
      if (now - lastMove < 24) return;
      lastMove = now;

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        disturb(x, y, 2, 55);
      }
    };

    const handleDown = (e: PointerEvent) => {
      if (!inView) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        disturb(x, y, 4, 170);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
    };
  }, [active]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
        maskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
      }}
      className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
