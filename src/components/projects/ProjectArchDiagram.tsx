interface NodeSpec {
  title: string;
  sub: string;
}

interface ProjectArchDiagramProps {
  slug: string;
}

const PIPELINES: Record<string, [NodeSpec, NodeSpec, NodeSpec, NodeSpec]> = {
  beatiq: [
    { title: "Wearable Sensors", sub: "Glove hardware input" },
    { title: "Signal Acquisition", sub: "Embedded microcontroller" },
    { title: "AI Analysis", sub: "Preventive health logic" },
    { title: "Monitoring Output", sub: "IoT telemetry view" },
  ],
  medsimplify: [
    { title: "Medical Report", sub: "Document input" },
    { title: "OCR Extraction", sub: "Text recognition" },
    { title: "Language Model", sub: "Clinical simplification" },
    { title: "Plain Summary", sub: "Patient-readable output" },
  ],
  "emotion-buddy": [
    { title: "Voice Input", sub: "Microphone capture" },
    { title: "Raspberry Pi", sub: "Local compute host" },
    { title: "AI Integration", sub: "Conversational response" },
    { title: "Animated Display", sub: "Expressive companion UI" },
  ],
  karigar: [
    { title: "Speech Input", sub: "Audio capture" },
    { title: "Speech Recognition", sub: "Transcription layer" },
    { title: "Language Model", sub: "Intent & reasoning" },
    { title: "Voice Output", sub: "Synthesized response" },
  ],
  valetos: [
    { title: "QR Scan", sub: "Vehicle check-in" },
    { title: "Web Application", sub: "Request routing" },
    { title: "Valet State", sub: "Bay & ticket tracking" },
    { title: "Digital Handoff", sub: "Retrieval confirmation" },
  ],
  "festum-informaticae": [
    { title: "Festival Portal", sub: "Public web frontend" },
    { title: "Event Infrastructure", sub: "Registration & scheduling" },
    { title: "Organising Ops", sub: "Live coordination" },
    { title: "Participant View", sub: "Event updates & access" },
  ],
  mindmantra: [
    { title: "User Query", sub: "Web chat input" },
    { title: "Local Host", sub: "Self-hosted runtime" },
    { title: "Local AI Model", sub: "Private inference" },
    { title: "Guided Response", sub: "Arogyam Foundation" },
  ],
};

export function ProjectArchDiagram({ slug }: ProjectArchDiagramProps) {
  const nodes = PIPELINES[slug] ?? PIPELINES.beatiq;

  return (
    <div className="mt-5 flex flex-col items-stretch">
      {nodes.map((node, index) => (
        <div key={node.title} className="flex flex-col items-center">
          <div className="w-full border border-[#333333] bg-[#111111] px-4 py-3">
            <p className="font-mono text-xs font-medium text-[#f5f5f7]">
              {node.title}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#787882]">
              {node.sub}
            </p>
          </div>
          {index < nodes.length - 1 && (
            <svg
              width="14"
              height="24"
              viewBox="0 0 14 24"
              aria-hidden="true"
              className="text-[#4a4a52]"
            >
              <line
                x1="7"
                y1="0"
                x2="7"
                y2="18"
                stroke="currentColor"
                strokeWidth="1"
              />
              <polyline
                points="3,14 7,19 11,14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
export default ProjectArchDiagram;
