"use client";

import { useEffect, useRef } from "react";

const PORTAL_GLYPHS = " .:-=+*#%@░▒▓█";

export function AsciiPortalBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const draw = (now: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = canvas.parentElement?.clientHeight || window.innerHeight;
      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#050507";
      ctx.fillRect(0, 0, width, height);

      const cellW = 14;
      const cellH = 18;
      const cols = Math.ceil(width / cellW);
      const rows = Math.ceil(height / cellH);
      const t = now * 0.001;

      ctx.font = '13px "JetBrains Mono", ui-monospace, monospace';
      ctx.textBaseline = "top";

      for (let r = 0; r < rows; r++) {
        const ny = r / Math.max(rows, 1) - 0.5;
        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(cols, 1) - 0.5;
          const dist = Math.hypot(nx * 1.4, ny);
          const ring = Math.sin(dist * 24 - t * 2.2) * 0.5 + 0.5;
          const density = ring * Math.max(0, 1 - dist * 1.15);
          if (density < 0.16) continue;

          const glyph = PORTAL_GLYPHS[Math.floor(density * (PORTAL_GLYPHS.length - 1))];
          ctx.fillStyle = `rgba(142, 142, 152, ${0.12 + density * 0.34})`;
          ctx.fillText(glyph, c * cellW, r * cellH);
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
