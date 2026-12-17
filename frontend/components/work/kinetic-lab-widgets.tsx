"use client";

import { useEffect, useRef, useState } from "react";
import { Code2, Compass, Layers, Sparkles, Terminal } from "lucide-react";

export function ElasticStringCard() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const stateRef = useRef({
    dragging: false,
    cy: 60,
    vy: 0,
    cx: 160,
  });

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      const s = stateRef.current;

      if (!s.dragging) {
        const force = (60 - s.cy) * 0.18;
        s.vy = (s.vy + force) * 0.86;
        s.cy += s.vy;
        s.cx += (160 - s.cx) * 0.12;
      }

      if (pathRef.current) {
        pathRef.current.setAttribute(
          "d",
          `M 12 60 Q ${s.cx.toFixed(1)} ${s.cy.toFixed(1)} 308 60`
        );
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const updateFromPointer = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 320;
    const y = ((clientY - rect.top) / rect.height) * 120;
    stateRef.current.cx = Math.min(Math.max(x, 40), 280);
    stateRef.current.cy = Math.min(Math.max(y, 12), 108);
    stateRef.current.vy = 0;
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#0e1219] p-6">
      <h3 className="text-lg font-bold text-[#eaf0f6]">
        5. Elastic String Pluck
      </h3>
      <p className="mt-1 text-sm text-[#8a96a3]">
        Pull the string up or down and let go to feel the spring tension snap
        back.
      </p>

      <div className="mt-4 flex h-32 items-center justify-center rounded-xl border border-white/10 bg-[#080a0f] px-3">
        <svg
          ref={svgRef}
          viewBox="0 0 320 120"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            stateRef.current.dragging = true;
            updateFromPointer(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!stateRef.current.dragging) return;
            updateFromPointer(e.clientX, e.clientY);
          }}
          onPointerUp={(e) => {
            stateRef.current.dragging = false;
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
              e.currentTarget.releasePointerCapture(e.pointerId);
            }
          }}
          onPointerCancel={() => {
            stateRef.current.dragging = false;
          }}
          className="h-full w-full cursor-grab touch-none select-none active:cursor-grabbing"
        >
          <circle cx="12" cy="60" r="3.5" fill="#4cc9ff" />
          <circle cx="308" cy="60" r="3.5" fill="#4cc9ff" />
          <path
            ref={pathRef}
            d="M 12 60 Q 160 60 308 60"
            fill="none"
            stroke="#5ce1a6"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

const DOCK_ITEMS = [
  { label: "Code", Icon: Code2, color: "#4cc9ff" },
  { label: "Layers", Icon: Layers, color: "#5ce1a6" },
  { label: "Motion", Icon: Sparkles, color: "#ffb454" },
  { label: "Shell", Icon: Terminal, color: "#ff5c77" },
  { label: "Explore", Icon: Compass, color: "#a78bfa" },
];

