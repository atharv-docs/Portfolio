"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolio } from "@/data/portfolio";
import { AsciiInk } from "@/components/ui/ascii-ink";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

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
          <div className="about-reveal space-y-8 lg:col-span-7">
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

          <aside className="about-reveal border border-white/[0.08] bg-[#0B0B0E]/90 font-mono text-xs lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5 text-[11px] text-[#8E8E98]">
              <span>CH_00 · Operator</span>
              <span className="text-[#686872]">Move cursor across photo</span>
            </div>

            <div className="relative h-[460px] w-full overflow-hidden border-b border-white/[0.08] bg-[#070709] sm:h-[540px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={portfolio.identity.portraitPath}
                alt={portfolio.identity.name}
                crossOrigin="anonymous"
                className="absolute inset-0 size-full object-cover object-top grayscale contrast-115"
              />
              <AsciiInk
                image={portfolio.identity.portraitPath}
                colors={["#5c5c68", "#00F0FF", "#ffffff"]}
                ground="#070709"
                cell={8}
                reach={3}
                trail={0.55}
                sweep={0.35}
              />
            </div>

            <div className="p-6">
              <p className="text-[11px] text-[#686872]">Institution</p>
              <p className="mt-1 text-[#F5F5F7]">
                {portfolio.education[0]?.institution}
              </p>
              <p className="mt-0.5 text-[#8E8E98]">
                {portfolio.education[0]?.degree}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
