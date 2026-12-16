"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import type { ProjectCategory } from "@/data/portfolio";
import { TransitionLink } from "@/components/ui/TransitionLink";

interface ProjectVisit {
  slug: string;
  category: ProjectCategory;
}

const ProjectNavigation = createContext<{
  visit: ProjectVisit | null;
  remember: (visit: ProjectVisit) => void;
}>({ visit: null, remember: () => {} });

// Keep the filter through client-side page changes, without persisting it across visits.
export function ProjectNavigationProvider({ children }: { children: ReactNode }) {
  const [visit, remember] = useState<ProjectVisit | null>(null);
  return (
    <ProjectNavigation.Provider value={{ visit, remember }}>
      {children}
    </ProjectNavigation.Provider>
  );
}

export function useProjectNavigation() {
  return useContext(ProjectNavigation);
}

export function BackToProjects({ slug }: { slug: string }) {
  const { visit } = useProjectNavigation();
  return (
    <TransitionLink
      href={visit?.slug === slug ? `/#project-${slug}` : "/#projects"}
      className="inline-flex min-h-11 items-center gap-2 font-jetbrains text-[13px] text-[#B5B5C0] transition-colors hover:text-[#F4F4F5] lg:text-xs"
    >
      <ArrowLeft className="size-4" strokeWidth={1.5} />
      <span>Back to projects</span>
    </TransitionLink>
  );
}
