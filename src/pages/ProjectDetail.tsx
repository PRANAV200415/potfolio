import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Compass,
  Award,
  AlertOctagon,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import { FlowDiagram } from '../components/FlowDiagram';
import { ProjectDemoRunner } from '../components/demos/ProjectDemos';
import { PROJECTS, getProjectBySlug, getTechBadgeStyle } from '../data/projects';

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-[#4338CA]">Project Not Found</h1>
        <p className="mt-2 text-sm text-[#475569]">
          The requested showcase slug does not exist.
        </p>
        <Link
          to="/"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#4338CA] px-4 py-2 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Resume Hub
        </Link>
      </div>
    );
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const isAiRag = project.category === 'AI & RAG';

  return (
    <div className="mx-auto max-w-[1180px] space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      {/* Header Card */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left 8 Columns: Identity, Scope, Contribution, Tech Stack */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                  isAiRag
                    ? 'border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]'
                    : 'border-[#C7D2FE] bg-[#EEF2FF] text-[#4338CA]'
                }`}
              >
                {project.category}
              </span>
              {project.companyName && project.companyUrl ? (
                <a
                  href={project.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#475569] hover:text-[#4338CA] hover:underline"
                >
                  {project.companyName} · Confidential Enterprise
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <span className="text-xs font-medium text-[#475569]">
                  {project.tag} · {project.timeframe}
                </span>
              )}
            </div>

            {project.roleScopeBadge && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2 text-xs font-bold text-[#0F766E]">
                <Compass className="h-4 w-4 shrink-0" />
                <span>{project.roleScopeBadge}</span>
              </div>
            )}

            {project.milestoneBadge && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2 text-xs font-semibold text-[#B45309]">
                <Calendar className="h-4 w-4 shrink-0" />
                <span>{project.milestoneBadge}</span>
              </div>
            )}

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              {project.title}
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
              {project.summary}
            </p>

            {project.contribution && (
              <div className="mt-4 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF]/50 p-4 text-sm leading-relaxed text-[#111827]">
                <span className="font-bold text-[#4338CA]">My Contribution: </span>
                {project.contribution}
              </div>
            )}

            {/* High-Contrast Categorized Tech Stack Badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${getTechBadgeStyle(tech)}`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right 4 Columns: Skills Showcased Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 shadow-2xs sm:p-5">
              <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
                <Award className="h-4 w-4 text-[#4338CA]" />
                <h2 className="text-xs font-bold tracking-wider text-[#4338CA] uppercase">
                  Skills Showcased
                </h2>
              </div>
              <div className="mt-3.5 flex flex-col gap-2">
                {project.skillsShowcased.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#111827]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Problem (Red Risk Styling) & Delivered Architecture */}
        <div className="mt-6 grid gap-4 border-t border-[#E2E8F0] pt-6 md:grid-cols-2">
          <div className="rounded-xl border border-rose-200 border-l-4 border-l-rose-600 bg-rose-50/80 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-rose-950 uppercase">
                <AlertOctagon className="h-4 w-4 text-rose-600" />
                Engineering Problem
              </div>
              <span className="rounded-full border border-rose-200 bg-rose-100 px-2 py-0.5 text-[10px] font-bold tracking-wide text-rose-800 uppercase">
                Issue / Risk
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-rose-900/90">
              {project.problem}
            </p>
          </div>

          <div className="rounded-xl border border-[#C7D2FE] border-l-4 border-l-[#0F766E] bg-[#F0FDFA]/50 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#111827] uppercase">
                <ShieldCheck className="h-4 w-4 text-[#0F766E]" />
                Delivered Architecture
              </div>
              <span className="rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#0F766E] uppercase">
                Solution
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              {project.solution}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive System Architecture Flow (resets to Step 1 on projectSlug change) */}
      <FlowDiagram
        key={project.slug}
        projectSlug={project.slug}
        nodes={project.flowNodes}
        tiers={project.architectureTiers}
      />

      {/* Live Interactive Preset Demo */}
      <ProjectDemoRunner slug={project.slug} />

      {/* Key Architecture Highlights + Navigation */}
      <div className="grid gap-6 md:grid-cols-12">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm md:col-span-8">
          <h2 className="text-xs font-bold tracking-wider text-[#4338CA] uppercase">
            Key Engineering Highlights
          </h2>
          <ul className="mt-3 space-y-2.5">
            {project.architectureHighlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#475569]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm md:col-span-4">
          <div>
            <div className="text-xs font-bold tracking-wider text-[#64748B] uppercase">
              Next Showcase
            </div>
            <div className="mt-1.5 text-base font-bold text-[#111827]">
              {nextProject.shortTitle}
            </div>
            <div className="mt-1 font-mono text-xs text-[#64748B]">
              {nextProject.flowPreview}
            </div>
          </div>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="mt-4 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#4338CA] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#3730A3]"
          >
            Open Next Demo
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
