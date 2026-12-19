import { ArrowRight, Lock, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getTechBadgeStyle, type ProjectMeta } from '../data/projects';

interface ProjectCardProps {
  project: ProjectMeta;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isCompany = project.tag === 'Confidential Enterprise';
  const OriginIcon = isCompany ? Lock : GraduationCap;
  const originLabel = isCompany ? 'Confidential Enterprise' : 'Academic';
  const originStyle = isCompany
    ? 'border-amber-200 bg-amber-50 text-amber-800'
    : 'border-indigo-200 bg-indigo-50 text-[#3730A3]';

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
    >
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${originStyle}`}
          >
            <OriginIcon className="h-3 w-3" />
            {originLabel}
          </span>
          {project.slug === 'gst-rag' && (
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#059669]">
              Operational Agent &amp; Scraping
            </span>
          )}
        </div>

        <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-[#3730A3]">
          {project.shortTitle}
        </h3>

        <p className="mt-1.5 line-clamp-1 text-sm text-slate-600">
          {project.summary}
        </p>
      </div>

      <div className="mt-5 space-y-3">
        <div className="truncate rounded-lg border border-slate-200 bg-[#F6F8FC] px-3 py-2 font-mono text-xs text-slate-700">
          {project.flowPreview}
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${getTechBadgeStyle(tech)}`}
              >
                {tech}
              </span>
            ))}
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#3730A3] transition-transform group-hover:translate-x-0.5">
            Open Demo
            <ArrowRight className="h-3.5 w-3.5 text-[#0284C7]" />
          </span>
        </div>
      </div>
    </Link>
  );
}
