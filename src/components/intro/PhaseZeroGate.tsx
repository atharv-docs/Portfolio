"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { portfolio } from "@/data/portfolio";
import { useTerminalUI } from "@/components/terminal/TerminalProvider";
import { cn } from "@/lib/utils";

const GLYPHS = " .,:;+░▒▓/\\01λ◈";

export function PhaseZeroGate() {
  const { introOpen, closeIntro } = useTerminalUI();
  if (!introOpen) return null;
  return <PhaseZeroOverlay closeIntro={closeIntro} />;
}

function PhaseZeroOverlay({ closeIntro }: { closeIntro: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, vx: 0, vy: 0, burst: 0 });
  const audioCtxRef = useRef<AudioContext | null>(null);
  const humGainRef = useRef<GainNode | null>(null);
  const collapseTimerRef = useRef<number | null>(null);

  const [visibleLogs, setVisibleLogs] = useState(1);
  const [collapsing, setCollapsing] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const playClickTone = useCallback(
    (freq = 640, duration = 0.045) => {
      if (!audioEnabled || typeof window === "undefined") return;
      try {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtor) return;
        const ctx = audioCtxRef.current ?? new AudioCtor();
        audioCtxRef.current = ctx;
        if (ctx.state === "suspended") {
          void ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.025, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
      } catch {
        // Ignore audio errors when blocked by browser autoplay policy
      }
    },
    [audioEnabled]
  );

  const stopAudio = useCallback(() => {
    if (humGainRef.current && audioCtxRef.current) {
      try {
        humGainRef.current.gain.setTargetAtTime(
          0,
          audioCtxRef.current.currentTime,
          0.03
        );
      } catch {
        // Ignore cleanup errors
      }
    }
    if (audioCtxRef.current) {
      void audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
      humGainRef.current = null;
    }
  }, []);

  const toggleAudio = useCallback(() => {
    if (audioEnabled) {
      stopAudio();
      setAudioEnabled(false);
      return;
    }

    try {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtor) {
        const ctx = new AudioCtor();
        audioCtxRef.current = ctx;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(60, ctx.currentTime);
        gain.gain.setValueAtTime(0.014, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        humGainRef.current = gain;
      }
    } catch {
      // Ignore Web Audio initialization failures
    }
    setAudioEnabled(true);
  }, [audioEnabled, stopAudio]);

  const handleSkipImmediate = useCallback(() => {
    if (collapseTimerRef.current !== null) {
      window.clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = null;
    }
    stopAudio();
    closeIntro();
  }, [closeIntro, stopAudio]);

  const handleEnterSystem = useCallback(() => {
    if (collapsing) return;
    playClickTone(880, 0.08);
    setCollapsing(true);
    collapseTimerRef.current = window.setTimeout(() => {
      collapseTimerRef.current = null;
      stopAudio();
      closeIntro();
    }, 520);
  }, [closeIntro, collapsing, playClickTone, stopAudio]);

  useEffect(() => {
    const total = portfolio.phaseZero.bootLogs.length;
    const interval = window.setInterval(() => {
      setVisibleLogs((prev) => {
        if (prev >= total) {
          window.clearInterval(interval);
          return total;
        }
        return prev + 1;
      });
    }, 220);

    return () => {
      window.clearInterval(interval);
      if (collapseTimerRef.current !== null) {
        window.clearTimeout(collapseTimerRef.current);
        collapseTimerRef.current = null;
      }
      stopAudio();
    };
  }, [stopAudio]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleSkipImmediate();
      } else if (event.key === "Enter") {
        const target = event.target;
        if (
          target instanceof Element &&
          target.closest("button, a, input, textarea")
        ) {
          return;
        }
        event.preventDefault();
        handleEnterSystem();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleEnterSystem, handleSkipImmediate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const cellW = 16;
    const cellH = 20;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawFrame = (now: number) => {
      const t = now * 0.0012;
      const cols = Math.ceil(width / cellW);
      const rows = Math.ceil(height / cellH);
      const ptr = pointerRef.current;
      ptr.burst *= 0.92;

      ctx.fillStyle = "#08080A";
      ctx.fillRect(0, 0, width, height);
      ctx.font = '12px "JetBrains Mono", ui-monospace, monospace';
      ctx.textBaseline = "top";

      const glitchSliceRow =
        ptr.burst > 0.15 ? Math.floor((Math.sin(now * 0.09) * 0.5 + 0.5) * rows) : -1;

      for (let r = 0; r < rows; r++) {
        const ny = r / Math.max(rows, 1);
        const isGlitchRow = Math.abs(r - glitchSliceRow) <= 1;

        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(cols, 1);
          const dx = nx - ptr.x;
          const dy = ny - ptr.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const wave =
            Math.sin(c * 0.22 + t * 1.4 + Math.cos(r * 0.18 - t * 0.9)) * 0.5 +
            0.5;
          const ripple = Math.exp(-dist * 5.2) * Math.sin(dist * 28 - t * 6) * 0.5;
          const density = Math.max(
            0,
            Math.min(0.999, wave * 0.55 + Math.exp(-dist * 4) * 0.42 + ripple * 0.25)
          );

          if (density < 0.22) continue;

          const glyphIdx = Math.floor(density * (GLYPHS.length - 1));
          const glyph = GLYPHS[glyphIdx];
          const px = c * cellW + (isGlitchRow ? ptr.burst * 6 : 0);
          const py = r * cellH;

          if (isGlitchRow && ptr.burst > 0.25) {
            ctx.fillStyle = "rgba(59, 130, 246, 0.42)";
            ctx.fillText(glyph, px - 2, py);
            ctx.fillStyle = "rgba(124, 58, 237, 0.35)";
            ctx.fillText(glyph, px + 2, py);
          }

          const alpha = 0.08 + density * 0.36;
          ctx.fillStyle =
            dist < 0.18
              ? `rgba(244, 244, 246, ${Math.min(0.68, alpha + 0.2)})`
              : `rgba(156, 163, 175, ${alpha})`;
          ctx.fillText(glyph, px, py);
        }
      }

      if (!reducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    animationFrameId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="System boot introduction"
      onPointerMove={(e) => {
        const nx = e.clientX / Math.max(window.innerWidth, 1);
        const ny = e.clientY / Math.max(window.innerHeight, 1);
        const dx = nx - pointerRef.current.x;
        const dy = ny - pointerRef.current.y;
        pointerRef.current = {
          x: nx,
          y: ny,
          vx: dx,
          vy: dy,
          burst: Math.min(1, pointerRef.current.burst + Math.hypot(dx, dy) * 3.5),
        };
      }}
      className={cn(
        "fixed inset-0 z-100 h-dvh w-full overflow-hidden bg-[#08080A] font-mono text-[#F4F4F6] select-none",
        collapsing && "crt-collapse-active"
      )}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div className="crt-scanlines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="crt-vignette pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] tracking-wider text-[#9CA3AF]">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-[#3B82F6]" />
            <span>CRT-NODE // 60HZ PHOSPHOR</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleAudio}
              className="pressable rounded border border-[#1E2028] bg-[#0B0B0D]/80 px-2.5 py-1 text-[11px] text-[#9CA3AF] hover:border-[#3B82F6]/60 hover:text-[#F4F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              {audioEnabled ? "[ AUDIO: ON ]" : "[ AUDIO: OFF ]"}
            </button>
            <button
              type="button"
              onClick={handleSkipImmediate}
              className="pressable rounded border border-[#1E2028] bg-[#0B0B0D]/80 px-2.5 py-1 text-[11px] text-[#F4F4F6] hover:border-[#3B82F6]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              {portfolio.phaseZero.skipLabel}
            </button>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6 rounded-xl border border-[#1E2028]/90 bg-[#08080A]/80 p-6 backdrop-blur-xs sm:p-10">
          <div className="w-full space-y-1.5 text-xs text-[#9CA3AF]">
            {portfolio.phaseZero.bootLogs.slice(0, visibleLogs).map((line) => (
              <div key={line} className="flex items-center gap-2">
                <span className="text-[#3B82F6]">[OK]</span>
                <span>{line}</span>
              </div>
            ))}
          </div>

          <div className="h-px w-full bg-[#1E2028]" />

          <div className="space-y-2">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#F4F4F6] sm:text-5xl">
              {portfolio.phaseZero.headline}
            </h1>
            <p className="text-xs tracking-[0.18em] text-[#9CA3AF] sm:text-sm">
              {"// "}
              {portfolio.phaseZero.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleEnterSystem}
              onMouseEnter={() => {
                pointerRef.current.burst = 0.65;
                playClickTone(520, 0.03);
              }}
              className="pressable rounded-md border border-[#F4F4F6]/80 bg-[#F4F4F6] px-5 py-2.5 text-xs font-medium tracking-wider text-[#08080A] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              {portfolio.phaseZero.enterLabel}
            </button>
            <span className="text-[11px] text-[#6B7280]">
              Press Enter to boot · Esc to skip
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6B7280]">
          <span>ATHARV.SYS // SESSION READY</span>
          <span>MOVE POINTER TO PERTURB FIELD</span>
        </div>
      </div>
    </div>
  );
}
