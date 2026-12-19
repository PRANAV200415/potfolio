import { useState } from 'react';
import {
  Download,
  ArrowDownRight,
  MapPin,
  Mail,
  Phone,
  ExternalLink,
  Briefcase,
  GraduationCap,
  Layers,
} from 'lucide-react';
import { PROFILE, VTAG_COMPANY } from '../data/profile';

export function HeroResume() {
  const [imgSrc, setImgSrc] = useState<string>(PROFILE.photoPath);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="profile"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-indigo-50/50 via-[#F6F8FC] to-[#F6F8FC]"
    >
      <div className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -top-16 right-1/4 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Photo + Identity + Bio + CTAs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-emerald-800 uppercase shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#059669]" />
              {PROFILE.eyebrow}
            </div>

            <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-slate-200 shadow-md shadow-indigo-950/10 ring-1 ring-slate-200">
                <img
                  src={imgSrc}
                  alt={PROFILE.name}
                  onError={() => {
                    if (imgSrc !== './profile.svg') {
                      setImgSrc('./profile.svg');
                    }
                  }}
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  {PROFILE.name}
                </h1>
                <p className="mt-1 text-lg font-semibold text-[#3730A3]">
                  {PROFILE.role}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#0284C7]" />
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-700">
              {PROFILE.bio}{' '}
              Currently leading AI &amp; full-stack delivery at{' '}
              <a
                href={VTAG_COMPANY.url}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#3730A3] underline-offset-2 hover:underline"
              >
                {VTAG_COMPANY.name}
              </a>
              .
            </p>

            {/* Contact Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-sm text-slate-700">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium whitespace-nowrap shadow-2xs transition-all hover:border-indigo-300 hover:text-[#3730A3] hover:shadow-sm"
              >
                <Mail className="h-3.5 w-3.5 text-[#3730A3]" />
                {PROFILE.email}
              </a>
              <a
                href={`tel:${PROFILE.phone}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium whitespace-nowrap shadow-2xs transition-all hover:border-sky-300 hover:text-[#0284C7] hover:shadow-sm"
              >
                <Phone className="h-3.5 w-3.5 text-[#0284C7]" />
                {PROFILE.phone}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium whitespace-nowrap shadow-2xs transition-all hover:border-indigo-300 hover:text-[#3730A3] hover:shadow-sm"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#3730A3]" />
                LinkedIn
              </a>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.resumePath}
                download="Pranav_Santosh_Rao_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-[#3730A3] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white shadow-sm shadow-indigo-950/15 transition-all hover:bg-indigo-900 hover:shadow-md"
              >
                <Download className="h-4 w-4 shrink-0" />
                Download Resume (PDF)
              </a>
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#3730A3] shadow-sm transition-all hover:border-indigo-300 hover:bg-indigo-50/50 hover:shadow-md"
              >
                Explore Project Demos
                <ArrowDownRight className="h-4 w-4 shrink-0 text-[#0284C7]" />
              </button>
            </div>
          </div>

          {/* Right: Career & Education Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md shadow-indigo-950/5">
              <div className="h-1.5 bg-gradient-to-r from-[#3730A3] via-[#0284C7] to-slate-400" />
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <h2 className="text-xs font-bold tracking-wider text-[#3730A3] uppercase">
                    Career &amp; Education
                  </h2>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#059669]">
                    Live Resume Hub
                  </span>
                </div>

                <div className="mt-4 divide-y divide-slate-200/80">
                  {/* Row 1: Experience */}
                  <div className="pb-4">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-slate-500 uppercase">
                      <Briefcase className="h-3.5 w-3.5 text-[#3730A3]" />
                      Experience
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-slate-900">
                      Technical Lead – AI (Jul 2026 – Present) &amp; Web Developer Intern (Dec 2025 – Jun 2026) at{' '}
                      <a
                        href={VTAG_COMPANY.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#0284C7] hover:underline"
                      >
                        {VTAG_COMPANY.name}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Full-stack web apps, RAG/scraping pipelines, Docker, CI/CD, and AWS hosting.
                    </p>
                  </div>

                  {/* Row 2: Education */}
                  <div className="py-4">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-slate-500 uppercase">
                      <GraduationCap className="h-3.5 w-3.5 text-[#059669]" />
                      Education
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-slate-900">
                      B.Tech (CSE-AIML), Malla Reddy University (2022–2026, CGPA: 8.73)
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600">
                      Intermediate: Sri Chaitanya Junior College (89.2%)
                    </div>
                  </div>

                  {/* Row 3: Portfolio Scope */}
                  <div className="pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-slate-500 uppercase">
                        <Layers className="h-3.5 w-3.5 text-[#0284C7]" />
                        Portfolio Scope
                      </div>
                      <button
                        type="button"
                        onClick={scrollToProjects}
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#3730A3] hover:underline"
                      >
                        Jump to Demos
                        <ArrowDownRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-slate-900">
                      6 Interactive Demos
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600">
                      4 VTAG enterprise systems + 2 academic/backend builds
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
