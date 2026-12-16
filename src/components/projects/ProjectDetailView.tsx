import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { getProjectCaseStudy } from "@/data/case-studies";
import { ProjectArchDiagram } from "@/components/projects/ProjectArchDiagram";
import { ProjectTelemetrySvg } from "@/components/projects/ProjectTelemetrySvg";
import { BackToProjects } from "@/components/projects/ProjectNavigation";
import { BeatIQExamples } from "@/components/projects/BeatIQExamples";

interface ProjectDetailViewProps {
  project: Project;
}

function SectionHeading({ index, label }: { index: string; label: string }) {
  return (
    <h2
      className="text-xs uppercase tracking-[0.06em] text-[#8E8E98]"
      style={{ fontFamily: "var(--font-jetbrains)" }}
    >
      <span>{index} / </span>
      <span className="text-[#F4F4F5]">{label}</span>
    </h2>
  );
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const study = getProjectCaseStudy(project);
  const isBeatIQ = study.slug === "beatiq";
  const designNote = study.contribution ?? study.architectureNote;

  const linkItems = [
    { label: "View GitHub Repository", href: study.links.github },
    { label: "Read Documentation", href: study.links.docs },
    { label: "Live Application", href: study.links.demo },
  ].filter((item): item is { label: string; href: string } => Boolean(item.href));

  return (
    <div
      className="relative z-10 min-h-screen bg-[#080808] pt-[var(--nav-height)] pb-[env(safe-area-inset-bottom)] text-[#F4F4F5]"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <article className="mx-auto max-w-[1440px] border-x border-[#1F1F1F]">
        {/* Hero & Sub-Hero 50/50 Split Grid */}
        <section className="grid grid-cols-1 border-b border-[#1F1F1F] lg:grid-cols-12">
          {/* Left Column (50%) */}
          <div className="case-enter flex min-w-0 flex-col justify-between border-b border-[#1F1F1F] lg:col-span-6 lg:border-r lg:border-b-0">
            <div className="px-4 pt-2 pb-5 sm:px-8 sm:pt-4 sm:pb-8">
              <div className="flex flex-wrap items-center justify-between gap-x-2">
                <BackToProjects slug={study.slug} />
                {(linkItems.length > 0 || isBeatIQ) && (
                  <a
                    href={isBeatIQ ? "#check-in-examples" : "#project-links"}
                    className="inline-flex min-h-11 items-center gap-1.5 font-jetbrains text-[13px] text-[#B4FFE5] lg:hidden"
                  >
                    {isBeatIQ ? "See examples" : "Project links"}
                    <ArrowDown className="size-4" strokeWidth={1.5} />
                  </a>
                )}
              </div>

              <h1 className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-2 uppercase tracking-[-0.02em] text-[#F4F4F5] sm:mt-6">
                <span
                  className="text-[clamp(2rem,12.5vw,3.25rem)] font-bold leading-[1.02] text-balance lg:text-[clamp(2.75rem,5.2vw,5.25rem)] lg:leading-[0.95]"
                  style={{ fontFamily: "var(--font-oswald)" }}
                >
                  {study.title}
                </span>
                {study.subtitle && (
                  <span
                    className="text-[clamp(1.25rem,2.2vw,2.1rem)] font-bold leading-[0.95] text-[#D4D4D8]"
                    style={{ fontFamily: "var(--font-oswald)" }}
                  >
                    / {study.subtitle}
                  </span>
                )}
              </h1>
            </div>

            <div className="border-t border-[#1F1F1F] px-4 py-5 sm:p-8">
              <p className="max-w-xl text-base leading-relaxed text-[#D4D4D8]">
                {study.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#2A2A2A] bg-[#0D0D0D] px-2.5 py-1 text-[11px] uppercase tracking-[0.04em] text-[#A1A1AA]"
                    style={{ fontFamily: "var(--font-jetbrains)" }}
                  >
                    {tag}
                  </span>
                ))}
                {isBeatIQ && (
                  <span
                    className="border border-[#2A2A2A] bg-[#0D0D0D] px-2.5 py-1 text-[11px] uppercase tracking-[0.04em] text-[#F4F4F5]"
                    style={{ fontFamily: "var(--font-jetbrains)" }}
                  >
                    IEEE YESIST12 2024 · SPECIAL AWARD
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right Column (50%): Convex Fisheye CRT Telemetry Module */}
          <div className="case-crt-enter lg:col-span-6">
            <ProjectTelemetrySvg study={study} />
          </div>
        </section>

        {/* Bottom 3-Column Bento Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12">
          {/* Column 1: Narrative Stack */}
          <div
            className="case-enter flex flex-col divide-y divide-[#1F1F1F] border-b border-[#1F1F1F] lg:col-span-4 lg:border-r lg:border-b-0"
            style={{ animationDelay: "90ms" }}
          >
            <div className="px-4 py-6 sm:p-8">
              <SectionHeading index="01" label="Overview" />
              <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[#B5B5C0] lg:mt-4 lg:text-sm">
                {study.overview}
              </p>
            </div>

            {study.problem && (
              <div className="px-4 py-6 sm:p-8">
                <SectionHeading index="02" label="Problem" />
                <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[#B5B5C0] lg:mt-4 lg:text-sm">
                  {study.problem}
                </p>
              </div>
            )}

            {study.solution && (
              <div className="px-4 py-6 sm:p-8">
                <SectionHeading index="03" label="Approach" />
                <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[#B5B5C0] lg:mt-4 lg:text-sm">
                  {study.solution}
                </p>
              </div>
            )}
          </div>

          {/* Column 2: System Architecture + Development Process */}
          <div
            className="case-enter flex flex-col divide-y divide-[#1F1F1F] border-b border-[#1F1F1F] lg:col-span-4 lg:border-r lg:border-b-0"
            style={{ animationDelay: "140ms" }}
          >
            {designNote && (
              <>
                <div className="px-4 py-6 sm:p-8">
                  <SectionHeading
                    index="04"
                    label={study.contribution ? "My Contribution" : isBeatIQ ? "Hardware design" : "Backend design"}
                  />
                  <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[#B5B5C0] lg:mt-4 lg:text-sm">
                    {designNote}
                  </p>
                  {study.contribution && study.architectureNote && (
                    <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[#B5B5C0] lg:text-sm">
                      {study.architectureNote}
                    </p>
                  )}
                </div>
                <div className="flex-1 px-4 py-6 sm:p-8">
                  <SectionHeading index="05" label={isBeatIQ ? "Proposed SOS flow" : "System Flow"} />
                  <ProjectArchDiagram
                    nodes={study.architectureNodes}
                    comment={study.architectureComment}
                  />
                </div>
              </>
            )}

            {study.developmentProcess && (
              <div className="px-4 py-6 sm:p-8">
                <SectionHeading index="06" label={isBeatIQ ? "Validation plan" : "Process"} />
                <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[#B5B5C0] lg:mt-4 lg:text-sm">
                  {study.developmentProcess}
                </p>
              </div>
            )}

            {study.outcome && (
              <div className="px-4 py-6 sm:p-8">
                <SectionHeading index="07" label={isBeatIQ ? "Project status" : "Result"} />
                <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[#B5B5C0] lg:mt-4 lg:text-sm">
                  {study.outcome}
                </p>
              </div>
            )}
          </div>

          {/* Column 3: Technology Stack and available project artifacts */}
          <div
            className="case-enter flex flex-col divide-y divide-[#1F1F1F] lg:col-span-4"
            style={{ animationDelay: "190ms" }}
          >
            <div className="px-4 py-6 sm:p-8">
              <SectionHeading index="08" label={isBeatIQ ? "Proposed stack" : "Technology Stack"} />
              <dl className="mt-4 divide-y divide-[#1F1F1F] border-y border-[#1F1F1F] text-[13px] lg:text-xs">
                <div className="grid grid-cols-3 gap-2 py-2.5">
                  <dt
                    className="text-[#8E8E98]"
                    style={{ fontFamily: "var(--font-jetbrains)" }}
                  >
                    Categories
                  </dt>
                  <dd className="col-span-2 text-[#D4D4D8]">
                    {study.techSpec.categories}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-2 py-2.5">
                  <dt
                    className="text-[#8E8E98]"
                    style={{ fontFamily: "var(--font-jetbrains)" }}
                  >
                    Stack
                  </dt>
                  <dd className="col-span-2 text-[#D4D4D8]">
                    {study.techSpec.stack}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-2 py-2.5">
                  <dt
                    className="text-[#8E8E98]"
                    style={{ fontFamily: "var(--font-jetbrains)" }}
                  >
                    Domain
                  </dt>
                  <dd className="col-span-2 text-[#D4D4D8]">
                    {study.techSpec.domain}
                  </dd>
                </div>
              </dl>
            </div>

            {isBeatIQ && (
              <div id="check-in-examples" className="px-4 py-6 sm:p-8">
                <SectionHeading index="09" label="Check-in examples" />
                <BeatIQExamples />
              </div>
            )}

            {linkItems.length > 0 && (
              <div id="project-links" className="px-4 py-6 sm:p-8">
                <SectionHeading index="09" label="Project Links" />
                <div
                  className="mt-4 divide-y divide-[#1F1F1F] border-y border-[#1F1F1F]"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  {linkItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-12 items-center justify-between gap-3 py-3 text-[13px] text-[#F4F4F5] transition-colors hover:text-white lg:text-xs"
                    >
                      <span className="inline-flex items-center gap-2">
                        <ArrowRight
                          className="h-3.5 w-3.5 text-[#8E8E98] transition-transform group-hover:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                        <span>{item.label}</span>
                      </span>
                      <span className="shrink-0 text-[11px] text-[#8E8E98]">Open</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {(study.artifacts.length > 0 || study.screenshots.length > 0) && (
              <div className="px-4 py-6 sm:p-8">
                <SectionHeading index="10" label="Artifacts" />
                {study.artifacts.length > 0 && (
                  <div className="mt-4 divide-y divide-[#1F1F1F] border-y border-[#1F1F1F]">
                    {study.artifacts.map((artifact) => (
                      <a
                        key={artifact.href}
                        href={artifact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-14 items-center justify-between gap-4 py-2.5 text-sm transition-colors hover:bg-white/[0.02]"
                      >
                        <span className="min-w-0">
                          <span className="block text-[#F4F4F5] group-hover:underline">
                            {artifact.label}
                          </span>
                          <span className="mt-1 block text-xs leading-relaxed text-[#A1A1AA]">
                            {artifact.detail}
                          </span>
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-[#8E8E98] transition-transform group-hover:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                      </a>
                    ))}
                  </div>
                )}
                {study.screenshots.length > 0 && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {study.screenshots.map((shot) => (
                      <figure
                        key={shot.src}
                        className="border border-[#2A2A2A] bg-[#0D0D0D]"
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
                          <figcaption
                            className="border-t border-[#1F1F1F] px-2.5 py-1.5 text-[11px] text-[#8E8E98]"
                            style={{ fontFamily: "var(--font-jetbrains)" }}
                          >
                            {shot.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
        <div className="border-t border-[#1F1F1F] px-4 py-3 sm:px-8 lg:hidden">
          <BackToProjects slug={study.slug} />
        </div>
      </article>
    </div>
  );
}
export default ProjectDetailView;
