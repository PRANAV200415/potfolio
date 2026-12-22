import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProjectMeta } from '../data/projects';

interface ProjectCardProps {
  project: ProjectMeta;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200/90 bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4338CA]/50 hover:shadow-md hover:shadow-indigo-950/5"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#4338CA] via-[#4F46E5] to-[#0F766E] opacity-0 transition-opacity group-hover:opacity-100"
      />

      {/* Slim Tinted Accent Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-[#F8FAFC]/80 px-6 py-2.5">
        <span className="font-mono text-[11px] font-semibold tracking-wide text-[#64748B] uppercase">
          {project.category}
        </span>
        {project.slug === 'gst-rag' && (
          <span className="rounded bg-[#EEF2FF] px-2 py-0.5 text-[11px] font-medium text-[#4338CA]">
            Operational Agent &amp; Scraping
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-[#111827] transition-colors group-hover:text-[#4338CA]">
            {project.shortTitle}
          </h3>

          <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-[#64748B]">
            {project.problem}
          </p>
        </div>

        <div className="mt-4 space-y-4">
          {/* Concise 1-line Architecture Flow Strip */}
          <div className="truncate rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1.5 font-mono text-[11px] text-[#475569]">
            {project.flowPreview}
          </div>

          <div className="flex items-end justify-between gap-4 border-t border-[#E5E7EB] pt-3.5">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#E5E7EB] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#111827]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold whitespace-nowrap text-[#4338CA]">
              View Project
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>

          <p className="text-[11px] text-[#64748B]">
            Client-side preset walkthrough — not connected to live enterprise production systems.
          </p>
        </div>
      </div>
    </Link>
  );
}
