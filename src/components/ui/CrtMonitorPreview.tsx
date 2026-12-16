"use client";

import { useEffect, useRef } from "react";

interface CrtMonitorPreviewProps {
  slug: string;
  className?: string;
}

const W = 240;
const H = 180;

interface Palette {
  bg: string;
  fg: string;
  dim: string;
  glow: string;
}

const PALETTES: Record<string, Palette> = {
  beatiq: {
    bg: "#031008",
    fg: "#62FF9A",
    dim: "#1B6B3B",
    glow: "rgba(57, 255, 136, 0.65)",
  },
  medsimplify: {
    bg: "#120B02",
    fg: "#FFB833",
    dim: "#7A4F0A",
    glow: "rgba(255, 176, 32, 0.65)",
  },
  "emotion-buddy": {
    bg: "#030E14",
    fg: "#4AE8FF",
    dim: "#145D73",
    glow: "rgba(34, 230, 255, 0.65)",
  },
  karigar: {
    bg: "#031008",
    fg: "#4EFF86",
    dim: "#1A6434",
    glow: "rgba(56, 255, 122, 0.65)",
  },
  valetos: {
    bg: "#031110",
    fg: "#3EE8D0",
    dim: "#145D54",
    glow: "rgba(45, 212, 191, 0.65)",
  },
  "festum-informaticae": {
    bg: "#040E12",
    fg: "#67E8F9",
    dim: "#164E63",
    glow: "rgba(103, 232, 249, 0.6)",
  },
  mindmantra: {
    bg: "#100B04",
    fg: "#FBBF24",
    dim: "#78350F",
    glow: "rgba(251, 191, 36, 0.6)",
  },
  "who-touched-my-tarball": {
    bg: "#031008",
    fg: "#4EFF86",
    dim: "#1A6434",
    glow: "rgba(56, 255, 122, 0.65)",
  },
  urvara: {
    bg: "#030E14",
    fg: "#4AE8FF",
    dim: "#145D73",
    glow: "rgba(34, 230, 255, 0.65)",
  },
  sangam: {
    bg: "#090916",
    fg: "#A5B4FC",
    dim: "#474A85",
    glow: "rgba(129, 140, 248, 0.55)",
  },
};

function drawGrid(ctx: CanvasRenderingContext2D, color: string, step = 16) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.35;
  for (let x = 0; x < W; x += step) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, H);
    ctx.stroke();
  }
  for (let y = 0; y < H; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(W, y + 0.5);
    ctx.stroke();
  }
  ctx.restore();
}

