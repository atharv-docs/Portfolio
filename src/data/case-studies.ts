import type { Project } from "@/data/portfolio";

export interface CaseStudyNode {
  title: string;
  sub: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string | null;
  summary: string;
  tags: string[];
  phosphorColor: string;
  crtTelemetry: {
    pipelineId: string;
    mode: string;
    subtitle: string;
    steps: [string, string, string, string];
    path: string;
    secondaryPath: string;
    metricLeft: string;
    metricRight: string;
    wireframeKind: "ecg" | "doc" | "face" | "wave" | "qr" | "grid";
  };
  overview: string;
  problem: string | null;
  solution: string | null;
  architectureNote: string | null;
  architectureNodes: [
    CaseStudyNode,
    CaseStudyNode,
    CaseStudyNode,
    CaseStudyNode,
    CaseStudyNode,
    CaseStudyNode,
  ];
  architectureComment: string;
  developmentProcess: string | null;
  techSpec: {
    categories: string;
    stack: string;
    domain: string;
  };
  links: Project["links"];
  screenshots: Project["screenshots"];
}

const CASE_STUDY_META: Record<
  string,
  Pick<
    ProjectCaseStudy,
    "phosphorColor" | "crtTelemetry" | "architectureNodes" | "architectureComment"
  >
> = {
  beatiq: {
    phosphorColor: "#4ADE80",
    crtTelemetry: {
      pipelineId: "BSAT_IQ_V1.2",
      mode: "ECG_MONITOR",
      subtitle: "Preventive wearable stream",
      steps: ["SENSORS", "ACQUIRE", "ANALYZE", "MONITOR"],
      path: "M 0 62 L 26 62 L 34 56 L 42 62 L 50 62 L 54 70 L 62 14 L 70 84 L 76 62 L 92 62 L 102 52 L 112 62 L 146 62 L 154 56 L 162 62 L 170 62 L 174 70 L 182 14 L 190 84 L 196 62 L 212 62 L 222 52 L 232 62 L 266 62 L 274 56 L 282 62 L 290 62 L 294 70 L 302 14 L 310 84 L 316 62 L 340 62 L 360 62",
      secondaryPath: "M 0 22 L 18 22 L 24 10 L 30 30 L 36 6 L 42 32 L 48 22 L 72 22 L 78 14 L 84 28 L 90 22 L 120 22",
      metricLeft: "MODE: PREVENTIVE",
      metricRight: "BUS: WEARABLE_IOT",
      wireframeKind: "ecg",
    },
    architectureNodes: [
      { title: "Wearable Sensors", sub: "Glove hardware" },
      { title: "Signal Conditioning", sub: "Embedded filtering" },
      { title: "Microcontroller", sub: "Sensor acquisition" },
      { title: "AI Inference", sub: "Health analysis" },
      { title: "IoT Telemetry", sub: "Wireless stream" },
      { title: "Monitor View", sub: "Preventive alerts" },
    ],
    architectureComment: "// Wearable sensing paired with embedded telemetry & AI analysis.",
  },
  medsimplify: {
    phosphorColor: "#FBBF24",
    crtTelemetry: {
      pipelineId: "DOC_SCANNER",
      mode: "OCR_&_LLM",
      subtitle: "Medical report simplification",
      steps: ["REPORT", "OCR_PARSE", "LLM_PASS", "SUMMARY"],
      path: "M 0 82 L 40 78 L 80 54 L 130 54 L 170 34 L 220 38 L 260 22 L 310 22 L 360 18",
      secondaryPath: "M 0 28 L 25 26 L 50 18 L 75 20 L 100 12 L 120 12",
      metricLeft: "ENGINE: OCR + LLM",
      metricRight: "OUT: PLAIN_TEXT",
      wireframeKind: "doc",
    },
    architectureNodes: [
      { title: "Medical Report", sub: "Document input" },
      { title: "OCR Engine", sub: "Text extraction" },
      { title: "Term Parser", sub: "Clinical fields" },
      { title: "Language Model", sub: "Plain translation" },
      { title: "Summary Builder", sub: "Structured sections" },
      { title: "Patient Output", sub: "Readable view" },
    ],
    architectureComment: "// OCR extraction feeds language-model simplification.",
  },
  "emotion-buddy": {
    phosphorColor: "#38BDF8",
    crtTelemetry: {
      pipelineId: "EMOTION_PI",
      mode: "VOICE_INTERACTION",
      subtitle: "Raspberry Pi companion",
      steps: ["AUDIO_IN", "RPI_HOST", "AI_CORE", "EXPRESS"],
      path: "M 0 56 C 24 56, 36 22, 60 22 C 84 22, 96 82, 120 82 C 144 82, 156 16, 180 16 C 204 16, 216 76, 240 76 C 264 76, 276 24, 300 24 C 324 24, 336 56, 360 56",
      secondaryPath: "M 0 24 L 16 12 L 32 30 L 48 8 L 64 28 L 80 14 L 96 24 L 120 20",
      metricLeft: "HOST: RASPBERRY_PI",
      metricRight: "UI: ANIMATED",
      wireframeKind: "face",
    },
    architectureNodes: [
      { title: "Voice Input", sub: "Audio capture" },
      { title: "Speech Parser", sub: "Transcription" },
      { title: "Raspberry Pi", sub: "Local compute" },
      { title: "AI Integration", sub: "Response logic" },
      { title: "State Mapper", sub: "Expressive cues" },
      { title: "Companion UI", sub: "Animations & audio" },
    ],
    architectureComment: "// Local Raspberry Pi orchestration for voice & visual feedback.",
  },
  karigar: {
    phosphorColor: "#4ADE80",
    crtTelemetry: {
      pipelineId: "KARIGAR_ASR",
      mode: "VOICE_AI_ACTIVE",
      subtitle: "Speech-to-LLM pipeline",
      steps: ["VOICE_IN", "ASR", "LLM_CORE", "TTS_OUT"],
      path: "M 0 54 L 30 54 L 46 36 L 62 72 L 78 20 L 94 84 L 110 32 L 126 68 L 142 46 L 170 54 L 210 54 L 226 24 L 242 82 L 258 14 L 274 86 L 290 34 L 306 66 L 322 48 L 360 54",
      secondaryPath: "M 0 22 L 20 14 L 40 28 L 60 10 L 80 26 L 100 16 L 120 22",
      metricLeft: "INPUT: SPEECH",
      metricRight: "STACK: LLM + ASR",
      wireframeKind: "wave",
    },
    architectureNodes: [
      { title: "Speech Input", sub: "Mic stream" },
      { title: "VAD Framing", sub: "Audio detection" },
      { title: "Speech Tech", sub: "Recognition layer" },
      { title: "Language Model", sub: "Intent & context" },
      { title: "Action Router", sub: "Assistant logic" },
      { title: "Voice Output", sub: "Spoken response" },
    ],
    architectureComment: "// End-to-end voice interaction driven by modern language models.",
  },
  valetos: {
    phosphorColor: "#38BDF8",
    crtTelemetry: {
      pipelineId: "VALET_OS",
      mode: "QR_DISPATCH",
      subtitle: "Digital valet management",
      steps: ["QR_SCAN", "TICKET", "BAY_STATE", "HANDOFF"],
      path: "M 0 80 L 60 80 L 60 50 L 130 50 L 130 24 L 210 24 L 210 46 L 280 46 L 280 18 L 360 18",
      secondaryPath: "M 0 26 L 30 26 L 30 12 L 60 12 L 60 22 L 90 22 L 90 10 L 120 10",
      metricLeft: "TOKEN: QR_BASED",
      metricRight: "APP: WEB_SYSTEM",
      wireframeKind: "qr",
    },
    architectureNodes: [
      { title: "QR Scan", sub: "Guest check-in" },
      { title: "Web Frontend", sub: "Mobile browser" },
      { title: "Ticket State", sub: "Digital record" },
      { title: "Bay Tracking", sub: "Slot allocation" },
      { title: "Retrieval Ping", sub: "Valet queue" },
      { title: "Exit Handoff", sub: "Verified release" },
    ],
    architectureComment: "// QR-first workflow replacing paper valet tickets.",
  },
  "festum-informaticae": {
    phosphorColor: "#38BDF8",
    crtTelemetry: {
      pipelineId: "FESTUM_INF",
      mode: "EVENT_INFRA",
      subtitle: "Festival web & digital ops",
      steps: ["PORTAL", "REGISTER", "SCHEDULE", "EVENT_OPS"],
      path: "M 0 78 L 50 70 L 100 54 L 150 28 L 200 22 L 250 38 L 300 18 L 360 44",
      secondaryPath: "M 0 24 L 30 20 L 60 14 L 90 18 L 120 12",
      metricLeft: "SCOPE: FESTIVAL",
      metricRight: "STACK: WEB_INFRA",
      wireframeKind: "grid",
    },
    architectureNodes: [
      { title: "Festival Site", sub: "Public portal" },
      { title: "Registrations", sub: "Participant flow" },
      { title: "Event Systems", sub: "Digital infra" },
      { title: "Live Schedule", sub: "Real-time sync" },
      { title: "Team Ops", sub: "Organiser tools" },
      { title: "Event Delivery", sub: "On-site execution" },
    ],
    architectureComment: "// Web platform and digital systems supporting festival execution.",
  },
  mindmantra: {
    phosphorColor: "#FBBF24",
    crtTelemetry: {
      pipelineId: "MINDMANTRA",
      mode: "LOCAL_LLM",
      subtitle: "Arogyam Foundation",
      steps: ["QUERY", "HOST", "LOCAL_LLM", "REPLY"],
      path: "M 0 74 L 70 68 L 130 38 L 200 38 L 250 22 L 310 26 L 360 42",
      secondaryPath: "M 0 26 L 40 22 L 80 14 L 120 18",
      metricLeft: "HOST: LOCAL",
      metricRight: "ORG: AROGYAM",
      wireframeKind: "doc",
    },
    architectureNodes: [
      { title: "User Prompt", sub: "Chat interface" },
      { title: "Local Server", sub: "Self-hosted" },
      { title: "Context Guard", sub: "Prompt framing" },
      { title: "Local LLM", sub: "Private runtime" },
      { title: "Response Stream", sub: "Text output" },
      { title: "Foundation UI", sub: "Arogyam web" },
    ],
    architectureComment: "// Self-hosted AI chatbot built for Arogyam Foundation.",
  },
  "who-touched-my-tarball": {
    phosphorColor: "#4ADE80",
    crtTelemetry: {
      pipelineId: "TARBALL_AUDIT",
      mode: "HACKTOBERFEST_26",
      subtitle: "Team HardCarry · PS-4",
      steps: ["ARCHIVE", "INSPECT", "VERIFY", "REPORT"],
      path: "M 0 76 L 55 76 L 55 48 L 125 48 L 125 28 L 210 28 L 210 52 L 285 52 L 285 22 L 360 22",
      secondaryPath: "M 0 24 L 30 18 L 60 26 L 90 12 L 120 16",
      metricLeft: "TEAM: HARDCARRY",
      metricRight: "EVENT: HACKTOBERFEST_26",
      wireframeKind: "grid",
    },
    architectureNodes: [
      { title: "Tarball Input", sub: "Archive stream" },
      { title: "Integrity Check", sub: "Layer inspection" },
      { title: "Diff Tracker", sub: "Change detection" },
      { title: "Audit Logic", sub: "PS-4 pipeline" },
      { title: "Status Output", sub: "Verification log" },
      { title: "Team Report", sub: "HardCarry build" },
    ],
    architectureComment: "// Team HardCarry Hacktoberfest 2026 Problem Statement 4.",
  },
  urvara: {
    phosphorColor: "#38BDF8",
    crtTelemetry: {
      pipelineId: "URVARA_TS",
      mode: "HACKOWEEN_BUILD",
      subtitle: "TypeScript project",
      steps: ["INPUT", "PROCESS", "ENGINE", "OUTPUT"],
      path: "M 0 72 L 60 66 L 120 42 L 180 48 L 240 26 L 300 32 L 360 20",
      secondaryPath: "M 0 22 L 30 16 L 60 20 L 90 10 L 120 14",
      metricLeft: "LANG: TYPESCRIPT",
      metricRight: "EVENT: HACKOWEEN",
      wireframeKind: "grid",
    },
    architectureNodes: [
      { title: "Client Entry", sub: "TypeScript UI" },
      { title: "State Layer", sub: "Typed models" },
      { title: "Core Logic", sub: "Hackoween flow" },
      { title: "Data Handler", sub: "App routing" },
      { title: "View Layer", sub: "Responsive render" },
      { title: "Build Output", sub: "Urvara app" },
    ],
    architectureComment: "// Built for Hackoween in TypeScript.",
  },
};

export function getProjectCaseStudy(project: Project): ProjectCaseStudy {
  const [primaryTitle, subtitle] = project.title.includes(" / ")
    ? project.title.split(" / ")
    : [project.title, null];

  const meta = CASE_STUDY_META[project.slug] ?? CASE_STUDY_META.beatiq;

  return {
    slug: project.slug,
    title: primaryTitle,
    subtitle,
    summary: project.summary,
    tags: project.categories,
    phosphorColor: meta.phosphorColor,
    crtTelemetry: meta.crtTelemetry,
    overview: project.overview,
    problem: project.problemStatement,
    solution: project.solution,
    architectureNote: project.architecture,
    architectureNodes: meta.architectureNodes,
    architectureComment: meta.architectureComment,
    developmentProcess: project.developmentProcess,
    techSpec: {
      categories: project.categories.join(", "),
      stack: project.techStack.join(", "),
      domain: project.shortLabel,
    },
    links: project.links,
    screenshots: project.screenshots,
  };
}
