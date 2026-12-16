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
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#eaf0f6] sm:text-4xl">
            Got a project in mind?
          </h2>
          <p className="mx-auto mt-3 max-w-md px-6 text-base leading-relaxed text-[#8a96a3] sm:px-0">
            Available for freelance builds, product work, and full-time roles.
            Send a message and tell me what you need.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-semibold text-[#06140b] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.97]"
            >
              <Image
                src="/icons/whatsapp.svg"
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px]"
              />
              Message on WhatsApp
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#0e1219] px-5 py-2.5 text-sm font-medium text-[#eaf0f6] transition-colors hover:border-[#4cc9ff] hover:text-[#4cc9ff] active:scale-[0.97]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#5ce1a6]" aria-hidden="true" />
                  Email copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  {CONTACT_INFO.email}
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-7 font-mono text-xs text-[#8a96a3] sm:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[#eaf0f6]">{CONTACT_INFO.name}</span>
            <span>
              {lagosTime ? `${lagosTime} in Lagos` : CONTACT_INFO.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={CONTACT_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#4cc9ff] transition-colors hover:underline"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              View CV
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            {/* <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#eaf0f6]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a> */}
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
      </footer>
    </>
  );
}
