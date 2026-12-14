import { FlaskConical } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function LabSection() {
  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="border-b border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="09"
          headingId="lab-heading"
          title="Currently Exploring / My Lab"
          description="Ongoing experiments, self-hosted infrastructure, and hardware-software prototypes."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.lab.map((item) => (
            <article
              key={item.id}
              className="hover-lift flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#141417] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <FlaskConical
                    className="h-4 w-4 text-[#3B82F6]"
                    strokeWidth={1.5}
                  />
                  <span className="rounded-md border border-white/[0.08] bg-[#0F0F11] px-2 py-0.5 font-mono text-[11px] text-[#8E8E98]">
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-[#ECECEF]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8E8E98]">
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
