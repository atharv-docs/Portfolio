import { ArrowDown } from "lucide-react";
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
        className="mt-1 text-[10px] leading-tight text-[#8E8E98]"
        style={{ fontFamily: "var(--font-jetbrains)" }}
      >
        {node.sub}
      </p>
    </div>
  );
}

export function ProjectArchDiagram({ nodes, comment }: ProjectArchDiagramProps) {
  return (
    <div className="@container mt-5">
      <ol className="font-jetbrains sm:@min-[23rem]:hidden">
        {nodes.map((node, index) => (
          <li key={node.title}>
            {index > 0 && (
              <ArrowDown aria-hidden="true" className="ml-2 size-4 text-[#8E8E98]" />
            )}
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border border-[#333333] bg-[#111111] px-3 py-2">
              <span className="text-sm text-[#F4F4F5]">{node.title}</span>
              <span className="text-xs text-[#A1A1AA]">{node.sub}</span>
            </div>
          </li>
        ))}
      </ol>
      <WideDiagram nodes={nodes} />
      <p className="mt-4 font-jetbrains text-xs leading-relaxed text-[#A1A1AA]">
        {comment}
      </p>
    </div>
  );
}

function WideDiagram({ nodes: n }: Pick<ProjectArchDiagramProps, "nodes">) {
  return (
    <div className="hidden sm:@min-[23rem]:block">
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
        <div aria-hidden="true" className="col-span-4 grid grid-cols-subgrid items-end">
          <div className="ml-[50%] h-1/2 border-t border-l border-[#52525b]" />
          <div className="col-span-3 h-1/2 border-t border-[#52525b]" />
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

    </div>
  );
}
export default ProjectArchDiagram;
