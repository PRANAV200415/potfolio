import { useState } from 'react';
import { ArrowRight, GitBranch, ExternalLink, Mail } from 'lucide-react';
import { PROFILE, VTAG_COMPANY } from '../data/profile';
import { HireContact } from './HireContact';

type ProofTab = 'role' | 'stack' | 'paper';

const PROOF_TABS: { id: ProofTab; label: string }[] = [
  { id: 'role', label: 'Role & Scope' },
  { id: 'stack', label: 'Stack Map' },
  { id: 'paper', label: 'Paper Proof' },
];

const STACK_GROUPS = [
  {
    group: 'Frontend',
    items: ['Angular 16', 'React', 'Next.js'],
  },
  {
    group: 'Backend & DB',
    items: ['FastAPI', 'NestJS', 'Fastify', 'Flask', 'PostgreSQL', 'MySQL', 'Redis'],
  },
  {
    group: 'AI & Cloud',
    items: ['FAISS', 'Qdrant', 'Docker', 'AWS'],
  },
];

const PAPER_METRICS = [
  { metric: 'Accuracy@1', bm25: '0.00', faiss: '0.40' },
  { metric: 'Precision', bm25: '0.62', faiss: '0.81' },
  { metric: 'Recall', bm25: '0.55', faiss: '0.76' },
];

export function HeroResume() {
  const [imgSrc, setImgSrc] = useState<string>(PROFILE.photoPath);
  const [activeProof, setActiveProof] = useState<ProofTab>('role');

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="profile"
      className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC] bg-[radial-gradient(ellipse_at_top_right,rgba(224,231,255,0.55),rgba(248,250,252,0)_65%)]"
    >
      <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 items-center justify-between gap-10 lg:grid-cols-[minmax(0,650px)_auto] lg:gap-16">
          {/* Left: Editorial Intro */}
          <div className="min-w-0 max-w-[650px]">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-[#475569] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              {PROFILE.eyebrow}
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl lg:text-[52px] lg:leading-[1.12]">
              {PROFILE.headline}
            </h1>

            <p className="mt-4 inline-block bg-gradient-to-r from-indigo-700 to-teal-700 bg-clip-text text-lg font-semibold text-transparent">
              {PROFILE.role}
            </p>

            <p className="mt-4 text-[17px] leading-[1.65] text-[#475569]">
              {PROFILE.bio}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-gradient-to-r from-[#4338CA] to-[#3730A3] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white shadow-sm shadow-indigo-500/20 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-indigo-500/30 active:translate-y-0"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={PROFILE.resumePath}
                download="Pranav_Santosh_Rao_Resume.pdf"
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#111827] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
              >
                Download Resume
              </a>
            </div>

            {/* Minimal Monochrome Contact Links */}
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-[#475569]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111827]"
              >
                <GitBranch className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111827]"
              >
                <ExternalLink className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111827]"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>

            {/* Highlighted Credibility Bar (de-duplicated from Role & Scope) */}
            <div className="mt-4 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1.5 text-xs font-medium text-[#111827]">
              <span className="font-semibold text-[#4338CA]">Technical Lead – AI</span>
              <span className="text-[#64748B]">·</span>
              <span>B.Tech (CSE-AIML)</span>
              <span className="text-[#64748B]">·</span>
              <span className="font-mono font-semibold tabular-nums text-[#4338CA]">
                CGPA 8.73
              </span>
            </div>

            {/* Accessible Proof Strip */}
            <div className="mt-5 max-w-[650px] rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-2xs">
              <div
                role="tablist"
                aria-label="Verified engineering proof"
                className="flex flex-wrap items-center gap-1.5 border-b border-[#E2E8F0] pb-3"
              >
                {PROOF_TABS.map((tab) => {
                  const isActive = tab.id === activeProof;
                  return (
                    <button
                      key={tab.id}
                      id={`proof-tab-${tab.id}`}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      aria-controls={`proof-panel-${tab.id}`}
                      onClick={() => setActiveProof(tab.id)}
                      className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#4338CA] text-white'
                          : 'bg-[#F8FAFC] text-[#475569] hover:text-[#111827]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {activeProof === 'role' && (
                <div
                  id="proof-panel-role"
                  role="tabpanel"
                  aria-labelledby="proof-tab-role"
                  className="mt-3 space-y-2 text-xs text-[#111827]"
                >
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
                    <span className="w-24 shrink-0 font-semibold text-[#475569]">
                      Role
                    </span>
                    <span>
                      Technical Lead – AI at{' '}
                      <a
                        href={VTAG_COMPANY.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-[#4338CA] hover:underline"
                      >
                        {VTAG_COMPANY.name}
                      </a>
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
                    <span className="w-24 shrink-0 font-semibold text-[#475569]">
                      Scope
                    </span>
                    <span>
                      Multi-tenant web apps, RAG &amp; scraping pipelines, APIs, and Docker/AWS delivery
                    </span>
                  </div>
                  <div className="flex justify-end pt-1">
                    <HireContact />
                  </div>
                </div>
              )}

              {activeProof === 'stack' && (
                <div
                  id="proof-panel-stack"
                  role="tabpanel"
                  aria-labelledby="proof-tab-stack"
                  className="mt-3 space-y-2 text-xs"
                >
                  {STACK_GROUPS.map((grp) => (
                    <div
                      key={grp.group}
                      className="flex flex-wrap items-center gap-1.5"
                    >
                      <span className="w-24 shrink-0 font-semibold text-[#475569]">
                        {grp.group}
                      </span>
                      {grp.items.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#111827]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {activeProof === 'paper' && (
                <div
                  id="proof-panel-paper"
                  role="tabpanel"
                  aria-labelledby="proof-tab-paper"
                  className="mt-3 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#475569]">
                      NyayaSetu (EAMCON 2026 Oral Presentation) — BM25 vs. FAISS
                    </span>
                    <span className="inline-flex items-center gap-3 text-[11px] font-medium">
                      <span className="inline-flex items-center gap-1 text-[#475569]">
                        <span className="h-2 w-2 rounded-full bg-[#64748B]" />
                        BM25
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#0F766E]">
                        <span className="h-2 w-2 rounded-full bg-[#0F766E]" />
                        FAISS
                      </span>
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {PAPER_METRICS.map((row) => (
                      <div
                        key={row.metric}
                        className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs"
                      >
                        <div className="font-semibold text-[#475569]">
                          {row.metric}
                        </div>
                        <div className="mt-0.5 font-mono font-semibold tabular-nums">
                          <span className="text-[#475569]">{row.bm25}</span>{' '}
                          <span className="text-[#94A3B8]">vs</span>{' '}
                          <span className="text-[#0F766E]">{row.faiss}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Top-Aligned Editorial Portrait Frame with Soft Radial Indigo/Teal Wash */}
          <div className="relative shrink-0 self-start">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(67,56,202,0.14),rgba(15,118,110,0.09)_48%,transparent_72%)]"
            />
            <div className="relative inline-block">
              <div className="w-52 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-sm sm:w-64">
                <img
                  src={imgSrc}
                  alt="Pranav Santosh Rao, Full Stack and AI Engineer in Hyderabad"
                  loading="eager"
                  decoding="sync"
                  onError={() => {
                    if (imgSrc !== './profile.svg') {
                      setImgSrc('./profile.svg');
                    }
                  }}
                  className="aspect-[4/5] w-full rounded-xl object-cover object-bottom"
                />
              </div>
              <p className="mt-2.5 text-center font-mono text-[11px] font-medium text-[#475569]">
                Hyderabad, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
