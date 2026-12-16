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
      className="relative z-10 scroll-mt-14 border-b border-[#1F1F1F] bg-[#080808] text-[#F4F4F5]"
      style={{ fontFamily: "var(--font-body-face)" }}
    >
      <div className="mx-auto max-w-[1440px] border-x border-[#1F1F1F]">
        {/* Top Split Header */}
        <header className="grid border-b border-[#1F1F1F] lg:grid-cols-12">
          <div className="border-b border-[#1F1F1F] px-6 py-10 sm:px-10 lg:col-span-8 lg:border-r lg:border-b-0">
            <h2
              id="archive-heading"
              className="text-[clamp(2.8rem,5.8vw,5.25rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#F4F4F5]"
              style={{ fontFamily: "var(--font-display-face)" }}
            >
              EXPERIENCE &amp;
              <br />
              ACHIEVEMENTS
            </h2>
          </div>

          <div
            className="flex flex-col justify-center px-6 py-8 sm:px-10 lg:col-span-4 lg:items-end lg:text-right"
            style={{ fontFamily: "var(--font-display-face)" }}
          >
            <p className="text-[clamp(2rem,3.6vw,3.4rem)] font-bold uppercase leading-[0.92] tracking-[-0.02em] text-[#A1A1AA]">
              {totalRecords} / RECORDS
            </p>
            <p className="mt-1 text-[clamp(1.6rem,3vw,2.8rem)] font-bold uppercase leading-[0.92] tracking-[-0.02em] text-[#71717A]">
              2023—2025
            </p>
          </div>
        </header>

        {/* 01 // Horizontal Leadership & Engineering Experience */}
        <div className="border-b border-[#1F1F1F] px-6 py-4 sm:px-10">
          <h3
            className="text-xs uppercase tracking-[0.06em] text-[#71717A]"
            style={{ fontFamily: "var(--font-mono-face)" }}
          >
            01 {"//"} LEADERSHIP &amp; ENGINEERING EXPERIENCE
          </h3>
        </div>

        <ol className="grid border-b border-[#1F1F1F] sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.experience.map((exp, idx) => (
            <li
              key={exp.id}
              className="relative border-t border-[#1F1F1F] px-6 pt-6 pb-7 first:border-t-0 sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(-n+3)]:border-t-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-6 h-2 w-2 -translate-y-1/2 bg-[#52525B]"
              />
              <span
                className="block text-3xl font-bold leading-none tabular-nums text-[#F4F4F5]"
                style={{ fontFamily: "var(--font-display-face)" }}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h4 className="mt-4 text-sm font-medium text-[#F4F4F5]">
                {exp.organization}
              </h4>
              <p
                className="mt-1 text-[10px] uppercase tracking-[0.04em] text-[#71717A]"
                style={{ fontFamily: "var(--font-mono-face)" }}
              >
                {exp.role}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">
                {exp.description}
              </p>
            </li>
          ))}
        </ol>

        {/* 02 // Competitive Honors, Grants & Olympiads */}
        <div className="border-b border-[#1F1F1F] px-6 py-4 sm:px-10">
          <h3
            className="text-xs uppercase tracking-[0.06em] text-[#71717A]"
            style={{ fontFamily: "var(--font-mono-face)" }}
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
                className="grid items-baseline gap-2 px-6 py-3.5 sm:grid-cols-[44px_minmax(220px,1.1fr)_2fr_140px] sm:gap-6 sm:px-10"
              >
                <span
                  className="text-[11px] tabular-nums text-[#52525B]"
                  style={{ fontFamily: "var(--font-mono-face)" }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <h4 className="text-sm font-medium text-[#F4F4F5]">
                  {item.title}
                </h4>

                <p className="text-xs leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>

                {badge && (
                  <span
                    className={`text-[11px] tabular-nums sm:text-right ${
                      badge.featured ? "text-[#4ADE80]" : "text-[#71717A]"
                    }`}
                    style={{ fontFamily: "var(--font-mono-face)" }}
                  >
                    {badge.text}
                  </span>
                )}
              </article>
            );
          })}
        </div>

        {/* 03 // Open Source & Repository Contributions */}
        <div className="border-y border-[#1F1F1F] px-6 py-4 sm:px-10">
          <h3
            className="text-xs uppercase tracking-[0.06em] text-[#71717A]"
            style={{ fontFamily: "var(--font-mono-face)" }}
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
              className="group grid items-baseline gap-2 px-6 py-3.5 transition-colors hover:bg-white/[0.02] sm:grid-cols-[44px_minmax(220px,1.1fr)_2fr_140px] sm:gap-6 sm:px-10"
            >
              <span
                className="text-[11px] tabular-nums text-[#52525B]"
                style={{ fontFamily: "var(--font-mono-face)" }}
              >
                {`C-${String(idx + 1).padStart(2, "0")}`}
              </span>

              <span className="text-sm font-medium text-[#F4F4F5] group-hover:underline">
                {item.repo}
              </span>

              <span className="text-xs leading-relaxed text-[#A1A1AA]">
                {item.description}
              </span>

              <span
                className="inline-flex items-center justify-end gap-1 text-[11px] text-[#71717A] group-hover:text-[#F4F4F5]"
                style={{ fontFamily: "var(--font-mono-face)" }}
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