export function MagneticDockCard() {
  const [pointer, setPointer] = useState<{ x: number; width: number } | null>(
    null
  );
  const dockRef = useRef<HTMLDivElement | null>(null);

  const handleMove = (clientX: number) => {
    const rect = dockRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPointer({ x: clientX - rect.left, width: rect.width });
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#0e1219] p-6">
      <h3 className="text-lg font-bold text-[#eaf0f6]">6. Magnetic Dock</h3>
      <p className="mt-1 text-sm text-[#8a96a3]">
        Glide your cursor or finger across the icons to see distance-based
        scaling.
      </p>

      <div className="mt-4 flex h-32 items-center justify-center rounded-xl border border-white/10 bg-[#080a0f] px-4">
        <div
          ref={dockRef}
          onPointerMove={(e) => handleMove(e.clientX)}
          onPointerDown={(e) => handleMove(e.clientX)}
          onPointerLeave={() => setPointer(null)}
          className="flex touch-none items-end gap-3 rounded-2xl border border-white/10 bg-[#0e1219] px-4 py-2.5"
        >
          {DOCK_ITEMS.map(({ label, Icon, color }, index) => {
            let scale = 1;
            if (pointer !== null) {
              const step = pointer.width / DOCK_ITEMS.length;
              const itemCenter = step * (index + 0.5);
              const dist = Math.abs(pointer.x - itemCenter);
              scale = 1 + Math.max(0, 1 - dist / 95) * 0.48;
            }

            return (
              <div
                key={label}
                aria-label={label}
                style={{
                  transform: `scale(${scale.toFixed(3)}) translateY(${(-(scale - 1) * 14).toFixed(1)}px)`,
                  color,
                }}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080a0f] transition-transform duration-150 ease-out"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function HoloTiltCard() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 18,
      ry: (x - 0.5) * 18,
      gx: x * 100,
      gy: y * 100,
      active: true,
    });
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#0e1219] p-6">
      <h3 className="text-lg font-bold text-[#eaf0f6]">
        7. 3D Holographic Tilt
      </h3>
      <p className="mt-1 text-sm text-[#8a96a3]">
        Move your cursor or finger across the card to tilt it in 3D with a
        moving specular glare.
      </p>

      <div
        className="mt-4 flex h-32 items-center justify-center"
        style={{ perspective: "700px" }}
      >
        <div
          onPointerMove={handleMove}
          onPointerDown={handleMove}
          onPointerLeave={() =>
            setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })
          }
          style={{
            transform: `rotateX(${tilt.rx.toFixed(1)}deg) rotateY(${tilt.ry.toFixed(1)}deg)`,
            backgroundImage: tilt.active
              ? `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(76, 201, 255, 0.22), transparent 60%)`
              : undefined,
          }}
          className="flex h-24 w-full max-w-[260px] touch-none select-none items-center justify-between rounded-xl border border-white/15 bg-[#080a0f] px-5 transition-transform duration-150 ease-out"
        >
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#4cc9ff]">
              Design Eng
            </div>
            <div className="mt-0.5 text-sm font-bold text-[#eaf0f6]">
              Josiah
            </div>
          </div>
          <span className="h-7 w-7 rounded-lg border border-[#4cc9ff]/40 bg-[#4cc9ff]/10" />
        </div>
      </div>
    </div>
  );
}

const TARGET_TEXT = "Shipped with craft.";
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%";

function makeRandomEncoded() {
  return TARGET_TEXT.split("")
    .map((char) =>
      char === " " ? " " : CHARS[Math.floor(Math.random() * CHARS.length)]
    )
    .join("");
}

export function ScrambleTextCard() {
  const [encoded, setEncoded] = useState(true);
  const [display, setDisplay] = useState("X9#K4M2 P7@Q L8$R5.");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setDisplay(makeRandomEncoded());
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handleToggle = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);

    if (!encoded) {
      setEncoded(true);
      setDisplay(makeRandomEncoded());
      return;
    }

    let step = 0;
    setEncoded(false);

    timerRef.current = window.setInterval(() => {
      step += 0.5;
      setDisplay(
        TARGET_TEXT.split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < step) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (step >= TARGET_TEXT.length && timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }, 30);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div className="rounded-xl border border-white/10 bg-[#0e1219] p-6">
      <h3 className="text-lg font-bold text-[#eaf0f6]">
        8. Scramble Text Decoder
      </h3>
      <p className="mt-1 text-sm text-[#8a96a3]">
        Tap to decode the random string, or encode it back into a new one.
      </p>

      <div className="mt-4 flex h-32 flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-[#080a0f] px-4">
        <div className="font-mono text-base font-semibold tracking-tight text-[#5ce1a6]">
          {display}
        </div>
        <button
          type="button"
          onClick={handleToggle}
          className="cursor-pointer rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium text-[#eaf0f6] transition-colors hover:border-[#4cc9ff] hover:text-[#4cc9ff] active:scale-[0.97]"
        >
          {encoded ? "Decode text" : "Encode text"}
        </button>
      </div>
    </div>
  );
}
