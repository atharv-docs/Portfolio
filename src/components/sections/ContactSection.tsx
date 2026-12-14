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
          headingId="contact-heading"
          title="Contact"
          description={portfolio.contact.heading}
        />

        <div className="rounded-xl border border-white/[0.08] bg-[#141417] p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <p className="max-w-2xl text-base leading-relaxed text-[#8E8E98]">
                {portfolio.contact.note}
              </p>
              <p className="font-mono text-xs text-[#686872]">
                Direct Email: {portfolio.identity.email}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={`mailto:${portfolio.identity.email}`}
                className="pressable inline-flex items-center gap-2 rounded-lg bg-[#F4F4F6] px-4 py-2.5 text-xs font-medium text-[#0F0F11] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="pressable inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0F0F11] px-3.5 py-2.5 font-mono text-xs text-[#ECECEF] hover:border-white/20"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" strokeWidth={1.5} />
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
                className="pressable inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0F0F11] px-3.5 py-2.5 text-xs text-[#ECECEF] hover:border-white/20"
              >
                <GitHubIcon className="h-4 w-4 text-[#8E8E98]" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#686872]" strokeWidth={1.5} />
              </a>

              <a
                href={portfolio.identity.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0F0F11] px-3.5 py-2.5 text-xs text-[#ECECEF] hover:border-white/20"
              >
                <LinkedInIcon className="h-4 w-4 text-[#8E8E98]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#686872]" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
