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
  slug,
}: {
  title: string;
  content: string | null;
  slug: string;
}) {
  return (
    <section className="rounded-xl border border-white/[0.08] bg-[#141417] p-6">
      <h2 className="font-display text-lg font-bold text-[#ECECEF]">{title}</h2>
      {content ? (
        <p className="mt-3 text-sm leading-relaxed text-[#8E8E98] sm:text-base">
          {content}
        </p>
      ) : (
        <p className="mt-3 font-mono text-xs text-[#686872]">
          Documentation slot ready — add verified {title.toLowerCase()} notes for{" "}
          <span className="text-[#8E8E98]">{slug}</span> in{" "}
          <span className="text-[#8E8E98]">src/data/portfolio.ts</span>.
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
    <article className="mx-auto max-w-5xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 lg:px-8">
      <Link
        href="/#work"
        className="pressable inline-flex items-center gap-2 font-mono text-xs text-[#8E8E98] hover:text-[#ECECEF]"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
        <span>Back to Projects</span>
      </Link>

      <header className="mt-8 border-b border-white/[0.08] pb-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#3B82F6]">
          <span>{project.shortLabel}</span>
          <span className="text-[#686872]">·</span>
          <span className="text-[#8E8E98]">{project.categories.join(" / ")}</span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#ECECEF] sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#8E8E98] sm:text-lg">
          {project.summary}
        </p>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <DetailSlot
            title="Overview"
            content={project.overview}
            slug={project.slug}
          />
          <DetailSlot
            title="Problem Statement"
            content={project.problemStatement}
            slug={project.slug}
          />
          <DetailSlot
            title="Solution"
            content={project.solution}
            slug={project.slug}
          />
          <DetailSlot
            title="Architecture"
            content={project.architecture}
            slug={project.slug}
          />
          <DetailSlot
            title="Development Process"
            content={project.developmentProcess}
            slug={project.slug}
          />

          {/* Screenshots Gallery */}
          <section className="rounded-xl border border-white/[0.08] bg-[#141417] p-6">
            <h2 className="font-display text-lg font-bold text-[#ECECEF]">
              Screenshots Gallery
            </h2>
            {project.screenshots.length > 0 ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {project.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#0F0F11]"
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
                    className="flex aspect-video flex-col items-center justify-center rounded-lg border border-dashed border-white/[0.08] bg-[#0F0F11] p-4 text-center"
                  >
                    <ImageIcon
                      className="h-5 w-5 text-[#686872]"
                      strokeWidth={1.5}
                    />
                    <span className="mt-2 font-mono text-[11px] text-[#686872]">
                      Screenshot slot 0{slot} — add in portfolio.ts
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Sidebar: Technology Stack & Relevant Links */}
        <aside className="space-y-6 lg:col-span-4">
          <section className="rounded-xl border border-white/[0.08] bg-[#141417] p-6">
            <h2 className="font-display text-base font-bold text-[#ECECEF]">
              Technology Stack
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-white/[0.08] bg-[#0F0F11] px-2.5 py-1 font-mono text-xs text-[#ECECEF]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-white/[0.08] bg-[#141417] p-6">
            <h2 className="font-display text-base font-bold text-[#ECECEF]">
              Relevant Links
            </h2>
            <div className="mt-4 space-y-2.5">
              {linkItems.map((item) => {
                const Icon = item.icon;
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#0F0F11] px-3.5 py-2.5 text-xs text-[#ECECEF] hover:border-[#3B82F6]/60"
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
                    className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#0F0F11] px-3.5 py-2.5 text-xs text-[#686872]"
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
  );
}
