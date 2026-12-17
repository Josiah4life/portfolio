"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { HeroRippleBg } from "@/frontend/components/hero/hero-ripple-bg";
import { PortraitStage } from "@/frontend/components/hero/portrait-stage";
import { useBlink } from "@/frontend/hooks/use-blink";
import { CONTACT_INFO, SERVICE_NEEDS } from "@/shared/constants/portfolio";

type HeroSectionProps = {
  introDone: boolean;
  selectedNeeds: string[];
  onIntroDone: () => void;
  onToggleNeed: (id: string) => void;
};

const GREETING_PREFIX = "Hey, I’m ";
const GREETING_NAME = "Josiah.";
const GREETING_BODY =
  "I make websites, web apps and AI features for businesses, brands and anyone with an idea worth putting online.";

const CYCLING_NEEDS = SERVICE_NEEDS.filter((item) => item.phrase.length > 0);

function joinPhrases(items: string[]) {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export function HeroSection({
  introDone,
  selectedNeeds,
  onIntroDone,
  onToggleNeed,
}: HeroSectionProps) {
  const [typedPrefix, setTypedPrefix] = useState("");
  const [typedName, setTypedName] = useState("");
  const [typedBody, setTypedBody] = useState("");
  const [typingStage, setTypingStage] = useState<
    "idle" | "prefix" | "name" | "body" | "done"
  >("idle");
  const [squiggleDrawn, setSquiggleDrawn] = useState(false);
  const [chipsVisible, setChipsVisible] = useState(false);
  const [rotIndex, setRotIndex] = useState(0);
  const [rotFading, setRotFading] = useState(false);
  const [lastHint, setLastHint] = useState("");
  const [isSmiling, setIsSmiling] = useState(false);

  const smileTimerRef = useRef<number | null>(null);
  const typingStartedRef = useRef(false);
  const { isBlinking, triggerBlink } = useBlink(introDone);

  const markIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem("josiah_intro_seen", "1");
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
    onIntroDone();
  }, [onIntroDone]);

  const handlePortraitTap = useCallback(() => {
    if (!introDone || isSmiling) return;
    setIsSmiling(true);
    if (smileTimerRef.current) window.clearTimeout(smileTimerRef.current);
    smileTimerRef.current = window.setTimeout(() => {
      setIsSmiling(false);
    }, 1600);
  }, [introDone, isSmiling]);

  useEffect(() => {
    return () => {
      if (smileTimerRef.current) window.clearTimeout(smileTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!introDone || typingStartedRef.current) return;
    typingStartedRef.current = true;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let seenBefore = false;
    try {
      seenBefore = window.sessionStorage.getItem("josiah_intro_seen") === "1";
    } catch {
      seenBefore = false;
    }

    let cancelled = false;
    const sleep = (ms: number) =>
      new Promise<void>((resolve) => window.setTimeout(resolve, ms));

    const runTyping = async () => {
      if (prefersReduced || seenBefore) {
        await sleep(0);
        if (cancelled) return;
        setTypedPrefix(GREETING_PREFIX);
        setTypedName(GREETING_NAME);
        setTypedBody(GREETING_BODY);
        setSquiggleDrawn(true);
        setTypingStage("done");
        setChipsVisible(true);
        return;
      }

      setTypingStage("prefix");
      for (let i = 1; i <= GREETING_PREFIX.length; i++) {
        if (cancelled) return;
        setTypedPrefix(GREETING_PREFIX.slice(0, i));
        await sleep(36);
      }

      setTypingStage("name");
      for (let i = 1; i <= GREETING_NAME.length; i++) {
        if (cancelled) return;
        setTypedName(GREETING_NAME.slice(0, i));
        await sleep(56);
      }

      setSquiggleDrawn(true);
      await sleep(220);

      setTypingStage("body");
      for (let i = 1; i <= GREETING_BODY.length; i++) {
        if (cancelled) return;
        setTypedBody(GREETING_BODY.slice(0, i));
        await sleep(18);
      }

      if (cancelled) return;
      setTypingStage("done");
      setChipsVisible(true);
    };

    runTyping();

    return () => {
      cancelled = true;
    };
  }, [introDone]);

  useEffect(() => {
    if (!chipsVisible || selectedNeeds.length > 0) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setRotFading(true);
      window.setTimeout(() => {
        setRotIndex((prev) => (prev + 1) % CYCLING_NEEDS.length);
        setRotFading(false);
      }, 220);
    }, 2300);

    return () => window.clearInterval(interval);
  }, [chipsVisible, selectedNeeds.length]);

  const handleChipClick = (id: string, hint: string) => {
    const willSelect = !selectedNeeds.includes(id);
    onToggleNeed(id);
    triggerBlink();
    setLastHint(willSelect ? hint : "");
  };

  const { replyText, whatsappHref, mailHref } = useMemo(() => {
    const active = SERVICE_NEEDS.filter((item) =>
      selectedNeeds.includes(item.id)
    );
    const phrases = active
      .filter((item) => item.phrase.length > 0)
      .map((item) => item.phrase);
    const hasOther = active.some((item) => item.phrase.length === 0);
    const what = phrases.length
      ? joinPhrases(hasOther ? [...phrases, "something else"] : phrases)
      : "";

    const msg = what
      ? `Hi Josiah, I saw your portfolio. I need ${what}. Here’s a bit about it: `
      : "Hi Josiah, I saw your portfolio and I have a project in mind: ";

    return {
      replyText: what
        ? `Sounds good: ${what}. Tell me a bit about it on WhatsApp.`
        : "Sounds interesting. Tell me about it on WhatsApp.",
      whatsappHref: `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
        msg
      )}`,
      mailHref: `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
        `Project: ${active.map((a) => a.label).join(", ")}`
      )}&body=${encodeURIComponent(msg)}`,
    };
  }, [selectedNeeds]);

  const highlightedNeedId =
    chipsVisible && selectedNeeds.length === 0
      ? CYCLING_NEEDS[rotIndex]?.id
      : null;

  return (
    <div className="relative overflow-hidden">
      <HeroRippleBg active={introDone} />

      <section
        id="top"
        className="relative z-10 mx-auto grid min-h-[100svh] w-full max-w-6xl grid-cols-1 items-center gap-8 px-5 pb-14 pt-20 sm:px-8 min-[43.75rem]:grid-cols-[0.82fr_1.18fr] min-[43.75rem]:content-center min-[43.75rem]:gap-x-8 min-[43.75rem]:gap-y-6 min-[43.75rem]:pt-28 lg:grid-cols-[0.9fr_1.1fr] lg:content-center lg:gap-x-14 lg:gap-y-6 lg:pt-28"
      >
      <div className="sr-only">
        <h1>Hey, I’m Josiah.</h1>
        <p>
          I make websites, web apps and AI features for businesses, brands and
          anyone with an idea worth putting online.
        </p>
      </div>
      <div className="flex justify-center min-[43.75rem]:col-start-1 min-[43.75rem]:row-start-1">
        <PortraitStage
          introDone={introDone}
          isBlinking={isBlinking}
          isSmiling={isSmiling}
          onIntroComplete={markIntroComplete}
          onPortraitTap={handlePortraitTap}
        />
      </div>

      <div
        className={`mx-auto w-full max-w-[34rem] transition-opacity duration-500 min-[43.75rem]:contents lg:block lg:mx-0 lg:max-w-[34rem] ${
          introDone
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="min-[43.75rem]:col-start-2 min-[43.75rem]:row-start-1">
          <div className="mb-4 flex flex-wrap items-center justify-center gap-3 text-sm text-[#8a96a3] min-[43.75rem]:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#4cc9ff]" aria-hidden="true" />
              {CONTACT_INFO.location}
            </span>
            <span className="rounded-full border border-[#4cc9ff] px-3 py-0.5 text-xs text-[#4cc9ff]">
              Available for hire
            </span>
          </div>

          <div className="relative rounded-2xl border border-white/10 bg-[#0e1219] p-6">
            <span
              aria-hidden="true"
              className="absolute -top-[9px] left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-white/10 bg-[#0e1219] min-[43.75rem]:-left-[9px] min-[43.75rem]:top-14 min-[43.75rem]:translate-x-0 min-[43.75rem]:-rotate-45 min-[43.75rem]:border-b min-[43.75rem]:border-t-0"
            />

          <div className="mb-3.5 flex items-center gap-3">
            <Image
              src="/portrait/josiah-avatar.webp"
              alt="Josiah avatar"
              width={54}
              height={54}
              className="h-[54px] w-[54px] rounded-full border border-white/10 bg-gradient-to-br from-[#16314a] to-[#0b1c2c] object-cover"
            />
            <div className="flex flex-col leading-tight">
              <strong className="text-base font-semibold text-[#eaf0f6]">
                {CONTACT_INFO.name}
              </strong>
              <span className="text-sm text-[#8a96a3]">
                {CONTACT_INFO.role}
              </span>
            </div>
          </div>

          <h1 className="mb-2.5 min-h-[1.15em] text-[clamp(1.9rem,5vw,3.1rem)] font-extrabold leading-[1.06] tracking-tight text-[#eaf0f6]">
            <span className={typingStage === "prefix" ? "typing-cursor" : ""}>
              {typedPrefix}
            </span>
            <span className="relative inline-block">
              <span className={typingStage === "name" ? "typing-cursor" : ""}>
                {typedName}
              </span>
              <svg
                viewBox="0 0 120 12"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full overflow-visible"
              >
                <path
                  d="M2,7 Q30,2 60,7 T118,6"
                  pathLength={100}
                  fill="none"
                  stroke="#ffb454"
                  strokeWidth={3}
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: 100,
                    strokeDashoffset: squiggleDrawn ? 0 : 100,
                    transition: "stroke-dashoffset 850ms ease-out",
                  }}
                />
              </svg>
            </span>
          </h1>

          <p
            className={`min-h-[3.1em] text-[1.05rem] text-[#8a96a3] ${
              typingStage === "body" ? "typing-cursor" : ""
            }`}
          >
            {typedBody}
          </p>
          </div>
        </div>

        <div className="mt-5 min-[43.75rem]:col-span-2 min-[43.75rem]:row-start-2 min-[43.75rem]:mt-0 lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:mt-5">
          <div
            className={`transition-opacity duration-300 ${
              chipsVisible ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
          >
          <p className="mb-3 text-lg text-[#eaf0f6]">
            {selectedNeeds.length > 0 ? (
              "Pick as many as you like."
            ) : (
              <>
                Need{" "}
                <span
                  className={`inline-block font-semibold text-[#4cc9ff] transition-all duration-200 ${
                    rotFading
                      ? "-translate-y-1.5 opacity-0"
                      : "translate-y-0 opacity-100"
                  }`}
                >
                  {CYCLING_NEEDS[rotIndex]?.phrase}
                </span>
                ?
              </>
            )}
          </p>

          <div className="flex max-w-[34rem] flex-wrap gap-2.5 min-[43.75rem]:max-w-none lg:max-w-[34rem]">
            {SERVICE_NEEDS.map((item, idx) => {
              const isSelected = selectedNeeds.includes(item.id);
              const isGlow = highlightedNeedId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleChipClick(item.id, item.hint)}
                  style={{ animationDelay: `${idx * 70}ms` }}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-[0.97] ${
                    chipsVisible ? "chip-enter" : ""
                  } ${
                    isSelected
                      ? "border-[#4cc9ff] bg-[#4cc9ff] text-[#080a0f]"
                      : isGlow
                        ? "border-[#4cc9ff] text-[#4cc9ff] shadow-[0_0_0_3px_rgba(76,201,255,0.12)]"
                        : "border-white/10 text-[#eaf0f6] hover:-translate-y-0.5 hover:border-[#4cc9ff] hover:text-[#4cc9ff]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

          {selectedNeeds.length > 0 && (
            <div className="chip-enter mt-5 max-w-[34rem]">
              <p className="mb-2 text-base text-[#eaf0f6]">{replyText}</p>
              {lastHint && (
                <p className="mb-3.5 text-sm text-[#8a96a3]">{lastHint}</p>
              )}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#25d366] px-6 py-3 text-sm font-semibold text-[#06140b] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.97]"
                >
                  <Image
                    src="/icons/whatsapp.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px]"
                  />
                  Message me on WhatsApp
                </a>
                <a
                  href={mailHref}
                  className="text-sm text-[#8a96a3] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#eaf0f6]"
                >
                  or send an email
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {!introDone && (
        <button
          type="button"
          onClick={markIntroComplete}
          className="fixed bottom-6 left-1/2 z-30 -translate-x-1/2 cursor-pointer rounded-full border border-white/15 bg-[#0e1219]/80 px-4 py-2 text-xs text-[#8a96a3] backdrop-blur-sm transition-colors hover:border-[#8a96a3] hover:text-[#eaf0f6] active:scale-[0.97]"
        >
          Skip intro, I won’t be offended
        </button>
      )}
      </section>
    </div>
  );
}
