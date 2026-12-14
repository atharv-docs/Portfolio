import { GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          headingId="education-heading"
          title="Education"
          description="Academic foundation in computer science, artificial intelligence, and competitive mathematics."
        />

        <div className="grid gap-4">
          {portfolio.education.map((edu) => (
            <article
              key={edu.id}
              className="rounded-xl border border-white/[0.08] bg-[#141417] p-6 sm:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[#3B82F6]">
                    <GraduationCap className="h-4 w-4" strokeWidth={1.5} />
                    <span>{edu.status}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#ECECEF] sm:text-2xl">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-[#8E8E98] sm:text-base">{edu.degree}</p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:max-w-xl">
                  <div>
                    <h4 className="font-mono text-xs text-[#ECECEF]">
                      Core Interests
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#8E8E98]">
                      {edu.interests.map((interest) => (
                        <li key={interest}>{interest}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs text-[#ECECEF]">
                      Academic & Olympiad Highlights
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#8E8E98]">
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
