"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useBlink(enabled: boolean) {
  const [isBlinking, setIsBlinking] = useState(false);
  const timerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const doubleTimerRef = useRef<number | null>(null);

  const triggerBlink = useCallback(() => {
    setIsBlinking(true);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setIsBlinking(false);
    }, 130);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let cancelled = false;

    const scheduleNext = () => {
      if (cancelled) return;
      const delay = 2800 + Math.random() * 3400;
      timerRef.current = window.setTimeout(() => {
        if (!document.hidden) {
          triggerBlink();
          if (Math.random() < 0.25) {
            doubleTimerRef.current = window.setTimeout(triggerBlink, 300);
          }
        }
        scheduleNext();
      }, delay);
    };

    timerRef.current = window.setTimeout(() => {
      if (!document.hidden) triggerBlink();
      scheduleNext();
    }, 1200);

    return () => {
      cancelled = true;
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      if (doubleTimerRef.current) window.clearTimeout(doubleTimerRef.current);
    };
  }, [enabled, triggerBlink]);

  return { isBlinking, triggerBlink };
}
