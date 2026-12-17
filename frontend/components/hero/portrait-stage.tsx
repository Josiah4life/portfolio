"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type PortraitStageProps = {
  introDone: boolean;
  isBlinking: boolean;
  isSmiling: boolean;
  onIntroComplete: () => void;
  onPortraitTap: () => void;
};

export function PortraitStage({
  introDone,
  isBlinking,
  isSmiling,
  onIntroComplete,
  onPortraitTap,
}: PortraitStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [readyToPlayVideo, setReadyToPlayVideo] = useState(false);
  const [useSafariWipe, setUseSafariWipe] = useState(false);
  const [wipeProgress, setWipeProgress] = useState(-12);
  const [wiping, setWiping] = useState(false);
  const [isPopping, setIsPopping] = useState(false);
  const popTimerRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    completedRef.current = introDone;
  }, [introDone]);

  useEffect(() => {
    if (introDone) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let seen = false;
    try {
      seen = window.sessionStorage.getItem("josiah_intro_seen") === "1";
    } catch {
      seen = false;
    }

    if (seen || prefersReduced) {
      onIntroComplete();
      return;
    }

    const ua = navigator.userAgent;
    const isWebkit =
      /iP(hone|ad|od)/.test(ua) ||
      /^((?!chrome|chromium|android).)*safari/i.test(ua);

    const startWipeFallback = () => {
      if (completedRef.current) return;
      setUseSafariWipe(true);
      setWiping(true);
      const start = performance.now() + 300;
      let raf = 0;

      const step = (now: number) => {
        if (completedRef.current) return;
        const p = Math.min(1, Math.max(0, (now - start) / 2400));
        const eased =
          p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        setWipeProgress(Number((eased * 112 - 12).toFixed(1)));
        if (p < 1) {
          raf = window.requestAnimationFrame(step);
        } else {
          setWiping(false);
          onIntroComplete();
        }
      };

      raf = window.requestAnimationFrame(step);
      return () => window.cancelAnimationFrame(raf);
    };

    if (isWebkit) {
      const raf = window.requestAnimationFrame(() => {
        setUseSafariWipe(true);
      });
      const timer = window.setTimeout(() => {
        onIntroComplete();
      }, 4200);
      return () => {
        window.cancelAnimationFrame(raf);
        window.clearTimeout(timer);
      };
    }

    const frame = window.requestAnimationFrame(() => {
      setReadyToPlayVideo(true);
    });

    const stallTimer = window.setTimeout(() => {
      const video = videoRef.current;
      if (!completedRef.current && (!video || video.currentTime < 0.1)) {
        startWipeFallback();
      }
    }, 3000);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(stallTimer);
    };
  }, [introDone, onIntroComplete]);

  useEffect(() => {
    if (!readyToPlayVideo || introDone || useSafariWipe) return;
    const video = videoRef.current;
    if (!video) return;

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => setUseSafariWipe(true));
    }
  }, [readyToPlayVideo, introDone, useSafariWipe]);

  const wipeMask =
    wiping && !introDone
      ? `linear-gradient(#000 ${wipeProgress}%, transparent ${wipeProgress + 12}%)`
      : undefined;

  const handleTap = () => {
    if (!introDone || isSmiling) return;
    setIsPopping(true);
    if (popTimerRef.current) window.clearTimeout(popTimerRef.current);
    popTimerRef.current = window.setTimeout(() => {
      setIsPopping(false);
    }, 180);
    onPortraitTap();
  };

  useEffect(() => {
    return () => {
      if (popTimerRef.current) window.clearTimeout(popTimerRef.current);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={handleTap}
      aria-label="Josiah portrait — tap to smile"
      className={`group relative mx-auto block aspect-[464/622] w-full max-w-[11.5rem] cursor-pointer select-none border-0 bg-transparent p-0 text-left transition-transform duration-200 ease-out active:scale-[0.98] min-[43.75rem]:max-w-[15rem] lg:max-w-[22.5rem] ${
        isPopping ? "scale-[1.02]" : "scale-100"
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6%] bg-[radial-gradient(circle,rgba(76,201,255,0.16),transparent_65%)]"
      />

      <div className="pointer-events-none absolute inset-0 translate-x-[5.3%]">
        {!introDone && useSafariWipe && (
          <Image
            src="/portrait/portrait-intro-safari.webp"
            alt=""
            fill
            unoptimized
            priority
            className="z-10 object-contain"
          />
        )}
        {!introDone && readyToPlayVideo && !useSafariWipe && (
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            src="/portrait/portrait-intro.webm"
            onEnded={onIntroComplete}
            onError={() => setUseSafariWipe(true)}
            className="absolute inset-0 z-10 h-full w-full object-contain"
          />
        )}

        <Image
          src="/portrait/portrait-eyes-open.webp"
          alt="Illustrated portrait of Josiah Olaoye"
          fill
          sizes="(max-width: 699px) 184px, (max-width: 1023px) 240px, 360px"
          priority
          draggable={false}
          style={
            wipeMask
              ? { WebkitMaskImage: wipeMask, maskImage: wipeMask }
              : undefined
          }
          className={`z-10 object-contain transition-opacity duration-150 ${
            introDone || wiping ? "opacity-100" : "opacity-0"
          } ${isSmiling ? "opacity-0" : ""}`}
        />

        <Image
          src="/portrait/portrait-eyes-closed.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 699px) 184px, (max-width: 1023px) 240px, 360px"
          draggable={false}
          className={`z-20 object-contain ${
            introDone && isBlinking && !isSmiling ? "opacity-100" : "opacity-0"
          }`}
        />

        <Image
          src="/portrait/portrait-smiling-v5.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 699px) 184px, (max-width: 1023px) 240px, 360px"
          draggable={false}
          className={`z-20 object-contain transition-opacity ease-out ${
            introDone && isSmiling
              ? "opacity-100 duration-200"
              : "opacity-0 duration-300"
          }`}
        />
      </div>

      {introDone && (
        <span className="pointer-events-none absolute bottom-2 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#0e1219]/90 px-3 py-1 font-mono text-[11px] text-[#8a96a3] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
          Tap to smile
        </span>
      )}
    </button>
  );
}
