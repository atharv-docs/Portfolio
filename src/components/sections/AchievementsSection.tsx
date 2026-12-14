"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Award, Image as ImageIcon, Trophy, X } from "lucide-react";
import { portfolio, type Achievement } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AchievementsSection() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<Achievement | null>(null);

  useEffect(() => {
    if (!selectedCertificate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCertificate]);

  const featured = portfolio.achievements.filter((a) => a.featured);
  const additional = portfolio.achievements.filter((a) => !a.featured);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-b border-[#1E2028] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          headingId="achievements-heading"
          title="Achievements & Recognition"
          description="National competitions, research honors, startup grants, and mathematical olympiads."
        />

        {/* Tier-1 Featured Recognitions */}
        <div className="grid gap-4 md:grid-cols-2">
          {featured.map((item, idx) => (
            <article
              key={item.id}
              className={`hover-lift flex flex-col justify-between rounded-xl border border-[#2B3040] bg-[#111115] p-6 ${
                idx === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[#3B82F6]">
                    <Trophy className="h-4 w-4" strokeWidth={1.5} />
                    <span>Featured Recognition</span>
                  </div>
                  {item.year && (
                    <span className="font-mono text-xs tabular-nums text-[#6B7280]">
                      {item.year}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#F4F4F6]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#7C3AED]">
                  {item.recognition}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#1E2028] pt-4">
                {item.certificateImage ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(item)}
                    className="pressable inline-flex items-center gap-1.5 font-mono text-xs text-[#F4F4F6] hover:text-[#3B82F6]"
                  >
                    <ImageIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>View Certificate</span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#6B7280]">
                    <ImageIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Certificate image slot ready</span>
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Additional Recognitions */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {additional.map((item) => (
            <article
              key={item.id}
              className="hover-lift flex flex-col justify-between rounded-xl border border-[#1E2028] bg-[#111115] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Award className="h-4 w-4 text-[#9CA3AF]" strokeWidth={1.5} />
                  {item.year && (
                    <span className="font-mono text-xs tabular-nums text-[#6B7280]">
                      {item.year}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-base font-bold text-[#F4F4F6]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#3B82F6]">
                  {item.recognition}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                  {item.description}
                </p>
              </div>

              {item.certificateImage && (
                <div className="mt-4 border-t border-[#1E2028] pt-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(item)}
                    className="pressable inline-flex items-center gap-1.5 font-mono text-xs text-[#F4F4F6] hover:text-[#3B82F6]"
                  >
                    <ImageIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>View Certificate</span>
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Expandable Certificate Modal */}
      {selectedCertificate?.certificateImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCertificate.title} certificate`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="max-w-2xl w-full rounded-xl border border-[#1E2028] bg-[#111115] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-sm font-bold text-[#F4F4F6]">
                {selectedCertificate.title}
              </span>
              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate preview"
                className="pressable rounded p-1 text-[#9CA3AF] hover:text-[#F4F4F6]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
            <Image
              src={selectedCertificate.certificateImage}
              alt={`${selectedCertificate.title} certificate`}
              width={900}
              height={640}
              unoptimized
              className="max-h-[75vh] w-full rounded-lg bg-[#0B0B0D] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
