import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Layers, Terminal } from 'lucide-react';
import type { ArchitectureTier, FlowNode } from '../data/projects';

interface FlowDiagramProps {
  nodes: FlowNode[];
  tiers?: ArchitectureTier[];
  projectSlug?: string;
}

const STEP_PILL_STYLES = [
  'bg-[#4338CA] text-white',
  'bg-[#0F766E] text-white',
  'bg-[#4F46E5] text-white',
  'bg-[#0F766E] text-white',
  'bg-[#4338CA] text-white',
];

const STEP_RING_STYLES = [
  'border-[#4338CA] ring-2 ring-[#4338CA]/15 bg-white',
  'border-[#0F766E] ring-2 ring-[#0F766E]/15 bg-white',
  'border-[#4F46E5] ring-2 ring-[#4F46E5]/15 bg-white',
  'border-[#0F766E] ring-2 ring-[#0F766E]/15 bg-white',
  'border-[#4338CA] ring-2 ring-[#4338CA]/15 bg-white',
];

export function FlowDiagram({ nodes, projectSlug }: FlowDiagramProps) {
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? '');
  const [showTrace, setShowTrace] = useState(false);

  // Reset selected step to Step 1 whenever route/project changes
  useEffect(() => {
    setActiveId(nodes[0]?.id ?? '');
    setShowTrace(false);
  }, [projectSlug, nodes]);

  const activeIndex = Math.max(
    0,
    nodes.findIndex((n) => n.id === activeId)
  );
  const activeNode = nodes[activeIndex] ?? nodes[0];

  const gridColsClass =
    nodes.length === 5
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#0F766E]" />
          <h2 className="text-sm font-bold tracking-wider text-[#111827] uppercase">
            How It Works (Step-by-Step Pipeline)
          </h2>
        </div>
        <span className="text-xs font-medium text-[#475569]">
          Click any step to see what happens
        </span>
      </div>

      {/* Balanced grid so all 4 or 5 step cards maintain even widths & heights */}
      <div className={`mt-5 grid gap-3 ${gridColsClass}`}>
        {nodes.map((node, index) => {
          const isSelected = node.id === activeNode?.id;
          const pillStyle = STEP_PILL_STYLES[index % STEP_PILL_STYLES.length];
          const ringStyle = STEP_RING_STYLES[index % STEP_RING_STYLES.length];

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              className={`flex h-full min-w-0 cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                isSelected
                  ? `${ringStyle} shadow-sm`
                  : 'border-[#E2E8F0] bg-white hover:border-slate-300 hover:shadow-2xs'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${pillStyle}`}
                  >
                    {index + 1}
                  </span>
                  <span className="text-sm font-bold leading-snug text-[#111827]">
                    {node.label}
                  </span>
                </div>
                <div className="mt-2 text-xs font-semibold leading-snug text-[#0F766E]">
                  {node.tech}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                  {node.shortLine ?? node.detail}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Step Detail + Collapsible Technical Trace */}
      {activeNode && (
        <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                  STEP_PILL_STYLES[activeIndex % STEP_PILL_STYLES.length]
                }`}
              >
                {activeIndex + 1}
              </span>
              <span className="text-sm font-bold text-[#111827]">
                Step {activeIndex + 1} — {activeNode.label}: {activeNode.tech}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowTrace((v) => !v)}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#475569] hover:bg-slate-100 hover:text-[#111827]"
            >
              <Terminal className="h-3.5 w-3.5 text-[#0F766E]" />
              {showTrace ? 'Hide technical trace' : 'Show technical trace'}
              {showTrace ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <p className="mt-2 text-sm text-[#475569]">{activeNode.detail}</p>

          {showTrace && (
            <div className="mt-3 overflow-x-auto rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 font-mono text-xs whitespace-nowrap text-[#111827]">
              {activeNode.payloadSample.replace(/\n/g, ' ')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
