"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { portfolio } from "@/data/portfolio";
import { HeroIntroStrip } from "@/components/sections/HeroIntroStrip";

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
  const showFallback = !hasPortraitFile || portraitFailed;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-display-text", {
          y: 16,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform",
        });
        gsap.from(".hero-cutout", {
          y: 18,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.06,
          clearProps: "transform",
        });
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} aria-label="Hero" className="border-b border-white/[0.08] bg-[#0F0F11]">
      <h1 className="sr-only">{portfolio.identity.name} — {portfolio.identity.role}</h1>

      {/* Pure 100dvh Editorial Portrait Stage */}
      <div className="relative flex h-[calc(100dvh-3.5rem)] min-h-[540px] w-full items-end justify-center overflow-hidden">
        {/* Background Layer (z-10): Monumental ATHARV GUPTA */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-20 z-10 flex justify-center px-3 select-none md:top-1/2 md:-translate-y-1/2 md:px-6"
        >
          <p className="hero-display-text w-full text-center font-display text-[clamp(3.5rem,13.2vw,15rem)] font-black uppercase leading-[0.88] tracking-[-0.03em] text-[#ECECEF] md:whitespace-nowrap">
            ATHARV <span className="block md:inline">GUPTA</span>
          </p>
        </div>

        {/* Corner Accent (z-10) */}
        <svg
          aria-hidden="true"
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          className="pointer-events-none absolute right-6 bottom-8 z-10 text-[#45454B] sm:right-12 sm:bottom-12"
        >
          <path
            d="M18 0C18.6 11.4 24.6 17.4 36 18C24.6 18.6 18.6 24.6 18 36C17.4 24.6 11.4 18.6 0 18C11.4 17.4 17.4 11.4 18 0Z"
            fill="currentColor"
          />
        </svg>

        {/* Foreground Layer (z-20): Cutout Portrait flush to bottom edge */}
        <div className="hero-cutout relative z-20 flex h-full w-full items-end justify-center">
          {!showFallback ? (
            <Image
              src={portfolio.identity.portraitPath}
              alt={portfolio.identity.name}
              width={560}
              height={620}
              priority
              unoptimized
              onError={() => setPortraitFailed(true)}
              className="block max-h-[76%] w-auto object-contain object-bottom sm:max-h-[84%]"
            />
          ) : (
            <div
              data-testid="hero-portrait-fallback"
              aria-label={`${portfolio.identity.name} portrait placeholder`}
              className="flex h-[68%] w-[260px] flex-col items-center justify-end rounded-t-[130px] border border-b-0 border-white/[0.08] bg-[#141417] pb-10 sm:w-[320px]"
            >
              <span className="font-mono text-sm tracking-[0.2em] text-[#8E8E98]">
                {portfolio.identity.initials}
              </span>
            </div>
          )}
        </div>
      </div>

      <HeroIntroStrip hasResumeFile={hasResumeFile} />
    </section>
  );
}
