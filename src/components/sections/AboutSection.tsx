"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolio } from "@/data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-reveal", {
          y: 24,
          opacity: 0.25,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.1,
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
      className="relative z-10 border-b border-white/[0.08] bg-[#070709]/80 px-4 py-24 backdrop-blur-[2px] sm:px-6 sm:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="about-reveal mb-10 flex items-center justify-between border-b border-white/[0.08] pb-4 font-mono text-[11px] tracking-[0.2em] text-[#8E8E98]">
          <span>01 // ABOUT</span>
          <span>SUBJECT: ATHARV GUPTA</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="about-reveal lg:col-span-8">
            <h2
              id="about-heading"
              className="font-display text-3xl font-black uppercase leading-[1.02] tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl lg:text-6xl"
            >
              I&apos;m Atharv, a Computer Science and Artificial Intelligence student
              interested in building things that connect software, intelligence
              and the physical world.
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#A0A0AB] sm:text-xl">
              I enjoy exploring emerging technologies, experimenting with
              unconventional ideas and turning concepts into working projects.
            </p>
          </div>

          <aside className="about-reveal flex flex-col justify-between border border-white/[0.1] bg-[#0B0B0E]/90 p-6 font-mono text-xs lg:col-span-4">
            <div className="space-y-4">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-[#686872]">
                  INSTITUTION
                </p>
                <p className="mt-1 text-[#F5F5F7]">
                  {portfolio.education[0]?.institution}
                </p>
                <p className="mt-0.5 text-[#8E8E98]">
                  {portfolio.education[0]?.degree}
                </p>
              </div>

              <div className="border-t border-white/[0.08] pt-4">
                <p className="text-[10px] tracking-[0.2em] text-[#686872]">
                  STACK & DOMAINS
                </p>
                <ul className="mt-2 space-y-1.5 text-[#A0A0AB]">
                  {portfolio.skills.map((group) => (
                    <li key={group.category}>
                      <span className="text-[#F5F5F7]">{group.category}:</span>{" "}
                      {group.items.map((i) => i.name).join(", ")}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-4 text-[11px] tracking-[0.16em] text-[#22FF66]">
              STATUS // ACTIVE BUILDER
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
