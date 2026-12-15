import Image from "next/image";
import { ArrowLeft, ArrowRight, Image as ImageIcon } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { getProjectCaseStudy } from "@/data/case-studies";
import { ProjectArchDiagram } from "@/components/projects/ProjectArchDiagram";
import { ProjectTelemetrySvg } from "@/components/projects/ProjectTelemetrySvg";
import { TransitionLink } from "@/components/ui/TransitionLink";

interface ProjectDetailViewProps {
  project: Project;
}

function SectionHeading({ index, label }: { index: string; label: string }) {
  return (
    <h2
      className="text-xs uppercase tracking-[0.06em] text-[#71717A]"
      style={{ fontFamily: "var(--font-jetbrains)" }}
    >
      <span>{index} / </span>
      <span className="text-[#F4F4F5]">{label}</span>
    </h2>
  );
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const study = getProjectCaseStudy(project);

  const linkItems = [
    { label: "View GitHub Repository", href: study.links.github },
    { label: "Read Documentation", href: study.links.docs },
    { label: "Live Application", href: study.links.demo },
  ];

  return (
    <div
      className="relative z-10 min-h-screen bg-[#080808] pt-14 text-[#F4F4F5]"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <article className="mx-auto max-w-[1440px] border-x border-[#1F1F1F]">
        {/* Hero & Sub-Hero 50/50 Split Grid */}
        <section className="grid border-b border-[#1F1F1F] lg:grid-cols-12">
          {/* Left Column (50%) */}
          <div className="case-enter flex flex-col justify-between border-b border-[#1F1F1F] lg:col-span-6 lg:border-r lg:border-b-0">
            <div className="p-6 sm:p-8">
              <TransitionLink
                href="/#projects"
                className="inline-flex items-center gap-2 text-xs text-[#71717A] transition-colors hover:text-[#F4F4F5]"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Back to projects</span>
              </TransitionLink>

              <h1 className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-2 uppercase tracking-[-0.02em] text-[#F4F4F5]">
                <span
                  className="text-[clamp(2.75rem,5.2vw,5.25rem)] font-bold leading-[0.9]"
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

            <div className="border-t border-[#1F1F1F] p-6 sm:p-8">
              <p className="max-w-xl text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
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
                {study.slug === "beatiq" && (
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
        <section className="grid lg:grid-cols-12">
          {/* Column 1: Narrative Stack */}
          <div
            className="case-enter flex flex-col divide-y divide-[#1F1F1F] border-b border-[#1F1F1F] lg:col-span-4 lg:border-r lg:border-b-0"
            style={{ animationDelay: "90ms" }}
          >
            <div className="p-6 sm:p-8">
              <SectionHeading index="01" label="Overview" />
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                {study.overview}
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <SectionHeading index="02" label="Problem Statement" />
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                {study.problem ?? "Write-up pending."}
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <SectionHeading index="03" label="Solution" />
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                {study.solution ?? "Write-up pending."}
              </p>
            </div>
          </div>

          {/* Column 2: System Architecture + Development Process */}
          <div
            className="case-enter flex flex-col divide-y divide-[#1F1F1F] border-b border-[#1F1F1F] lg:col-span-4 lg:border-r lg:border-b-0"
            style={{ animationDelay: "140ms" }}
          >
            <div className="flex-1 p-6 sm:p-8">
              <SectionHeading index="04" label="Architecture" />
              <ProjectArchDiagram
                nodes={study.architectureNodes}
                comment={study.architectureComment}
              />
              {study.architectureNote && (
                <p className="mt-3 text-xs leading-relaxed text-[#71717A]">
                  {study.architectureNote}
                </p>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <SectionHeading index="05" label="Development Process" />
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                {study.developmentProcess ?? "Write-up pending."}
              </p>
            </div>
          </div>

          {/* Column 3: Technology Stack, Artifacts & Links, Screenshots Gallery */}
          <div
            className="case-enter flex flex-col divide-y divide-[#1F1F1F] lg:col-span-4"
            style={{ animationDelay: "190ms" }}
          >
            <div className="p-6 sm:p-8">
              <SectionHeading index="06" label="Technology Stack" />
              <dl className="mt-4 divide-y divide-[#1F1F1F] border-y border-[#1F1F1F] text-xs">
                <div className="grid grid-cols-3 gap-2 py-2.5">
                  <dt
                    className="text-[#71717A]"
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
                    className="text-[#71717A]"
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
                    className="text-[#71717A]"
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

            <div className="p-6 sm:p-8">
              <SectionHeading index="07" label="Artifacts & Links" />
              <div
                className="mt-4 divide-y divide-[#1F1F1F] border-y border-[#1F1F1F]"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                {linkItems.map((item) =>
                  item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-3 text-xs text-[#F4F4F5] transition-colors hover:text-white"
                    >
                      <span className="inline-flex items-center gap-2">
                        <ArrowRight
                          className="h-3.5 w-3.5 text-[#71717A] transition-transform group-hover:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                        <span>{item.label}</span>
                      </span>
                      <span className="text-[11px] text-[#71717A]">Open</span>
                    </a>
                  ) : (
                    <div
                      key={item.label}
                      className="flex items-center justify-between py-3 text-xs text-[#71717A]"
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
              {study.screenshots.length > 0 ? (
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
                          className="border-t border-[#1F1F1F] px-2.5 py-1.5 text-[11px] text-[#71717A]"
                          style={{ fontFamily: "var(--font-jetbrains)" }}
                        >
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
                      className="flex aspect-video flex-col items-center justify-center border border-dashed border-[#2A2A2A] bg-[#0B0B0B] p-3 text-center"
                    >
                      <ImageIcon
                        className="h-4 w-4 text-[#71717A]"
                        strokeWidth={1.5}
                      />
                      <span
                        className="mt-1.5 text-[10px] text-[#71717A]"
                        style={{ fontFamily: "var(--font-jetbrains)" }}
                      >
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
