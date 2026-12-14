import { portfolio } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          headingId="experience-heading"
          title="Experience & Leadership"
          description="Roles focused on digital infrastructure, robotics labs, technical communities, and execution."
        />

        <ol className="relative space-y-6 border-l border-white/[0.08] pl-6 sm:pl-8">
          {portfolio.experience.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border border-[#3B82F6] bg-[#0F0F11] sm:-left-[37px]"
              />

              <div className="rounded-xl border border-white/[0.08] bg-[#141417] p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#ECECEF]">
                      {item.organization}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[#3B82F6]">
                      {item.role}
                    </p>
                  </div>
                  {item.period && (
                    <span className="font-mono text-xs tabular-nums text-[#686872]">
                      {item.period}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#8E8E98]">
                  {item.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="rounded-md border border-white/[0.08] bg-[#0F0F11] px-2.5 py-1 text-xs text-[#8E8E98]"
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
