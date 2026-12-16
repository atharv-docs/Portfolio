import fs from "node:fs";
import path from "node:path";
import { PhaseZeroGate } from "@/components/intro/PhaseZeroGate";
import { AboutSection } from "@/components/sections/AboutSection";
import { ArchiveSection } from "@/components/sections/ArchiveSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CrtShaderCanvas } from "@/components/webgl/CrtShaderCanvas";
import { portfolio } from "@/data/portfolio";

export default function HomePage() {
  const publicDir = path.join(process.cwd(), "public");
  const resumeRel = portfolio.identity.resumePath.replace(/^\/+/, "");
  const hasResumeFile = fs.existsSync(path.join(publicDir, resumeRel));

  return (
    <>
      <PhaseZeroGate />
      <CrtShaderCanvas />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ArchiveSection />
      <ContactSection hasResumeFile={hasResumeFile} />
    </>
  );
}
