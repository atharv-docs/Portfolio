"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface Particle {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  luma: number;
}

interface ParticlePortraitProps {
  src: string;
  alt: string;
  onError?: () => void;
}

export function ParticlePortrait({ src, alt, onError }: ParticlePortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let particles: Particle[] = [];
    let cancelled = false;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    const buildParticles = () => {
      const width = container.clientWidth || 320;
      const height = container.clientHeight || 240;
      if (width === 0 || height === 0 || !img.naturalWidth || !img.naturalHeight) {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      const scale = Math.min(
        (width * 0.88) / img.naturalWidth,
        (height * 0.94) / img.naturalHeight
      );
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const offsetX = (width - drawW) / 2;
      const offsetY = height - drawH;

      offCtx.clearRect(0, 0, width, height);
      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);

      const data = offCtx.getImageData(0, 0, width, height).data;
      const step = width < 300 ? 4 : 3;
      const next: Particle[] = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          const a = data[idx + 3];
          if (a < 45) continue;

          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          next.push({
            hx: x,
            hy: y,
            x,
            y,
            vx: 0,
            vy: 0,
            size: 1.15 + luma * 1.15,
            luma,
          });
        }
      }

      particles = next;
      setCanvasReady(true);
    };

    const renderFrame = () => {
      const width = container.clientWidth || 320;
      const height = container.clientHeight || 240;
      ctx.clearRect(0, 0, width, height);

      const ptr = pointerRef.current;
      const radius = 56;
      const radiusSq = radius * radius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (ptr.active && !reducedMotion) {
          const dx = p.x - ptr.x;
          const dy = p.y - ptr.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = ((radius - dist) / radius) * 5.2;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.vx += (p.hx - p.x) * 0.085;
        p.vy += (p.hy - p.y) * 0.085;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;

        const disp = Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy);
        const alpha = 0.28 + p.luma * 0.68;

        if (disp > 6) {
          ctx.fillStyle = `rgba(0, 240, 255, ${Math.min(0.95, alpha)})`;
        } else {
          const v = Math.round(115 + p.luma * 135);
          ctx.fillStyle = `rgba(${v}, ${v}, ${Math.min(255, v + 6)}, ${alpha})`;
        }

        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    img.onload = () => {
      if (cancelled) return;
      buildParticles();
      renderFrame();
    };

    img.onerror = () => {
      if (!cancelled) onError?.();
    };

    const onResize = () => {
      if (img.complete && img.naturalWidth > 0) {
        buildParticles();
      }
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [src, onError]);

  return (
    <div ref={containerRef} className="relative h-64 w-full overflow-hidden bg-[#050507]">
      {/* Accessible image (shown until canvas is ready or under reduced motion) */}
      <Image
        src={src}
        alt={alt}
        width={320}
        height={360}
        unoptimized
        onError={onError}
        className={`pointer-events-none mx-auto h-60 w-auto object-contain object-bottom grayscale contrast-125 transition-opacity duration-200 ${
          canvasReady ? "opacity-0" : "opacity-100"
        }`}
      />

      <canvas
        ref={canvasRef}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
          };
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
        className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
      />
    </div>
  );
}
