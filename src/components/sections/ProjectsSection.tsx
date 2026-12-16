"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_CATEGORIES, portfolio, type ProjectCategory } from "@/data/portfolio";
import { CrtMonitorPreview } from "@/components/ui/CrtMonitorPreview";
import { useProjectNavigation } from "@/components/projects/ProjectNavigation";
import { TransitionLink } from "@/components/ui/TransitionLink";

export function ProjectsSection() {
  const { visit, remember } = useProjectNavigation();
  const [selected, setSelected] = useState<ProjectCategory>(visit?.category ?? "All");

  const filtered =
    selected === "All"
      ? portfolio.projects
      : portfolio.projects.filter((p) => p.categories.includes(selected));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 border-b border-white/[0.07] bg-[#070709] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex flex-col gap-5 border-b border-white/[0.07] pb-5 md:mb-10 md:gap-6 md:pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="projects-heading"
              className="text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl"
            >
              Selected work
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#A0A0AB] md:text-sm">
              Applied AI systems, wearable hardware, voice assistants, and web infrastructure.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 font-mono text-xs md:gap-1 md:self-start md:rounded-full md:border md:border-white/[0.09] md:bg-[#0D0D11] md:p-1 lg:shrink-0 lg:self-end"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(category)}
                  className={`pressable min-h-11 min-w-11 rounded-full border border-white/15 px-2.5 transition-colors md:border-transparent md:px-3.5 ${
                    active
                      ? "bg-[#F5F5F7] text-[#070709] font-medium"
                      : "text-[#B5B5C0] hover:text-[#F5F5F7]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((project, idx) => {
            const isLead = idx === 0 && selected === "All";
            return (
              <TransitionLink
                key={project.slug}
                id={`project-${project.slug}`}
                href={`/projects/${project.slug}`}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  // Native Back and the case study's return link share the same anchor.
                  window.history.replaceState(window.history.state, "", `#${event.currentTarget.id}`);
                  remember({ slug: project.slug, category: selected });
                }}
                onPointerMove={(e) => {
                  if (e.pointerType === "touch") return;
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
                className={`pressable group relative grid grid-cols-[minmax(0,1fr)_42%] items-center gap-4 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d0e12] p-4 transition-[border-color,transform] duration-200 hover:border-white/25 active:border-[#B4FFE5]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:p-6 md:flex md:flex-col md:items-stretch md:justify-between md:gap-6 xl:flex-row ${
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
                <div className="relative z-10 contents flex-1 flex-col justify-between md:flex">
                  <div className="col-span-2 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-semibold leading-tight tracking-tight text-balance text-[#F5F5F7] sm:text-2xl">
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]"
                        strokeWidth={1.5}
                      />
                    </div>

                    <p className="mt-2.5 text-base leading-relaxed text-[#ABABB6] md:max-w-md md:text-sm">
                      {project.summary}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-1.5 font-mono text-[11px] text-[#B5B5C0] md:mt-6">
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 md:px-2.5"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`relative z-10 max-w-[25rem] shrink-0 self-center max-md:justify-self-end ${
                    isLead ? "w-full xl:w-[360px]" : "w-full xl:w-[230px]"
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
