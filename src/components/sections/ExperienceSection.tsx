import { portfolio } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[#1E2028] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          title="Experience & Leadership"
          description="Roles focused on digital infrastructure, robotics labs, technical communities, and execution."
        />
        <h2 id="experience-heading" className="sr-only">
          Experience and Leadership
        </h2>

        <ol className="relative space-y-6 border-l border-[#1E2028] pl-6 sm:pl-8">
          {portfolio.experience.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border border-[#3B82F6] bg-[#0B0B0D] sm:-left-[37px]"
              />

              <div className="rounded-xl border border-[#1E2028] bg-[#111115] p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F4F4F6]">
                      {item.organization}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[#3B82F6]">
                      {item.role}
                    </p>
                  </div>
                  {item.period && (
                    <span className="font-mono text-xs tabular-nums text-[#6B7280]">
                      {item.period}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                  {item.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="rounded-md border border-[#1E2028] bg-[#0B0B0D] px-2.5 py-1 text-xs text-[#9CA3AF]"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
