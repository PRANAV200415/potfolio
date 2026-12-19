import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SKILL_GROUPS } from '../data/profile';
import { getTechBadgeStyle } from '../data/projects';

export function SkillsMatrix() {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const filters = ['All', ...SKILL_GROUPS.map((g) => g.filterLabel)];

  const visibleGroups =
    selectedFilter === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.filterLabel === selectedFilter);

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Technical Capabilities
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Production stack mapped directly to shipped enterprise and academic systems.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setSelectedFilter(label)}
              className={`cursor-pointer rounded-full border px-3.5 py-1 text-xs font-semibold whitespace-nowrap transition-all ${
                selectedFilter === label
                  ? 'border-[#3730A3] bg-[#3730A3] text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-[#3730A3]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Scannable Capability Table */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
        <div className="hidden grid-cols-12 border-b border-slate-200 bg-[#F6F8FC] px-6 py-3 text-[11px] font-bold tracking-wider text-slate-500 uppercase md:grid">
          <div className="col-span-3">Domain</div>
          <div className="col-span-5">Core Tools</div>
          <div className="col-span-4">Proof / Where Used</div>
        </div>

        <div className="divide-y divide-slate-200">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 items-center gap-3 px-5 py-4 transition-colors hover:bg-slate-50/60 md:grid-cols-12 md:gap-4 md:px-6"
            >
              <div className="md:col-span-3">
                <span className="text-sm font-bold text-slate-900">
                  {group.category}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 md:col-span-5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${getTechBadgeStyle(skill)}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-4">
                {group.proofLinks.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/projects/${item.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#3730A3] hover:text-[#0284C7] hover:underline"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
