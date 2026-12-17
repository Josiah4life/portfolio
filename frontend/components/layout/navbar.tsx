"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useBlink } from "@/frontend/hooks/use-blink";
import { CONTACT_INFO, NAV_LINKS } from "@/shared/constants/portfolio";

type NavbarProps = {
  introDone: boolean;
};

const BRAND_CHARS = CONTACT_INFO.name.split("");

export function Navbar({ introDone }: NavbarProps) {
  const [stuck, setStuck] = useState(false);
  const [docked, setDocked] = useState(false);
  const [progress, setProgress] = useState(0);
  const brandRef = useRef<HTMLDivElement | null>(null);
  const avatarRef = useRef<HTMLDivElement | null>(null);
  const { isBlinking } = useBlink(introDone && docked);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScroll = () => {
      const y = window.scrollY;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setStuck(y > 48);
      setDocked(y > 240);
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
      rafId = null;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const chars = brandRef.current?.querySelectorAll("[data-brand-char]");
    const avatar = avatarRef.current;
    if (!chars || !avatar) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      gsap.set(chars, { opacity: docked ? 0 : 1 });
      gsap.set(avatar, { opacity: docked ? 1 : 0, scale: 1 });
      return;
    }

    if (docked) {
      gsap.to(chars, {
        opacity: 0,
        x: (index) => (index - chars.length / 2) * 5,
        y: (index) => (index % 2 === 0 ? -12 : 12),
        rotation: (index) => (index % 2 === 0 ? -14 : 14),
        duration: 0.32,
        stagger: 0.014,
        ease: "power2.in",
        overwrite: "auto",
      });
      gsap.fromTo(
        avatar,
        { opacity: 0, scale: 0.72 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.36,
          delay: 0.08,
          ease: "back.out(1.6)",
          overwrite: "auto",
        }
      );
    } else {
      gsap.to(avatar, {
        opacity: 0,
        scale: 0.8,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(chars, {
        opacity: 1,
        x: 0,
        y: 0,
        rotation: 0,
        duration: 0.32,
        stagger: 0.012,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  }, [docked]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
        introDone
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      } ${
        stuck
          ? "bg-[#080a0f]/80 backdrop-blur-md border-b border-white/10"
          : "bg-gradient-to-b from-[#080a0f] to-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          aria-label="Josiah Olaoye, home"
          className="relative flex h-9 items-center font-extrabold tracking-tight text-[#eaf0f6] no-underline"
        >
          <div
            ref={brandRef}
            className="flex items-center whitespace-pre text-base sm:text-lg"
            aria-hidden="true"
          >
            {BRAND_CHARS.map((char, index) => (
              <span
                key={`${char}-${index}`}
                data-brand-char
                className="inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
          </div>

          <div
            ref={avatarRef}
            aria-hidden="true"
            className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-2.5 opacity-0"
          >
            <span
              id="nav-portrait-slot"
              className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#4cc9ff]/40 bg-[#0e1219] p-1 shadow-[0_0_16px_rgba(76,201,255,0.2)]"
            >
              <span className="relative h-full w-full translate-x-[5.3%]">
                <Image
                  src="/portrait/portrait-eyes-open.webp"
                  alt="Josiah portrait"
                  fill
                  sizes="32px"
                  className="object-contain object-center"
                />
                <Image
                  src="/portrait/portrait-eyes-closed.webp"
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="32px"
                  className={`object-contain object-center transition-opacity duration-75 ${
                    isBlinking ? "opacity-100" : "opacity-0"
                  }`}
                />
              </span>
            </span>
            <span className="hidden text-xs font-mono text-[#8a96a3] sm:inline">
              Josiah
            </span>
          </div>
        </a>

        <nav className="flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden text-sm text-[#8a96a3] transition-colors duration-200 hover:text-[#eaf0f6] md:inline-block"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-[#eaf0f6] px-4 py-2 text-sm font-semibold text-[#080a0f] transition-all duration-200 hover:bg-[#4cc9ff] active:scale-[0.97]"
          >
            Hire me
          </a>
        </nav>
      </div>

      <div
        className={`h-[2px] w-full origin-left bg-[#4cc9ff] shadow-[0_0_10px_#4cc9ff] transition-opacity duration-300 ${
          stuck ? "opacity-65" : "opacity-0"
        }`}
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
