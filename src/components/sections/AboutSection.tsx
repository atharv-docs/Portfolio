import { portfolio } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#1E2028] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          title="About"
          description={portfolio.about.lead}
        />
        <h2 id="about-heading" className="sr-only">
          About Atharv Gupta
        </h2>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base lg:col-span-8">
            {portfolio.about.paragraphs.map((paragraph, index) => (
              <p key={index} className="max-w-3xl">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="rounded-xl border border-[#1E2028] bg-[#111115] p-6 lg:col-span-4">
            <h3 className="font-mono text-xs text-[#F4F4F6]">
              Current Focus Areas
            </h3>
            <ul className="mt-4 space-y-3">
              {portfolio.about.focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-2.5 text-sm text-[#9CA3AF]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
