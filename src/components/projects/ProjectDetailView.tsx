import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Image as ImageIcon } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectArchDiagram } from "@/components/projects/ProjectArchDiagram";
import { ProjectTelemetrySvg } from "@/components/projects/ProjectTelemetrySvg";

interface ProjectDetailViewProps {
  project: Project;
}

function SectionHeading({ index, label }: { index: string; label: string }) {
  return (
    <h2 className="font-mono text-xs uppercase tracking-[0.06em] text-[#a0a0ab]">
      <span className="text-[#686872]">{index} / </span>
      <span className="text-[#f5f5f7]">{label}</span>
    </h2>
  );
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const [primaryTitle, subtitle] = project.title.includes(" / ")
    ? project.title.split(" / ")
    : [project.title, null];

  const linkItems = [
    { label: "View GitHub Repository", href: project.links.github },
    { label: "Read Documentation", href: project.links.docs },
    { label: "Live Demo", href: project.links.demo },
  ];

  const awardLabel =
    project.slug === "beatiq"
      ? "IEEE YESIST12 2024 · SPECIAL AWARD"
      : project.shortLabel.toUpperCase();

  return (
    <div className="relative z-10 min-h-screen bg-[#080808] pt-14 text-[#f5f5f7]">
      <article className="mx-auto max-w-[1440px] border-x border-[#1f1f1f]">
        {/* Hero Header */}
        <header className="border-b border-[#1f1f1f] px-6 py-8 sm:px-10 sm:py-12">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#8e8e98] transition-colors hover:text-[#f5f5f7]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Back to projects</span>
          </Link>

          <h1 className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2 uppercase tracking-[-0.02em] text-[#f5f5f7]">
            <span
              className="text-[clamp(3.8rem,12vw,10.5rem)] leading-[0.92]"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              {primaryTitle}
            </span>
            {subtitle && (
              <span
                className="text-[clamp(1.75rem,4.5vw,3.8rem)] leading-[0.9] text-[#e5e5ea]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                / {subtitle}
              </span>
            )}
          </h1>
        </header>

        {/* Sub-Hero Split Section: 35% Left / 65% Right */}
        <section className="grid border-b border-[#1f1f1f] lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#1f1f1f] p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0">
            <p className="text-sm leading-relaxed text-[#d4d4dc] sm:text-base">
              {project.summary}
            </p>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="border border-[#2a2a2a] bg-[#0e0e0e] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.04em] text-[#a0a0ab]"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <div>
                <span className="inline-block border border-[#2a2a2a] bg-[#0e0e0e] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.05em] text-[#8e8e98]">
                  {awardLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ProjectTelemetrySvg slug={project.slug} />
          </div>
        </section>

        {/* Bottom 3-Column Bento Grid */}
        <section className="grid lg:grid-cols-12">
          {/* Column 1: Overview, Problem Statement, Solution */}
          <div className="flex flex-col divide-y divide-[#1f1f1f] border-b border-[#1f1f1f] lg:col-span-4 lg:border-r lg:border-b-0">
            <div className="p-6 sm:p-8">
              <SectionHeading index="01" label="Overview" />
              <p className="mt-4 text-sm leading-relaxed text-[#a0a0ab]">
                {project.overview}
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <SectionHeading index="02" label="Problem Statement" />
              <p className="mt-4 text-sm leading-relaxed text-[#a0a0ab]">
                {project.problemStatement ?? "Write-up pending."}
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <SectionHeading index="03" label="Solution" />
              <p className="mt-4 text-sm leading-relaxed text-[#a0a0ab]">
                {project.solution ?? "Write-up pending."}
              </p>
            </div>
          </div>

          {/* Column 2: Architecture + Development Process */}
          <div className="flex flex-col divide-y divide-[#1f1f1f] border-b border-[#1f1f1f] lg:col-span-4 lg:border-r lg:border-b-0">
            <div className="flex-1 p-6 sm:p-8">
              <SectionHeading index="04" label="Architecture" />
              <ProjectArchDiagram slug={project.slug} />
              {project.architecture && (
                <p className="mt-4 text-xs leading-relaxed text-[#8e8e98]">
                  {project.architecture}
                </p>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <SectionHeading index="05" label="Development Process" />
              <p className="mt-4 text-sm leading-relaxed text-[#a0a0ab]">
                {project.developmentProcess ?? "Write-up pending."}
              </p>
            </div>
          </div>

          {/* Column 3: Technology Stack, Artifacts & Links, Screenshots Gallery */}
          <div className="flex flex-col divide-y divide-[#1f1f1f] lg:col-span-4">
            <div className="p-6 sm:p-8">
              <SectionHeading index="06" label="Technology Stack" />
              <dl className="mt-4 divide-y divide-[#1f1f1f] border-y border-[#1f1f1f] text-xs">
                <div className="grid grid-cols-3 gap-2 py-2.5">
                  <dt className="font-mono text-[#686872]">Categories</dt>
                  <dd className="col-span-2 text-[#d4d4dc]">
                    {project.categories.join(", ")}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-2 py-2.5">
                  <dt className="font-mono text-[#686872]">Stack</dt>
                  <dd className="col-span-2 text-[#d4d4dc]">
                    {project.techStack.join(", ")}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-2 py-2.5">
                  <dt className="font-mono text-[#686872]">Domain</dt>
                  <dd className="col-span-2 text-[#d4d4dc]">
                    {project.shortLabel}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="p-6 sm:p-8">
              <SectionHeading index="07" label="Artifacts & Links" />
              <div className="mt-4 divide-y divide-[#1f1f1f] border-y border-[#1f1f1f]">
                {linkItems.map((item) =>
                  item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-3 font-mono text-xs text-[#f5f5f7] transition-colors hover:text-white"
                    >
                      <span className="inline-flex items-center gap-2">
                        <ArrowRight
                          className="h-3.5 w-3.5 text-[#8e8e98] transition-transform group-hover:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                        <span>{item.label}</span>
                      </span>
                      <span className="text-[11px] text-[#686872]">Open</span>
                    </a>
                  ) : (
                    <div
                      key={item.label}
                      className="flex items-center justify-between py-3 font-mono text-xs text-[#686872]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>{item.label}</span>
                      </span>
                      <span className="text-[11px]">Coming Soon</span>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <SectionHeading index="08" label="Screenshots Gallery" />
              {project.screenshots.length > 0 ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.screenshots.map((shot) => (
                    <figure
                      key={shot.src}
                      className="border border-[#2a2a2a] bg-[#0e0e0e]"
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={800}
                        height={450}
                        unoptimized
                        className="aspect-video w-full object-cover"
                      />
                      {shot.caption && (
                        <figcaption className="border-t border-[#1f1f1f] px-2.5 py-1.5 font-mono text-[11px] text-[#8e8e98]">
                          {shot.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[1, 2].map((slot) => (
                    <div
                      key={slot}
                      className="flex aspect-video flex-col items-center justify-center border border-dashed border-[#2a2a2a] bg-[#0b0b0b] p-3 text-center"
                    >
                      <ImageIcon
                        className="h-4 w-4 text-[#686872]"
                        strokeWidth={1.5}
                      />
                      <span className="mt-1.5 font-mono text-[10px] text-[#686872]">
                        {`SLOT 0${slot} // PENDING`}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
export default ProjectDetailView;
