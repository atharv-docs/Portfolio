"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";

gsap.registerPlugin(useGSAP);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const redGhostRef = useRef<HTMLSpanElement>(null);
  const cyanGhostRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-reveal", {
          y: 18,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "transform",
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;

      if (redGhostRef.current) {
        redGhostRef.current.style.transform = `translate3d(${nx * -8 - 4}px, ${
          ny * -4
        }px, 0)`;
      }
      if (cyanGhostRef.current) {
        cyanGhostRef.current.style.transform = `translate3d(${nx * 8 + 4}px, ${
          ny * 4
        }px, 0)`;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section
      id="index"
      ref={sectionRef}
      aria-label="Hero"
      className="relative flex min-h-dvh flex-col justify-between overflow-hidden border-b border-white/[0.07] px-4 pt-20 pb-8 sm:px-6 lg:px-10"
    >
      <div className="hero-reveal flex items-center justify-between font-mono text-xs text-[#A0A0AB]">
        <span>B.Tech CS &amp; AI</span>
        <span className="hidden text-[#8E8E98] sm:inline">
          Newton School of Technology
        </span>
      </div>

      <div className="my-auto flex flex-col justify-center py-10">
        <div className="hero-reveal relative w-full select-none">
          <span
            ref={redGhostRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 font-display text-[clamp(4.2rem,20vw,20rem)] uppercase leading-[0.8] tracking-[-0.06em] text-[#FF2A2A]/55 mix-blend-screen"
            style={{ transform: "translate3d(-4px, 0, 0)" }}
          >
            ATHARV
          </span>
          <span
            ref={cyanGhostRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 font-display text-[clamp(4.2rem,20vw,20rem)] uppercase leading-[0.8] tracking-[-0.06em] text-[#00F0FF]/55 mix-blend-screen"
            style={{ transform: "translate3d(4px, 0, 0)" }}
          >
            ATHARV
          </span>
          <h1
            className="relative font-display text-[clamp(4.2rem,20vw,20rem)] uppercase leading-[0.8] tracking-[-0.06em] text-[#F5F5F7]"
            style={{
              textShadow:
                "-3px 0 0 rgba(255,42,42,0.45), 3px 0 0 rgba(0,240,255,0.45), 0 0 28px rgba(34,255,102,0.16)",
            }}
          >
            ATHARV
          </h1>
        </div>

        <p className="hero-reveal mt-8 max-w-xl border-t border-white/[0.08] pt-6 text-base font-medium leading-snug tracking-[-0.015em] text-[#F5F5F7] sm:text-xl">
          Building at the intersection of AI, engineering and imagination.
        </p>
      </div>

      <div className="hero-reveal flex items-center justify-between border-t border-white/[0.07] pt-4 font-mono text-xs text-[#8E8E98]">
        <span>AI · Robotics · Embedded Systems</span>
        <a
          href="#about"
          className="inline-flex items-center gap-1.5 text-[#F5F5F7] transition-colors hover:text-white"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}
