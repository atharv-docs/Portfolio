import { portfolio } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          headingId="about-heading"
          title="About"
          description={portfolio.about.lead}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 text-sm leading-relaxed text-[#8E8E98] sm:text-base lg:col-span-8">
            {portfolio.about.paragraphs.map((paragraph, index) => (
              <p key={index} className="max-w-3xl">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="rounded-xl border border-white/[0.08] bg-[#141417] p-6 lg:col-span-4">
            <h3 className="font-mono text-xs text-[#ECECEF]">
              Current Focus Areas
            </h3>
            <ul className="mt-4 space-y-3">
              {portfolio.about.focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-2.5 text-sm text-[#8E8E98]"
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
