"use client";

import { useEffect, useRef } from "react";
import type { ProjectCaseStudy } from "@/data/case-studies";

interface ProjectTelemetrySvgProps {
  study: ProjectCaseStudy;
}

const W = 380;
const H = 240;
const LUT_SIZE = W * H;

const rLut = new Int32Array(LUT_SIZE);
const gLut = new Int32Array(LUT_SIZE);
const bLut = new Int32Array(LUT_SIZE);
const vigLut = new Float32Array(LUT_SIZE);

(() => {
  for (let y = 0; y < H; y++) {
    const ny = (y / (H - 1)) * 2 - 1;
    for (let x = 0; x < W; x++) {
      const nx = (x / (W - 1)) * 2 - 1;
      const idx = y * W + x;
      const r2 = nx * nx + ny * ny;

      // Spherical convex fisheye barrel distortion
      const warp = 0.78 + 0.27 * r2;
      const sample = (scale: number) => {
        const sx = Math.round(((nx * warp * scale + 1) * 0.5) * (W - 1));
        const sy = Math.round(((ny * warp * scale + 1) * 0.5) * (H - 1));
        if (sx < 0 || sx >= W || sy < 0 || sy >= H) return -1;
        return (sy * W + sx) * 4;
      };

      rLut[idx] = sample(1 + 0.02 * r2);
      gLut[idx] = sample(1);
      bLut[idx] = sample(1 - 0.02 * r2);

      const tube = Math.pow(Math.abs(nx), 4.4) + Math.pow(Math.abs(ny), 4.4);
      const edgeFade = Math.max(0, Math.min(1, 1 - (tube - 0.86) * 3.4));
      const scanline = y % 3 === 0 ? 0.58 : 1.0;
      vigLut[idx] = edgeFade * scanline;
    }
  }
})();

function drawTelemetryBuffer(
  ctx: CanvasRenderingContext2D,
  study: ProjectCaseStudy,
  t: number
) {
  const { phosphorColor: fg, crtTelemetry } = study;

  ctx.fillStyle = "#060708";
  ctx.fillRect(0, 0, W, H);

  // Subtle background grid
  ctx.save();
  ctx.strokeStyle = fg;
  ctx.globalAlpha = 0.12;
  ctx.lineWidth = 1;
  for (let x = 20; x < W; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 34);
    ctx.lineTo(x + 0.5, 150);
    ctx.stroke();
  }
  for (let y = 44; y <= 140; y += 24) {
    ctx.beginPath();
    ctx.moveTo(16, y + 0.5);
    ctx.lineTo(W - 16, y + 0.5);
    ctx.stroke();
  }
  ctx.restore();

  ctx.fillStyle = fg;
  ctx.strokeStyle = fg;
  ctx.shadowColor = fg;
  ctx.shadowBlur = 7;

  // Top status bar
  ctx.font = "bold 10px monospace";
  ctx.fillText(`${crtTelemetry.pipelineId} // ${crtTelemetry.mode}`, 16, 22);
  ctx.save();
  ctx.globalAlpha = 0.65;
  ctx.font = "9px monospace";
  const subW = ctx.measureText(crtTelemetry.subtitle).width;
  ctx.fillText(crtTelemetry.subtitle, W - 16 - subW, 22);
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.beginPath();
  ctx.moveTo(16, 30);
  ctx.lineTo(W - 16, 30);
  ctx.stroke();
  ctx.restore();

  // Top-right mini inset waveform
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = 1;
  ctx.beginPath();
  const miniPts = [310, 44, 320, 44, 325, 38, 330, 50, 335, 35, 340, 52, 345, 44, 362, 44];
  for (let i = 0; i < miniPts.length; i += 2) {
    if (i === 0) ctx.moveTo(miniPts[i], miniPts[i + 1]);
    else ctx.lineTo(miniPts[i], miniPts[i + 1]);
  }
  ctx.stroke();
  ctx.restore();

  // Bottom-left spectrum histogram (subtle live pulse)
  ctx.save();
  ctx.globalAlpha = 0.36;
  const baseBars = [6, 14, 22, 11, 18, 26, 12, 8, 16, 9, 5, 11];
  baseBars.forEach((h, i) => {
    const mod = Math.max(3, Math.round(h + Math.sin(t * 3.5 + i * 0.7) * 5));
    ctx.fillRect(18 + i * 5, 134 - mod, 3, mod);
  });
  ctx.restore();

  // Primary waveform (animated per project mode)
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  const nums = crtTelemetry.path.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
  const shift = (t * 24) % 360;
  if (crtTelemetry.wireframeKind === "ecg") {
    for (let px = 0; px <= 344; px += 2) {
      const p = (px + shift) % 115;
      let y = 92;
      if (p > 22 && p < 30) y = 86;
      else if (p >= 30 && p < 36) y = 98;
      else if (p >= 36 && p < 42) y = 46;
      else if (p >= 42 && p < 48) y = 116;
      else if (p >= 48 && p < 54) y = 92;
      else if (p >= 66 && p < 78) y = 80;
      if (px === 0) ctx.moveTo(18 + px, y);
      else ctx.lineTo(18 + px, y);
    }
  } else if (crtTelemetry.wireframeKind === "face" || crtTelemetry.wireframeKind === "wave") {
    for (let px = 0; px <= 344; px += 3) {
      const env =
        Math.sin(px * 0.05 + t * 4.5) * Math.sin(px * 0.14 - t * 2.5) * 26;
      const y = 88 + env;
      if (px === 0) ctx.moveTo(18 + px, y);
      else ctx.lineTo(18 + px, y);
    }
  } else {
    for (let i = 0; i + 1 < nums.length; i += 2) {
      const x = 18 + (nums[i] / 360) * 344;
      const wave = Math.sin(t * 2.2 + i * 0.45) * 3.5;
      const y = 40 + (nums[i + 1] / 100) * 92 + wave;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
  }
  ctx.stroke();

  // Animated scan beam / live cursor dot along active step
  const beamX = 18 + ((t * 52) % 344);
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.fillRect(beamX, 36, 2, 100);
  ctx.restore();

  // Step markers
  ctx.font = "9px monospace";
  ctx.save();
  ctx.globalAlpha = 0.78;
  const stepPositions = [18, 108, 206, 308];
  crtTelemetry.steps.forEach((step, i) => {
    const label = i < 3 ? `${step} ->` : step;
    ctx.fillText(label, stepPositions[i], 152);
  });
  ctx.restore();

  // Lower divider
  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.beginPath();
  ctx.moveTo(16, 162);
  ctx.lineTo(W - 16, 162);
  ctx.stroke();
  ctx.restore();

  // Lower-left wireframe icon
  ctx.lineWidth = 1.2;
  ctx.strokeRect(18, 174, 34, 34);
  if (crtTelemetry.wireframeKind === "qr") {
    ctx.fillRect(23, 179, 8, 8);
    ctx.fillRect(39, 179, 8, 8);
    ctx.fillRect(23, 195, 8, 8);
    ctx.fillRect(35, 193, 6, 6);
  } else if (crtTelemetry.wireframeKind === "face") {
    const blink = Math.sin(t * 2.2) > 0.94;
    if (!blink) {
      ctx.fillRect(27, 184, 4, 4);
      ctx.fillRect(39, 184, 4, 4);
    } else {
      ctx.fillRect(27, 186, 4, 1.5);
      ctx.fillRect(39, 186, 4, 1.5);
    }
    ctx.beginPath();
    ctx.arc(35, 193, 7, 0.2, Math.PI - 0.2);
    ctx.stroke();
  } else if (crtTelemetry.wireframeKind === "doc") {
    ctx.fillRect(24, 181, 22, 2);
    ctx.fillRect(24, 188, 18, 2);
    ctx.fillRect(24, 195, 14, 2);
    ctx.fillRect(24, 202, 20, 2);
  } else {
    ctx.beginPath();
    ctx.moveTo(21, 191);
    ctx.lineTo(27, 191);
    ctx.lineTo(31, 180);
    ctx.lineTo(35, 202);
    ctx.lineTo(39, 178);
    ctx.lineTo(43, 196);
    ctx.lineTo(49, 191);
    ctx.stroke();
  }

  // Lower-center telemetry metrics + bar
  ctx.font = "bold 9px monospace";
  ctx.fillText(crtTelemetry.metricLeft, 64, 184);
  ctx.fillText(crtTelemetry.metricRight, 64, 197);
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.fillRect(64, 204, 176, 6);
  ctx.restore();
  ctx.fillRect(64, 204, 140, 6);

  // Lower-right secondary waveform
  const sec = crtTelemetry.secondaryPath.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i + 1 < sec.length; i += 2) {
    const x = 254 + (sec[i] / 120) * 108;
    const y = 172 + (sec[i + 1] / 36) * 38;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.shadowBlur = 0;
}

