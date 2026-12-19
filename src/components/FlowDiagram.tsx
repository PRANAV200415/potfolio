import { useState } from 'react';
import { ArrowDown, ArrowRight, ChevronDown, ChevronUp, Layers, Terminal } from 'lucide-react';
import type { ArchitectureTier, FlowNode } from '../data/projects';

interface FlowDiagramProps {
  nodes: FlowNode[];
  tiers?: ArchitectureTier[];
}

const STEP_PILL_STYLES = [
  'bg-indigo-600 text-white',
  'bg-sky-600 text-white',
  'bg-violet-600 text-white',
  'bg-emerald-600 text-white',
  'bg-amber-600 text-white',
];

const STEP_RING_STYLES = [
  'border-indigo-500 ring-2 ring-indigo-500/20 bg-white',
  'border-sky-500 ring-2 ring-sky-500/20 bg-white',
  'border-violet-500 ring-2 ring-violet-500/20 bg-white',
  'border-emerald-500 ring-2 ring-emerald-500/20 bg-white',
  'border-amber-500 ring-2 ring-amber-500/20 bg-white',
];

export function FlowDiagram({ nodes }: FlowDiagramProps) {
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? '');
  const [showTrace, setShowTrace] = useState(false);

  const activeIndex = Math.max(
    0,
    nodes.findIndex((n) => n.id === activeId)
  );
  const activeNode = nodes[activeIndex] ?? nodes[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#3730A3]" />
          <h2 className="text-sm font-bold tracking-wider text-slate-900 uppercase">
            How It Works (Step-by-Step Pipeline)
          </h2>
        </div>
        <span className="text-xs font-medium text-slate-500">
          Click any step to see what happens
        </span>
      </div>

      {/* Left-to-right pipeline on desktop, vertical on mobile */}
      <div className="mt-5 flex flex-col items-stretch gap-3 lg:flex-row lg:items-stretch">
        {nodes.map((node, index) => {
          const isSelected = node.id === activeNode?.id;
          const pillStyle = STEP_PILL_STYLES[index % STEP_PILL_STYLES.length];
          const ringStyle = STEP_RING_STYLES[index % STEP_RING_STYLES.length];

          return (
            <div
              key={node.id}
              className="flex flex-1 flex-col items-stretch gap-2 lg:flex-row lg:items-center"
            >
              <button
                type="button"
                onClick={() => setActiveId(node.id)}
                className={`flex h-full min-w-0 flex-1 cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                  isSelected
                    ? `${ringStyle} shadow-sm`
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-2xs'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${pillStyle}`}
                    >
                      {index + 1}
                    </span>
                    <span className="truncate text-sm font-bold text-slate-900">
                      {node.label}
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs font-semibold text-slate-600">
                    {node.tech}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                    {node.shortLine ?? node.detail}
                  </p>
                </div>
              </button>

              {index < nodes.length - 1 && (
                <div className="flex items-center justify-center text-slate-400">
                  <ArrowDown className="h-4 w-4 lg:hidden" />
                  <ArrowRight className="hidden h-4 w-4 lg:block" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Step Detail + Collapsible Technical Trace */}
      {activeNode && (
        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                  STEP_PILL_STYLES[activeIndex % STEP_PILL_STYLES.length]
                }`}
              >
                {activeIndex + 1}
              </span>
              <span className="text-sm font-bold text-slate-900">
                Step {activeIndex + 1} — {activeNode.label}: {activeNode.tech}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowTrace((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Terminal className="h-3.5 w-3.5 text-[#0284C7]" />
              {showTrace ? 'Hide technical trace' : 'Show technical trace'}
              {showTrace ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <p className="mt-2 text-sm text-slate-700">{activeNode.detail}</p>

          {showTrace && (
            <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 font-mono text-xs whitespace-nowrap text-slate-800">
              {activeNode.payloadSample.replace(/\n/g, ' ')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
