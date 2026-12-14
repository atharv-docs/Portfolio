"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const redGhostRef = useRef<HTMLSpanElement>(null);
  const cyanGhostRef = useRef<HTMLSpanElement>(null);
  const [frameTick, setFrameTick] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-reveal", {
          y: 20,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.09,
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

    const timer = window.setInterval(() => {
      setFrameTick((prev) => (prev + 1) % 3600);
    }, 1000);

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
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const mm = String(Math.floor(frameTick / 60)).padStart(2, "0");
  const ss = String(frameTick % 60).padStart(2, "0");

  return (
    <section
      id="index"
      ref={sectionRef}
      aria-label="Hero"
      className="relative flex min-h-dvh flex-col justify-between overflow-hidden border-b border-white/[0.08] px-4 pt-20 pb-8 sm:px-6 lg:px-10"
    >
      {/* Top Broadcast Telemetry */}
      <div className="hero-reveal flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-[#A0A0AB]">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2 w-2 rounded-full bg-[#22FF66] shadow-[0_0_8px_#22FF66]" />
          <span>SYS // ONLINE · CH-03 · 60HZ</span>
        </div>
        <span className="hidden tabular-nums text-[#8E8E98] sm:inline">
          REC 00:{mm}:{ss} · N 28.98° / E 77.09°
        </span>
      </div>

      {/* Massive Oversized Editorial Broadcast Typography */}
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

        {/* Asymmetric Editorial Lower Grid */}
        <div className="hero-reveal mt-8 grid gap-6 border-t border-white/[0.1] pt-6 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-base font-medium leading-snug tracking-[-0.015em] text-[#F5F5F7] sm:text-xl lg:col-span-7">
            Building at the intersection of AI, engineering and imagination.
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.16em] text-[#8E8E98] lg:col-span-5 lg:justify-end">
            <a href="#about" className="rgb-hover hover:text-[#F5F5F7]">
              01 ABOUT
            </a>
            <a href="#projects" className="rgb-hover hover:text-[#F5F5F7]">
              02 SYSTEMS
            </a>
            <a href="#experience" className="rgb-hover hover:text-[#F5F5F7]">
              03 ARCHIVE
            </a>
            <a href="#contact" className="rgb-hover hover:text-[#F5F5F7]">
              04 SIGNAL
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Signal Footer */}
      <div className="hero-reveal flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[11px] tracking-[0.18em] text-[#8E8E98]">
        <span>SIGNAL: ANALOG-DIGITAL // RGB STREAK</span>
        <a href="#about" className="rgb-hover text-[#F5F5F7] hover:text-cyan-300">
          [ SCROLL ↓ ]
        </a>
      </div>
    </section>
  );
}
