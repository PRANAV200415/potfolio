import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { HeroResume } from '../components/HeroResume';
import { ProjectCard } from '../components/ProjectCard';
import { SkillsMatrix } from '../components/SkillsMatrix';
import { CertificateCard } from '../components/CertificateCard';
import { EDUCATION, EXPERIENCE, PROFILE, VTAG_COMPANY } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { CERTIFICATES } from '../data/certificates';

export function HomeHub() {
  const companyProjects = PROJECTS.filter(
    (p) => p.tag === 'Confidential Enterprise'
  );
  const academicProjects = PROJECTS.filter(
    (p) => p.tag !== 'Confidential Enterprise'
  );

  return (
    <div>
      {/* 1. Hero */}
      <HeroResume />

      {/* 2. Selected Projects (Company First, Then Academic) */}
      <section
        id="projects"
        className="mx-auto max-w-5xl scroll-mt-24 px-4 py-14 sm:px-6"
      >
        <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-[32px]">
          Selected Projects
        </h2>
        <p className="mt-2 text-[15px] text-[#64748B]">
          Click any project to inspect its system architecture flow and run a client-side preset walkthrough.
        </p>

        {/* Professional Projects (VTAG Software Solutions LLP) */}
        <div id="company-projects" className="mt-8 scroll-mt-24">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#64748B] uppercase">
              Professional ·{' '}
              <a
                href={VTAG_COMPANY.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#4338CA] hover:underline"
              >
                {VTAG_COMPANY.name}
                <ExternalLink className="h-3 w-3" />
              </a>
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {companyProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>

        {/* Academic & Backend Projects */}
        <div
          id="academic-projects"
          className="mt-10 scroll-mt-24 border-t border-[#E5E7EB] pt-8"
        >
          <h3 className="mb-4 font-mono text-xs font-semibold tracking-wider text-[#64748B] uppercase">
            Academic &amp; Backend
          </h3>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {academicProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Professional Experience */}
      <section
        id="experience"
        className="mx-auto max-w-5xl scroll-mt-24 border-t border-[#E5E7EB] px-4 py-14 sm:px-6"
      >
        <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-[32px]">
          Professional Experience
        </h2>

        <div className="mt-8 space-y-6">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.role}
              className="rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-[#111827]">
                    {exp.role}
                  </h3>
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-[#4338CA] hover:underline"
                  >
                    {exp.company}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <span className="font-mono text-xs font-medium text-[#64748B]">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-[#64748B]">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#64748B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Technical Skills */}
      <SkillsMatrix />

      {/* 5. Education */}
      <section
        id="education"
        className="mx-auto max-w-5xl scroll-mt-24 border-t border-[#E5E7EB] px-4 py-14 sm:px-6"
      >
        <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-[32px]">
          Education
        </h2>

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-6">
          <div>
            <h3 className="text-lg font-semibold text-[#111827]">
              {EDUCATION.degree}
            </h3>
            <p className="mt-1 text-[15px] text-[#64748B]">
              {EDUCATION.institution} · {EDUCATION.period}
            </p>
          </div>
          <span className="rounded-md bg-[#EEF2FF] px-3 py-1 font-mono text-sm font-semibold text-[#4338CA]">
            {EDUCATION.metric}
          </span>
        </div>
      </section>

      {/* 6. Featured Certifications */}
      <section
        id="certifications"
        className="mx-auto max-w-5xl scroll-mt-24 border-t border-[#E5E7EB] px-4 py-14 sm:px-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-[32px]">
              Certifications
            </h2>
            <p className="mt-2 text-[15px] text-[#64748B]">
              Selected credentials with direct verification links and backed-up PDFs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#64748B] transition-colors hover:text-[#111827]"
            >
              View on LinkedIn
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              to="/certifications"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#4338CA] transition-colors hover:border-[#4338CA]/50"
            >
              View all {CERTIFICATES.length} certificates
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {CERTIFICATES.filter((c) => c.featured).map((cert) => (
            <CertificateCard key={cert.id} certificate={cert} />
          ))}
        </div>
      </section>
    </div>
  );
}
