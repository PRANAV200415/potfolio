import { useEffect, useState } from 'react';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { ScrollTrigger } from '../lib/gsap';

const NAV_SECTIONS = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
] as const;

export function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isHome) {
      setActiveSection('');
      return;
    }

    const triggers: ScrollTrigger[] = [];
    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        })
      );
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [isHome, location.pathname]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-[#FFFFFF]">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[#111827] transition-opacity hover:opacity-80"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#4338CA] font-mono text-xs font-semibold tracking-wider text-white">
              {PROFILE.initials}
            </span>
            <span className="text-sm font-semibold tracking-tight text-[#111827]">
              {PROFILE.name}
            </span>
          </Link>

          {!isHome && (
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#64748B] transition-colors hover:text-[#111827]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-6">
          {isHome && (
            <nav
              aria-label="Primary sections"
              className="hidden items-center gap-1 text-sm font-medium md:flex"
            >
              {NAV_SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className={`cursor-pointer rounded-md px-3 py-1.5 transition-colors ${
                      isActive
                        ? 'bg-[#EEF2FF] font-semibold text-[#4338CA]'
                        : 'text-[#64748B] hover:text-[#111827]'
                    }`}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </nav>
          )}

          <a
            href={PROFILE.resumePath}
            download="Pranav_Santosh_Rao_Resume.pdf"
            className="hidden items-center rounded-md bg-[#4338CA] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#3730A3] sm:inline-flex"
          >
            Download Resume
          </a>

          {isHome && (
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#E5E7EB] bg-[#FFFFFF] text-[#111827] transition-colors hover:bg-[#F8FAFC] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {isHome && mobileOpen && (
        <div className="border-t border-[#E5E7EB] bg-[#FFFFFF] px-4 py-3 md:hidden">
          <nav aria-label="Mobile sections" className="flex flex-col gap-1">
            {NAV_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EEF2FF] font-semibold text-[#4338CA]'
                      : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#111827]'
                  }`}
                >
                  <span>{sec.label}</span>
                </button>
              );
            })}
            <div className="mt-2 border-t border-[#E5E7EB] pt-2">
              <a
                href={PROFILE.resumePath}
                download="Pranav_Santosh_Rao_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-md bg-[#4338CA] px-3 py-2 text-xs font-semibold text-white"
              >
                Download Resume
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
