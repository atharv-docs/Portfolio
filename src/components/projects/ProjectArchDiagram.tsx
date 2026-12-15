interface NodeSpec {
  title: string;
  sub: string;
}

interface ProjectArchDiagramProps {
  slug: string;
}

// 5-node serpentine layout:
// Row 1: [0] -> [1] -> [2]
// Row 2:               [3] (under [2])
// Row 3: [4] --------> [5] (or [4] <- [3], [4] -> [5])
type Serpentine6 = [NodeSpec, NodeSpec, NodeSpec, NodeSpec, NodeSpec, NodeSpec];

const PIPELINES: Record<string, Serpentine6> = {
  beatiq: [
    { title: "Wearable Sensors", sub: "Glove input" },
    { title: "Signal Conditioning", sub: "Analog & filtering" },
    { title: "Microcontroller", sub: "Embedded acquisition" },
    { title: "Edge AI Model", sub: "Anomaly inference" },
    { title: "IoT Telemetry", sub: "Wireless stream" },
    { title: "Health Monitor", sub: "Preventive alerts" },
  ],
  medsimplify: [
    { title: "Medical Report", sub: "Document upload" },
    { title: "OCR Engine", sub: "Text extraction" },
    { title: "Term Parser", sub: "Clinical entities" },
    { title: "Language Model", sub: "Plain-language pass" },
    { title: "Structured Output", sub: "Sectioned summary" },
    { title: "Patient View", sub: "Readable report" },
  ],
  "emotion-buddy": [
    { title: "Voice Input", sub: "Mic capture" },
    { title: "Speech-to-Text", sub: "Audio parsing" },
    { title: "Raspberry Pi", sub: "Local host" },
    { title: "AI Engine", sub: "Dialog & intent" },
    { title: "Emotion State", sub: "Mood mapping" },
    { title: "Display & Voice", sub: "Animated companion" },
  ],
  karigar: [
    { title: "Audio Capture", sub: "Voice input" },
    { title: "VAD & Cleanup", sub: "Speech framing" },
    { title: "Speech Recognition", sub: "ASR transcription" },
    { title: "Language Model", sub: "Reasoning & context" },
    { title: "Response Builder", sub: "Action & reply" },
    { title: "Voice Synthesis", sub: "Spoken output" },
  ],
  valetos: [
    { title: "QR Check-In", sub: "Guest scan" },
    { title: "Web Frontend", sub: "Mobile entry" },
    { title: "Ticket Service", sub: "Session creation" },
    { title: "Bay Allocation", sub: "Slot state" },
    { title: "Valet Queue", sub: "Retrieval ping" },
    { title: "Digital Handoff", sub: "Verified exit" },
  ],
  "festum-informaticae": [
    { title: "Event Portal", sub: "Public site" },
    { title: "Registration", sub: "Participant flow" },
    { title: "Infra Router", sub: "Event systems" },
    { title: "Schedule Sync", sub: "Live updates" },
    { title: "Team Ops", sub: "Organising tools" },
    { title: "Festival Live", sub: "On-site delivery" },
  ],
  mindmantra: [
    { title: "User Prompt", sub: "Chat interface" },
    { title: "Local Gateway", sub: "Private routing" },
    { title: "Context Layer", sub: "Foundation scope" },
    { title: "Local LLM", sub: "Self-hosted runtime" },
    { title: "Safety Filter", sub: "Response check" },
    { title: "Guided Reply", sub: "Arogyam output" },
  ],
};

function ArchNode({ node }: { node: NodeSpec }) {
  return (
    <div className="flex h-full flex-col justify-center border border-[#333333] bg-[#111111] px-2.5 py-2">
      <p className="font-mono text-[11px] font-medium leading-tight text-[#f5f5f7]">
        {node.title}
      </p>
      <p className="mt-1 font-mono text-[10px] leading-tight text-[#787882]">
        {node.sub}
      </p>
    </div>
  );
}

export function ProjectArchDiagram({ slug }: ProjectArchDiagramProps) {
  const n = PIPELINES[slug] ?? PIPELINES.beatiq;

  return (
    <div className="mt-5 select-none">
      {/* Row 1: Node 0 -> Node 1 -> Node 2 */}
      <div className="grid grid-cols-[1fr_18px_1fr_18px_1fr] items-center">
        <ArchNode node={n[0]} />
        <svg viewBox="0 0 18 12" className="h-3 w-[18px] text-[#52525b]" aria-hidden="true">
          <line x1="0" y1="6" x2="14" y2="6" stroke="currentColor" strokeWidth="1" />
          <polyline points="11,3 15,6 11,9" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        <ArchNode node={n[1]} />
        <svg viewBox="0 0 18 12" className="h-3 w-[18px] text-[#52525b]" aria-hidden="true">
          <line x1="0" y1="6" x2="14" y2="6" stroke="currentColor" strokeWidth="1" />
          <polyline points="11,3 15,6 11,9" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        <ArchNode node={n[2]} />
      </div>

      {/* Connector down on right column (Node 2 -> Node 3) */}
      <div className="grid grid-cols-[1fr_18px_1fr_18px_1fr]">
        <div className="col-start-5 flex justify-center">
          <svg viewBox="0 0 12 22" className="h-[22px] w-3 text-[#52525b]" aria-hidden="true">
            <line x1="6" y1="0" x2="6" y2="18" stroke="currentColor" strokeWidth="1" />
            <polyline points="3,15 6,19 9,15" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </div>

      {/* Row 2: [Node 3] on right */}
      <div className="grid grid-cols-[1fr_18px_1fr_18px_1fr] items-stretch">
        <div className="col-span-3 flex items-end pb-1">
          {/* Orthogonal elbow from left of Node 3 down to Node 4 */}
          <svg viewBox="0 0 220 36" className="h-9 w-full text-[#52525b]" preserveAspectRatio="none" aria-hidden="true">
            <polyline
              points="220,18 65,18 65,33"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        <div className="col-start-5">
          <ArchNode node={n[3]} />
        </div>
      </div>

      {/* Down arrow into Node 4 on left */}
      <div className="grid grid-cols-[1fr_18px_1fr_18px_1fr]">
        <div className="col-start-1 flex justify-center">
          <svg viewBox="0 0 12 16" className="h-4 w-3 text-[#52525b]" aria-hidden="true">
            <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" strokeWidth="1" />
            <polyline points="3,9 6,13 9,9" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </div>

      {/* Row 3: Node 4 -> Node 5 */}
      <div className="grid grid-cols-[1.2fr_28px_1.2fr] items-center">
        <ArchNode node={n[4]} />
        <svg viewBox="0 0 28 12" className="h-3 w-7 text-[#52525b]" aria-hidden="true">
          <line x1="0" y1="6" x2="23" y2="6" stroke="currentColor" strokeWidth="1" />
          <polyline points="20,3 24,6 20,9" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        <ArchNode node={n[5]} />
      </div>
    </div>
  );
}
export default ProjectArchDiagram;