export function ProjectTelemetrySvg({ study }: ProjectTelemetrySvgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const octx = off.getContext("2d", { willReadFrequently: true });
    if (!octx) return;

    const outImg = ctx.createImageData(W, H);
    const out = outImg.data;
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let raf = 0;
    let lastDraw = 0;
    let seed = 4242;

    const renderFrame = (t: number) => {
      drawTelemetryBuffer(octx, study, t);
      const src = octx.getImageData(0, 0, W, H).data;

      for (let i = 0; i < LUT_SIZE; i++) {
        const vig = vigLut[i];
        const o = i * 4;
        if (vig <= 0.01) {
          out[o] = 5;
          out[o + 1] = 6;
          out[o + 2] = 8;
          out[o + 3] = 255;
          continue;
        }
        seed = (seed * 1664525 + 1013904223) | 0;
        const grain = ((seed >> 24) & 11) - 5;

        const ri = rLut[i];
        const gi = gLut[i];
        const bi = bLut[i];

        const r = ri >= 0 ? src[ri] : 0;
        const g = gi >= 0 ? src[gi + 1] : 0;
        const b = bi >= 0 ? src[bi + 2] : 0;

        out[o] = Math.max(0, Math.min(255, r * vig + grain));
        out[o + 1] = Math.max(0, Math.min(255, g * vig + grain));
        out[o + 2] = Math.max(0, Math.min(255, b * vig + grain));
        out[o + 3] = 255;
      }
      ctx.putImageData(outImg, 0, 0);
    };

    renderFrame(0);
    if (reduced) return;

    let visible = false;
    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (now - lastDraw >= 66) {
        lastDraw = now;
        renderFrame(now / 1000);
      }
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf) {
          lastDraw = 0;
          raf = requestAnimationFrame(tick);
        } else if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.1 }
    );
    io.observe(canvas);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [study]);

  return (
    <div className="flex h-full flex-col justify-center bg-[#080808] p-5 sm:p-7">
      <div className="relative overflow-hidden border border-[#2A2A2A] bg-[#050608] p-2">
        <div className="relative aspect-[19/12] w-full overflow-hidden bg-[#050608]">
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            role="img"
            aria-label={`${study.title} CRT telemetry display`}
            className="block size-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 72% 52% at 26% 16%, rgba(255,255,255,0.08) 0%, transparent 65%), radial-gradient(ellipse 95% 95% at 50% 50%, transparent 58%, rgba(0,0,0,0.62) 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
export default ProjectTelemetrySvg;
