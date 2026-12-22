import { SKILL_GROUPS } from '../data/profile';
import { SkillsCatMascot } from './SkillsCatMascot';

export function SkillsMatrix() {
  const accentByGroup: Record<string, string> = {
    'full-stack': 'border-l-[#4338CA] bg-[#EEF2FF] text-[#3730A3]',
    backend: 'border-l-[#0284C7] bg-[#F0F9FF] text-[#075985]',
    'ai-rag': 'border-l-[#059669] bg-[#ECFDF5] text-[#047857]',
    'cloud-devops': 'border-l-[#D97706] bg-[#FFFBEB] text-[#B45309]',
    enterprise: 'border-l-[#DB2777] bg-[#FDF2F8] text-[#9D174D]',
  };

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <div className="relative mx-auto max-w-[1180px] px-4 py-14 sm:px-6">
        <SkillsCatMascot />
        <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-[32px]">
          Technical Skills
        </h2>
        <p className="mt-2 text-[15px] text-[#475569]">
          Core technologies used across production enterprise systems and academic research.
        </p>

        <div className="mt-8 divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#FFFFFF]">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-3 px-5 py-5 sm:grid-cols-12 sm:items-start sm:gap-6 sm:px-6"
            >
              <div className="sm:col-span-3">
                <span
                  className={`inline-flex rounded-md border-l-4 px-3 py-1.5 text-sm font-semibold ${accentByGroup[group.id] ?? 'border-l-[#64748B] bg-[#F8FAFC] text-[#334155]'}`}
                >
                  {group.category}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 sm:col-span-9">
                {group.skills.map((skill) => (
                  <span data-skill-category
                    key={skill}
                    className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-sm font-medium text-[#334155]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
