"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { copyToClipboard } from "@/lib/utils";

export function HeroIntroStrip({ hasResumeFile }: { hasResumeFile: boolean }) {
  const [copied, setCopied] = useState(false);
  const currentLab = portfolio.lab[0];

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(portfolio.identity.email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="border-t border-white/[0.08] bg-[#0F0F11]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
        <div className="min-w-0 space-y-3 lg:col-span-7">
          <p className="text-lg font-medium leading-snug text-[#ECECEF] sm:text-xl">
            {portfolio.identity.tagline}
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-[#8E8E98] sm:text-base">
            {portfolio.identity.intro}
          </p>
        </div>

        <div className="min-w-0 flex flex-col gap-3.5 lg:col-span-5 lg:items-end">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#8E8E98] lg:justify-end">
            {portfolio.identity.availability.active && (
              <span className="inline-flex items-center gap-2 text-[#ECECEF]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {portfolio.identity.availability.label}
              </span>
            )}
          </div>

          {currentLab && (
            <a
              href="#lab"
              className="font-mono text-xs text-[#8E8E98] transition-colors hover:text-[#ECECEF]"
            >
              Currently Exploring: <span className="text-[#ECECEF]">{currentLab.title}</span>
            </a>
          )}

          <div className="flex flex-wrap items-center gap-2.5 pt-1 lg:justify-end">
            {hasResumeFile ? (
              <a
                href={portfolio.identity.resumePath}
                download
                className="pressable inline-flex items-center gap-2 rounded-md bg-[#ECECEF] px-3.5 py-2 text-xs font-medium text-[#0F0F11] hover:bg-white"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-md border border-white/[0.08] bg-[#141417] px-3.5 py-2 text-xs text-[#686872]"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Resume (Coming Soon)</span>
              </button>
            )}

            <a
              href={portfolio.identity.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-[#ECECEF] hover:border-white/20"
            >
              <GitHubIcon className="h-3.5 w-3.5 text-[#8E8E98]" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3 text-[#686872]" strokeWidth={1.5} />
            </a>

            <a
              href={portfolio.identity.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-[#ECECEF] hover:border-white/20"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-[#8E8E98]" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3 text-[#686872]" strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="pressable inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-[#ECECEF] hover:border-white/20"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={1.5} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5 text-[#8E8E98]" strokeWidth={1.5} />
                  <span>{portfolio.identity.email}</span>
                  <Copy className="h-3 w-3 text-[#686872]" strokeWidth={1.5} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
