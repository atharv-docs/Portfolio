import fs from "node:fs";
import path from "node:path";
import { PhaseZeroGate } from "@/components/intro/PhaseZeroGate";
import { AboutSection } from "@/components/sections/AboutSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LabSection } from "@/components/sections/LabSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { TerminalSection } from "@/components/sections/TerminalSection";
import { portfolio } from "@/data/portfolio";
import { fetchGitHubSnapshot } from "@/lib/github";

export const revalidate = 1800;

export default async function HomePage() {
  const publicDir = path.join(process.cwd(), "public");
  const portraitRel = portfolio.identity.portraitPath.replace(/^\/+/, "");
  const resumeRel = portfolio.identity.resumePath.replace(/^\/+/, "");

  const hasPortraitFile = fs.existsSync(path.join(publicDir, portraitRel));
  const hasResumeFile = fs.existsSync(path.join(publicDir, resumeRel));

  const githubSnapshot = await fetchGitHubSnapshot(
    portfolio.identity.githubUsername
  );

  return (
    <>
      <PhaseZeroGate />
      <HeroSection
        hasPortraitFile={hasPortraitFile}
        hasResumeFile={hasResumeFile}
      />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <AchievementsSection />
      <ExperienceSection />
      <EducationSection />
      <GitHubSection initialSnapshot={githubSnapshot} />
      <LabSection />
      <TerminalSection />
      <ContactSection />
    </>
  );
}
