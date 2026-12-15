interface ProjectTelemetrySvgProps {
  slug: string;
}

interface TelemetrySpec {
  accent: string;
  badge: string;
  callout: string;
  axisLabels: [string, string, string, string];
  path: string;
}

const TELEMETRY: Record<string, TelemetrySpec> = {
  beatiq: {
    accent: "#4ade80",
    badge: "ECG_SIGNAL // PREVENTIVE_WEARABLE",
    callout: "Wearable pulse & cardiac waveform stream",
    axisLabels: ["T0", "T1", "T2", "T3"],
    path: "M 0 110 L 40 110 L 52 102 L 62 110 L 74 110 L 80 120 L 90 36 L 100 138 L 108 110 L 128 110 L 142 96 L 156 110 L 210 110 L 222 102 L 232 110 L 244 110 L 250 120 L 260 36 L 270 138 L 278 110 L 298 110 L 312 96 L 326 110 L 380 110 L 392 102 L 402 110 L 414 110 L 420 120 L 430 36 L 440 138 L 448 110 L 468 110 L 482 96 L 496 110 L 550 110 L 562 102 L 572 110 L 584 110 L 590 120 L 600 36 L 610 138 L 618 110 L 640 110 L 654 96 L 668 110 L 720 110",
  },
  medsimplify: {
    accent: "#fbbf24",
    badge: "OCR_PIPELINE // REPORT_SIMPLIFICATION",
    callout: "Structured text extraction & plain-language pass",
    axisLabels: ["SCAN", "OCR", "LLM", "OUT"],
    path: "M 0 140 L 60 136 L 110 92 L 170 92 L 220 58 L 290 62 L 340 42 L 420 42 L 470 74 L 540 50 L 610 38 L 720 38",
  },
  "emotion-buddy": {
    accent: "#38bdf8",
    badge: "RASPBERRY_PI // VOICE_&_EXPRESSION",
    callout: "Audio input & expressive state envelope",
    axisLabels: ["IDLE", "LISTEN", "THINK", "REACT"],
    path: "M 0 110 C 40 110, 60 60, 95 60 C 130 60, 145 145, 180 145 C 215 145, 235 45, 270 45 C 305 45, 325 135, 360 135 C 395 135, 415 55, 450 55 C 485 55, 505 140, 540 140 C 575 140, 600 72, 640 72 C 675 72, 695 110, 720 110",
  },
  karigar: {
    accent: "#4ade80",
    badge: "VOICE_AI // SPEECH_TO_LLM_TO_TTS",
    callout: "Voice activity & response synthesis trace",
    axisLabels: ["ASR", "CTX", "LLM", "TTS"],
    path: "M 0 110 L 50 110 L 70 84 L 90 132 L 110 56 L 130 148 L 150 72 L 170 128 L 190 96 L 230 110 L 310 110 L 330 64 L 350 144 L 370 44 L 390 154 L 410 68 L 430 130 L 450 94 L 490 110 L 560 110 L 580 78 L 600 134 L 620 62 L 640 140 L 660 88 L 680 110 L 720 110",
  },
  valetos: {
    accent: "#38bdf8",
    badge: "QR_DISPATCH // DIGITAL_VALET_FLOW",
    callout: "Check-in & bay state transitions",
    axisLabels: ["QR_IN", "ASSIGN", "PARK", "HANDOFF"],
    path: "M 0 145 L 90 145 L 90 95 L 180 95 L 180 50 L 300 50 L 300 85 L 420 85 L 420 40 L 540 40 L 540 115 L 640 115 L 640 60 L 720 60",
  },
  "festum-informaticae": {
    accent: "#38bdf8",
    badge: "EVENT_INFRA // FESTIVAL_SYSTEMS",
    callout: "Web portal & event infrastructure load",
    axisLabels: ["INIT", "REG", "LIVE", "WRAP"],
    path: "M 0 140 L 80 132 L 160 112 L 240 64 L 320 52 L 400 76 L 480 42 L 560 58 L 640 94 L 720 118",
  },
  mindmantra: {
    accent: "#fbbf24",
    badge: "LOCAL_LLM // AROGYAM_FOUNDATION",
    callout: "Self-hosted conversational inference cycle",
    axisLabels: ["PROMPT", "CTX", "LOCAL_LLM", "REPLY"],
    path: "M 0 130 L 120 124 L 220 72 L 340 72 L 420 48 L 540 52 L 620 90 L 720 96",
  },
};

export function ProjectTelemetrySvg({ slug }: ProjectTelemetrySvgProps) {
  const spec = TELEMETRY[slug] ?? TELEMETRY.beatiq;

  return (
    <div className="relative flex h-full min-h-[220px] flex-col justify-between bg-[#080808] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="border border-[#2a2a2a] bg-[#0e0e0e] px-2.5 py-1 font-mono text-[11px] tracking-[0.04em] text-[#a0a0ab]">
          {spec.badge}
        </span>
        <span className="font-mono text-[11px] text-[#686872]">
          {spec.callout}
        </span>
      </div>

      <svg
        viewBox="0 0 720 176"
        className="my-4 h-36 w-full overflow-visible sm:h-44"
        role="img"
        aria-label={`${slug} signal diagram`}
      >
        {/* Technical grid */}
        {[32, 72, 112, 152].map((y) => (
          <line
            key={`h-${y}`}
            x1="0"
            y1={y}
            x2="720"
            y2={y}
            stroke="#161616"
            strokeWidth="1"
          />
        ))}
        {[0, 180, 360, 540, 720].map((x) => (
          <line
            key={`v-${x}`}
            x1={x}
            y1="10"
            x2={x}
            y2="166"
            stroke="#161616"
            strokeWidth="1"
          />
        ))}

        {/* Bottom-left spectrum bars */}
        <g opacity="0.35" fill="#787882">
          {[8, 18, 28, 14, 24, 34, 16, 10, 20, 12, 6, 14, 8].map((h, i) => (
            <rect key={i} x={10 + i * 6} y={162 - h} width="3" height={h} />
          ))}
        </g>

        {/* Top-right inset mini waveform */}
        <polyline
          points="615,22 630,22 636,14 642,28 648,10 654,30 660,22 680,22 686,16 692,26 698,22 714,22"
          fill="none"
          stroke="#52525b"
          strokeWidth="1"
        />

        {/* Signal path */}
        <path
          d={spec.path}
          fill="none"
          stroke={spec.accent}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />

        {/* Callout marker */}
        <circle cx="430" cy="48" r="3" fill={spec.accent} />
        <line
          x1="430"
          y1="48"
          x2="458"
          y2="20"
          stroke="#3a3a3a"
          strokeWidth="1"
        />
        <line
          x1="458"
          y1="20"
          x2="510"
          y2="20"
          stroke="#3a3a3a"
          strokeWidth="1"
        />
      </svg>

      <div className="flex items-center justify-between border-t border-[#1f1f1f] pt-2.5 font-mono text-[11px] text-[#686872]">
        {spec.axisLabels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}
export default ProjectTelemetrySvg;
