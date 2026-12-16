"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowDownRight } from "lucide-react";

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
      className="relative flex min-h-svh flex-col justify-between overflow-hidden border-b border-white/[0.07] px-4 pt-[calc(var(--nav-height)+1.25rem)] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 lg:px-10"
    >
      <div className="hero-reveal flex items-center justify-between font-mono text-xs tracking-[0.06em] text-[#B8B8C2]">
        <span>B.Tech CS &amp; AI</span>
        <span className="hidden sm:inline">Newton School of Technology</span>
      </div>

      <div className="@container my-auto flex flex-col items-center justify-center py-8 text-center [@media(max-height:480px)]:py-4">
        <div className="hero-reveal relative w-full select-none">
          <span
            ref={redGhostRef}
            aria-hidden="true"
            className="hero-signal pointer-events-none absolute inset-0 font-pixel uppercase leading-[0.86] tracking-[-0.04em] text-[#FF5226]/60 blur-[0.6px] mix-blend-screen"
            style={{ transform: "translate3d(-4px, 0, 0)" }}
          >
            ATHARV
          </span>
          <span
            ref={cyanGhostRef}
            aria-hidden="true"
            className="hero-signal pointer-events-none absolute inset-0 font-pixel uppercase leading-[0.86] tracking-[-0.04em] text-[#00E5FF]/65 blur-[0.6px] mix-blend-screen"
            style={{ transform: "translate3d(4px, 0, 0)" }}
          >
            ATHARV
          </span>
          <h1
            className="hero-signal relative font-pixel uppercase leading-[0.86] tracking-[-0.04em] text-[#B4FFE5]"
            style={{
              textShadow:
                "-3px 0 2px rgba(255,82,38,0.65), 3px 0 2px rgba(0,229,255,0.68), 0 0 18px rgba(127,255,212,0.62), 0 0 46px rgba(0,240,180,0.34), 0 0 92px rgba(0,220,255,0.2)",
              filter: "blur(0.25px)",
            }}
          >
            ATHARV
          </h1>
        </div>
      </div>

      <div className="hero-reveal hero-actions flex flex-col gap-5 border-t border-white/15 pt-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="max-w-xl text-base font-normal leading-snug tracking-[-0.01em] text-balance text-[#F5F5F7]">
            Building at the intersection of AI, engineering and imagination.
          </p>
          <p className="mt-2 font-mono text-xs tracking-[0.04em] text-[#B8B8C2]">
            AI • Robotics • Embedded Systems
          </p>
        </div>
        <div className="hero-links flex shrink-0 items-center gap-2 font-mono text-[13px] sm:text-xs">
          <a
            href="#projects"
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded border border-[#B4FFE5]/50 px-3 text-[#B4FFE5] transition-colors hover:border-[#B4FFE5] hover:bg-[#B4FFE5]/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4FFE5] sm:flex-none"
          >
            <span>View selected work</span>
            <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
          <a
            href="#about"
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 px-3 text-[#A0A0AB] transition-colors hover:text-[#B4FFE5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4FFE5]"
          >
            <span className="sm:hidden">About</span>
            <span className="hidden sm:inline">Scroll</span>
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
