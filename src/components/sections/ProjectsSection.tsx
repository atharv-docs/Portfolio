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

          <div className="inline-flex flex-wrap gap-1 rounded-full border border-white/[0.09] bg-[#0D0D11] p-1 font-mono text-xs">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(category)}
                  className={`pressable rounded-full px-3.5 py-1.5 transition-colors ${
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

        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((project, idx) => {
            const isLead = idx === 0 && selected === "All";
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
                className={`apple-surface pressable group relative flex flex-col justify-between overflow-hidden p-6 transition-[border-color,transform] duration-200 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isLead ? "md:col-span-2 p-7 sm:p-8" : ""
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(56, 189, 248, 0.08), transparent 70%)",
                  }}
                />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold tracking-tight text-[#F5F5F7] sm:text-2xl">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-[#686872] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300"
                      strokeWidth={1.5}
                    />
                  </div>

                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A0A0AB]">
                    {project.summary}
                  </p>
                </div>

                <ul className="relative z-10 mt-8 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4 font-mono text-[11px] text-[#A0A0AB]">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
