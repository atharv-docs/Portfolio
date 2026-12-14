import { GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[#1E2028] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          title="Education"
          description="Academic foundation in computer science, artificial intelligence, and competitive mathematics."
        />
        <h2 id="education-heading" className="sr-only">
          Education
        </h2>

        <div className="grid gap-4">
          {portfolio.education.map((edu) => (
            <article
              key={edu.id}
              className="rounded-xl border border-[#1E2028] bg-[#111115] p-6 sm:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[#3B82F6]">
                    <GraduationCap className="h-4 w-4" strokeWidth={1.5} />
                    <span>{edu.status}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F4F4F6] sm:text-2xl">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-[#9CA3AF] sm:text-base">{edu.degree}</p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:max-w-xl">
                  <div>
                    <h4 className="font-mono text-xs text-[#F4F4F6]">
                      Core Interests
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#9CA3AF]">
                      {edu.interests.map((interest) => (
                        <li key={interest}>{interest}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs text-[#F4F4F6]">
                      Academic & Olympiad Highlights
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#9CA3AF]">
                      {edu.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
