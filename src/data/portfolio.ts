export type ProjectCategory =
  | "All"
  | "AI/ML"
  | "Hardware & Robotics"
  | "Web Development"
  | "IoT";

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "All",
  "AI/ML",
  "Hardware & Robotics",
  "Web Development",
  "IoT",
] as const;

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectLinks {
  github: string | null;
  demo: string | null;
  docs: string | null;
}

export interface Project {
  slug: string;
  title: string;
  shortLabel: string;
  summary: string;
  categories: Exclude<ProjectCategory, "All">[];
  techStack: string[];
  overview: string;
  problemStatement: string | null;
  solution: string | null;
  architecture: string | null;
  developmentProcess: string | null;
  screenshots: ProjectScreenshot[];
  links: ProjectLinks;
}

export interface SkillItem {
  name: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface Achievement {
  id: string;
  title: string;
  recognition: string;
  description: string;
  year: string | null;
  featured: boolean;
  certificateImage: string | null;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string | null;
  description: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  status: string;
  interests: string[];
  highlights: string[];
}

export interface LabItem {
  id: string;
  title: string;
  focus: string;
  status: string;
}

export interface ContributionItem {
  id: string;
  repo: string;
  language: string;
  description: string;
  url: string;
}

export interface PortfolioData {
  identity: {
    name: string;
    initials: string;
    role: string;
    tagline: string;
    intro: string;
    email: string;
    githubUsername: string;
    githubUrl: string;
    linkedinUrl: string;
    portraitPath: string;
    resumePath: string;
    availability: {
      active: boolean;
      label: string;
    };
  };
  phaseZero: {
    bootLogs: string[];
    headline: string;
    subtitle: string;
    enterLabel: string;
    skipLabel: string;
  };
  about: {
    lead: string;
    paragraphs: string[];
    focusAreas: string[];
  };
  projects: Project[];
  skills: SkillCategory[];
  contributions: ContributionItem[];
  achievements: Achievement[];
  experience: ExperienceItem[];
  education: EducationItem[];
  lab: LabItem[];
  contact: {
    heading: string;
    note: string;
  };
}

export const portfolio: PortfolioData = {
  identity: {
    name: "Atharv Gupta",
    initials: "AG",
    role: "Computer Science & AI Student · Builder",
    tagline: "Building practical systems where software, AI, and hardware meet.",
    intro:
      "Undergraduate studying Computer Science and Artificial Intelligence at Newton School of Technology, Rishihood University. I work across machine learning, embedded electronics, robotics, and web systems—turning ideas into working prototypes and real deployments.",
    email: "atharv.1atharv.1@gmail.com",
    githubUsername: "atharv-docs",
    githubUrl: "https://github.com/atharv-docs",
    linkedinUrl: "https://www.linkedin.com/in/atharv-gupta2008/",
    portraitPath: "/images/atharv-hero.webp",
    // TODO: Place your PDF resume at public/resume.pdf to activate direct download.
    resumePath: "/resume.pdf",
    availability: {
      active: true,
      label: "Open to internships, research & engineering collaborations",
    },
  },
  phaseZero: {
    bootLogs: [
      "initializing atharv.sys",
      "mounting ai-core",
      "mounting embedded-bus",
      "mounting robotics-node",
      "mounting portfolio-ui",
    ],
    headline: "ATHARV GUPTA",
    subtitle: "CS & AI — BUILDER",
    enterLabel: "[ ENTER SYSTEM ]",
    skipLabel: "[ SKIP INTRO ]",
  },
  about: {
    lead: "I started out taking things apart to see how they worked underneath, and that curiosity never really stopped.",
    paragraphs: [
      "I am pursuing a B.Tech in Computer Science & Artificial Intelligence at Newton School of Technology, Rishihood University. Most of my learning happens by building—moving between Python scripts, local language models, microcontrollers, and full-stack web interfaces depending on what the problem actually needs.",
      "Rather than keeping software and hardware in separate boxes, I enjoy projects where an AI model talks to a sensor, a Raspberry Pi drives an interactive companion, or a simple web tool solves an operational bottleneck on the ground.",
      "Outside coursework, I spend a lot of time in hackathons, robotics labs, organizing technical festivals, and collaborating with open-source and student engineering communities.",
    ],
    focusAreas: [
      "Applied AI & Local Language Models",
      "Embedded Systems & Robotics",
      "Full-Stack Web Engineering",
      "Hackathons & Collaborative Building",
    ],
  },
  projects: [
    {
      slug: "beatiq",
      title: "BeatIQ / Heart Guard Glove",
      shortLabel: "Wearable health concept",
      summary:
        "A smart glove concept that lets people choose which health updates to share with family and ask for help without unlocking a phone.",
      categories: ["AI/ML", "Hardware & Robotics", "IoT"],
      techStack: ["ESP32", "MAX30102", "Bluetooth LE"],
      overview:
        "Imagine a parent in Pune and a daughter in Bengaluru. The parent wants to live independently. The daughter wants to know when to call. With BeatIQ, the parent could send her an SOS while keeping everyday readings private.",
      problemStatement: null,
      solution: null,
      architecture:
        "The design pairs a washable, fingerless glove with a removable ESP32 wrist module. A MAX30102 optical sensor picks up pulse signals. A recessed button and vibration motor let the wearer request help and feel confirmation without looking at a screen.",
      developmentProcess: null,
      screenshots: [],
      links: {
        github: null,
        demo: null,
        docs: null,
      },
    },
    {
      slug: "who-touched-my-tarball",
      title: "Who Touched My Tarball",
      shortLabel: "Supply Chain Security",
      summary:
        "A Python security tool that compares npm and PyPI release packages with their claimed source and flags unexplained changes.",
      categories: ["Web Development"],
      techStack: ["Python", "Typer", "npm + PyPI", "SLSA / PEP 740", "Ollama", "SQLite"],
      overview:
        "Built by HardCarry teammates Aryansh Agarwal and Atharv Gupta for Hacktoberfest 2026, WhoTouchedMyTarball compares published packages with the source they claim to come from and reports evidence-backed risk.",
      problemStatement: null,
      solution: null,
      architecture: null,
      developmentProcess: null,
      screenshots: [],
      links: {
        github: "https://github.com/atharv-docs/who-touched-my-tarball/tree/production",
        demo: null,
        docs: null,
      },
    },
    {
      slug: "urvara",
      title: "Urvara",
      shortLabel: "Hackoween Project",
      summary:
        "A voice-first farm operations platform coordinating field work, reports, and resources across owner and farmer portals.",
      categories: ["Web Development"],
      techStack: ["Next.js", "TypeScript", "Firebase", "Sarvam AI", "n8n"],
      overview:
        "Built by team Laal Kabutar for Hackoween 2026, Urvara gives farm owners and farmers a shared place to track tasks, reports, weather, and equipment. Its demo uses synthetic farm data.",
      problemStatement: null,
      solution: null,
      architecture: null,
      developmentProcess: null,
      screenshots: [],
      links: {
        github: "https://github.com/atharv-docs/laalkabutar-urvara-hackoween",
        demo: null,
        docs: null,
      },
    },
    {
      slug: "valetos",
      title: "ValetOS",
      shortLabel: "QR Valet Parking Prototype",
      summary:
        "A mobile-oriented QR valet prototype for vehicle check-in, parking status, and customer retrieval, with a separate Express API scaffold.",
      categories: ["Web Development"],
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Express", "Socket.IO"],
      overview:
        "ValetOS is a mobile-oriented QR valet prototype that guides customers through vehicle details, demo phone verification, parking status, and pickup screens. The repository also contains an Express and Socket.IO API scaffold, but the deployed customer interface uses demo state and is not connected to those endpoints. Data is not persistent and OTP delivery is simulated.",
      problemStatement:
        "Paper tickets and manual memory make it harder for valet teams and customers to track where a vehicle is parked and when it is ready for pickup.",
      solution:
        "The prototype sketches a QR-led customer journey for identifying a vehicle, viewing parking details, and requesting its return, with phone verification screens and a retrieval timeline.",
      architecture: null,
      developmentProcess: null,
      screenshots: [],
      links: {
        github: "https://github.com/zeniqen/ValetOS",
        demo: "https://valetos-by-bet.vercel.app",
        docs: null,
      },
    },
    {
      slug: "karigar",
      title: "Karigar",
      shortLabel: "Voice-first Artisan Prototype",
      summary:
        "A voice-first artisan platform prototype with guided skill onboarding, a generated passport, a marketplace, and lending-circle demos.",
      categories: ["Web Development"],
      techStack: ["HTML", "CSS", "JavaScript", "Express", "Web Speech API", "Multer"],
      overview:
        "Karigar explores how informal skills and community relationships might be represented through a voice-first artisan profile. The live prototype includes browser-speech onboarding, an in-browser Skill Passport, an artisan marketplace, and lending-circle screens. AI replies, IVR, real lending operations, and a persistent financial backend are not implemented.",
      problemStatement:
        "Artisans may have valuable skills and trusted community relationships without a simple digital way to present their work or build a portable profile. Karigar prototypes a voice-led path for capturing that information.",
      solution:
        "The prototype guides an artisan through a scripted browser voice flow, builds a Skill Passport in the browser, and presents sample artisan profiles and lending-circle screens.",
      architecture: null,
      developmentProcess: null,
      screenshots: [],
      links: {
        github: "https://github.com/zeniqen/karigar",
        demo: "https://karigar-jet.vercel.app",
        docs: null,
      },
    },
    {
      slug: "festum-informaticae",
      title: "Festum Aura System",
      shortLabel: "Festum Informaticae · Event Operations",
      summary:
        "A Firestore-backed event operations system for team points, voting, buzzer rounds, auctions, results, and projector displays.",
      categories: ["Web Development"],
      techStack: ["React", "Vite", "Firebase Firestore", "Framer Motion", "Recharts"],
      overview:
        "The Aura System supports Festum Informaticae operations with team portals, an admin panel, live point and transaction tracking, voting, buzzer and auction features, and projector views. It uses Firebase Firestore for shared event state. The repository and deployment show the system; no event impact metrics are documented.",
      problemStatement:
        "A multi-team festival needs organizers to manage points, competitions, and live results while participants and the audience see consistent updates.",
      solution:
        "The system separates team actions, admin controls, and projector displays, with Firestore-backed event data for point transactions, votes, auctions, buzzer rounds, and competition results.",
      architecture: null,
      developmentProcess: null,
      screenshots: [],
      links: {
        github: "https://github.com/atharv-docs/Festum_Aura_System",
        demo: "https://festum-aura-system.vercel.app/team-login",
        docs: null,
      },
    },
    {
      slug: "sangam",
      title: "Sangam",
      shortLabel: "Campus collaboration platform",
      summary:
        "A campus platform where students find teammates, apply to projects, and coordinate work in a shared workspace.",
      categories: ["Web Development"],
      techStack: ["React", "Vite", "Express", "Sequelize", "PostgreSQL"],
      overview:
        "Sangam brings student profiles, project pitches and open roles into one campus directory. Students can connect with peers, apply to projects and use a workspace to organize their team once they join.",
      problemStatement: null,
      solution: null,
      architecture: null,
      developmentProcess: null,
      screenshots: [],
      links: {
        github: "https://github.com/ARRAEYY/sangam",
        demo: "https://sangamspace.vercel.app/",
        docs: null,
      },
    },
    {
      slug: "emotion-buddy",
      title: "Emotion Buddy",
      shortLabel: "Raspberry Pi voice companion",
      summary:
        "A Raspberry Pi desk companion that pairs spoken replies with animated expressions.",
      categories: ["AI/ML", "Hardware & Robotics", "IoT"],
      techStack: ["Raspberry Pi", "FastAPI", "Whisper", "Ollama", "Indic Parler-TTS", "Sarvam AI"],
      overview:
        "Emotion Buddy uses a Raspberry Pi for the companion interface and a FastAPI backend that calls self-hosted speech and language models. It turns microphone recordings into short spoken replies and sends the Pi an expression to display alongside each reply.",
      problemStatement: null,
      solution: null,
      architecture:
        "FastAPI accepts an audio recording or a text message. Audio goes through Whisper before Ollama generates the reply. The backend then synthesizes speech and returns the transcript, reply, language, expression and audio in one response.",
      developmentProcess: null,
      screenshots: [],
      links: {
        github: null,
        demo: null,
        docs: null,
      },
    },
    {
      slug: "medsimplify",
      title: "MedSimplify",
      shortLabel: "Medical Report Analyzer",
      summary:
        "A Flask web app that turns report text or scans into structured English and Hindi explanations using OCR and Ollama.",
      categories: ["AI/ML", "Web Development"],
      techStack: ["Flask", "Python", "Tesseract OCR", "Ollama", "HTML / JavaScript"],
      overview:
        "MedSimplify is a local web app for entering a medical report as text or an image, extracting image text with Tesseract OCR, and requesting an English and Hindi explanation from an Ollama model.",
      problemStatement: null,
      solution: null,
      architecture: null,
      developmentProcess: null,
      screenshots: [],
      links: {
        github: "https://github.com/atharv-docs/Medical-Report-Summarizer",
        demo: null,
        docs: null,
      },
    },
    {
      slug: "mindmantra",
      title: "MindMantra",
      shortLabel: "Local AI Chatbot",
      summary:
        "A locally hosted AI chatbot developed as part of work with Arogyam Foundation.",
      categories: ["AI/ML"],
      techStack: ["Local LLMs", "Chatbot", "AI/ML"],
      overview:
        "MindMantra is a locally hosted AI chatbot built in collaboration with Arogyam Foundation to provide accessible conversational support without relying on external cloud inference.",
      // TODO: Add detailed problem statement, solution, architecture, and build notes.
      problemStatement: null,
      solution: null,
      architecture: null,
      developmentProcess: null,
      // TODO: Add project screenshots under public/images/projects/mindmantra/.
      screenshots: [],
      links: {
        // TODO: Add verified GitHub repository, live demo, and documentation URLs.
        github: null,
        demo: null,
        docs: null,
      },
    },
  ],
  skills: [
    {
      category: "Programming",
      items: [
        { name: "Python" },
        { name: "C" },
        { name: "C++" },
        { name: "JavaScript" },
        { name: "TypeScript" },
        { name: "Bash" },
        { name: "PowerShell" },
      ],
    },
    {
      category: "AI & Machine Learning",
      items: [
        { name: "LLMs" },
        { name: "Ollama" },
        { name: "Prompt Engineering" },
        { name: "Computer Vision" },
        { name: "OpenCV" },
        { name: "TensorFlow" },
        { name: "Pandas" },
        { name: "NumPy" },
        { name: "Matplotlib" },
      ],
    },
    {
      category: "Embedded Systems",
      items: [
        { name: "Arduino" },
        { name: "ESP32" },
        { name: "Raspberry Pi" },
        { name: "Sensors and Microcontrollers" },
      ],
    },
    {
      category: "Web Development",
      items: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "JavaScript" },
        { name: "TypeScript" },
        { name: "React" },
        { name: "Next.js" },
        { name: "Node.js" },
        { name: "Flask" },
        { name: "Tailwind CSS" },
        { name: "Vite" },
        { name: "Firebase" },
        { name: "Supabase" },
        { name: "MySQL" },
        { name: "MongoDB" },
      ],
    },
    {
      category: "Development & Infrastructure",
      items: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "Docker" },
        { name: "Kubernetes" },
        { name: "Linux" },
        { name: "Cloudflare" },
        { name: "Vercel" },
        { name: "WireGuard" },
        { name: "Pi-hole" },
        { name: "FFmpeg" },
        { name: "Networking" },
        { name: "Jellyfin" },
        { name: "Plex" },
        { name: "Notion" },
        { name: "Tampermonkey" },
        { name: "Blender" },
        { name: "Adobe After Effects" },
        { name: "Adobe Photoshop" },
        { name: "Adobe Illustrator" },
        { name: "Canva" },
        { name: "NVIDIA" },
      ],
    },
  ],
  contributions: [
    {
      id: "newtonbotics-frontend",
      repo: "Newtonbotics-frontend",
      language: "JavaScript",
      description: "Frontend contributions for the NewtonBotics robotics lab web platform.",
      url: "https://github.com/atharv-docs/Newtonbotics-frontend",
    },
    {
      id: "sangam",
      repo: "sangam",
      language: "JavaScript",
      description: "Shared project workspace and team management for Sangam.",
      url: "https://github.com/ARRAEYY/sangam/pull/19",
    },
  ],
  achievements: [
    {
      id: "olympai-methdai",
      title: "OlympAI MethdAI Hackathon",
      recognition: "All India 2nd Position",
      description: "All India 2nd Position in the Class 11–12 category.",
      // TODO: Add year and certificate image path under public/images/certificates/ if available.
      year: null,
      featured: true,
      certificateImage: null,
    },
    {
      id: "ieee-yesist12-2024",
      title: "IEEE YESIST12 2024",
      recognition: "Special Award — BeatIQ",
      description: "Special Award for BeatIQ.",
      year: "2024",
      featured: true,
      certificateImage: null,
    },
    {
      id: "uday-startup-program",
      title: "UDAY Startup Investment & Ideation Program",
      recognition: "₹50,000 Grant & Mentorship",
      description:
        "Received ₹50,000 through FICCI-FLO JKL, SCHEAM India, and Capital Fund, with mentorship from Prince Sharma.",
      year: null,
      featured: true,
      certificateImage: null,
    },
    {
      id: "kreative-league-2024",
      title: "Kreative League 2024, IIT Delhi",
      recognition: "Zonal Winner — STEMpreneur",
      description: "Zonal Winner in the STEMpreneur category at IIT Delhi.",
      year: "2024",
      featured: true,
      certificateImage: null,
    },
    {
      id: "math-olympiads",
      title: "Mathematics Olympiads",
      recognition: "IOQM & RMO Qualified · INMO Appeared",
      description: "Qualified for IOQM and RMO; appeared for INMO.",
      year: null,
      featured: true,
      certificateImage: null,
    },
    {
      id: "auno",
      title: "AUNO",
      recognition: "All India Rank 28 · District Topper",
      description: "All India Rank 28 and District Topper in Technology & AI.",
      year: null,
      featured: false,
      certificateImage: null,
    },
    {
      id: "negotium-agon-2024",
      title: "Negotium Agon 2024",
      recognition: "2nd Runner-Up",
      description: "2nd Runner-Up at Wynberg Allen.",
      year: "2024",
      featured: false,
      certificateImage: null,
    },
    {
      id: "state-it-fest-2023",
      title: "State-Level Inter-School IT Fest 2023",
      recognition: "1st Position",
      description: "Secured 1st Position at the state-level inter-school IT fest.",
      year: "2023",
      featured: false,
      certificateImage: null,
    },
    {
      id: "hackoween",
      title: "Hackoween",
      recognition: "1st Prize — Escape Room Challenge",
      description:
        "1st Prize in the Escape Room challenge at Newton School of Technology.",
      year: null,
      featured: false,
      certificateImage: null,
    },
    {
      id: "district-fencing",
      title: "Fencing",
      recognition: "District-level 2nd prize and national 9th rank",
      description: "District-level 2nd prize and national 9th rank in fencing.",
      year: null,
      featured: false,
      certificateImage: null,
    },
  ],
  experience: [
    {
      id: "arogyam-foundation",
      organization: "Arogyam Foundation",
      role: "Co-Director of Digital Strategy and Communications",
      // TODO: Add verified date range if desired.
      period: null,
      description:
        "Led digital strategy, IT support, website management, and social media communication, alongside building the locally hosted MindMantra AI chatbot.",
      highlights: [
        "Digital strategy and social media communication",
        "Website management and ongoing IT support",
        "Developed the locally hosted MindMantra AI chatbot",
      ],
    },
    {
      id: "festum-informaticae-team",
      organization: "Festum Informaticae",
      role: "Chief Executive Officer (CEO) & Organiser",
      period: null,
      description:
        "Organised Festum Informaticae as CEO, leading event operations alongside building website infrastructure and digital systems for the technology festival.",
      highlights: [
        "Festival website development and deployment",
        "Digital event infrastructure and operational tooling",
      ],
    },
    {
      id: "newtonbotics",
      organization: "NewtonBotics",
      role: "Robotics Lab Involvement",
      period: null,
      description:
        "Hands-on robotics lab work focused on embedded systems, electronics, and physical hardware integration.",
      highlights: [
        "Embedded systems and microcontroller prototyping",
        "Electronics and robotics experimentation",
      ],
    },
    {
      id: "socs",
      organization: "SOCS – Society of Computer Scientists",
      role: "Active Member & Technical Contributor",
      period: null,
      description:
        "Involvement in technical events, organising activities, and collaborative student engineering initiatives.",
      highlights: [
        "Technical events and organising activities",
        "Collaborative peer engineering initiatives",
      ],
    },
    {
      id: "sage-club",
      organization: "SAGE – Society of Advanced Gaming and Esports",
      role: "Operations · Rishihood University",
      period: null,
      description:
        "Operations team member at Rishihood University's official esports and gaming club, supporting tournament logistics and campus event execution.",
      highlights: [
        "Esports tournament operations and event logistics",
        "Campus gaming community coordination",
      ],
    },
    {
      id: "event-organising",
      organization: "Other Event Organising Experience",
      role: "Organiser & Participant",
      period: null,
      description:
        "Organising and participating across technology festivals, hackathons, and competitive engineering events.",
      highlights: [
        "Hackathons and inter-school/university tech festivals",
        "Technical coordination and live competition problem-solving",
      ],
    },
  ],
  education: [
    {
      id: "nst-rishihood",
      institution: "Newton School of Technology, Rishihood University",
      degree: "B.Tech in Computer Science & Artificial Intelligence",
      status: "Current Undergraduate",
      interests: [
        "Artificial Intelligence & Machine Learning",
        "Embedded Systems",
        "Software Engineering",
      ],
      highlights: [
        "Qualified for IOQM and RMO; appeared for INMO",
        "AUNO All India Rank 28 and District Topper in Technology & AI",
      ],
    },
  ],
  lab: [
    {
      id: "local-llms",
      title: "Local LLMs and self-hosted AI systems",
      focus: "Running and tuning inference locally via Ollama and self-hosted stacks.",
      status: "Exploring",
    },
    {
      id: "ai-agents",
      title: "AI agents and automation",
      focus: "Tool-calling workflows, structured orchestration, and practical task automation.",
      status: "Building",
    },
    {
      id: "raspberry-pi",
      title: "Raspberry Pi and embedded development",
      focus: "GPIO interfacing, edge compute, and microcontroller-driven prototypes.",
      status: "Tinkering",
    },
    {
      id: "robotics-hardware",
      title: "Robotics and hardware integration",
      focus: "Combining sensors, actuators, and software feedback loops.",
      status: "Building",
    },
    {
      id: "homelab-docker",
      title: "Homelab infrastructure, Docker, and networking",
      focus: "Containerized services, Linux servers, Cloudflare tunnels, and network routing.",
      status: "Running",
    },
    {
      id: "speech-tts",
      title: "Speech recognition and text-to-speech systems",
      focus: "Low-latency voice pipelines for conversational assistants and hardware companions.",
      status: "Exploring",
    },
  ],
  contact: {
    heading: "Let's build something practical.",
    note: "Open to engineering internships, AI/ML and embedded systems research, hackathons, and technical collaborations. Reach out directly by email or connect on GitHub and LinkedIn.",
  },
};

export function getProjectBySlug(slug: string): Project | undefined {
  return portfolio.projects.find((project) => project.slug === slug);
}
