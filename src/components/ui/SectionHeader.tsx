import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  title: string;
  headingId?: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  index,
  title,
  headingId,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-10 flex flex-col gap-3 sm:mb-12", className)}>
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs tabular-nums text-[#3B82F6]">
          {index}
        </span>
        <span className="h-px w-8 bg-[#1E2028]" aria-hidden="true" />
      </div>
      <h2
        id={headingId}
        className="font-display text-2xl font-bold tracking-tight text-[#F4F4F6] sm:text-3xl"
      >
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
