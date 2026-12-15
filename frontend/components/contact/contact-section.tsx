"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { CONTACT_INFO } from "@/shared/constants/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [lagosTime, setLagosTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-NG", {
          timeZone: "Africa/Lagos",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setLagosTime(formatted);
      } catch {
        setLagosTime("");
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hi Josiah, I saw your portfolio and want to talk about a project."
  )}`;

  return (
    <>
      <section id="contact" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="relative rounded-xl border border-dashed border-white/15 bg-[#0e1219] p-6 sm:p-10">
          {/* Architectural corner ticks */}
          <span aria-hidden="true" className="pointer-events-none absolute -left-px -top-px h-3 w-3 rounded-tl-xl border-l-2 border-t-2 border-white/25" />
          <span aria-hidden="true" className="pointer-events-none absolute -right-px -top-px h-3 w-3 rounded-tr-xl border-r-2 border-t-2 border-white/25" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 rounded-bl-xl border-b-2 border-l-2 border-white/25" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 rounded-br-xl border-b-2 border-r-2 border-white/25" />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5ce1a6]">
                <span className="h-2 w-2 rounded-full bg-[#5ce1a6] animate-pulse" aria-hidden="true" />
                Open for work
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#eaf0f6] sm:text-4xl">
                Got a project in mind?
              </h2>
              <p className="mt-3 max-w-md text-base leading-relaxed text-[#8a96a3]">
                Available for freelance builds, product work, and full-time
                roles. Pick a channel and say hello.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-[#8a96a3]">
                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#eaf0f6]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#eaf0f6]"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Interactive action rows */}
            <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#080a0f]">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#25d366]/15">
                    <Image
                      src="/icons/whatsapp.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px]"
                    />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[#eaf0f6]">
                      Message on WhatsApp
                    </div>
                    <div className="font-mono text-xs text-[#8a96a3]">
                      Fastest way to reach me
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#8a96a3] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#25d366]"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.03]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0e1219] text-[#4cc9ff]">
                    {copied ? (
                      <Check className="h-4 w-4 text-[#5ce1a6]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-[#eaf0f6]">
                      {copied ? "Email copied to clipboard" : CONTACT_INFO.email}
                    </div>
                    <div className="font-mono text-xs text-[#8a96a3]">
                      {copied ? "Ready to paste" : "Click to copy email"}
                    </div>
                  </div>
                </div>
              </button>

              <a
                href={CONTACT_INFO.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0e1219] text-[#ffb454]">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[#eaf0f6]">
                      View CV
                    </div>
                    <div className="font-mono text-xs text-[#8a96a3]">
                      Full-Stack Developer PDF
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#8a96a3] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ffb454]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-7 font-mono text-xs text-[#8a96a3] sm:px-8">
          <span>{CONTACT_INFO.name}</span>
          <span>
            {lagosTime ? `${lagosTime} in Lagos` : CONTACT_INFO.location}
          </span>
        </div>
      </footer>
    </>
  );
}
