"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_CATEGORIES, portfolio, type ProjectCategory } from "@/data/portfolio";

function SignalPreview({ slug }: { slug: string }) {
  switch (slug) {
    case "beatiq":
      return (
        <svg viewBox="0 0 420 96" className="h-24 w-full" aria-hidden="true">
          <path
            d="M0 52 H90 L108 52 L118 18 L130 80 L142 32 L152 52 H250 L262 24 L274 70 L284 52 H420"
            fill="none"
            stroke="#22FF66"
            strokeWidth="1.5"
          />
          <path
            d="M0 53 H90 L108 53 L118 19 L130 81 L142 33 L152 53 H250 L262 25 L274 71 L284 53 H420"
            fill="none"
            stroke="#00F0FF"
            strokeWidth="0.75"
            opacity="0.45"
          />
        </svg>
      );
    case "medsimplify":
      return (
        <svg viewBox="0 0 240 80" className="h-20 w-full" aria-hidden="true">
          {[18, 32, 46, 60].map((y, idx) => (
            <g key={y}>
              <line
                x1="18"
                y1={y}
                x2={idx % 2 === 0 ? 190 : 145}
                y2={y}
                stroke={idx === 1 ? "#00F0FF" : "rgba(255,255,255,0.28)"}
                strokeWidth="2"
              />
              <rect
                x="202"
                y={y - 3}
                width="18"
                height="6"
                fill={idx === 1 ? "#FF1E8E" : "rgba(255,255,255,0.12)"}
              />
            </g>
          ))}
        </svg>
      );
    case "emotion-buddy":
      return (
        <svg viewBox="0 0 240 80" className="h-20 w-full" aria-hidden="true">
          <rect x="64" y="20" width="38" height="36" fill="none" stroke="#00F0FF" strokeWidth="1.5" />
          <rect x="138" y="20" width="38" height="36" fill="none" stroke="#00F0FF" strokeWidth="1.5" />
          <rect x="78" y="32" width="12" height="12" fill="#ECECEF" />
          <rect x="152" y="32" width="12" height="12" fill="#ECECEF" />
        </svg>
      );
    case "karigar":
      return (
        <svg viewBox="0 0 240 80" className="h-20 w-full" aria-hidden="true">
          {Array.from({ length: 24 }).map((_, i) => {
            const h = 10 + ((Math.sin(i * 0.9) + 1) * 0.5) * 44;
            return (
              <rect
                key={i}
                x={20 + i * 8.5}
                y={40 - h / 2}
                width="4"
                height={h}
                fill={i % 4 === 0 ? "#FF2A2A" : i % 2 === 0 ? "#00F0FF" : "rgba(255,255,255,0.35)"}
              />
            );
          })}
        </svg>
      );
    case "valetos":
      return (
        <svg viewBox="0 0 240 80" className="h-20 w-full" aria-hidden="true">
          <rect x="88" y="12" width="64" height="56" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <rect x="96" y="20" width="16" height="16" fill="#ECECEF" />
          <rect x="128" y="20" width="16" height="16" fill="#22FF66" />
          <rect x="96" y="44" width="16" height="16" fill="#00F0FF" />
          <rect x="128" y="44" width="16" height="16" fill="rgba(255,255,255,0.35)" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 80" className="h-20 w-full" aria-hidden="true">
          <circle cx="60" cy="40" r="14" fill="none" stroke="#FF1E8E" strokeWidth="1.2" />
          <circle cx="120" cy="40" r="18" fill="none" stroke="#00F0FF" strokeWidth="1.2" />
          <circle cx="180" cy="40" r="14" fill="none" stroke="#22FF66" strokeWidth="1.2" />
          <line x1="74" y1="40" x2="102" y2="40" stroke="rgba(255,255,255,0.3)" />
          <line x1="138" y1="40" x2="166" y2="40" stroke="rgba(255,255,255,0.3)" />
        </svg>
      );
  }
}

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
      className="relative z-10 border-b border-white/[0.07] bg-[#070709]/88 px-4 py-24 sm:px-6 sm:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-center justify-between border-b border-white/[0.07] pb-4 font-mono text-xs text-[#8E8E98]">
          <span>02 · Digital Display Panels</span>
          <span className="tabular-nums">
            {String(filtered.length).padStart(2, "0")} Systems
          </span>
        </div>

        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2
            id="projects-heading"
            className="text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl"
          >
            Selected systems &amp; prototypes
          </h2>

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
                      ? "border-cyan-400/80 bg-cyan-400/10 text-[#F5F5F7]"
                      : "border-white/[0.08] bg-[#0B0B0E] text-[#8E8E98] hover:text-[#F5F5F7]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => {
            const isLead = idx === 0 && selected === "All";
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className={`group relative flex flex-col justify-between overflow-hidden border border-white/[0.09] bg-[#0B0B0E]/95 transition-colors duration-200 hover:border-cyan-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isLead ? "md:col-span-2" : ""
                }`}
              >
                {/* Top Signal Screen (no nested border box—flush to panel edges) */}
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3 font-mono text-xs text-[#8E8E98]">
                    <span>CH_{String(idx + 1).padStart(2, "0")}</span>
                    <span className="inline-flex items-center gap-1 text-[#686872] transition-colors group-hover:text-cyan-300">
                      <span>Inspect</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                  </div>

                  <div className="relative border-b border-white/[0.07] bg-[#050507] px-5 py-6">
                    <SignalPreview slug={project.slug} />
                    <div
                      aria-hidden="true"
                      className="crt-scanlines pointer-events-none absolute inset-0 opacity-45 transition-opacity group-hover:opacity-75"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="rgb-hover text-xl font-semibold tracking-tight text-[#F5F5F7] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A0A0AB]">
                      {project.summary}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-white/[0.07] pt-4 font-mono text-xs text-[#8E8E98]">
                    {project.techStack.join(" · ")}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
