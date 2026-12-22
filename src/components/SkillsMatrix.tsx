import { SKILL_GROUPS } from '../data/profile';

export function SkillsMatrix() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-5xl scroll-mt-24 border-t border-[#E5E7EB] px-4 py-14 sm:px-6"
    >
      <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-[32px]">
        Technical Skills
      </h2>
      <p className="mt-2 text-[15px] text-[#64748B]">
        Core technologies used across production enterprise systems and academic research.
      </p>

      <div className="mt-8 divide-y divide-[#E5E7EB] rounded-xl border border-[#E5E7EB] bg-[#FFFFFF]">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.id}
            className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-6"
          >
            <div className="text-sm font-semibold text-[#111827] sm:col-span-3">
              {group.category}
            </div>
            <div className="text-[15px] leading-relaxed text-[#64748B] sm:col-span-9">
              {group.skills.join(' · ')}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
