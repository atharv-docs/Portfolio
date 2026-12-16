import type { Project } from "@/data/portfolio";

export interface CaseStudyNode {
  title: string;
  sub: string;
}

export interface ProjectArtifactLink {
  label: string;
  href: string;
  detail: string;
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
  contribution: string | null;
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
  outcome: string | null;
  artifacts: ProjectArtifactLink[];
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
      pipelineId: "BEATIQ",
      mode: "CONCEPT",
      subtitle: "Simulated ECG · optional module",
      steps: ["GLOVE", "CHECK FIT", "COMPARE", "CHECK IN"],
      path: "M 0 62 L 26 62 L 34 56 L 42 62 L 50 62 L 54 70 L 62 14 L 70 84 L 76 62 L 92 62 L 102 52 L 112 62 L 146 62 L 154 56 L 162 62 L 170 62 L 174 70 L 182 14 L 190 84 L 196 62 L 212 62 L 222 52 L 232 62 L 266 62 L 274 56 L 282 62 L 290 62 L 294 70 L 302 14 L 310 84 L 316 62 L 340 62 L 360 62",
      secondaryPath: "M 0 22 L 18 22 L 24 10 L 30 30 L 36 6 L 42 32 L 48 22 L 72 22 L 78 14 L 84 28 L 90 22 L 120 22",
      metricLeft: "ESP32 / BLUETOOTH LE",
      metricRight: "AD8232 / OPTIONAL ECG",
      wireframeKind: "ecg",
    },
    architectureNodes: [
      { title: "Hold button", sub: "3 seconds" },
      { title: "Glove vibrates", sub: "Countdown starts" },
      { title: "5s to cancel", sub: "Release and press again" },
      { title: "At 8 seconds", sub: "Queue one SOS" },
      { title: "Paired phone", sub: "Notify chosen contacts" },
      { title: "Family replies", sub: "Glove vibrates again" },
    ],
    architectureComment: "The design allows an SOS even when readings are missing. Delivery still depends on the paired phone and its connection.",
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
      { title: "Report Input", sub: "File or pasted text" },
      { title: "Flask Routes", sub: "File or pasted text" },
      { title: "Tesseract OCR", sub: "Images only; text skips" },
      { title: "Ollama API", sub: "Bilingual response" },
      { title: "HTML Formatter", sub: "Four report sections" },
      { title: "Browser UI", sub: "English / Hindi" },
    ],
    architectureComment: "// Image OCR or pasted text flows through Flask to Ollama.",
  },
  "emotion-buddy": {
    phosphorColor: "#38BDF8",
    crtTelemetry: {
      pipelineId: "EMOTION_BUDDY",
      mode: "VOICE PIPELINE",
      subtitle: "Illustrative display",
      steps: ["RECORD", "TRANSCRIBE", "REPLY", "SPEAK"],
      path: "M 0 56 C 24 56, 36 22, 60 22 C 84 22, 96 82, 120 82 C 144 82, 156 16, 180 16 C 204 16, 216 76, 240 76 C 264 76, 276 24, 300 24 C 324 24, 336 56, 360 56",
      secondaryPath: "M 0 24 L 16 12 L 32 30 L 48 8 L 64 28 L 80 14 L 96 24 L 120 20",
      metricLeft: "API: FASTAPI",
      metricRight: "OUTPUT: VOICE + EXPRESSION",
      wireframeKind: "face",
    },
    architectureNodes: [
      { title: "Microphone", sub: "Recorded audio" },
      { title: "FastAPI", sub: "Audio upload" },
      { title: "Whisper", sub: "Speech to text" },
      { title: "Ollama", sub: "Reply, language, expression" },
      { title: "Indic Parler-TTS", sub: "Text to speech" },
      { title: "Raspberry Pi", sub: "Voice and animated face" },
    ],
    architectureComment: "The text endpoint skips transcription. Sarvam can handle transcription or synthesis when configured.",
  },
  karigar: {
    phosphorColor: "#4ADE80",
    crtTelemetry: {
      pipelineId: "KARIGAR_PASSPORT",
      mode: "BROWSER_PROTOTYPE",
      subtitle: "Voice-led artisan intake",
      steps: ["SPEAK", "MATCH", "PASSPORT", "PROFILE"],
      path: "M 0 54 L 30 54 L 46 36 L 62 72 L 78 20 L 94 84 L 110 32 L 126 68 L 142 46 L 170 54 L 210 54 L 226 24 L 242 82 L 258 14 L 274 86 L 290 34 L 306 66 L 322 48 L 360 54",
      secondaryPath: "M 0 22 L 20 14 L 40 28 L 60 10 L 80 26 L 100 16 L 120 22",
      metricLeft: "VOICE: WEB SPEECH API",
      metricRight: "DATA: SEEDED DEMO",
      wireframeKind: "wave",
    },
    architectureNodes: [
      { title: "Browser Speech API", sub: "Recognition & speech" },
      { title: "Scripted Interview", sub: "Fixed prompts" },
      { title: "Keyword Matcher", sub: "Local demo logic" },
      { title: "Passport Builder", sub: "Generated in browser" },
      { title: "Local Profile", sub: "Browser storage" },
      { title: "Marketplace", sub: "Seeded profiles" },
    ],
    architectureComment: "// Prototype flow; no live LLM or IVR integration is present.",
  },
  valetos: {
    phosphorColor: "#38BDF8",
    crtTelemetry: {
      pipelineId: "VALET_OS",
      mode: "MOBILE_FLOW_DEMO",
      subtitle: "QR parking & retrieval prototype",
      steps: ["SCAN", "VEHICLE", "DEMO_OTP", "RETRIEVE"],
      path: "M 0 80 L 60 80 L 60 50 L 130 50 L 130 24 L 210 24 L 210 46 L 280 46 L 280 18 L 360 18",
      secondaryPath: "M 0 26 L 30 26 L 30 12 L 60 12 L 60 22 L 90 22 L 90 10 L 120 10",
      metricLeft: "OTP: FIXED DEMO",
      metricRight: "API: NOT CONNECTED",
      wireframeKind: "qr",
    },
    architectureNodes: [
      { title: "Valet QR", sub: "Customer entry" },
      { title: "Vehicle Details", sub: "Plate capture" },
      { title: "Phone Check", sub: "Demo OTP" },
      { title: "Parking Status", sub: "Client-side demo" },
      { title: "Pickup Request", sub: "Prototype flow" },
      { title: "Progress View", sub: "Retrieval timeline" },
    ],
    architectureComment: "// Customer flow uses demo state; the API scaffold is separate.",
  },
  "festum-informaticae": {
    phosphorColor: "#38BDF8",
    crtTelemetry: {
      pipelineId: "FESTUM_AURA",
      mode: "EVENT_OPERATIONS",
      subtitle: "Team portal + control room",
      steps: ["TEAMS", "POINTS", "COMPETE", "DISPLAY"],
      path: "M 0 78 L 50 70 L 100 54 L 150 28 L 200 22 L 250 38 L 300 18 L 360 44",
      secondaryPath: "M 0 24 L 30 20 L 60 14 L 90 18 L 120 12",
      metricLeft: "DATA: FIRESTORE",
      metricRight: "SYNC: REAL_TIME",
      wireframeKind: "grid",
    },
    architectureNodes: [
      { title: "Team Portal", sub: "Votes & event actions" },
      { title: "Admin Console", sub: "Organizer controls" },
      { title: "Firestore", sub: "Shared event state" },
      { title: "Aura Ledger", sub: "Points & history" },
      { title: "Competitions", sub: "Vote, buzzer, auction" },
      { title: "Projector View", sub: "Standings & results" },
    ],
    architectureComment: "// Team, admin, and projector surfaces share Firestore event data.",
  },
  sangam: {
    phosphorColor: "#A5B4FC",
    crtTelemetry: {
      pipelineId: "SANGAM",
      mode: "PROJECT WORKSPACE",
      subtitle: "Campus collaboration",
      steps: ["EXPLORE", "APPLY", "JOIN", "BUILD"],
      path: "M 0 74 L 55 74 L 55 57 L 133 57 L 133 42 L 230 42 L 230 25 L 360 25",
      secondaryPath: "M 0 29 L 40 29 L 40 20 L 80 20 L 80 10 L 120 10",
      metricLeft: "CLIENT: REACT",
      metricRight: "API: EXPRESS",
      wireframeKind: "grid",
    },
    architectureNodes: [
      { title: "Explore", sub: "Browse projects" },
      { title: "Open role", sub: "Check required skills" },
      { title: "Application", sub: "Request to join" },
      { title: "Project lead", sub: "Review the request" },
      { title: "Team workspace", sub: "Open member tools" },
      { title: "Project progress", sub: "Tasks and milestones" },
    ],
    architectureComment: "A React frontend calls an Express API. Sequelize stores projects, applications, memberships and milestones in PostgreSQL.",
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
      pipelineId: "SUPPLY_CHAIN_AUDIT",
      mode: "ARTIFACT_INTEGRITY",
      subtitle: "Published package vs source",
      steps: ["FETCH", "VERIFY", "COMPARE", "REPORT"],
      path: "M 0 76 L 55 76 L 55 48 L 125 48 L 125 28 L 210 28 L 210 52 L 285 52 L 285 22 L 360 22",
      secondaryPath: "M 0 24 L 30 18 L 60 26 L 90 12 L 120 16",
      metricLeft: "REGISTRY: NPM + PYPI",
      metricRight: "DECISION: EVIDENCE_FIRST",
      wireframeKind: "grid",
    },
    architectureNodes: [
      { title: "Registry Package", sub: "npm or PyPI" },
      { title: "Digest Check", sub: "sha512 or sha256" },
      { title: "Source Resolver", sub: "Provenance or tag" },
      { title: "Safe Extraction", sub: "Package code not run" },
      { title: "Diff & Signals", sub: "Classify changed files" },
      { title: "Risk Report", sub: "Evidence-backed verdict" },
    ],
    architectureComment: "// Optional model explanations cannot clear strong evidence.",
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
      { title: "Farmer Portal", sub: "Voice or typed report" },
      { title: "Speech Layer", sub: "Sarvam or browser" },
      { title: "Assistant", sub: "Context-aware reply" },
      { title: "Owner Portal", sub: "Review and planning" },
      { title: "Replanner", sub: "Tasks and resources" },
      { title: "Approval", sub: "Owner applies changes" },
    ],
    architectureComment: "// Suggested schedule changes wait for owner approval.",
  },
};

