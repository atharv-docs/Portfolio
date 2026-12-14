"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolio } from "@/data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [portraitErr, setPortraitErr] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-reveal", {
          y: 20,
          opacity: 0.3,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative z-10 border-b border-white/[0.07] bg-[#070709]/88 px-4 py-24 backdrop-blur-[2px] sm:px-6 sm:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="about-reveal mb-12 flex items-center justify-between border-b border-white/[0.07] pb-4 font-mono text-xs text-[#8E8E98]">
          <span>01 · About</span>
          <span>{portfolio.identity.name}</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="about-reveal space-y-8 lg:col-span-8">
            <h2
              id="about-heading"
              className="max-w-3xl text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl"
            >
              Connecting software, intelligence, and the physical world.
            </h2>

            <div className="max-w-[62ch] space-y-5 text-base leading-[1.68] text-[#A0A0AB] sm:text-lg">
              <p>
                I&apos;m Atharv, a Computer Science and Artificial Intelligence student
                interested in building things that connect software, intelligence
                and the physical world.
              </p>
              <p>
                I enjoy exploring emerging technologies, experimenting with
                unconventional ideas and turning concepts into working projects.
              </p>
            </div>

            {/* Clean Typographic Skill Index (no boxes, no pills) */}
            <dl className="grid gap-6 border-t border-white/[0.07] pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {portfolio.skills.map((group) => (
                <div key={group.category}>
                  <dt className="font-mono text-xs text-[#F5F5F7]">
                    {group.category}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#8E8E98]">
                    {group.items.map((i) => i.name).join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="about-reveal border border-white/[0.08] bg-[#0B0B0E]/90 font-mono text-xs lg:col-span-4">
            {!portraitErr && (
              <div className="relative overflow-hidden border-b border-white/[0.08] bg-[#050507]">
                <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5 text-[11px] text-[#8E8E98]">
                  <span>CH_00 · Operator</span>
                  <span className="text-[#22FF66]">Online</span>
                </div>
                <div className="relative flex h-60 items-end justify-center overflow-hidden bg-[#050507]">
                  <Image
                    src={portfolio.identity.portraitPath}
                    alt={portfolio.identity.name}
                    width={320}
                    height={360}
                    unoptimized
                    onError={() => setPortraitErr(true)}
                    className="h-56 w-auto object-contain object-bottom grayscale contrast-125"
                  />
                  <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-60" />
                </div>
              </div>
            )}

            <div className="space-y-4 p-6">
              <div>
                <p className="text-[11px] text-[#686872]">Institution</p>
                <p className="mt-1 text-[#F5F5F7]">
                  {portfolio.education[0]?.institution}
                </p>
                <p className="mt-0.5 text-[#8E8E98]">
                  {portfolio.education[0]?.degree}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
