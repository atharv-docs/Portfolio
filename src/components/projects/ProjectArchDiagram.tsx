import type { CaseStudyNode } from "@/data/case-studies";

interface ProjectArchDiagramProps {
  nodes: [
    CaseStudyNode,
    CaseStudyNode,
    CaseStudyNode,
    CaseStudyNode,
    CaseStudyNode,
    CaseStudyNode,
  ];
  comment: string;
}

function ArchNode({ node }: { node: CaseStudyNode }) {
  return (
    <div className="flex h-full flex-col justify-center border border-[#333333] bg-[#111111] px-2.5 py-2">
      <p
        className="text-[11px] font-normal leading-tight text-[#F4F4F5]"
        style={{ fontFamily: "var(--font-jetbrains)" }}
      >
        {node.title}
      </p>
      <p
        className="mt-1 text-[10px] leading-tight text-[#71717A]"
        style={{ fontFamily: "var(--font-jetbrains)" }}
      >
        {node.sub}
      </p>
    </div>
  );
}

export function ProjectArchDiagram({ nodes: n, comment }: ProjectArchDiagramProps) {
  return (
    <div className="mt-5 select-none">
      {/* Row 1: Node 0 -> Node 1 -> Node 2 */}
      <div className="grid grid-cols-[1fr_18px_1fr_18px_1fr] items-center">
        <ArchNode node={n[0]} />
        <svg viewBox="0 0 18 12" className="h-3 w-[18px] text-[#52525b]" aria-hidden="true">
          <line x1="0" y1="6" x2="14" y2="6" stroke="currentColor" strokeWidth="1" />
          <polyline points="11,3 15,6 11,9" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        <ArchNode node={n[1]} />
        <svg viewBox="0 0 18 12" className="h-3 w-[18px] text-[#52525b]" aria-hidden="true">
          <line x1="0" y1="6" x2="14" y2="6" stroke="currentColor" strokeWidth="1" />
          <polyline points="11,3 15,6 11,9" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        <ArchNode node={n[2]} />
      </div>

      {/* Connector down on right column (Node 2 -> Node 3) */}
      <div className="grid grid-cols-[1fr_18px_1fr_18px_1fr]">
        <div className="col-start-5 flex justify-center">
          <svg viewBox="0 0 12 20" className="h-5 w-3 text-[#52525b]" aria-hidden="true">
            <line x1="6" y1="0" x2="6" y2="16" stroke="currentColor" strokeWidth="1" />
            <polyline points="3,13 6,17 9,13" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </div>

      {/* Row 2: orthogonal elbow + Node 3 on right */}
      <div className="grid grid-cols-[1fr_18px_1fr_18px_1fr] items-stretch">
        <div className="col-span-3 flex items-end pb-1">
          <svg
            viewBox="0 0 220 36"
            className="h-9 w-full text-[#52525b]"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline
              points="220,18 65,18 65,33"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        <div className="col-start-5">
          <ArchNode node={n[3]} />
        </div>
      </div>

      {/* Down arrow into Node 4 on left */}
      <div className="grid grid-cols-[1fr_18px_1fr_18px_1fr]">
        <div className="col-start-1 flex justify-center">
          <svg viewBox="0 0 12 16" className="h-4 w-3 text-[#52525b]" aria-hidden="true">
            <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" strokeWidth="1" />
            <polyline points="3,9 6,13 9,9" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </div>

      {/* Row 3: Node 4 -> Node 5 */}
      <div className="grid grid-cols-[1.2fr_28px_1.2fr] items-center">
        <ArchNode node={n[4]} />
        <svg viewBox="0 0 28 12" className="h-3 w-7 text-[#52525b]" aria-hidden="true">
          <line x1="0" y1="6" x2="23" y2="6" stroke="currentColor" strokeWidth="1" />
          <polyline points="20,3 24,6 20,9" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        <ArchNode node={n[5]} />
      </div>

      <p
        className="mt-4 text-[11px] text-[#71717A]"
        style={{ fontFamily: "var(--font-jetbrains)" }}
      >
        {comment}
      </p>
    </div>
  );
}
export default ProjectArchDiagram;
