import { Download, ArrowLeft } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { PROFILE } from '../data/profile';

export function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 shadow-xs backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[#3730A3] transition-opacity hover:opacity-85"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#3730A3] to-[#0284C7] font-mono text-xs font-semibold tracking-wider text-white shadow-xs">
              {PROFILE.initials}
            </span>
            <span className="hidden text-sm font-bold tracking-tight text-slate-900 sm:inline">
              {PROFILE.name}
            </span>
          </Link>

          {!isHome && (
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50/60 hover:text-[#3730A3]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Projects
            </Link>
          )}
        </div>

        {isHome && (
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <button
              type="button"
              onClick={() => scrollToSection('profile')}
              className="cursor-pointer transition-colors hover:text-[#3730A3]"
            >
              Profile
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="cursor-pointer transition-colors hover:text-[#3730A3]"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('experience')}
              className="cursor-pointer transition-colors hover:text-[#3730A3]"
            >
              Experience
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('skills')}
              className="cursor-pointer transition-colors hover:text-[#3730A3]"
            >
              Skills
            </button>
          </nav>
        )}

        <a
          href={PROFILE.resumePath}
          download="Pranav_Santosh_Rao_Resume.pdf"
          className="inline-flex items-center gap-2 rounded-lg bg-[#3730A3] px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-950/15 transition-all hover:bg-indigo-900 active:scale-[0.99] sm:text-sm"
        >
          <Download className="h-4 w-4" />
          <span>Download Resume (PDF)</span>
        </a>
      </div>
    </header>
  );
}
