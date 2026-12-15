import { portfolio } from "@/data/portfolio";

function getDistinctionBadge(item: (typeof portfolio.achievements)[number]): {
  text: string;
  featured: boolean;
} | null {
  if (item.year) return { text: `[${item.year}]`, featured: false };
  if (item.title.includes("OlympAI")) return { text: "[ALL INDIA 2ND]", featured: true };
  if (item.title.includes("UDAY")) return { text: "[₹50,000 GRANT]", featured: true };
  if (item.title.includes("Olympiad")) return { text: "[INMO]", featured: true };
  if (item.title.includes("AUNO")) return { text: "[AIR 28]", featured: true };
  return null;
}

export function ArchiveSection() {
  return (
    <section
      id="experience"
      aria-labelledby="archive-heading"
      className="relative z-10 scroll-mt-14 border-b border-[#1F1F1F] bg-[#080808] text-[#F4F4F5]"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <div className="mx-auto max-w-[1440px] border-x border-[#1F1F1F]">
        {/* Header */}
        <header className="border-b border-[#1F1F1F] px-6 pt-14 pb-10 sm:px-10 sm:pt-16 sm:pb-12">
          <h2 id="archive-heading" className="uppercase tracking-[-0.02em]">
            <span
              className="block text-[clamp(2.75rem,6.5vw,6rem)] font-bold leading-[0.88] text-[#F4F4F5]"
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              EXPERIENCE &amp; ACHIEVEMENTS
            </span>
            <span
              className="mt-2 block text-[clamp(1.25rem,2.5vw,2.25rem)] font-bold leading-[0.95] text-[#71717A]"
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              / LEADERSHIP, HACKATHONS &amp; OLYMPIADS
            </span>
          </h2>
        </header>

        {/* 2-Column Swiss Grid */}
        <div className="grid lg:grid-cols-12">
          {/* Left Column: Experience & Leadership */}
          <div className="border-b border-[#1F1F1F] lg:col-span-6 lg:border-r lg:border-b-0">
            <div className="border-b border-[#1F1F1F] px-6 py-4 sm:px-8">
              <h3
                className="text-xs uppercase tracking-[0.06em] text-[#71717A]"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                01 / <span className="text-[#F4F4F5]">EXPERIENCE &amp; LEADERSHIP</span>
              </h3>
            </div>

            <ol className="divide-y divide-[#1F1F1F]">
              {portfolio.experience.map((exp, idx) => (
                <li
                  key={exp.id}
                  className="grid grid-cols-[48px_1fr] gap-4 px-6 py-5 sm:px-8"
                >
                  <span
                    className="text-3xl font-bold leading-none tabular-nums text-[#3F3F46]"
                    style={{ fontFamily: "var(--font-oswald)" }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-medium text-[#F4F4F5]">
                        {exp.organization}
                      </h4>
                      {exp.period && (
                        <span
                          className="text-[11px] tabular-nums text-[#71717A]"
                          style={{ fontFamily: "var(--font-jetbrains)" }}
                        >
                          [{exp.period}]
                        </span>
                      )}
                    </div>
                    <p
                      className="mt-1 text-[11px] uppercase tracking-[0.04em] text-[#71717A]"
                      style={{ fontFamily: "var(--font-jetbrains)" }}
                    >
                      {exp.role}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {exp.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Column: Hackathons, Olympiads & Honors */}
          <div className="lg:col-span-6">
            <div className="border-b border-[#1F1F1F] px-6 py-4 sm:px-8">
              <h3
                className="text-xs uppercase tracking-[0.06em] text-[#71717A]"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                02 / <span className="text-[#F4F4F5]">HACKATHONS, OLYMPIADS &amp; HONORS</span>
              </h3>
            </div>

            <div
              className="grid grid-cols-[44px_1fr_auto] gap-3 border-b border-[#1F1F1F] px-6 py-2.5 text-[10px] uppercase tracking-[0.06em] text-[#52525B] sm:px-8"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              <span>ID</span>
              <span>RECOGNITION &amp; DETAILS</span>
              <span className="text-right">DISTINCTION / YEAR</span>
            </div>

            <div className="divide-y divide-[#1F1F1F]">
              {portfolio.achievements.map((item, idx) => {
                const badge = getDistinctionBadge(item);
                return (
                  <article
                    key={item.id}
                    className="grid grid-cols-[44px_1fr_auto] items-start gap-3 px-6 py-4 sm:px-8"
                  >
                    <span
                      className="pt-0.5 text-[11px] tabular-nums text-[#71717A]"
                      style={{ fontFamily: "var(--font-jetbrains)" }}
                    >
                      {`H-${String(idx + 1).padStart(2, "0")}`}
                    </span>

                    <div>
                      <h4 className="text-sm font-medium text-[#F4F4F5]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                        {item.description}
                      </p>
                    </div>

                    {badge && (
                      <span
                        className={`pt-0.5 text-right text-[11px] tabular-nums ${
                          badge.featured ? "text-[#4ADE80]" : "text-[#71717A]"
                        }`}
                        style={{ fontFamily: "var(--font-jetbrains)" }}
                      >
                        {badge.text}
                      </span>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default ArchiveSection;
