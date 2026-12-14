"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  portfolio,
  type ProjectCategory,
} from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? portfolio.projects
      : portfolio.projects.filter((project) =>
          project.categories.includes(selectedCategory)
        );

  return (
    <section
      id="work"
      aria-labelledby="projects-heading"
      className="border-b border-[#1E2028] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="03"
            title="Featured Projects"
            description="Hardware prototypes, applied AI tools, voice assistants, and event web systems."
            className="mb-0"
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "pressable rounded-lg border px-3 py-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]",
                    active
                      ? "border-[#3B82F6]/60 bg-[#111115] text-[#F4F4F6]"
                      : "border-[#1E2028] bg-transparent text-[#9CA3AF] hover:text-[#F4F4F6]"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
        <h2 id="projects-heading" className="sr-only">
          Featured Projects
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className={cn(
                "hover-lift group flex flex-col justify-between rounded-xl border border-[#1E2028] bg-[#111115] p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]",
                idx === 0 && selectedCategory === "All" && "md:col-span-2"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#9CA3AF]">
                    {project.shortLabel}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#6B7280] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4F4F6]"
                    strokeWidth={1.5}
                  />
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#F4F4F6]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#1E2028] pt-4">
                {project.techStack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#1E2028] bg-[#0B0B0D] px-2 py-0.5 font-mono text-[11px] text-[#9CA3AF]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
