"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const mainRef = useRef<HTMLDivElement>(null);
  const redRef = useRef<HTMLDivElement>(null);
  const greenRef = useRef<HTMLDivElement>(null);
  const blueRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia?.(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduced) return;

    let rafId = 0;
    let mx = -100;
    let my = -100;
    let sx = -100;
    let sy = -100;
    let burst = 0;
    let gt = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      setEnabled(true);
      const target = e.target;
      activeRef.current =
        target instanceof Element &&
        Boolean(target.closest("a, button, [role='button'], input"));
    };

    const onClick = () => {
      burst = 1;
    };

    const tick = () => {
      sx += (mx - sx) * 0.24;
      sy += (my - sy) * 0.24;
      burst *= 0.88;
      gt += 0.48;

      const scale = activeRef.current ? 1.55 : 1;
      const split = 3 + burst * 11;

      if (mainRef.current) {
        mainRef.current.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      if (redRef.current) {
        const jx = burst > 0.08 ? Math.sin(gt) * split : -split;
        const jy = burst > 0.08 ? Math.cos(gt * 1.2) * (split * 0.4) : -1;
        redRef.current.style.transform = `translate3d(${sx + jx}px, ${sy + jy}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      if (greenRef.current) {
        const jx = burst > 0.08 ? Math.sin(gt + 2.1) * (split * 0.7) : 0;
        greenRef.current.style.transform = `translate3d(${sx + jx}px, ${sy + 1}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      if (blueRef.current) {
        const jx = burst > 0.08 ? Math.sin(gt + 4.2) * split : split;
        const jy = burst > 0.08 ? -1 : 1;
        blueRef.current.style.transform = `translate3d(${sx + jx}px, ${sy + jy}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("click", onClick, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClick);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] hidden md:block">
      <div
        ref={redRef}
        className="fixed top-0 left-0 h-3.5 w-3.5 rounded-full bg-[#FF2A2A]/75 mix-blend-screen"
      />
      <div
        ref={greenRef}
        className="fixed top-0 left-0 h-3.5 w-3.5 rounded-full bg-[#22FF66]/65 mix-blend-screen"
      />
      <div
        ref={blueRef}
        className="fixed top-0 left-0 h-3.5 w-3.5 rounded-full bg-[#00F0FF]/75 mix-blend-screen"
      />
      <div
        ref={mainRef}
        className="fixed top-0 left-0 h-3.5 w-3.5 rounded-full border border-white/80 bg-white/90 mix-blend-difference"
      />
    </div>
  );
}
