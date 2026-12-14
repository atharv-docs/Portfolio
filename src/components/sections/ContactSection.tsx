"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { copyToClipboard } from "@/lib/utils";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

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
      className="py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="11"
          title="Contact"
          description={portfolio.contact.heading}
        />
        <h2 id="contact-heading" className="sr-only">
          Contact Atharv Gupta
        </h2>

        <div className="rounded-xl border border-[#1E2028] bg-[#111115] p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <p className="max-w-2xl text-base leading-relaxed text-[#9CA3AF]">
                {portfolio.contact.note}
              </p>
              <p className="font-mono text-xs text-[#6B7280]">
                Direct Email: {portfolio.identity.email}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={`mailto:${portfolio.identity.email}`}
                className="pressable inline-flex items-center gap-2 rounded-lg bg-[#F4F4F6] px-4 py-2.5 text-xs font-medium text-[#0B0B0D] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[#1E2028] bg-[#0B0B0D] px-3.5 py-2.5 font-mono text-xs text-[#F4F4F6] hover:border-[#2F3342]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" strokeWidth={1.5} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#9CA3AF]" strokeWidth={1.5} />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={portfolio.identity.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[#1E2028] bg-[#0B0B0D] px-3.5 py-2.5 text-xs text-[#F4F4F6] hover:border-[#2F3342]"
              >
                <GitHubIcon className="h-4 w-4 text-[#9CA3AF]" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#6B7280]" strokeWidth={1.5} />
              </a>

              <a
                href={portfolio.identity.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[#1E2028] bg-[#0B0B0D] px-3.5 py-2.5 text-xs text-[#F4F4F6] hover:border-[#2F3342]"
              >
                <LinkedInIcon className="h-4 w-4 text-[#9CA3AF]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#6B7280]" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
