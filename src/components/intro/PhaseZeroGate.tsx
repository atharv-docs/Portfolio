"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTerminalUI } from "@/components/terminal/TerminalProvider";
import { cn } from "@/lib/utils";

const ENTITY_CHARS = " .:-=+*#%@▖▗▘▙▚▛▜▝▞▟░▒▓█";

const BOOT_SEQUENCE = [
  { delay: 0, text: "BIOS CHECK... OK", kind: "normal" as const },
  { delay: 260, text: "MOUNTING NEURAL_CORE... OK", kind: "normal" as const },
  { delay: 540, text: "LOADING ATHARV.SYS...", kind: "normal" as const },
  {
    delay: 900,
    text: "[!] ANOMALY DETECTED // SIGNAL OVERRIDE",
    kind: "anomaly" as const,
  },
];

export function PhaseZeroGate() {
  const { introOpen, closeIntro } = useTerminalUI();
  if (!introOpen) return null;
  return <PhaseZeroOverlay closeIntro={closeIntro} />;
}

function PhaseZeroOverlay({ closeIntro }: { closeIntro: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({
    targetX: 0.5,
    targetY: 0.48,
    smoothX: 0.5,
    smoothY: 0.48,
    glitch: 0,
  });
  const stageRef = useRef<"boot" | "anomaly" | "entity">("boot");
  const shutdownTimerRef = useRef<number | null>(null);

  const [visibleLines, setVisibleLines] = useState(1);
  const [stage, setStage] = useState<"boot" | "anomaly" | "entity">("boot");
  const [shuttingDown, setShuttingDown] = useState(false);

  const handleSkip = useCallback(() => {
    if (shutdownTimerRef.current !== null) {
      window.clearTimeout(shutdownTimerRef.current);
      shutdownTimerRef.current = null;
    }
    closeIntro();
  }, [closeIntro]);

  const handleInitialize = useCallback(() => {
    if (shuttingDown) return;
    pointerRef.current.glitch = 1;
    setShuttingDown(true);
    shutdownTimerRef.current = window.setTimeout(() => {
      shutdownTimerRef.current = null;
      closeIntro();
    }, 650);
  }, [closeIntro, shuttingDown]);

  // Stage 1 -> Stage 2 timeline (0.0s - 1.4s), then holds indefinitely for user input
  useEffect(() => {
    const timers: number[] = [];

    BOOT_SEQUENCE.forEach((step, idx) => {
      if (idx === 0) return;
      timers.push(
        window.setTimeout(() => {
          setVisibleLines(idx + 1);
          if (step.kind === "anomaly") {
            stageRef.current = "anomaly";
            pointerRef.current.glitch = 1;
            setStage("anomaly");
          }
        }, step.delay)
      );
    });

    timers.push(
      window.setTimeout(() => {
        stageRef.current = "entity";
        pointerRef.current.glitch = 0.85;
        setStage("entity");
      }, 1400)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      if (shutdownTimerRef.current !== null) {
        window.clearTimeout(shutdownTimerRef.current);
        shutdownTimerRef.current = null;
      }
    };
  }, []);

  // Keyboard shortcuts: Enter initializes (unless focused on Skip), Escape skips
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleSkip();
      } else if (event.key === "Enter") {
        const target = event.target;
        if (target instanceof Element && target.closest("button, a, input, textarea")) {
          return;
        }
        event.preventDefault();
        handleInitialize();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleInitialize, handleSkip]);

  // Procedural CRT + Giant ASCII Cybernetic Entity with Cursor-Tracking Eyes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;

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
      const t = now * 0.001;
      const cellW = width < 640 ? 10 : 12;
      const cellH = width < 640 ? 15 : 17;
      const cols = Math.ceil(width / cellW);
      const rows = Math.ceil(height / cellH);

      const ptr = pointerRef.current;
      // Gentle idle drift when cursor hasn't moved recently (especially mobile)
      const idleDriftX = 0.5 + Math.sin(t * 0.65) * 0.08;
      const idleDriftY = 0.48 + Math.cos(t * 0.45) * 0.05;
      const goalX = ptr.targetX || idleDriftX;
      const goalY = ptr.targetY || idleDriftY;

      ptr.smoothX += (goalX - ptr.smoothX) * 0.14;
      ptr.smoothY += (goalY - ptr.smoothY) * 0.14;
      ptr.glitch *= 0.91;

      ctx.fillStyle = "#050507";
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${cellH - 3}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textBaseline = "top";

      const currentStage = stageRef.current;
      const entityOpacity =
        currentStage === "boot" ? 0.08 : currentStage === "anomaly" ? 0.48 : 1;

      // Occasional rapid blink (~every 4.2s)
      const blinkCycle = t % 4.2;
      const isBlinking = blinkCycle > 4.08;

      // Normalized eye centers in viewport space
      const aspect = width / Math.max(height, 1);
      const scaleX = aspect < 1 ? 1.05 : 1.0 / Math.min(aspect, 1.85);
      const cx = 0.5;
      const cy = 0.44;
      const eyeOffsetX = 0.105 / Math.max(scaleX, 0.55);
      const eyeY = cy - 0.04;
      const leftEye = { x: cx - eyeOffsetX, y: eyeY };
      const rightEye = { x: cx + eyeOffsetX, y: eyeY };

      // Cursor tracking pupil offset
      const lookDx = Math.max(-1, Math.min(1, (ptr.smoothX - 0.5) * 2.2));
      const lookDy = Math.max(-1, Math.min(1, (ptr.smoothY - 0.46) * 2.2));
      const pupilShiftX = lookDx * (0.016 / Math.max(scaleX, 0.55));
      const pupilShiftY = lookDy * 0.014;

      const glitchRow =
        ptr.glitch > 0.12
          ? Math.floor(((Math.sin(now * 0.13) + 1) * 0.5) * rows)
          : -10;

      for (let r = 0; r < rows; r++) {
        const ny = r / Math.max(rows, 1);
        const isGlitchBand = Math.abs(r - glitchRow) <= 2;
        const rowShift = isGlitchBand ? (Math.sin(r * 9 + now * 0.2) * ptr.glitch * 14) : 0;

        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(cols, 1);

          // Pointer hover ripple disturbance
          const mdx = (nx - ptr.smoothX) * aspect;
          const mdy = ny - ptr.smoothY;
          const mDist = Math.hypot(mdx, mdy);
          const ripple =
            Math.exp(-mDist * 6.5) * Math.sin(mDist * 34 - t * 8) * 0.35;

          // Eye socket check
          const dLeft = Math.hypot((nx - leftEye.x) * scaleX, (ny - leftEye.y) * 1.35);
          const dRight = Math.hypot((nx - rightEye.x) * scaleX, (ny - rightEye.y) * 1.35);
          const inSocket = dLeft < 0.046 || dRight < 0.046;

          if (inSocket && currentStage !== "boot") {
            const eyeCenter = dLeft < dRight ? leftEye : rightEye;
            const dPupil = Math.hypot(
              (nx - (eyeCenter.x + pupilShiftX)) * scaleX,
              (ny - (eyeCenter.y + pupilShiftY)) * 1.35
            );
            const px = c * cellW + rowShift;
            const py = r * cellH;

            if (isBlinking) {
              if (Math.abs(ny - eyeCenter.y) < 0.012) {
                ctx.fillStyle = `rgba(236, 236, 239, ${0.9 * entityOpacity})`;
                ctx.fillText("▀", px, py);
              }
              continue;
            }

            if (dPupil < 0.017) {
              // Glowing cybernetic pupil core
              if (ptr.glitch > 0.25) {
                ctx.fillStyle = "rgba(239, 68, 68, 0.7)";
                ctx.fillText("█", px - 2, py);
              }
              ctx.fillStyle = `rgba(56, 189, 248, ${0.98 * entityOpacity})`;
              ctx.fillText("█", px, py);
              continue;
            }

            const socketDist = Math.min(dLeft, dRight);
            if (socketDist > 0.032) {
              ctx.fillStyle = `rgba(236, 236, 239, ${0.88 * entityOpacity})`;
              ctx.fillText("▓", px, py);
            } else {
              ctx.fillStyle = `rgba(20, 20, 28, ${0.95 * entityOpacity})`;
              ctx.fillText("░", px, py);
            }
            continue;
          }

          // Procedural monumental ASCII entity field: head + visor + neck + broad shoulders
          const ex = (nx - cx) * scaleX;
          const ey = ny - cy;

          const headField =
            1.0 -
            Math.hypot(ex / 0.21, (ey + 0.02) / 0.26) +
            Math.sin(ex * 24 + t * 1.2) * 0.03;
          const crownField =
            1.0 - Math.hypot(ex / 0.25, (ey + 0.14) / 0.13);
          const torsoField =
            ny > cy + 0.16
              ? 1.0 - Math.hypot(ex / 0.44, (ey - 0.34) / 0.28)
              : 0;

          const bodyMask = Math.max(headField, crownField * 0.85, torsoField);

          // Circuit contour ribs inside entity
          const ribPattern =
            Math.sin(ex * 55 + Math.cos(ey * 38) * 1.8 + t * 1.6) * 0.5 + 0.5;
          const ambientStatic =
            (Math.sin(c * 0.43 + t * 2.1) * Math.cos(r * 0.37 - t * 1.7) + 1) *
            0.5;

          const isEntity = bodyMask > 0.12 && currentStage !== "boot";

          let density = 0;
          if (isEntity) {
            density = Math.min(
              0.999,
              Math.max(0.18, bodyMask * 0.85 + ribPattern * 0.28 + ripple)
            );
          } else {
            const bgNoise = ambientStatic * 0.32 + Math.abs(ripple) * 0.9;
            if (currentStage === "anomaly") {
              density = Math.min(0.95, bgNoise + 0.25);
            } else if (bgNoise > 0.24) {
              density = bgNoise;
            } else {
              continue;
            }
          }

          const charIdx = Math.max(
            0,
            Math.min(
              ENTITY_CHARS.length - 1,
              Math.floor(density * (ENTITY_CHARS.length - 1))
            )
          );
          const glyph = ENTITY_CHARS[charIdx];
          const px = c * cellW + rowShift;
          const py = r * cellH;

          // Chromatic aberration RGB split on glitch spikes or anomaly stage
          if ((isGlitchBand || currentStage === "anomaly") && ptr.glitch > 0.2) {
            ctx.fillStyle = "rgba(239, 68, 68, 0.35)";
            ctx.fillText(glyph, px - 2, py);
            ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
            ctx.fillText(glyph, px + 2, py);
          }

          if (isEntity) {
            const scanWave = Math.sin(ny * 28 - t * 4) * 0.08;
            const alpha = Math.min(
              0.92,
              (0.24 + bodyMask * 0.62 + scanWave) * entityOpacity
            );
            ctx.fillStyle =
              mDist < 0.16
                ? `rgba(236, 236, 239, ${Math.min(0.98, alpha + 0.22)})`
                : currentStage === "anomaly"
                  ? `rgba(74, 222, 128, ${alpha})`
                  : `rgba(212, 212, 224, ${alpha})`;
          } else {
            const alpha = Math.min(
              0.38,
              0.08 + density * 0.24 + Math.max(0, ripple) * 0.35
            );
            ctx.fillStyle =
              currentStage === "anomaly"
                ? `rgba(248, 113, 113, ${alpha})`
                : mDist < 0.14
                  ? `rgba(59, 130, 246, ${alpha + 0.2})`
                  : `rgba(142, 142, 152, ${alpha})`;
          }

          ctx.fillText(glyph, px, py);
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="System boot introduction"
      onClick={handleInitialize}
      onPointerMove={(e) => {
        const nx = e.clientX / Math.max(window.innerWidth, 1);
        const ny = e.clientY / Math.max(window.innerHeight, 1);
        const dx = nx - pointerRef.current.targetX;
        const dy = ny - pointerRef.current.targetY;
        const speed = Math.hypot(dx, dy);
        pointerRef.current.targetX = nx;
        pointerRef.current.targetY = ny;
        if (speed > 0.025) {
          pointerRef.current.glitch = Math.min(
            1,
            pointerRef.current.glitch + speed * 4.5
          );
        }
      }}
      className="fixed inset-0 z-100 h-dvh w-full cursor-pointer overflow-hidden bg-[#050507] font-mono text-[#ECECEF] select-none"
    >
      {/* CRT Screen Container (collapses vertically into horizontal beam on shutdown) */}
      <div
        className={cn(
          "relative h-full w-full origin-center",
          shuttingDown && "crt-shutdown-screen"
        )}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
        <div
          className="crt-scanlines pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div
          className="crt-vignette pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8">
          {/* Top-left telemetry & top-right [ SKIP ] */}
          <div className="flex items-center justify-between gap-4 text-[11px] tracking-wider">
            <div className="flex items-center gap-2 text-[#8E8E98]">
              <span
                className={cn(
                  "inline-block h-1.5 w-1.5 rounded-full",
                  stage === "anomaly"
                    ? "bg-red-500"
                    : stage === "entity"
                      ? "bg-[#38BDF8]"
                      : "bg-emerald-400"
                )}
              />
              <span>
                {stage === "anomaly"
                  ? "SIGNAL OVERRIDE // ANOMALY"
                  : "ATHARV.SYS // CRT-00"}
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleSkip();
              }}
              className="pressable rounded border border-white/15 bg-[#050507]/80 px-2.5 py-1 text-[11px] text-[#ECECEF] hover:border-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              [ SKIP ]
            </button>
          </div>

          {/* Stage 1 Boot + Anomaly Hijack Log Overlay */}
          <div
            className={cn(
              "pointer-events-none mx-auto w-full max-w-xl transition-opacity duration-300",
              stage === "entity" ? "opacity-0" : "opacity-100"
            )}
          >
            <div className="space-y-1.5 rounded border border-white/10 bg-[#050507]/85 p-4 text-xs sm:p-5">
              {BOOT_SEQUENCE.slice(0, visibleLines).map((line) => (
                <p
                  key={line.text}
                  className={cn(
                    "tracking-wide",
                    line.kind === "anomaly"
                      ? "font-medium text-red-400"
                      : "text-[#8E8E98]"
                  )}
                >
                  {line.text}
                </p>
              ))}
            </div>
          </div>

          {/* Bottom HUD Prompt */}
          <div className="flex flex-col items-center gap-2 pb-2 text-center">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleInitialize();
              }}
              className={cn(
                "pressable rounded border border-white/20 bg-[#050507]/85 px-4 py-2 text-[11px] tracking-[0.16em] text-[#ECECEF] transition-opacity duration-200 hover:border-white/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]",
                stage === "entity" ? "opacity-100" : "opacity-80"
              )}
            >
              [ CLICK OR PRESS ENTER TO INITIALIZE ]
            </button>
          </div>
        </div>
      </div>

      {/* Stage 3 Razor-Thin Phosphor Shutdown Beam */}
      {shuttingDown && (
        <div
          data-testid="crt-shutdown-beam"
          aria-hidden="true"
          className="crt-shutdown-beam pointer-events-none absolute inset-x-0 top-1/2 z-20 h-[2px] -translate-y-1/2 bg-gradient-to-r from-cyan-300 via-white to-cyan-300 shadow-[0_0_24px_4px_rgba(236,236,239,0.9)]"
        />
      )}
    </div>
  );
}
