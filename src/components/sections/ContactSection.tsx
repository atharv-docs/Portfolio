"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { useTerminalUI } from "@/components/terminal/TerminalProvider";
import { copyToClipboard } from "@/lib/utils";

export function ContactSection({ hasResumeFile = false }: { hasResumeFile?: boolean }) {
  const [copied, setCopied] = useState(false);
  const { replayIntro } = useTerminalUI();

  const handleCopy = async () => {
    const ok = await copyToClipboard(portfolio.identity.email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 bg-[#070709] px-4 pt-12 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-16 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="contact-heading"
          className="max-w-5xl font-display text-[clamp(1.75rem,10.75vw,3.75rem)] uppercase leading-[0.98] tracking-[-0.04em] text-balance text-[#F5F5F7] lg:text-7xl"
        >
          LET&apos;S BUILD SOMETHING INTERESTING.
        </h2>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A0A0AB]">
          {portfolio.contact.note}
        </p>

        <div className="mt-7 grid grid-cols-2 gap-2 font-mono text-xs sm:mt-10 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
          <div className="col-span-full flex min-w-0 gap-2 sm:contents">
            <a
              href={`mailto:${portfolio.identity.email}`}
              className="pressable inline-flex min-h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-[#F5F5F7] px-2 py-2.5 font-medium text-[#070709] hover:bg-white sm:flex-none sm:px-5"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} />
              <span className="wrap-anywhere">{portfolio.identity.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? "Email copied" : "Copy email"}
              className="apple-glass pressable inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/[0.15] text-[#F5F5F7] hover:border-white/25 sm:px-4"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#22FF66]" strokeWidth={1.5} />
                  <span className="hidden sm:inline">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#8E8E98]" strokeWidth={1.5} />
                  <span className="hidden sm:inline">Copy Email</span>
                </>
              )}
            </button>
          </div>

          <a
            href={portfolio.identity.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="apple-glass pressable inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-white/[0.15] px-4 py-2.5 text-[#F5F5F7] hover:border-white/25"
          >
            <GitHubIcon className="h-4 w-4 text-[#8E8E98]" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" strokeWidth={1.5} />
          </a>

          <a
            href={portfolio.identity.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="apple-glass pressable inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-white/[0.15] px-4 py-2.5 text-[#F5F5F7] hover:border-white/25"
          >
            <LinkedInIcon className="h-4 w-4 text-[#8E8E98]" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" strokeWidth={1.5} />
          </a>

          {hasResumeFile && (
            <a
              href={portfolio.identity.resumePath}
              download
              className="apple-glass pressable col-span-full inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-white/[0.15] px-4 py-2.5 text-[#F5F5F7] hover:border-white/25"
            >
              <Download className="h-4 w-4 text-[#8E8E98]" strokeWidth={1.5} />
              <span>Resume</span>
            </a>
          )}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-3 font-mono text-xs text-[#A1A1AA] sm:mt-16 sm:pt-6">
          <span>Atharv Gupta</span>
          <button
            type="button"
            onClick={replayIntro}
            className="min-h-11 text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
          >
            Replay Intro
          </button>
        </div>
      </div>
    </section>
  );
}
