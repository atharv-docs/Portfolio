"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(false);
  const [active, setActive] = useState(false);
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
    let tx = -100;
    let ty = -100;
    let sx = -100;
    let sy = -100;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      setEnabled(true);
      const target = e.target;
      const isInteractive =
        target instanceof Element &&
        Boolean(target.closest("a, button, [role='button'], input"));
      if (isInteractive !== activeRef.current) {
        activeRef.current = isInteractive;
        setActive(isInteractive);
      }
    };

    const tick = () => {
      sx += (tx - sx) * 0.22;
      sy += (ty - sy) * 0.22;
      if (ringRef.current) {
        const scale = activeRef.current ? 1.45 : 1;
        ringRef.current.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[80] hidden h-7 w-7 rounded-full border border-white/40 mix-blend-difference transition-opacity duration-150 md:block"
      style={{
        boxShadow: active
          ? "-2px 0 0 rgba(255,42,42,0.7), 2px 0 0 rgba(0,240,255,0.7)"
          : "-1px 0 0 rgba(255,42,42,0.4), 1px 0 0 rgba(0,240,255,0.4)",
      }}
    />
  );
}
