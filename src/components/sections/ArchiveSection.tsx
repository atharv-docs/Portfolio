import { portfolio } from "@/data/portfolio";

export function ArchiveSection() {
  return (
    <section
      id="experience"
      aria-labelledby="archive-heading"
      className="relative z-10 border-b border-white/[0.08] bg-[#070709]/90 px-4 py-24 sm:px-6 sm:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-center justify-between border-b border-white/[0.08] pb-4 font-mono text-[11px] tracking-[0.2em] text-[#8E8E98]">
          <span>03 // DIGITAL ARCHIVE</span>
          <span>EXPERIENCE &amp; RECOGNITION</span>
        </div>

        <h2
          id="archive-heading"
          className="mb-12 font-display text-3xl font-black uppercase tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl"
        >
          Experience &amp; Achievements
        </h2>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Experience Timeline */}
          <div className="lg:col-span-6">
            <h3 className="mb-6 font-mono text-xs tracking-[0.18em] text-cyan-300">
              LOG_A // EXPERIENCE &amp; LEADERSHIP
            </h3>
            <ol className="space-y-4 border-l border-white/15 pl-5">
              {portfolio.experience.map((exp, idx) => (
                <li
                  key={exp.id}
                  className="border border-white/[0.08] bg-[#0B0B0E]/90 p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[11px] text-[#686872]">
                    <span>REC_{String(idx + 1).padStart(2, "0")}</span>
                    <span>{exp.period ?? "DATE // ARCHIVE"}</span>
                  </div>
                  <h4 className="mt-2 font-display text-lg font-bold text-[#F5F5F7]">
                    {exp.organization}
                  </h4>
                  <p className="font-mono text-xs text-[#22FF66]">{exp.role}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A0A0AB]">
                    {exp.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Achievements Archive */}
          <div className="lg:col-span-6">
            <h3 className="mb-6 font-mono text-xs tracking-[0.18em] text-[#FF1E8E]">
              LOG_B // HACKATHONS, OLYMPIADS &amp; HONORS
            </h3>
            <div className="space-y-3">
              {portfolio.achievements.map((item, idx) => (
                <article
                  key={item.id}
                  className={`border p-4 ${
                    item.featured
                      ? "border-white/20 bg-[#0E0E13]"
                      : "border-white/[0.08] bg-[#0B0B0E]/85"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[11px]">
                    <span className={item.featured ? "text-cyan-300" : "text-[#686872]"}>
                      {item.featured ? `★ FEATURED_${String(idx + 1).padStart(2, "0")}` : `ARC_${String(idx + 1).padStart(2, "0")}`}
                    </span>
                    <span className="text-[#686872]">{item.year ?? "YEAR // —"}</span>
                  </div>
                  <h4 className="mt-1.5 font-display text-base font-bold text-[#F5F5F7]">
                    {item.title} — <span className="text-[#ECECEF]">{item.recognition}</span>
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#A0A0AB]">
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
