import { portfolio } from "@/data/portfolio";

export function ArchiveSection() {
  return (
    <section
      id="experience"
      aria-labelledby="archive-heading"
      className="relative z-10 border-b border-white/[0.07] bg-[#070709]/92 px-4 py-24 sm:px-6 sm:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-center justify-between border-b border-white/[0.07] pb-4 font-mono text-xs text-[#8E8E98]">
          <span>03 · Digital Archive</span>
          <span>Experience &amp; Recognition</span>
        </div>

        <h2
          id="archive-heading"
          className="mb-12 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl"
        >
          Experience &amp; achievements
        </h2>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Experience Timeline (clean hairline rows, zero box-soup) */}
          <div className="lg:col-span-6">
            <h3 className="mb-4 font-mono text-xs text-cyan-300">
              Experience &amp; Leadership
            </h3>
            <ol className="divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
              {portfolio.experience.map((exp, idx) => (
                <li key={exp.id} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs text-[#686872]">
                    <span className="tabular-nums">
                      REC_{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{exp.period ?? "Ongoing / Archive"}</span>
                  </div>
                  <h4 className="mt-2 text-lg font-semibold text-[#F5F5F7]">
                    {exp.organization}
                  </h4>
                  <p className="font-mono text-xs text-[#22FF66]">{exp.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#A0A0AB]">
                    {exp.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Achievements Archive */}
          <div className="lg:col-span-6">
            <h3 className="mb-4 font-mono text-xs text-[#FF1E8E]">
              Hackathons, Olympiads &amp; Honors
            </h3>
            <div className="divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
              {portfolio.achievements.map((item, idx) => (
                <article key={item.id} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs">
                    <span
                      className={
                        item.featured ? "text-cyan-300" : "text-[#686872]"
                      }
                    >
                      {item.featured
                        ? `Featured · ${String(idx + 1).padStart(2, "0")}`
                        : `Archive · ${String(idx + 1).padStart(2, "0")}`}
                    </span>
                    {item.year && (
                      <span className="tabular-nums text-[#686872]">
                        {item.year}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-1.5 text-base font-semibold text-[#F5F5F7]">
                    {item.title} —{" "}
                    <span className="font-normal text-[#ECECEF]">
                      {item.recognition}
                    </span>
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#A0A0AB]">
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
