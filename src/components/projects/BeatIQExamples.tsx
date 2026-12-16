"use client";

import { useState } from "react";

const examples = [
  {
    label: "Loose fit",
    wearer: "Adjust the glove. The sensor has lost contact.",
    family: "Last reliable reading at 9:12 am. No readings since then.",
  },
  {
    label: "After a walk",
    wearer: "Your pulse rose during your walk. We’ve saved the activity with the reading.",
    family: "No alert. The change fits the wearer’s usual pattern for a walk.",
  },
  {
    label: "SOS",
    wearer: "Your phone sent the request. Waiting for someone to respond.",
    family: "Help requested. Acknowledge the alert so others know you’re responding.",
  },
];

export function BeatIQExamples() {
  const [selected, setSelected] = useState(examples[0]);

  return (
    <div className="mt-4">
      <div
        role="group"
        aria-label="Example scenario"
        className="flex border border-white/20 font-jetbrains text-xs"
      >
        {examples.map((example) => (
          <button
            key={example.label}
            type="button"
            aria-pressed={selected === example}
            onClick={() => setSelected(example)}
            className="min-h-11 grow px-2 py-2 text-[#D4D4D8] transition-colors hover:bg-white/10 focus-visible:z-10 aria-pressed:bg-[#B4FFE5] aria-pressed:text-[#080808]"
          >
            {example.label}
          </button>
        ))}
      </div>
      <dl
        aria-live="polite"
        aria-atomic="true"
        className="divide-y divide-[#2A2A2A] text-base leading-relaxed text-[#D4D4D8] lg:text-sm"
      >
        <div className="py-4">
          <dt className="mb-1.5 font-jetbrains text-xs text-[#A1A1AA]">Wearer</dt>
          <dd>{selected.wearer}</dd>
        </div>
        <div className="py-4">
          <dt className="mb-1.5 font-jetbrains text-xs text-[#A1A1AA]">Family contact</dt>
          <dd>{selected.family}</dd>
        </div>
      </dl>
      <p className="text-xs leading-relaxed text-[#A1A1AA]">
        Illustrative messages. This preview sends no alerts.
      </p>
    </div>
  );
}
