"use client";

import { useCallback, useEffect, useState } from "react";
import { useTerminalUI } from "@/components/terminal/TerminalProvider";

const BOOT_STEPS = [
  { delay: 0, line: "CRT // TUBE WARM-UP" },
  { delay: 320, line: "CH-03 // SIGNAL LOCKED" },
  { delay: 680, line: "LOADING ATHARV.SYS..." },
] as const;

export function PhaseZeroGate() {
  const { introOpen, closeIntro } = useTerminalUI();
  if (!introOpen) return null;
  return <TVBootOverlay closeIntro={closeIntro} />;
}

function TVBootOverlay({ closeIntro }: { closeIntro: () => void }) {
  const [stepCount, setStepCount] = useState(1);
  const [fading, setFading] = useState(false);

  const dismiss = useCallback(() => {
    setFading(true);
    window.setTimeout(() => {
      closeIntro();
    }, 220);
  }, [closeIntro]);

  useEffect(() => {
    const timers: number[] = [];

    BOOT_STEPS.forEach((step, idx) => {
      if (idx === 0) return;
      timers.push(
        window.setTimeout(() => setStepCount(idx + 1), step.delay)
      );
    });

    // Short ~1.6s auto-boot into Hero
    timers.push(window.setTimeout(() => dismiss(), 1500));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [dismiss]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") {
        e.preventDefault();
        closeIntro();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeIntro]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Television signal boot sequence"
      className={`fixed inset-0 z-[100] flex h-dvh w-full flex-col justify-between gap-4 overflow-y-auto overscroll-contain bg-[#050507] px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] font-mono text-[#F5F5F7] transition-opacity duration-200 lg:p-10 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="crt-scanlines pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.2em] text-[#8E8E98]">
        <span>CH-03 // STANDBY</span>
        <button
          type="button"
          onClick={closeIntro}
          className="pressable min-h-11 shrink-0 border border-white/20 px-3 text-xs text-[#F5F5F7] hover:border-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          [ SKIP ]
        </button>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-md space-y-2 border border-white/[0.12] bg-[#070709] p-5">
        {BOOT_STEPS.slice(0, stepCount).map((step) => (
          <p key={step.line} className="text-xs tracking-[0.16em] text-[#ECECEF]">
            {step.line}
          </p>
        ))}
        <div className="mt-3 h-[2px] w-full overflow-hidden bg-white/10">
          <div className="h-full w-full origin-left animate-[bootProgress_1.4s_ease-out_forwards] bg-[#F5F5F7]" />
        </div>
      </div>

      <div className="relative z-10 text-[11px] tracking-[0.18em] text-[#A1A1AA]">
        <span className="pointer-coarse:hidden">PRESS ESC OR ENTER TO BYPASS</span>
        <span className="hidden pointer-coarse:inline">TAP SKIP TO BYPASS</span>
      </div>
    </div>
  );
}
