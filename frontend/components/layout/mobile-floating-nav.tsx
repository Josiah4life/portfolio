"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { useBlink } from "@/frontend/hooks/use-blink";
import { CONTACT_INFO, NAV_LINKS } from "@/shared/constants/portfolio";

const EDGE_MARGIN = 12;
const ORB_SIZE = 44;
const VERTICAL_PADDING = 78;

export function MobileFloatingNav() {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<"left" | "right">("right");
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{
    pointerX: number;
    pointerY: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);

  const { isBlinking } = useBlink(!open);

  useEffect(() => {
    const initPosition = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setPos((prev) => {
        if (!prev) {
          return {
            x: w - ORB_SIZE - EDGE_MARGIN,
            y: Math.round(h * 0.56),
          };
        }
        return {
          x: side === "right" ? w - ORB_SIZE - EDGE_MARGIN : EDGE_MARGIN,
          y: Math.min(Math.max(prev.y, VERTICAL_PADDING), h - VERTICAL_PADDING),
        };
      });
    };

    initPosition();
    window.addEventListener("resize", initPosition);
    return () => window.removeEventListener("resize", initPosition);
  }, [side]);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("pointerdown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("pointerdown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  if (!pos) return null;

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    dragStartRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      startX: pos.x,
      startY: pos.y,
      moved: false,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const start = dragStartRef.current;
    if (!start) return;

    const dx = event.clientX - start.pointerX;
    const dy = event.clientY - start.pointerY;

    if (!start.moved && Math.hypot(dx, dy) > 6) {
      start.moved = true;
      if (open) setOpen(false);
    }

    if (!start.moved) return;

    const maxX = window.innerWidth - ORB_SIZE - EDGE_MARGIN;
    const maxY = window.innerHeight - VERTICAL_PADDING;

    setPos({
      x: Math.min(Math.max(start.startX + dx, EDGE_MARGIN), maxX),
      y: Math.min(Math.max(start.startY + dy, VERTICAL_PADDING), maxY),
    });
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    setDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (!start) return;

    if (!start.moved) {
      setOpen((prev) => !prev);
      return;
    }

    const w = window.innerWidth;
    const center = pos.x + ORB_SIZE / 2;
    const nextSide = center < w / 2 ? "left" : "right";
    setSide(nextSide);
    setPos((prev) =>
      prev
        ? {
            x: nextSide === "left" ? EDGE_MARGIN : w - ORB_SIZE - EDGE_MARGIN,
            y: prev.y,
          }
        : prev
    );
  };

  return (
    <div
      ref={containerRef}
      style={{ left: pos.x, top: pos.y }}
      className={`fixed z-50 md:hidden ${
        dragging ? "" : "transition-[left,top] duration-300 ease-out"
      }`}
    >
      <div className="relative flex items-center">
        {/* Floating inward menu */}
        {open && (
          <nav
            aria-label="Quick navigation"
            className={`absolute top-1/2 -translate-y-1/2 flex flex-col gap-1 rounded-xl border border-white/15 bg-[#0e1219]/95 p-1.5 shadow-2xl backdrop-blur-md ${
              side === "right" ? "right-14" : "left-14"
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium text-[#eaf0f6] transition-colors hover:bg-white/10 hover:text-[#4cc9ff]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={CONTACT_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-between gap-2 whitespace-nowrap rounded-lg border-t border-white/10 px-3.5 py-2 font-mono text-xs text-[#4cc9ff] transition-colors hover:bg-white/10"
            >
              <span>CV</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        )}

        {/* Draggable blinking-eye orb */}
        <button
          type="button"
          aria-label={open ? "Close quick navigation" : "Open quick navigation"}
          aria-expanded={open}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`flex h-11 w-11 touch-none select-none items-center justify-center rounded-full border bg-[#0e1219]/90 shadow-lg backdrop-blur-md transition-transform active:scale-95 ${
            open
              ? "border-[#4cc9ff]/70 text-[#4cc9ff] shadow-[0_0_20px_rgba(76,201,255,0.2)]"
              : "border-white/20 text-[#eaf0f6]"
          }`}
        >
          {open ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2.5 12C4.8 7.8 8.2 6 12 6C15.8 6 19.2 7.8 21.5 12C19.2 16.2 15.8 18 12 18C8.2 18 4.8 16.2 2.5 12Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="12"
                cy="12"
                r="2.6"
                fill="#4cc9ff"
                className="origin-center transition-transform duration-100"
                style={{
                  transform: isBlinking ? "scaleY(0.12)" : "scaleY(1)",
                }}
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
