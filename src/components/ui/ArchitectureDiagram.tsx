import React from 'react';

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
}

interface ArchitectureDiagramProps {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ nodes, edges }) => {
  const edgeBySource = new Map(edges.map((edge) => [edge.from, edge]));

  return (
    <div
      className="w-full overflow-x-auto pb-2"
      role="region"
      aria-label="System architecture diagram"
    >
      <div className="flex flex-col md:flex-row md:items-stretch gap-3 md:gap-2 min-w-0">
        {nodes.map((node, index) => {
          const outgoing = edgeBySource.get(node.id);
          const hasNext = index < nodes.length - 1;

          return (
            <React.Fragment key={node.id}>
              <div className="flex-1 min-w-[155px] rounded-xl border border-border bg-foreground/[0.04] dark:bg-white/[0.04] p-4 flex flex-col justify-center">
                <div className="text-[11px] font-mono uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-1">
                  0{index + 1}
                </div>
                <div className="text-sm font-bold text-foreground leading-snug">
                  {node.label}
                </div>
                {node.sublabel && (
                  <div className="text-xs font-mono text-muted-foreground mt-1.5 leading-relaxed">
                    {node.sublabel}
                  </div>
                )}
              </div>

              {hasNext && (
                <div className="flex md:flex-col items-center justify-center shrink-0 px-1 py-1 gap-1">
                  {outgoing?.label && (
                    <span className="text-[10px] font-mono text-muted-foreground whitespace-nowrap">
                      {outgoing.label}
                    </span>
                  )}
                  {/* Horizontal connector (desktop) */}
                  <svg
                    width="28"
                    height="16"
                    viewBox="0 0 28 16"
                    fill="none"
                    aria-hidden="true"
                    className="hidden md:block text-purple-500"
                  >
                    <path
                      d="M2 8H24M24 8L18 3M24 8L18 13"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {/* Vertical connector (mobile) */}
                  <svg
                    width="16"
                    height="24"
                    viewBox="0 0 16 24"
                    fill="none"
                    aria-hidden="true"
                    className="md:hidden text-purple-500"
                  >
                    <path
                      d="M8 2V20M8 20L3 14M8 20L13 14"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default ArchitectureDiagram;
