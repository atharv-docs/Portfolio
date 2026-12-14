import { Code2, Cpu, Globe, Server, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

function getCategoryIcon(category: string) {
  switch (category) {
    case "Programming":
      return Code2;
    case "AI & Machine Learning":
      return Sparkles;
    case "Embedded Systems":
      return Cpu;
    case "Web Development":
      return Globe;
    default:
      return Server;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#1E2028] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          title="Technical Skills & Stack"
          description="Tools, languages, and hardware platforms I work with regularly."
        />
        <h2 id="skills-heading" className="sr-only">
          Technical Skills and Technology Stack
        </h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((group) => {
            const Icon = getCategoryIcon(group.category);
            return (
              <div
                key={group.category}
                className="rounded-xl border border-[#1E2028] bg-[#111115] p-6"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#1E2028] bg-[#0B0B0D] text-[#3B82F6]">
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <h3 className="font-display text-base font-bold text-[#F4F4F6]">
                    {group.category}
                  </h3>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="hover-lift rounded-lg border border-[#1E2028] bg-[#0B0B0D] px-3 py-1.5 font-mono text-xs text-[#F4F4F6]"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