function drawTerminalScreen(
  ctx: CanvasRenderingContext2D,
  slug: string,
  t: number
) {
  const pal = PALETTES[slug] ?? PALETTES.beatiq;
  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, W, H);

  drawGrid(ctx, pal.dim, 20);

  ctx.fillStyle = pal.fg;
  ctx.strokeStyle = pal.fg;
  ctx.shadowColor = pal.glow;
  ctx.shadowBlur = 6;
  ctx.font = "bold 9px monospace";

  if (slug === "beatiq") {
    ctx.fillText("BEATIQ // GLOVE CONCEPT", 12, 20);
    ctx.strokeStyle = pal.dim;
    ctx.strokeRect(12, 28, W - 24, 72);

    // ECG waveform
    ctx.strokeStyle = pal.fg;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    const phase = (t * 48) % 60;
    for (let x = 14; x < W - 14; x += 2) {
      const p = (x + phase) % 60;
      let yOff = 0;
      if (p > 14 && p < 20) yOff = -4;
      else if (p >= 20 && p < 24) yOff = 6;
      else if (p >= 24 && p < 28) yOff = -26;
      else if (p >= 28 && p < 32) yOff = 12;
      else if (p >= 38 && p < 46) yOff = -7;
      const y = 66 + yOff;
      if (x === 14) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // The proposal lists ECG as an optional module.
    ctx.font = "bold 10px monospace";
    ctx.fillText("SIMULATED ECG", 14, 120);
    ctx.fillText("OPTIONAL AD8232", 132, 120);

    // Block schematic
    ctx.lineWidth = 1;
    ctx.strokeStyle = pal.dim;
    ctx.strokeRect(14, 134, 52, 24);
    ctx.strokeRect(92, 134, 52, 24);
    ctx.strokeRect(170, 134, 54, 24);
    ctx.font = "8px monospace";
    ctx.fillText("SENSOR", 24, 149);
    ctx.fillText("ESP32", 104, 149);
    ctx.fillText("PHONE", 185, 149);
    ctx.beginPath();
    ctx.moveTo(66, 146);
    ctx.lineTo(92, 146);
    ctx.moveTo(144, 146);
    ctx.lineTo(170, 146);
    ctx.stroke();
  } else if (slug === "medsimplify") {
    ctx.fillText("DOC_SCANNER: DISCHARGE_SUMMARY.TXT", 12, 20);
    // Bounding boxes around OCR regions
    ctx.lineWidth = 1;
    ctx.strokeStyle = pal.fg;
    ctx.strokeRect(12, 28, 136, 46);
    ctx.strokeRect(154, 28, 74, 46);
    ctx.font = "8px monospace";
    ctx.fillText("OCR_BOX [0.98]", 16, 39);
    ctx.fillText("CBC / HEMOGLOBIN", 16, 52);
    ctx.fillText("14.2 g/dL [NORMAL]", 16, 65);

    ctx.fillText("ICD-10", 162, 41);
    ctx.fillText("Z00.00", 162, 54);
    ctx.fillText("PARSED", 162, 67);

    // Table readout
    ctx.strokeStyle = pal.dim;
    ctx.strokeRect(12, 84, W - 24, 78);
    ctx.fillText("TERM           STATUS    PLAIN", 18, 98);
    ctx.fillText("-------------------------------", 18, 108);
    ctx.fillText("NORMOCYTIC     OK        HEALTHY", 18, 122);
    ctx.fillText("LIPID PANEL    OK        IN RANGE", 18, 136);
    const blink = Math.floor(t * 2) % 2 === 0 ? "_" : " ";
    ctx.fillText(`SUMMARY_READY // 99.1%${blink}`, 18, 152);
  } else if (slug === "emotion-buddy") {
    ctx.fillText("EMOTION BUDDY // FACE PREVIEW", 12, 20);

    // Dot-matrix face
    const cx = W / 2;
    const cy = 68;
    const blink = Math.sin(t * 2.2) > 0.94;
    ctx.fillStyle = pal.fg;
    // Left & right eyes
    for (let dx = -3; dx <= 3; dx++) {
      for (let dy = -3; dy <= 3; dy++) {
        if (blink && dy !== 0) continue;
        if (dx * dx + dy * dy <= 9) {
          ctx.fillRect(cx - 28 + dx * 3, cy - 10 + dy * 3, 2, 2);
          ctx.fillRect(cx + 28 + dx * 3, cy - 10 + dy * 3, 2, 2);
        }
      }
    }
    // Smile arc
    for (let x = -22; x <= 22; x += 4) {
      const y = Math.round(12 - (x * x) / 48);
      ctx.fillRect(cx + x, cy + y, 3, 3);
    }

    // FFT waveform below
    ctx.strokeStyle = pal.dim;
    ctx.strokeRect(14, 108, W - 28, 52);
    ctx.fillStyle = pal.fg;
    for (let i = 0; i < 24; i++) {
      const h = 6 + Math.abs(Math.sin(t * 4 + i * 0.45)) * 34;
      ctx.fillRect(20 + i * 8.5, 154 - h, 5, h);
    }
  } else if (slug === "karigar") {
    ctx.fillText("SPEECH_RECOGNITION // INPUT: ACTIVE", 12, 20);

    // Spectrogram waterfall
    ctx.strokeStyle = pal.dim;
    ctx.strokeRect(12, 28, W - 24, 72);
    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 26; col++) {
        const energy =
          Math.sin(col * 0.35 + t * 3 + row * 0.6) *
          Math.cos(row * 0.4 - t * 2);
        if (energy > 0.15) {
          ctx.globalAlpha = Math.min(1, 0.35 + energy);
          ctx.fillRect(16 + col * 8, 34 + row * 6.5, 6, 4.5);
        }
      }
    }
    ctx.globalAlpha = 1;

    // Speech envelope
    ctx.strokeStyle = pal.fg;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let x = 14; x < W - 14; x += 3) {
      const env =
        Math.sin(x * 0.08 + t * 5) * Math.sin(x * 0.21 - t * 3) * 18;
      const y = 132 + env;
      if (x === 14) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.font = "8px monospace";
    ctx.fillText("VAD: DETECTED // LLM_PIPELINE_READY", 14, 162);
  } else if (slug === "valetos") {
    ctx.fillText("VALET_OS v2.0 // POS_TERM", 12, 20);

    // Pixelated QR matrix on left
    ctx.strokeStyle = pal.dim;
    ctx.strokeRect(12, 30, 74, 74);
    const seedPattern = [
      [1, 1, 1, 0, 1, 1, 1],
      [1, 0, 1, 1, 1, 0, 1],
      [1, 1, 1, 0, 1, 1, 1],
      [0, 1, 0, 1, 0, 1, 0],
      [1, 1, 1, 1, 0, 1, 1],
      [1, 0, 1, 0, 1, 0, 1],
      [1, 1, 1, 0, 1, 1, 1],
    ];
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (seedPattern[r][c]) {
          ctx.fillRect(20 + c * 8.5, 38 + r * 8.5, 7, 7);
        }
      }
    }

    // Tabular status on right
    ctx.font = "bold 9px monospace";
    ctx.fillText("[P-04] ACTIVE", 98, 44);
    ctx.font = "8px monospace";
    ctx.fillText("BAY_A1: OCCUPIED", 98, 60);
    ctx.fillText("BAY_A2: FREE", 98, 74);
    ctx.fillText("BAY_P4: RESERVED", 98, 88);

    ctx.strokeStyle = pal.dim;
    ctx.strokeRect(12, 114, W - 24, 48);
    ctx.fillText("TICKET #9402 // CHECK-IN SUCCESS", 18, 132);
    const blink = Math.floor(t * 2) % 2 === 0 ? "_" : " ";
    ctx.fillText(`QR_TOKEN_VERIFIED // 12ms${blink}`, 18, 148);
  } else if (slug === "sangam") {
    ctx.fillText("SANGAM // CAMPUS WORKSPACE", 12, 20);
    ctx.strokeStyle = pal.dim;
    ["EXPLORE", "APPLY", "JOIN", "BUILD"].forEach((label, step) => {
      const x = 16 + step * 51;
      const y = 44 + step * 25;
      ctx.strokeRect(x, y, 54, 24);
      ctx.fillText(label, x + 6, y + 15);
    });
    ctx.fillText("TEAM / TASKS / MILESTONES", 16, 162);
  } else {
    ctx.fillText(`${slug.toUpperCase()} // NODE_READY`, 12, 22);
    ctx.strokeStyle = pal.dim;
    ctx.strokeRect(12, 32, W - 24, 128);
    ctx.font = "8px monospace";
    ctx.fillText("STATUS: ONLINE", 20, 54);
    ctx.fillText("SIGNAL: LOCKED", 20, 72);
    ctx.fillText("MEM_BUS: NOMINAL", 20, 90);
    for (let i = 0; i < 12; i++) {
      const h = 10 + Math.abs(Math.sin(t * 3 + i * 0.5)) * 28;
      ctx.fillRect(20 + i * 16, 148 - h, 10, h);
    }
  }
  ctx.shadowBlur = 0;
}