const CASE_STUDY_STORIES: Record<
  string,
  Pick<
    ProjectCaseStudy,
    | "problem"
    | "solution"
    | "contribution"
    | "developmentProcess"
    | "outcome"
    | "artifacts"
  >
> = {
  sangam: {
    problem:
      "Students look for teammates across group chats and word of mouth. Project leads have to keep track of who applied, which roles are still open and what the team agreed to do.",
    solution:
      "Students browse projects and open roles, search for peers by skill and apply to join a team. The shared workspace gives members a place to track tasks and milestones after joining.",
    contribution:
      "I introduced a shared workspace layout across project pages, added a route guard that checks project membership and worked on the team management screen.",
    developmentProcess:
      "I replaced the founder-specific layout with a shared one across project settings, tasks and team pages. The workspace checks the user's project role through the API before showing member tools.",
    outcome:
      "The upstream project merged the contributor dashboard work in pull request #19.",
    artifacts: [
      {
        label: "Contributor dashboard pull request",
        href: "https://github.com/ARRAEYY/sangam/pull/19",
        detail: "Merged workspace layout, access checks and team management changes",
      },
    ],
  },
  "emotion-buddy": {
    problem:
      "A voice companion needs to carry context across turns and give its animated face a clear cue during each reply. The Pi needs both playback audio and a display state for the same response.",
    solution:
      "Ollama generates a short reply, a language code and one of eight expressions for the companion to show. Indic Parler-TTS uses that expression to choose a speaking style, such as a slower pace for sad replies.",
    contribution: null,
    developmentProcess:
      "A text endpoint lets the reply and speech pipeline run without a microphone. The backend keeps up to six turns in memory per session and exposes a reset endpoint. If speech synthesis fails, the API still returns the text and expression with an audio error.",
    outcome:
      "The backend implements microphone and text input, session reset, and a response that includes WAV audio when speech synthesis succeeds. It records generation and synthesis timings for each reply.",
    artifacts: [],
  },
  beatiq: {
    problem:
      "A rise in pulse after a walk, a loose sensor and a request for help each call for a different response. A chart alone leaves family members guessing what happened and whether anyone has checked in.",
    solution:
      "The app would mark gaps when the sensor slips. It would compare each reliable reading with the wearer’s 14-day median for that activity and time of day. A persistent change could prompt a check-in. The SOS button would bypass that comparison.",
    contribution:
      "I worked on every part of the BeatIQ design, from choosing sensors and planning the firmware to designing the app, family dashboard and SOS controls. I also planned how to test the glove’s fit, signal quality and alert delivery.",
    developmentProcess:
      "First, compare sensor readings against reference devices while people write, cook and walk. Then try the SOS button with sleeves, accidental presses and a disconnected phone. The proposed tests would track missed attempts, false alerts and time to acknowledgement.",
    outcome:
      "BeatIQ received a Special Award at IEEE YESIST12 in 2024. The December 2026 proposal outlines a prototype. Sensor accuracy and alert delivery still need validation.",
    artifacts: [],
  },
  "who-touched-my-tarball": {
    problem:
      "Developers review source code but install release archives that can differ from it. Normal build output and packaging metadata also create noise, making suspicious changes harder to spot.",
    solution:
      "WhoTouchedMyTarball checks npm and PyPI package digests, resolves the claimed source revision, safely extracts and compares files, classifies differences, and scans unreviewed content for risky signals. An optional model explains findings; deterministic evidence drives the verdict.",
    contribution:
      "On the two-person HardCarry team, I implemented the provenance and reproducibility frameworks, added a modeled tampering workflow and security-focused coverage, and built the responsive styling for the Streamlit and web interfaces.",
    developmentProcess:
      "The pipeline verifies the downloaded archive, chooses a source revision from provenance or release metadata, then compares files after safe extraction. It treats package content as untrusted and never executes it; the model only sees selected snippets and cannot dismiss strong deterministic evidence.",
    outcome:
      "The production branch includes an npm/PyPI CLI, release monitoring, provenance checks, terminal/Markdown/JSON reports, a Streamlit security lab, and clean versus tampered offline examples.",
    artifacts: [
      {
        label: "Clean package report",
        href: "https://github.com/atharv-docs/who-touched-my-tarball/blob/production/examples/offline-demo/report-clean.md",
        detail: "Offline example showing a matching package and source",
      },
      {
        label: "Tampered package report",
        href: "https://github.com/atharv-docs/who-touched-my-tarball/blob/production/examples/offline-demo/report-tampered.md",
        detail: "Evidence report for a modeled modified archive",
      },
      {
        label: "Provenance verifier",
        href: "https://github.com/atharv-docs/who-touched-my-tarball/blob/production/src/whotouchedmytarball/provenance/verifier.py",
        detail: "Checks release attestation claims against source and digest",
      },
      {
        label: "Security lab interface",
        href: "https://github.com/atharv-docs/who-touched-my-tarball/blob/production/streamlit_app.py",
        detail: "Streamlit interface for analyzing package changes",
      },
    ],
  },
  urvara: {
    problem:
      "Farm owners and farmers coordinate work across fields, weather, people, and shared equipment. A forecast change or machine breakdown can make an existing task plan infeasible.",
    solution:
      "Urvara combines farmer and owner portals for reports, task planning, and resource tracking. When conditions change, it proposes a replan, explains the change, and waits for the owner to approve it.",
    contribution:
      "On the team project, I implemented the farmer voice flow and speech integrations, added provider-specific assistant prompting and the n8n workflow canvas, and refined crop-risk scoring rules.",
    developmentProcess:
      "I connected voice capture, transcription, assistant replies, and speech output through server routes. Typed input and browser speech remain available when external speech credentials are not configured; schedule changes stay advisory until an owner approves them.",
    outcome:
      "The demo includes farmer voice reports and spoken replies, plus owner-reviewed replans for seeded rain and sprayer-failure scenarios. Farm records, readings, and scores in the demo are synthetic.",
    artifacts: [
      {
        label: "System architecture diagram",
        href: "https://github.com/atharv-docs/laalkabutar-urvara-hackoween/blob/main/docs/architecture.png",
        detail: "Architecture image in the project repository",
      },
      {
        label: "Farmer conversation",
        href: "https://github.com/atharv-docs/laalkabutar-urvara-hackoween/blob/main/src/components/farmer/Conversation.tsx",
        detail: "Voice and typed interaction UI",
      },
      {
        label: "Workflow canvas",
        href: "https://github.com/atharv-docs/laalkabutar-urvara-hackoween/blob/main/src/components/owner/WorkflowCanvas.tsx",
        detail: "n8n workflow visualization",
      },
    ],
  },
  medsimplify: {
    problem:
      "Medical reports can be hard to follow for patients and families. MedSimplify focuses on turning report text or scanned pages into a more readable, structured explanation.",
    solution:
      "The app accepts pasted text or an uploaded text/image file. Image text is extracted with Tesseract, sent to a configurable Ollama endpoint, and shown in English and Hindi across four named sections.",
    contribution:
      "I built the Flask backend and browser interface, including image OCR, direct-text processing, Ollama integration, bilingual response formatting, and backend status feedback.",
    developmentProcess:
      "The input paths converge on the same analysis flow: image uploads pass through OCR, while pasted text goes directly to the analyzer. The response is normalized into English and Hindi sections, then a browser toggle switches languages without another model call.",
    outcome:
      "The repository contains a runnable local web app with file-upload and paste-text paths, a bilingual result view, and setup instructions for Ollama and Tesseract.",
    artifacts: [
      {
        label: "Project README",
        href: "https://github.com/atharv-docs/Medical-Report-Summarizer/blob/main/README.md",
        detail: "Features and local setup instructions",
      },
      {
        label: "Flask backend",
        href: "https://github.com/atharv-docs/Medical-Report-Summarizer/blob/main/main.py",
        detail: "OCR, report processing, and Ollama request flow",
      },
      {
        label: "Browser interface",
        href: "https://github.com/atharv-docs/Medical-Report-Summarizer/blob/main/templates/index.html",
        detail: "Upload, pasted text, and language toggle UI",
      },
    ],
  },
  valetos: {
    problem:
      "Paper tickets and manual tracking make it harder for valet teams and customers to keep track of a vehicle's parking location and pickup status.",
    solution:
      "The mobile-oriented prototype sketches a customer journey from valet QR entry and vehicle details through demo phone verification, parking status, and a retrieval timeline. The repository also has an Express and Socket.IO API scaffold, separate from the deployed customer UI.",
    contribution:
      "My authored commits cover early navigation and login-flow changes, the cream color pass, and the Express/Socket.IO API scaffold with its route, controller, and in-memory data structure.",
    developmentProcess:
      "The frontend is built with Next.js, React, TypeScript, and Tailwind CSS. Its customer flow keeps demo state in the browser and accepts a fixed OTP; it does not call the server API. The Express backend has seeded in-memory records and Socket.IO setup, but no persistent database or real SMS service is configured.",
    outcome:
      "The Vercel deployment presents the mobile customer flow and animated product page. It demonstrates QR valet and retrieval screens; parking records are not persistent, OTP delivery is simulated, and the deployed frontend is not connected to the backend API.",
    artifacts: [
      {
        label: "ValetOS demo",
        href: "https://valetos-by-bet.vercel.app",
        detail: "Mobile/tablet-oriented public experience",
      },
      {
        label: "QR scanner implementation",
        href: "https://github.com/zeniqen/ValetOS/blob/main/app/home/QRScanner.tsx",
        detail: "Customer QR scanning and vehicle number capture",
      },
      {
        label: "Express API scaffold",
        href: "https://github.com/zeniqen/ValetOS/blob/main/server/app.js",
        detail: "Server routes for the separate valet API",
      },
      {
        label: "Project limitations and workflow",
        href: "https://github.com/zeniqen/ValetOS/blob/main/README.md",
        detail: "Documents demo OTP, in-memory storage, and API separation",
      },
      {
        label: "My server scaffold commit",
        href: "https://github.com/zeniqen/ValetOS/commit/ec136e9",
        detail: "Authored Express, Socket.IO, route, and controller setup",
      },
    ],
  },
  "festum-informaticae": {
    problem:
      "A multi-team festival needs organizers to manage points and competition state while participants and the audience receive consistent updates across team and projector screens.",
    solution:
      "Festum Aura System provides team portals, organizer controls, point and transaction tracking, voting, buzzer rounds, auctions, competition results, and projector displays. Firestore stores shared event data and updates connected views.",
    contribution:
      "My role combined leading Festum Informaticae as CEO with code contributions to the team portal, team-linked voting with duplicate and self-vote checks, competition results and podium displays, team detail and transaction views, an admin Control Room, live auction display, and authentication fixes.",
    developmentProcess:
      "The application uses React and Vite with Firebase Firestore. Team, admin, and display surfaces share event records; Firestore snapshot listeners keep views current, while transaction logic checks vote eligibility and finalizes auctions with point changes. The fullscreen display is designed for a projector and includes leaderboard, auction, and result views.",
    outcome:
      "The repository contains a deployed team login and a broader event operations app for organizers, teams, and projector screens. The available source and deployment establish the delivered system; the repository does not report event usage or impact metrics.",
    artifacts: [
      {
        label: "Team portal login",
        href: "https://festum-aura-system.vercel.app/team-login",
        detail: "Public entry to the team-facing event portal",
      },
      {
        label: "Firestore operations",
        href: "https://github.com/atharv-docs/Festum_Aura_System/blob/main/src/firebase/firestore.js",
        detail: "Shared data, live listeners, voting, and auction updates",
      },
      {
        label: "Team voting",
        href: "https://github.com/atharv-docs/Festum_Aura_System/blob/main/src/pages/team/TeamVote.jsx",
        detail: "Team voting flow and result states",
      },
      {
        label: "Projector display",
        href: "https://github.com/atharv-docs/Festum_Aura_System/blob/main/src/pages/DisplayAdminFullscreen.jsx",
        detail: "Fullscreen standings, auction, and competition results",
      },
      {
        label: "Project README",
        href: "https://github.com/atharv-docs/Festum_Aura_System/blob/main/README.md",
        detail: "Feature set, Firebase setup, and app routes",
      },
    ],
  },
  karigar: {
    problem:
      "Artisans may have valuable skills and trusted community relationships without a simple digital way to present their work or build a portable profile. Karigar prototypes a voice-led path for capturing that information.",
    solution:
      "The live demo includes browser voice onboarding, a Skill Passport generated in the browser, an artisan marketplace, and lending-circle screens. The conversation is scripted and keyword-matched; the marketplace and lending examples use sample data.",
    contribution:
      "I built the artisan marketplace and its design system, added the profile photo upload/edit flow, and implemented onboarding transitions and mobile navigation.",
    developmentProcess:
      "The prototype uses HTML, CSS, and JavaScript with a small Express server. Onboarding uses the browser SpeechRecognition and speechSynthesis APIs, fixed prompts, and keyword matching. Profile data is stored in localStorage; marketplace entries are seeded, and lending-circle groups are in-memory demo data. The server's AI reply endpoint is still a placeholder.",
    outcome:
      "The public prototype has working home, onboarding, marketplace, and lending-circle screens. It demonstrates the intended user flows; it does not provide a live language model, IVR service, real lending, or persistent financial backend.",
    artifacts: [
      {
        label: "Onboarding demo",
        href: "https://karigar-jet.vercel.app/onboarding.html",
        detail: "Browser voice flow and local Skill Passport demo",
      },
      {
        label: "Marketplace demo",
        href: "https://karigar-jet.vercel.app/marketplace.html",
        detail: "Artisan discovery screen with sample profiles",
      },
      {
        label: "Lending circles demo",
        href: "https://karigar-jet.vercel.app/lending-circles.html",
        detail: "Community lending concept with demo data",
      },
      {
        label: "Marketplace implementation",
        href: "https://github.com/zeniqen/karigar/blob/main/public/marketplace.js",
        detail: "Marketplace gallery and profile interactions",
      },
      {
        label: "Onboarding implementation",
        href: "https://github.com/zeniqen/karigar/blob/main/public/onboarding.js",
        detail: "Browser speech flow and passport generation",
      },
    ],
  },
};

