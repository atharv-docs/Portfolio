import { FlaskConical } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function LabSection() {
  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="border-b border-[#1E2028] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="09"
          title="Currently Exploring / My Lab"
          description="Ongoing experiments, self-hosted infrastructure, and hardware-software prototypes."
        />
        <h2 id="lab-heading" className="sr-only">
          Currently Exploring and My Lab
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.lab.map((item) => (
            <article
              key={item.id}
              className="hover-lift flex flex-col justify-between rounded-xl border border-[#1E2028] bg-[#111115] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <FlaskConical
                    className="h-4 w-4 text-[#3B82F6]"
                    strokeWidth={1.5}
                  />
                  <span className="rounded-md border border-[#1E2028] bg-[#0B0B0D] px-2 py-0.5 font-mono text-[11px] text-[#9CA3AF]">
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-[#F4F4F6]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                  {item.focus}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