// Precompute spherical convex fisheye barrel-distortion + RGB fringe LUT once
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

      // Convex barrel distortion: center bulges, edges curve inward
      const warp = 0.78 + 0.28 * r2;
      const sample = (scale: number) => {
        const sx = Math.round(((nx * warp * scale + 1) * 0.5) * (W - 1));
        const sy = Math.round(((ny * warp * scale + 1) * 0.5) * (H - 1));
        if (sx < 0 || sx >= W || sy < 0 || sy >= H) return -1;
        return (sy * W + sx) * 4;
      };

      rLut[idx] = sample(1 + 0.022 * r2);
      gLut[idx] = sample(1);
      bLut[idx] = sample(1 - 0.022 * r2);

      // Curved tube superellipse mask + horizontal scanline modulation
      const tube = Math.pow(Math.abs(nx), 4.2) + Math.pow(Math.abs(ny), 4.2);
      const edgeFade = Math.max(0, Math.min(1, 1 - (tube - 0.85) * 3.2));
      const scanline = y % 3 === 0 ? 0.56 : 1.0;
      vigLut[idx] = edgeFade * scanline;
    }
  }
})();

export function CrtMonitorPreview({
  slug,
  className = "",
}: CrtMonitorPreviewProps) {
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

    let visible = false;
    let raf = 0;
    let lastDraw = 0;
    let seed = 1337;

    const renderFrame = (t: number) => {
      drawTerminalScreen(octx, slug, t);
      const src = octx.getImageData(0, 0, W, H).data;

      for (let i = 0; i < LUT_SIZE; i++) {
        const vig = vigLut[i];
        const o = i * 4;
        if (vig <= 0.01) {
          out[o] = 4;
          out[o + 1] = 5;
          out[o + 2] = 7;
          out[o + 3] = 255;
          continue;
        }
        seed = (seed * 1664525 + 1013904223) | 0;
        const grain = ((seed >> 24) & 15) - 7;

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

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (now - lastDraw >= 66) {
        lastDraw = now;
        renderFrame(now / 1000);
      }
      raf = requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === "undefined") {
      renderFrame(0);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && reduced) {
          renderFrame(0);
          io.disconnect();
          return;
        }
        if (visible && !raf) {
          lastDraw = 0;
          raf = requestAnimationFrame(tick);
        } else if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { rootMargin: "96px 0px" }
    );
    io.observe(canvas);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [slug]);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#050608] p-1.5 shadow-[inset_0_2px_14px_rgba(0,0,0,0.95)] ${className}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#040507]">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          aria-hidden="true"
          className="block size-full object-cover"
        />
        {/* Curved CRT glass tube specular catchlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-lg"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 28% 18%, rgba(255,255,255,0.09) 0%, transparent 65%), radial-gradient(ellipse 95% 95% at 50% 50%, transparent 60%, rgba(0,0,0,0.55) 100%)",
          }}
        />
      </div>
    </div>
  );
}
export default CrtMonitorPreview;