export function getProjectCaseStudy(project: Project): ProjectCaseStudy {
  const [primaryTitle, subtitle] = project.title.includes(" / ")
    ? project.title.split(" / ")
    : [project.title, null];

  const meta = CASE_STUDY_META[project.slug] ?? CASE_STUDY_META.beatiq;
  const story = CASE_STUDY_STORIES[project.slug];

  return {
    slug: project.slug,
    title: primaryTitle,
    subtitle,
    summary: project.summary,
    tags: project.categories,
    phosphorColor: meta.phosphorColor,
    crtTelemetry: meta.crtTelemetry,
    overview: project.overview,
    problem: project.problemStatement ?? story?.problem ?? null,
    solution: project.solution ?? story?.solution ?? null,
    contribution: story?.contribution ?? null,
    architectureNote: project.architecture,
    architectureNodes: meta.architectureNodes,
    architectureComment: meta.architectureComment,
    developmentProcess: project.developmentProcess ?? story?.developmentProcess ?? null,
    outcome: story?.outcome ?? null,
    artifacts: story?.artifacts ?? [],
    techSpec: {
      categories: project.categories.join(", "),
      stack: project.techStack.join(", "),
      domain: project.shortLabel,
    },
    links: project.links,
    screenshots: project.screenshots,
  };
}
