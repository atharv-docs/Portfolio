"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_CATEGORIES, portfolio, type ProjectCategory } from "@/data/portfolio";
import { CrtMonitorPreview } from "@/components/ui/CrtMonitorPreview";
import { TransitionLink } from "@/components/ui/TransitionLink";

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

          <div role="group" aria-label="Filter projects" className="inline-flex flex-wrap gap-1 rounded-full border border-white/[0.09] bg-[#0D0D11] p-1 font-mono text-xs">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(category)}
                  className={`pressable rounded-full px-3.5 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D11] ${
                    active
                      ? "bg-[#F5F5F7] text-[#070709] font-medium"
                      : "text-[#8E8E98] hover:text-[#F5F5F7]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <p
          aria-live="polite"
          aria-atomic="true"
          className="mb-3 font-mono text-[11px] text-[#686872]"
        >
          Showing {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          {selected !== "All" ? ` in ${selected}` : ""}
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((project, idx) => {
            const isLead = idx === 0 && selected === "All";
            return (
              <TransitionLink
                key={project.slug}
                href={`/projects/${project.slug}`}
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
                className={`pressable group relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0e12] p-5 transition-[border-color,transform] duration-200 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:flex-row sm:items-stretch sm:p-6 ${
                  isLead ? "md:col-span-2" : ""
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(56, 189, 248, 0.06), transparent 70%)",
                  }}
                />
                <div className="relative z-10 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-semibold tracking-tight text-[#F5F5F7] sm:text-2xl">
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-[#686872] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]"
                        strokeWidth={1.5}
                      />
                    </div>

                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#A0A0AB]">
                      {project.summary}
                    </p>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-1.5 font-mono text-[11px] text-[#A0A0AB]">
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`relative z-10 shrink-0 self-center ${
                    isLead ? "w-full sm:w-[320px] lg:w-[360px]" : "w-full sm:w-[210px] lg:w-[230px]"
                  }`}
                >
                  <CrtMonitorPreview slug={project.slug} />
                </div>
              </TransitionLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
