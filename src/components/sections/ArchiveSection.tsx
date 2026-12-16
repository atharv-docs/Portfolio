import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";

function getDistinctionLabel(item: (typeof portfolio.achievements)[number]): {
  text: string;
  featured: boolean;
} | null {
  if (item.year) return { text: item.year, featured: false };
  if (item.title.includes("OlympAI")) return { text: "ALL INDIA 2ND", featured: true };
  if (item.title.includes("UDAY")) return { text: "₹50,000 GRANT", featured: true };
  if (item.title.includes("Olympiad")) return { text: "INMO", featured: true };
  if (item.title.includes("AUNO")) return { text: "AIR 28", featured: true };
  if (item.title.includes("Fencing")) return { text: "NATIONAL RANK 9", featured: false };
  return null;
}

export function ArchiveSection() {
  const totalRecords = portfolio.experience.length + portfolio.achievements.length;

  return (
    <section
      id="experience"
      aria-labelledby="archive-heading"
      className="relative z-10 border-b border-[#1F1F1F] bg-[#080808] text-[#F4F4F5]"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <div className="mx-auto max-w-[1440px] border-x border-[#1F1F1F]">
        {/* Top Split Header */}
        <header className="grid border-b border-[#1F1F1F] lg:grid-cols-12">
          <div className="min-w-0 border-[#1F1F1F] px-4 pt-10 sm:px-10 lg:col-span-8 lg:border-r lg:pb-10">
            <h2
              id="archive-heading"
              className="text-[clamp(2rem,13vw,3.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.02em] text-[#F4F4F5] lg:text-[clamp(2.8rem,5.8vw,5.25rem)] lg:leading-[0.88]"
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              EXPERIENCE &amp;
              <br />
              ACHIEVEMENTS
            </h2>
          </div>

          <div
            className="flex flex-wrap items-baseline justify-between gap-2 px-4 pt-5 pb-7 sm:px-10 lg:col-span-4 lg:flex-col lg:items-end lg:justify-center lg:py-8 lg:text-right"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            <p className="text-xl font-bold uppercase leading-none tracking-[-0.02em] text-[#A1A1AA] lg:text-[clamp(2rem,3.6vw,3.4rem)]">
              {totalRecords} / RECORDS
            </p>
            <p className="text-xl font-bold uppercase leading-none tracking-[-0.02em] text-[#8E8E98] lg:text-[clamp(1.6rem,3vw,2.8rem)]">
              2023—2025
            </p>
          </div>
        </header>

        {/* 01 // Horizontal Leadership & Engineering Experience */}
        <div className="border-b border-[#1F1F1F] px-4 py-4 sm:px-10">
          <h3
            className="text-xs uppercase tracking-[0.06em] text-[#8E8E98]"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            01 {"//"} LEADERSHIP &amp; ENGINEERING EXPERIENCE
          </h3>
        </div>

        <ol className="grid border-b border-[#1F1F1F] sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.experience.map((exp, idx) => (
            <li
              key={exp.id}
              className="relative border-t border-[#1F1F1F] px-4 py-6 first:border-t-0 sm:border-r sm:px-6 sm:pb-7 sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(-n+3)]:border-t-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-4 h-2 w-2 -translate-y-1/2 bg-[#52525B] sm:left-6"
              />
              <span
                className="float-right ml-3 text-2xl font-bold leading-none tabular-nums text-[#A1A1AA] sm:float-none sm:ml-0 sm:block sm:text-3xl sm:text-[#F4F4F5]"
                style={{ fontFamily: "var(--font-oswald)" }}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h4 className="text-base font-medium text-[#F4F4F5] sm:mt-4 lg:text-sm">
                {exp.organization}
              </h4>
              <p
                className="mt-1 text-xs uppercase tracking-[0.04em] text-[#A1A1AA] lg:text-[10px]"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                {exp.role}
              </p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#A1A1AA] lg:text-xs">
                {exp.description}
              </p>
            </li>
          ))}
        </ol>

        {/* 02 // Competitive Honors, Grants & Olympiads */}
        <div className="border-b border-[#1F1F1F] px-4 py-4 sm:px-10">
          <h3
            className="text-xs uppercase tracking-[0.06em] text-[#8E8E98]"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            02 {"//"} COMPETITIVE HONORS, GRANTS &amp; OLYMPIADS
          </h3>
        </div>

        <div className="divide-y divide-[#1F1F1F]">
          {portfolio.achievements.map((item, idx) => {
            const badge = getDistinctionLabel(item);
            return (
              <article
                key={item.id}
                className="grid grid-cols-[1fr_auto] items-baseline gap-2 px-4 py-5 sm:px-10 lg:grid-cols-[44px_minmax(220px,1.1fr)_2fr_140px] lg:gap-6 lg:py-3.5"
              >
                <span
                  className="text-[11px] tabular-nums text-[#8E8E98]"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <h4 className="col-span-full text-base font-medium text-[#F4F4F5] lg:col-span-1 lg:text-sm">
                  {item.title}
                </h4>

                <p className="col-span-full text-[15px] leading-relaxed text-[#A1A1AA] lg:col-span-1 lg:text-xs">
                  {item.description}
                </p>

                {badge && (
                  <span
                    className={`col-start-2 row-start-1 text-xs tabular-nums lg:col-start-auto lg:row-start-auto lg:text-right lg:text-[11px] ${
                      badge.featured ? "text-[#4ADE80]" : "text-[#8E8E98]"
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

        {/* 03 // Open Source & Repository Contributions */}
        <div className="border-y border-[#1F1F1F] px-4 py-4 sm:px-10">
          <h3
            className="text-xs uppercase tracking-[0.06em] text-[#8E8E98]"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            03 {"//"} OPEN SOURCE CONTRIBUTIONS
          </h3>
        </div>

        <div className="divide-y divide-[#1F1F1F]">
          {portfolio.contributions.map((item, idx) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[1fr_auto] items-baseline gap-2 px-4 py-5 transition-colors hover:bg-white/[0.02] sm:px-10 lg:grid-cols-[44px_minmax(220px,1.1fr)_2fr_140px] lg:gap-6 lg:py-3.5"
            >
              <span
                className="text-[11px] tabular-nums text-[#8E8E98]"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                {`C-${String(idx + 1).padStart(2, "0")}`}
              </span>

              <span className="col-span-full text-base font-medium text-[#F4F4F5] group-hover:underline lg:col-span-1 lg:text-sm">
                {item.repo}
              </span>

              <span className="col-span-full text-[15px] leading-relaxed text-[#A1A1AA] lg:col-span-1 lg:text-xs">
                {item.description}
              </span>

              <span
                className="col-start-2 row-start-1 inline-flex items-center justify-end gap-1 text-xs text-[#A1A1AA] group-hover:text-[#F4F4F5] lg:col-start-auto lg:row-start-auto lg:text-[11px]"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                <span>{item.language}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
export default ArchiveSection;
