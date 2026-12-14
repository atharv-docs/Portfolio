import { portfolio } from "@/data/portfolio";

export function ArchiveSection() {
  return (
    <section
      id="experience"
      aria-labelledby="archive-heading"
      className="relative z-10 border-b border-white/[0.07] bg-[#070709] px-4 py-24 sm:px-6 sm:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="archive-heading"
          className="mb-12 border-b border-white/[0.07] pb-6 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl"
        >
          Experience &amp; achievements
        </h2>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h3 className="mb-4 font-mono text-xs text-[#8E8E98]">
              Experience &amp; Leadership
            </h3>
            <ol className="divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
              {portfolio.experience.map((exp) => (
                <li key={exp.id} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-lg font-semibold text-[#F5F5F7]">
                      {exp.organization}
                    </h4>
                    {exp.period && (
                      <span className="font-mono text-xs tabular-nums text-[#686872]">
                        {exp.period}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-[#8E8E98]">
                    {exp.role}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A0A0AB]">
                    {exp.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <h3 className="mb-4 font-mono text-xs text-[#8E8E98]">
              Hackathons, Olympiads &amp; Honors
            </h3>
            <div className="divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
              {portfolio.achievements.map((item) => (
                <article key={item.id} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-semibold text-[#F5F5F7]">
                      {item.title} —{" "}
                      <span className="font-normal text-[#A0A0AB]">
                        {item.recognition}
                      </span>
                    </h4>
                    {item.year && (
                      <span className="font-mono text-xs tabular-nums text-[#686872]">
                        {item.year}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#8E8E98]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
