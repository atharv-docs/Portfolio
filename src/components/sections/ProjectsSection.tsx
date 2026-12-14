"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_CATEGORIES, portfolio, type ProjectCategory } from "@/data/portfolio";

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? portfolio.projects
      : portfolio.projects.filter((p) => p.categories.includes(selected));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 border-b border-white/[0.07] bg-[#070709] px-4 py-24 sm:px-6 sm:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 border-b border-white/[0.07] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="projects-heading"
              className="text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl"
            >
              Selected work
            </h2>
            <p className="mt-2 text-sm text-[#8E8E98]">
              Applied AI systems, wearable hardware, voice assistants, and web infrastructure.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 font-mono text-xs">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(category)}
                  className={`pressable border px-3 py-1.5 transition-colors ${
                    active
                      ? "border-white/40 bg-white/[0.08] text-[#F5F5F7]"
                      : "border-white/[0.08] bg-[#0B0B0E] text-[#8E8E98] hover:text-[#F5F5F7]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => {
            const isLead = idx === 0 && selected === "All";
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className={`group flex flex-col justify-between border border-white/[0.08] bg-[#0B0B0E] p-6 transition-colors duration-200 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isLead ? "md:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-[#686872]">
                    <span>{project.shortLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#686872] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]"
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#F5F5F7] sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A0A0AB]">
                    {project.summary}
                  </p>
                </div>

                <p className="mt-8 border-t border-white/[0.07] pt-4 font-mono text-xs text-[#8E8E98]">
                  {project.techStack.join(" · ")}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
