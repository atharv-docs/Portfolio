import type { ProjectCaseStudy } from "@/data/case-studies";

interface ProjectTelemetrySvgProps {
  study: ProjectCaseStudy;
}

function WireframePreview({
  kind,
  color,
}: {
  kind: ProjectCaseStudy["crtTelemetry"]["wireframeKind"];
  color: string;
}) {
  if (kind === "qr") {
    return (
      <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="12" height="12" fill="none" stroke={color} strokeWidth="1.5" />
        <rect x="6" y="6" width="4" height="4" fill={color} />
        <rect x="22" y="2" width="12" height="12" fill="none" stroke={color} strokeWidth="1.5" />
        <rect x="26" y="6" width="4" height="4" fill={color} />
        <rect x="2" y="22" width="12" height="12" fill="none" stroke={color} strokeWidth="1.5" />
        <rect x="6" y="26" width="4" height="4" fill={color} />
        <rect x="20" y="20" width="4" height="4" fill={color} />
        <rect x="28" y="20" width="6" height="4" fill={color} />
        <rect x="22" y="28" width="12" height="6" fill={color} opacity="0.65" />
      </svg>
    );
  }
  if (kind === "face") {
    return (
      <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="32" height="32" fill="none" stroke={color} strokeWidth="1.2" opacity="0.5" />
        <rect x="9" y="11" width="4" height="4" fill={color} />
        <rect x="23" y="11" width="4" height="4" fill={color} />
        <path d="M 10 23 Q 18 29 26 23" fill="none" stroke={color} strokeWidth="1.8" />
      </svg>
    );
  }
  if (kind === "doc") {
    return (
      <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect x="5" y="3" width="26" height="30" fill="none" stroke={color} strokeWidth="1.2" opacity="0.65" />
        <line x1="10" y1="11" x2="26" y2="11" stroke={color} strokeWidth="1.5" />
        <line x1="10" y1="17" x2="24" y2="17" stroke={color} strokeWidth="1.2" opacity="0.7" />
        <line x1="10" y1="23" x2="20" y2="23" stroke={color} strokeWidth="1.2" opacity="0.7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
      <rect x="2" y="4" width="32" height="28" fill="none" stroke={color} strokeWidth="1.2" opacity="0.5" />
      <polyline
        points="4,18 10,18 13,10 17,26 21,8 25,24 28,18 32,18"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function ProjectTelemetrySvg({ study }: ProjectTelemetrySvgProps) {
  const { phosphorColor, crtTelemetry } = study;

  return (
    <div className="flex h-full flex-col justify-center bg-[#080808] p-5 sm:p-7">
      {/* Recessed CRT Monitor Bezel */}
      <div className="relative overflow-hidden border border-[#2A2A2A] bg-[#040405] p-3 sm:p-4">
        {/* Convex CRT Glass Frame */}
        <div
          className="relative overflow-hidden border border-[#1F1F1F] bg-[#060708] p-4"
          style={{
            boxShadow: `inset 0 0 36px rgba(0,0,0,0.92), inset 0 0 18px ${phosphorColor}14`,
          }}
        >
          {/* Scanline & curved glass reflection overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(0, 0, 0, 0.42) 2px, rgba(0, 0, 0, 0.42) 4px)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "radial-gradient(ellipse 75% 55% at 25% 15%, rgba(255,255,255,0.06) 0%, transparent 65%), radial-gradient(ellipse 95% 95% at 50% 50%, transparent 58%, rgba(0,0,0,0.65) 100%)",
            }}
          />

          {/* Top CRT Status Bar */}
          <div
            className="relative z-0 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-2.5 text-[11px] uppercase"
            style={{ fontFamily: "var(--font-jetbrains)", color: phosphorColor }}
          >
            <span>
              {crtTelemetry.pipelineId} {"//"} {crtTelemetry.mode}
            </span>
            <span className="text-[#71717A]">{crtTelemetry.subtitle}</span>
          </div>

          {/* Primary Waveform Plot */}
          <div className="relative z-0 my-3">
            <svg
              viewBox="0 0 360 100"
              className="h-28 w-full overflow-visible sm:h-32"
              role="img"
              aria-label={`${study.title} telemetry waveform`}
            >
              {[20, 45, 70, 90].map((y) => (
                <line
                  key={`h-${y}`}
                  x1="0"
                  y1={y}
                  x2="360"
                  y2={y}
                  stroke="#18181B"
                  strokeWidth="1"
                />
              ))}
              {[0, 90, 180, 270, 360].map((x) => (
                <line
                  key={`v-${x}`}
                  x1={x}
                  y1="4"
                  x2={x}
                  y2="94"
                  stroke="#18181B"
                  strokeWidth="1"
                />
              ))}
              <path
                d={crtTelemetry.path}
                fill="none"
                stroke={phosphorColor}
                strokeWidth="1.75"
                strokeLinejoin="round"
                style={{
                  filter: `drop-shadow(0 0 6px ${phosphorColor}88)`,
                }}
              />
            </svg>

            <div
              className="mt-1 flex items-center justify-between text-[10px] uppercase text-[#71717A]"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              {crtTelemetry.steps.map((step, i) => (
                <span key={step}>
                  {step}
                  {i < crtTelemetry.steps.length - 1 ? " →" : ""}
                </span>
              ))}
            </div>
          </div>

          {/* Lower 3-Part Readout */}
          <div className="relative z-0 grid grid-cols-[auto_1fr_auto] items-center gap-4 border-t border-white/[0.08] pt-3">
            <WireframePreview
              kind={crtTelemetry.wireframeKind}
              color={phosphorColor}
            />

            <div
              className="space-y-1.5 text-[10px] uppercase"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              <div className="flex flex-wrap justify-between gap-2 text-[#D4D4D8]">
                <span>{crtTelemetry.metricLeft}</span>
                <span style={{ color: phosphorColor }}>
                  {crtTelemetry.metricRight}
                </span>
              </div>
              <div className="h-1.5 w-full bg-[#141416]">
                <div
                  className="h-full w-4/5"
                  style={{ backgroundColor: phosphorColor }}
                />
              </div>
            </div>

            <svg
              viewBox="0 0 120 36"
              className="hidden h-9 w-24 sm:block"
              aria-hidden="true"
            >
              <path
                d={crtTelemetry.secondaryPath}
                fill="none"
                stroke={phosphorColor}
                strokeWidth="1.25"
                opacity="0.85"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ProjectTelemetrySvg;
