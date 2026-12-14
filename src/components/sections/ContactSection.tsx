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
      className="relative z-10 overflow-hidden bg-[#050507]/95 px-4 py-28 sm:px-6 sm:py-36 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-center justify-between border-b border-white/[0.07] pb-4 font-mono text-xs text-[#8E8E98]">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FF2A2A]" />
            <span>04 · Signal Transmission</span>
          </span>
          <span>Direct Channels</span>
        </div>

        <h2
          id="contact-heading"
          className="rgb-hover max-w-5xl font-display text-4xl uppercase leading-[0.94] tracking-[-0.04em] text-[#F5F5F7] sm:text-6xl lg:text-7xl"
        >
          LET&apos;S BUILD SOMETHING INTERESTING.
        </h2>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A0A0AB]">
          {portfolio.contact.note}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3 font-mono text-xs">
          <a
            href={`mailto:${portfolio.identity.email}`}
            className="rgb-hover pressable inline-flex items-center gap-2 border border-white/25 bg-[#F5F5F7] px-4 py-2.5 font-medium text-[#050507] hover:bg-white"
          >
            <Mail className="h-4 w-4" strokeWidth={1.5} />
            <span>{portfolio.identity.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="pressable inline-flex items-center gap-1.5 border border-white/[0.12] bg-[#0B0B0E] px-3.5 py-2.5 text-[#F5F5F7] hover:border-cyan-400/60"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#22FF66]" strokeWidth={1.5} />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#8E8E98]" strokeWidth={1.5} />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href={portfolio.identity.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable inline-flex items-center gap-1.5 border border-white/[0.12] bg-[#0B0B0E] px-3.5 py-2.5 text-[#F5F5F7] hover:border-cyan-400/60"
          >
            <GitHubIcon className="h-4 w-4 text-[#8E8E98]" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#686872]" strokeWidth={1.5} />
          </a>

          <a
            href={portfolio.identity.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable inline-flex items-center gap-1.5 border border-white/[0.12] bg-[#0B0B0E] px-3.5 py-2.5 text-[#F5F5F7] hover:border-cyan-400/60"
          >
            <LinkedInIcon className="h-4 w-4 text-[#8E8E98]" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#686872]" strokeWidth={1.5} />
          </a>

          {hasResumeFile ? (
            <a
              href={portfolio.identity.resumePath}
              download
              className="pressable inline-flex items-center gap-1.5 border border-white/[0.12] bg-[#0B0B0E] px-3.5 py-2.5 text-[#F5F5F7] hover:border-[#22FF66]/60"
            >
              <Download className="h-4 w-4 text-[#22FF66]" strokeWidth={1.5} />
              <span>Resume</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center gap-1.5 border border-white/[0.07] bg-[#0B0B0E] px-3.5 py-2.5 text-[#686872]"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} />
              <span>Resume (Pending)</span>
            </button>
          )}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-6 font-mono text-xs text-[#686872]">
          <span>Atharv Gupta · End of Broadcast</span>
          <button
            type="button"
            onClick={replayIntro}
            className="rgb-hover text-[#8E8E98] hover:text-[#F5F5F7]"
          >
            Replay Boot Signal
          </button>
        </div>
      </div>
    </section>
  );
}
