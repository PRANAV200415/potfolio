import { useState } from 'react';
import { Briefcase, GraduationCap, Globe, ExternalLink } from 'lucide-react';
import { HeroResume } from '../components/HeroResume';
import { ProjectCard } from '../components/ProjectCard';
import { SkillsMatrix } from '../components/SkillsMatrix';
import { EDUCATION, EXPERIENCE, PROFILE, VTAG_COMPANY } from '../data/profile';
import { PROJECTS } from '../data/projects';

type ProjectFilter = 'All' | 'Company' | 'Academic';
const FILTERS: ProjectFilter[] = ['All', 'Company', 'Academic'];

export function HomeHub() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const companyProjects = PROJECTS.filter(
    (p) => p.tag === 'Confidential Enterprise'
  );
  const academicProjects = PROJECTS.filter(
    (p) => p.tag !== 'Confidential Enterprise'
  );

  const showCompany = activeFilter === 'All' || activeFilter === 'Company';
  const showAcademic = activeFilter === 'All' || activeFilter === 'Academic';

  return (
    <div>
      {/* Section 1: Hero / Interactive Resume Header */}
      <HeroResume />

      {/* Section 2: Categorized Project Showcases */}
      <section
        id="projects"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Interactive Project Showcases
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Click any card to inspect its architecture flow and run a live client-side preset demo.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                  activeFilter === filter
                    ? 'border-[#3730A3] bg-[#3730A3] text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-[#3730A3]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Group 1: Company Projects */}
        {showCompany && (
          <div className="mt-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                <h3 className="text-sm font-bold tracking-wider text-slate-800 uppercase">
                  Company Projects
                </h3>
                <span className="text-xs text-slate-400">·</span>
                <a
                  href={VTAG_COMPANY.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#3730A3] hover:underline"
                >
                  {VTAG_COMPANY.name}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <span className="text-xs font-medium text-slate-500">
                {companyProjects.length} Enterprise Systems
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {companyProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        )}

        {/* Group 2: Academic & Backend Projects */}
        {showAcademic && (
          <div
            className={
              showCompany ? 'mt-10 border-t border-slate-200/80 pt-8' : 'mt-8'
            }
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3730A3]" />
                <h3 className="text-sm font-bold tracking-wider text-slate-800 uppercase">
                  Academic &amp; Backend Projects
                </h3>
              </div>
              <span className="text-xs font-medium text-slate-500">
                {academicProjects.length} Projects
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {academicProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Section 3: Compact Experience & Education Strip */}
      <section
        id="experience"
        className="mx-auto max-w-6xl border-t border-slate-200/80 px-4 py-12 sm:px-6"
      >
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Experience &amp; Education
        </h2>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Experience Timeline */}
          <div className="space-y-4 lg:col-span-6">
            {EXPERIENCE.map((exp) => (
              <div
                key={exp.role}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-shadow hover:shadow-md hover:shadow-indigo-950/5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-[#3730A3]">
                      <Briefcase className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{exp.role}</h3>
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:underline"
                      >
                        {exp.company}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      exp.current
                        ? 'border border-emerald-200 bg-emerald-50 text-[#059669]'
                        : 'border border-slate-200 bg-slate-100 text-slate-600'
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-slate-700">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3730A3]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education & Degree Table Strip + Spoken Languages */}
          <div className="space-y-4 lg:col-span-6">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#3730A3] uppercase">
                <GraduationCap className="h-4 w-4 text-[#0284C7]" />
                Education &amp; Degree
              </div>

              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F6F8FC] text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                    <tr>
                      <th className="px-3.5 py-2.5">Degree</th>
                      <th className="px-3.5 py-2.5">Institution</th>
                      <th className="px-3.5 py-2.5">Period</th>
                      <th className="px-3.5 py-2.5 text-right">Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {EDUCATION.map((edu) => (
                      <tr key={edu.degree} className="hover:bg-slate-50/70">
                        <td className="px-3.5 py-3 font-bold text-slate-900">
                          {edu.degree}
                        </td>
                        <td className="px-3.5 py-3 text-slate-700">{edu.institution}</td>
                        <td className="px-3.5 py-3 text-xs font-medium text-slate-500">
                          {edu.period}
                        </td>
                        <td className="px-3.5 py-3 text-right">
                          <span className="inline-block rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-[#059669]">
                            {edu.metric}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#3730A3] uppercase">
                <Globe className="h-4 w-4 text-[#0284C7]" />
                Languages
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.spokenLanguages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-lg border border-slate-200 bg-[#F6F8FC] px-3 py-1 text-xs font-semibold text-slate-800"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Categorized Skills Matrix */}
      <div className="border-t border-slate-200/80">
        <SkillsMatrix />
      </div>
    </div>
  );
}
