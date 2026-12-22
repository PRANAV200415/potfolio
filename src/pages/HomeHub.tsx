import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, FileText } from 'lucide-react';
import { HeroResume } from '../components/HeroResume';
import { CertificationCatMascot } from '../components/CertificationCatMascot';
import { MobileMascotGuide } from '../components/MobileMascotGuide';
import { ProjectCatMascot } from '../components/ProjectCatMascot';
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
      <MobileMascotGuide />
      {/* 1. Hero (#F8FAFC with subtle ambient wash) */}
      <HeroResume />

      {/* 2. Selected Projects (#FFFFFF) */}
      <section
        id="projects"
        className="scroll-mt-24 bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-[32px]">
            Selected Projects
          </h2>
          <p className="mt-2 text-[15px] text-[#475569]">
            Click any project to inspect its system architecture flow and run a preset walkthrough.
          </p>
          <p className="mt-1 text-xs font-medium text-[#64748B]">
            Client-side preset walkthroughs — not connected to live production systems.
          </p>

          {/* Professional Projects (VTAG Software Solutions LLP) */}
          <div id="company-projects" className="mt-8 scroll-mt-24">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-[#475569] uppercase">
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

            <div className="relative grid grid-cols-1 gap-5 md:grid-cols-2">
              <ProjectCatMascot />
              {companyProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>

          {/* Academic & Backend Projects */}
          <div
            id="academic-projects"
            className="mt-10 scroll-mt-24 border-t border-[#E2E8F0] pt-8"
          >
            <h3 className="mb-4 font-mono text-xs font-semibold tracking-wider text-[#475569] uppercase">
              Academic &amp; Backend
            </h3>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {academicProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Professional Experience (#F8FAFC) */}
      <section
        id="experience"
        className="scroll-mt-24 border-t border-[#E2E8F0] bg-[#F8FAFC]"
      >
        <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-[32px]">
            Professional Experience
          </h2>

          <div className="relative mt-8 space-y-8 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-px before:bg-[#CBD5E1] md:before:left-[23px]">
            {EXPERIENCE.map((exp) => (
              <article key={exp.role} className="relative pl-12 md:pl-14">
                <div className="absolute left-0 top-7 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#F8FAFC] bg-[#4338CA] shadow-sm md:h-12 md:w-12 md:top-6">
                  <img
                    src={VTAG_COMPANY.logoPath}
                    alt=""
                    className="h-7 w-7 rounded-full bg-white object-contain p-1 md:h-9 md:w-9"
                  />
                </div>

                <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold text-[#111827]">
                          {exp.role}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            exp.status === 'Intern'
                              ? 'bg-[#FFF7ED] text-[#C2410C]'
                              : 'bg-[#ECFDF5] text-[#047857]'
                          }`}
                        >
                          {exp.status}
                        </span>
                      </div>
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-[#4338CA] hover:underline"
                      >
                        {exp.company}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                    <span className="rounded-md bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-medium text-[#475569]">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2 text-[15px] leading-relaxed text-[#475569]">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#64748B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.certificatePath && (
                    <a
                      href={exp.certificatePath}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-2 rounded-md border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-[#4338CA] transition-colors hover:border-[#4338CA]/50 hover:bg-[#EEF2FF]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      View internship certificate
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Technical Skills (#F8FAFC) */}
      <SkillsMatrix />

      {/* 5. Education (#FFFFFF) */}
      <section
        id="education"
        className="scroll-mt-24 border-t border-[#E2E8F0] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-[32px]">
            Education
          </h2>

          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
            <div>
              <h3 className="text-lg font-semibold text-[#111827]">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-[15px] text-[#475569]">
                {EDUCATION.institution} · {EDUCATION.period}
              </p>
            </div>
            <span className="rounded-md bg-[#EEF2FF] px-3 py-1 font-mono text-sm font-semibold tabular-nums text-[#4338CA]">
              {EDUCATION.metric}
            </span>
          </div>
        </div>
      </section>

      {/* 6. Featured Certifications (#F8FAFC) */}
      <section
        id="certifications"
        className="scroll-mt-24 border-t border-[#E2E8F0] bg-[#F8FAFC]"
      >
        <div className="relative mx-auto max-w-[1180px] px-4 py-14 sm:px-6">
          <CertificationCatMascot />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-[32px]">
                Certifications
              </h2>
              <p className="mt-2 text-[15px] text-[#475569]">
                Selected credentials with direct verification links and backed-up PDFs.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#475569] transition-colors hover:text-[#111827]"
              >
                View on LinkedIn
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <Link
                to="/certifications"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#4338CA] transition-colors hover:border-[#4338CA]/50"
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
        </div>
      </section>
    </div>
  );
}
