import { useEffect, useRef, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { IntroSplash, shouldShowIntro } from './components/IntroSplash';
import { HireContact } from './components/HireContact';
import { HomeHub } from './pages/HomeHub';
import { ProjectDetail } from './pages/ProjectDetail';
import { CertificationsPage } from './pages/CertificationsPage';
import { PROFILE, VTAG_COMPANY } from './data/profile';
import { gsap, refreshScrollTriggers } from './lib/gsap';

function AnimatedRoutes() {
  const location = useLocation();
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          mainEl,
          { opacity: 0, y: 6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.2,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      });
    }, mainEl);

    refreshScrollTriggers();

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [location.pathname]);

  return (
    <main ref={mainRef} className="flex-1">
      <Routes location={location}>
        <Route path="/" element={<HomeHub />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/certifications" element={<CertificationsPage />} />
        <Route path="*" element={<HomeHub />} />
      </Routes>
    </main>
  );
}

export function App() {
  return (
    <HashRouter>
      <Portfolio />
    </HashRouter>
  );
}

function Portfolio() {
  const { pathname } = useLocation();
  const [showIntro, setShowIntro] = useState(() => shouldShowIntro(pathname));
  const content = useRef<HTMLDivElement>(null);
  const active = showIntro && pathname === '/';

  useEffect(() => {
    if (pathname !== '/') setShowIntro(false);
  }, [pathname]);

  const hadIntro = useRef(active);
  useEffect(() => {
    if (hadIntro.current && !active) {
      content.current?.focus({ preventScroll: true });
      hadIntro.current = false;
    }
  }, [active]);

  return (
    <>
      <div ref={content} tabIndex={-1} inert={active} className="flex min-h-screen flex-col overflow-x-clip bg-[#F8FAFC] text-[#111827] focus:outline-none">
        <Navbar />
        <AnimatedRoutes />
        <footer
          id="footer"
          className="scroll-mt-24 border-t border-[#E5E7EB] bg-[#FFFFFF] py-10"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div>
                <div className="text-sm font-semibold text-[#111827]">
                  {PROFILE.name}
                </div>
                <div className="mt-1 text-xs text-[#64748B]">
                  {PROFILE.role} · {PROFILE.location}
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-[#64748B]">
                <div className="font-semibold tracking-wider text-[#111827] uppercase">
                  Contact
                </div>
                <div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:text-[#4338CA] hover:underline"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <div>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="hover:text-[#4338CA] hover:underline"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <HireContact />
              </div>

              <div className="space-y-1.5 text-xs text-[#64748B]">
                <div className="font-semibold tracking-wider text-[#111827] uppercase">
                  Links
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#4338CA] hover:underline"
                  >
                    GitHub
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#4338CA] hover:underline"
                  >
                    LinkedIn
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={VTAG_COMPANY.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#4338CA] hover:underline"
                  >
                    {VTAG_COMPANY.name}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={PROFILE.resumePath}
                    download="Pranav_Santosh_Rao_Resume.pdf"
                    className="font-semibold text-[#4338CA] hover:underline"
                  >
                    Resume (PDF)
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#E5E7EB] pt-5 text-xs text-[#64748B]">
              GitHub Pages static portfolio · Client-side preset walkthroughs · Confidential enterprise product names omitted
            </div>
          </div>
        </footer>
      </div>
      {active && <IntroSplash onDismiss={() => setShowIntro(false)} />}
    </>
  );
}

export default App;
