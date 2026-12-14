import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText, Globe, Image as ImageIcon } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { GitHubIcon } from "@/components/ui/BrandIcons";

interface ProjectDetailViewProps {
  project: Project;
}

function DetailSlot({
  title,
  content,
}: {
  title: string;
  content: string | null;
}) {
  return (
    <section className="border border-white/[0.08] bg-[#0B0B0E] p-6">
      <h2 className="text-lg font-semibold tracking-tight text-[#F5F5F7]">
        {title}
      </h2>
      {content ? (
        <p className="mt-3 text-sm leading-relaxed text-[#A0A0AB] sm:text-base">
          {content}
        </p>
      ) : (
        <p className="mt-3 font-mono text-xs text-[#686872]">
          Write-up pending.
        </p>
      )}
    </section>
  );
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const linkItems = [
    {
      label: "GitHub Repository",
      href: project.links.github,
      icon: GitHubIcon,
    },
    {
      label: "Live Demo",
      href: project.links.demo,
      icon: Globe,
    },
    {
      label: "Documentation",
      href: project.links.docs,
      icon: FileText,
    },
  ];

  return (
    <div className="relative z-10 min-h-screen bg-[#070709]">
      <article className="mx-auto max-w-6xl px-4 pt-24 pb-20 sm:px-6 sm:pt-28 lg:px-10">
        <Link
          href="/#projects"
          className="pressable inline-flex items-center gap-2 font-mono text-xs text-[#8E8E98] hover:text-[#F5F5F7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Back to Projects</span>
        </Link>

        <header className="mt-8 border-b border-white/[0.07] pb-8">
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A0A0AB] sm:text-lg">
            {project.summary}
          </p>

          <p className="mt-4 font-mono text-xs text-[#686872]">
            {project.categories.join(" · ")}
          </p>
        </header>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <DetailSlot title="Overview" content={project.overview} />
            <DetailSlot title="Problem Statement" content={project.problemStatement} />
            <DetailSlot title="Solution" content={project.solution} />
            <DetailSlot title="Architecture" content={project.architecture} />
            <DetailSlot title="Development Process" content={project.developmentProcess} />

            <section className="border border-white/[0.08] bg-[#0B0B0E] p-6">
              <h2 className="text-lg font-semibold tracking-tight text-[#F5F5F7]">
                Screenshots Gallery
              </h2>
              {project.screenshots.length > 0 ? (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {project.screenshots.map((shot) => (
                    <figure
                      key={shot.src}
                      className="overflow-hidden border border-white/[0.08] bg-[#070709]"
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
                        <figcaption className="px-3 py-2 font-mono text-[11px] text-[#8E8E98]">
                          {shot.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {[1, 2].map((slot) => (
                    <div
                      key={slot}
                      className="flex aspect-video flex-col items-center justify-center border border-dashed border-white/[0.08] bg-[#070709] p-4 text-center"
                    >
                      <ImageIcon
                        className="h-5 w-5 text-[#686872]"
                        strokeWidth={1.5}
                      />
                      <span className="mt-2 font-mono text-[11px] text-[#686872]">
                        Screenshot 0{slot} pending
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <section className="border border-white/[0.08] bg-[#0B0B0E] p-6">
              <h2 className="text-base font-semibold tracking-tight text-[#F5F5F7]">
                Technology Stack
              </h2>
              <p className="mt-3 font-mono text-xs leading-relaxed text-[#A0A0AB]">
                {project.techStack.join(" · ")}
              </p>
            </section>

            <section className="border border-white/[0.08] bg-[#0B0B0E] p-6">
              <h2 className="text-base font-semibold tracking-tight text-[#F5F5F7]">
                Relevant Links
              </h2>
              <div className="mt-4 space-y-2">
                {linkItems.map((item) => {
                  const Icon = item.icon;
                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pressable flex items-center justify-between border border-white/[0.08] bg-[#070709] px-3.5 py-2.5 text-xs text-[#F5F5F7] hover:border-white/25"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Icon className="h-4 w-4 text-[#8E8E98]" />
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#686872]" strokeWidth={1.5} />
                    </a>
                  ) : (
                    <div
                      key={item.label}
                      className="flex items-center justify-between border border-white/[0.07] bg-[#070709] px-3.5 py-2.5 text-xs text-[#686872]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono text-[11px]">Coming Soon</span>
                    </div>
                  );
                })}
              </div>
            </section>
          </aside>
        </div>
      </article>
    </div>
  );
}
