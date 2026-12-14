"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { portfolio } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface HeroSectionProps {
  hasPortraitFile?: boolean;
  hasResumeFile?: boolean;
}

export function HeroSection({
  hasPortraitFile = true,
  hasResumeFile = false,
}: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);
  const [tickerPaused, setTickerPaused] = useState(false);

  const showFallback = !hasPortraitFile || portraitFailed;

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || tickerPaused || portfolio.lab.length <= 1) return;

    const timer = window.setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % portfolio.lab.length);
    }, 3400);

    return () => window.clearInterval(timer);
  }, [tickerPaused]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-backdrop-word", {
          y: 16,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
        });
        gsap.from(".hero-portrait-stage", {
          y: 20,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.08,
        });
        gsap.from(".hero-strip-item", {
          y: 12,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.06,
          delay: 0.14,
        });
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(portfolio.identity.email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const activeLab = portfolio.lab[tickerIndex] ?? portfolio.lab[0];

  return (
    <section
      ref={containerRef}
      aria-label="Hero introduction"
      className="relative overflow-hidden border-b border-[#1E2028] bg-[#0B0B0D]"
    >
      {/* Layered Portrait + Monumental Display Typography Stage */}
      <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-end px-4 pt-12 sm:min-h-[620px] sm:px-6 lg:min-h-[680px] lg:px-8">
        {/* z-10 Mid-Layer: Monumental Display Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-12 z-10 select-none px-4 sm:px-6 md:top-1/2 md:-translate-y-1/2 lg:px-8"
        >
          {/* Desktop / Tablet: single monumental edge-to-edge lockup */}
          <div className="hidden md:flex w-full items-center justify-between gap-8 font-display text-[clamp(3.2rem,8.1vw,7.4rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-[#F4F4F6]">
            <span className="hero-backdrop-word">ATHARV</span>
            <span className="hero-backdrop-word">GUPTA</span>
          </div>

          {/* Mobile: clean stacked layout framing the portrait without horizontal overflow */}
          <div className="flex flex-col items-center text-center md:hidden font-display text-[clamp(3.1rem,16.5vw,4.6rem)] font-extrabold leading-[0.88] tracking-[-0.03em] text-[#F4F4F6]">
            <span className="hero-backdrop-word">ATHARV</span>
            <span className="hero-backdrop-word">GUPTA</span>
          </div>
        </div>

        {/* Negative-Space Accent: 4-point geometric star mark (#3F3F46) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 bottom-8 z-10 sm:right-12 sm:bottom-12"
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            className="text-[#3F3F46]"
          >
            <path
              d="M18 0C18.6 11.4 24.6 17.4 36 18C24.6 18.6 18.6 24.6 18 36C17.4 24.6 11.4 18.6 0 18C11.4 17.4 17.4 11.4 18 0Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* z-20 Foreground Layer: Centered Cutout Portrait overlapping the middle characters */}
        <div className="hero-portrait-stage relative z-20 mx-auto flex w-full max-w-[360px] items-end justify-center sm:max-w-[430px] lg:max-w-[470px]">
          {!showFallback ? (
            <Image
              src={portfolio.identity.portraitPath}
              alt={portfolio.identity.name}
              width={520}
              height={560}
              priority
              unoptimized
              onError={() => setPortraitFailed(true)}
              className="block h-[360px] w-auto object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)] sm:h-[430px] lg:h-[480px]"
            />
          ) : (
            <div
              data-testid="hero-portrait-fallback"
              aria-label={`${portfolio.identity.name} portrait placeholder`}
              className="flex h-[340px] w-[270px] flex-col items-center justify-end rounded-t-[140px] border border-b-0 border-[#1E2028] bg-[#111115] pb-10 sm:h-[400px] sm:w-[320px]"
            >
              <svg
                viewBox="0 0 160 180"
                className="h-48 w-40 text-[#262936]"
                fill="currentColor"
                aria-hidden="true"
              >
                <circle cx="80" cy="54" r="30" />
                <path d="M24 172c0-33 25-56 56-56s56 23 56 56H24Z" />
              </svg>
              <span className="mt-3 font-mono text-xs tracking-[0.2em] text-[#9CA3AF]">
                {portfolio.identity.initials}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Editorial Sub-Hero Bar / Intro Strip */}
      <div className="border-t border-[#1E2028] bg-[#0B0B0D]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="hero-strip-item min-w-0 space-y-4 lg:col-span-7">
              <h1 className="sr-only">
                {portfolio.identity.name} — {portfolio.identity.role}
              </h1>
              <p className="text-lg font-medium leading-snug text-[#F4F4F6] sm:text-xl">
                {portfolio.identity.tagline}
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                {portfolio.identity.intro}
              </p>
            </div>

            <div className="hero-strip-item min-w-0 flex flex-col gap-4 lg:col-span-5 lg:items-end">
              {/* Availability & Currently Exploring Ticker */}
              <div className="flex w-full flex-col gap-2.5 lg:items-end">
                {portfolio.identity.availability.active && (
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#1E2028] bg-[#111115] px-3 py-1 text-xs text-[#F4F4F6]">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span>{portfolio.identity.availability.label}</span>
                  </div>
                )}

                <a
                  href="#lab"
                  onMouseEnter={() => setTickerPaused(true)}
                  onMouseLeave={() => setTickerPaused(false)}
                  onFocus={() => setTickerPaused(true)}
                  onBlur={() => setTickerPaused(false)}
                  className="inline-flex w-fit max-w-full items-center gap-2 rounded-lg border border-[#1E2028] bg-[#111115] px-3 py-1.5 font-mono text-xs text-[#9CA3AF] transition-colors hover:border-[#3B82F6]/60 hover:text-[#F4F4F6]"
                >
                  <span className="shrink-0 text-[#3B82F6]">
                    [{activeLab.status}]
                  </span>
                  <span className="truncate">{activeLab.title}</span>
                </a>
              </div>

              {/* Primary Actions */}
              <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
                {hasResumeFile ? (
                  <a
                    href={portfolio.identity.resumePath}
                    download
                    className="pressable inline-flex items-center gap-2 rounded-lg bg-[#F4F4F6] px-4 py-2 text-xs font-medium text-[#0B0B0D] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.5} />
                    <span>Download Resume</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="Add public/resume.pdf to enable download"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-[#1E2028] bg-[#111115] px-4 py-2 text-xs font-medium text-[#6B7280]"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.5} />
                    <span>Resume (Coming Soon)</span>
                  </button>
                )}

                <a
                  href={portfolio.identity.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[#1E2028] bg-[#111115] px-3 py-2 text-xs text-[#F4F4F6] hover:border-[#2F3342] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#9CA3AF]" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#6B7280]" strokeWidth={1.5} />
                </a>

                <a
                  href={portfolio.identity.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[#1E2028] bg-[#111115] px-3 py-2 text-xs text-[#F4F4F6] hover:border-[#2F3342] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#9CA3AF]" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#6B7280]" strokeWidth={1.5} />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[#1E2028] bg-[#111115] px-3 py-2 text-xs text-[#F4F4F6] hover:border-[#2F3342] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" strokeWidth={1.5} />
                      <span>Copied email</span>
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4 text-[#9CA3AF]" strokeWidth={1.5} />
                      <span>{portfolio.identity.email}</span>
                      <Copy className="h-3.5 w-3.5 text-[#6B7280]" strokeWidth={1.5} />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
