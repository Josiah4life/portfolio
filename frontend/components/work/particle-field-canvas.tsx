"use client";

import { useEffect, useRef } from "react";

export function ParticleFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const dropQueueRef = useRef<{ x: number; y: number; strength: number }[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d");
    if (!offCtx) return;

    const koiImg = new window.Image();
    koiImg.src = "/work/koi-fish.jpg";
    let koiLoaded = false;
    koiImg.onload = () => {
      koiLoaded = true;
    };

    let rafId = 0;
    let isVisible = true;

    const SCALE = 3;
    let cols = 100;
    let rows = 56;
    let prev = new Float32Array(cols * rows);
    let curr = new Float32Array(cols * rows);
    let imgData = offCtx.createImageData(cols, rows);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(240, Math.floor(rect.width));
      canvas.height = Math.max(150, Math.floor(rect.height));
      cols = Math.max(40, Math.floor(canvas.width / SCALE));
      rows = Math.max(24, Math.floor(canvas.height / SCALE));
      offscreen.width = cols;
      offscreen.height = rows;
      prev = new Float32Array(cols * rows);
      curr = new Float32Array(cols * rows);
      imgData = offCtx.createImageData(cols, rows);
    };

    resize();
    window.addEventListener("resize", resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const dropWave = (px: number, py: number, strength: number) => {
      const gx = Math.floor((px / canvas.width) * cols);
      const gy = Math.floor((py / canvas.height) * rows);
      if (gx > 1 && gx < cols - 2 && gy > 1 && gy < rows - 2) {
        prev[gy * cols + gx] = strength;
      }
    };

    const fish = {
      x: canvas.width * 0.45,
      y: canvas.height * 0.5,
      angle: 0.25,
      speed: 0.42,
    };

    const drawSwimmingKoi = (now: number) => {
      if (!koiLoaded) return;

      const drawW = 58;
      const drawH = (koiImg.height / koiImg.width) * drawW;

      ctx.save();
      ctx.translate(fish.x, fish.y);
      ctx.rotate(fish.angle + Math.PI / 2);

      // Soft shadow on pond floor
      ctx.save();
      ctx.translate(5, 8);
      ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
      ctx.beginPath();
      ctx.ellipse(0, 0, drawW * 0.22, drawH * 0.38, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Screen blend removes pure black #000000 background cleanly
      ctx.globalCompositeOperation = "screen";

      // Slice into strips for natural swimming wave flex from head to tail
      const slices = 18;
      const srcSliceH = koiImg.height / slices;
      const dstSliceH = drawH / slices;

      for (let i = 0; i < slices; i++) {
        const t = i / (slices - 1);
        const flex = Math.sin(now * 0.0055 - t * 4.2) * (t * t * 6.5);
        ctx.drawImage(
          koiImg,
          0,
          i * srcSliceH,
          koiImg.width,
          srcSliceH + 0.5,
          -drawW / 2 + flex,
          -drawH / 2 + i * dstSliceH,
          drawW,
          dstSliceH + 0.6
        );
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!isVisible) return;

      while (dropQueueRef.current.length > 0) {
        const d = dropQueueRef.current.shift();
        if (d) dropWave(d.x, d.y, d.strength);
      }

      // 2D water wave height-map step
      const damping = 0.972;
      for (let y = 1; y < rows - 1; y++) {
        const rowOffset = y * cols;
        for (let x = 1; x < cols - 1; x++) {
          const idx = rowOffset + x;
          const val =
            (prev[idx - 1] +
              prev[idx + 1] +
              prev[idx - cols] +
              prev[idx + cols]) *
              0.5 -
            curr[idx];
          curr[idx] = val * damping;
        }
      }

      const tmp = prev;
      prev = curr;
      curr = tmp;

      // Deep pond water background
      const grad = ctx.createRadialGradient(
        canvas.width * 0.5,
        canvas.height * 0.5,
        10,
        canvas.width * 0.5,
        canvas.height * 0.5,
        canvas.width * 0.75
      );
      grad.addColorStop(0, "#0a2233");
      grad.addColorStop(1, "#060f18");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update fish movement + react to pointer
      if (pointerRef.current.active) {
        const dx = fish.x - pointerRef.current.x;
        const dy = fish.y - pointerRef.current.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 90 && dist > 1) {
          const away = Math.atan2(dy, dx);
          fish.angle += (away - fish.angle) * 0.05;
          fish.speed = Math.min(1.3, fish.speed + 0.04);
        }
      }

      fish.speed = Math.max(0.42, fish.speed * 0.985);
      fish.angle += Math.sin(now * 0.0012) * 0.012;
      fish.x += Math.cos(fish.angle) * fish.speed;
      fish.y += Math.sin(fish.angle) * fish.speed;

      const wrapPad = 45;
      if (fish.x > canvas.width + wrapPad) fish.x = -wrapPad;
      if (fish.x < -wrapPad) fish.x = canvas.width + wrapPad;
      if (fish.y > canvas.height + wrapPad) fish.y = -wrapPad;
      if (fish.y < -wrapPad) fish.y = canvas.height + wrapPad;

      if (Math.random() < 0.22) {
        dropWave(
          fish.x - Math.cos(fish.angle) * 20,
          fish.y - Math.sin(fish.angle) * 20,
          10
        );
      }

      // Draw koi beneath the water surface highlights
      drawSwimmingKoi(now);

      // Render refracting water wave crests & troughs on top
      const data = imgData.data;
      for (let y = 1; y < rows - 1; y++) {
        const rowOffset = y * cols;
        for (let x = 1; x < cols - 1; x++) {
          const idx = rowOffset + x;
          const slopeX = curr[idx - 1] - curr[idx + 1];
          const slopeY = curr[idx - cols] - curr[idx + cols];
          const light = slopeX * 0.65 + slopeY * 0.85;
          const p = idx * 4;
          if (light > 0.8) {
            const crest = Math.min(1, light / 36);
            data[p] = 140;
            data[p + 1] = 225;
            data[p + 2] = 255;
            data[p + 3] = Math.min(190, Math.floor(crest * 210));
          } else if (light < -0.8) {
            const trough = Math.min(1, -light / 42);
            data[p] = 2;
            data[p + 1] = 8;
            data[p + 2] = 16;
            data[p + 3] = Math.min(120, Math.floor(trough * 130));
          } else {
            data[p + 3] = 0;
          }
        }
      }

      offCtx.putImageData(imgData, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(offscreen, 0, 0, canvas.width, canvas.height);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="rounded-xl border border-white/10 bg-[#0e1219] p-6">
      <h3 className="text-lg font-bold text-[#eaf0f6]">
        2. Interactive Water &amp; Koi
      </h3>
      <p className="mt-1 text-sm text-[#8a96a3]">
        Move your cursor or finger across the pond to guide the koi, and tap
        anywhere to send water ripples through it.
      </p>

      <canvas
        ref={canvasRef}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          pointerRef.current = { x, y, active: true };
          dropQueueRef.current.push({ x, y, strength: 28 });
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          dropQueueRef.current.push({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            strength: 75,
          });
        }}
        className="mt-4 h-44 w-full cursor-crosshair touch-none rounded-xl border border-white/10 bg-[#060f18]"
      />
    </div>
  );
}
