"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolio } from "@/data/portfolio";
import { AsciiInk } from "@/components/ui/ascii-ink";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [skillsOpen, setSkillsOpen] = useState(false);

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
      className="relative z-10 border-b border-white/[0.07] bg-[#070709] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 sm:gap-12 lg:grid-cols-12 lg:items-start">
          <div className="about-reveal min-w-0 space-y-5 sm:space-y-8 lg:col-span-7">
            <h2
              id="about-heading"
              className="text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl"
            >
              About
            </h2>

            <div className="max-w-[60ch] space-y-5 text-base leading-[1.68] text-[#A0A0AB] sm:text-lg">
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

            <button
              type="button"
              aria-expanded={skillsOpen}
              aria-controls="skills-list"
              onClick={() => setSkillsOpen(!skillsOpen)}
              className="mb-0 flex min-h-14 w-full items-center justify-between border-y border-white/15 text-left font-medium text-[#B4FFE5] sm:hidden"
            >
              Skills &amp; tools
              <ChevronDown aria-hidden="true" className={`size-5 ${skillsOpen ? "rotate-180" : ""}`} />
            </button>
            <dl
              id="skills-list"
              className={`${skillsOpen ? "grid" : "hidden"} gap-5 pt-5 sm:grid sm:grid-cols-2 sm:gap-6 sm:border-t sm:border-white/[0.07] sm:pt-8 lg:grid-cols-3`}
            >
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

          <aside className="about-reveal apple-surface mx-auto w-full max-w-lg overflow-hidden font-mono text-xs lg:col-span-5">
            <div className="relative aspect-[4/5] max-h-[540px] w-full overflow-hidden border-b border-white/[0.08] bg-[#070709]">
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

            <div className="flex flex-col gap-3 p-4 text-[13px] leading-relaxed sm:p-5">
              <div>
                <p className="text-[#F5F5F7]">
                  {portfolio.education[0]?.institution}
                </p>
                <p className="mt-0.5 text-[#8E8E98]">
                  {portfolio.education[0]?.degree}
                </p>
              </div>
              <span className="text-xs text-[#B4FFE5] motion-reduce:hidden">
                <span className="pointer-coarse:hidden">Move cursor across photo</span>
                <span className="hidden pointer-coarse:inline">Tap the photo for ASCII</span>
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
