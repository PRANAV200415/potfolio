import { HashRouter, Route, Routes } from 'react-router-dom';
import { Mail, Phone, MapPin, ExternalLink, Download } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HomeHub } from './pages/HomeHub';
import { ProjectDetail } from './pages/ProjectDetail';
import { PROFILE, VTAG_COMPANY } from './data/profile';

export function App() {
  return (
    <HashRouter>
      <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#F6F8FC] text-[#0F172A]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomeHub />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="*" element={<HomeHub />} />
          </Routes>
        </main>
        <footer className="border-t border-slate-200 bg-white py-8 shadow-[0_-4px_20px_-10px_rgba(15,23,42,0.08)]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {/* Column 1: Identity */}
              <div>
                <div className="text-sm font-bold text-slate-900">
                  {PROFILE.name}
                </div>
                <div className="mt-1 text-xs font-semibold text-[#3730A3]">
                  {PROFILE.role}
                </div>
                <div className="mt-2 text-xs text-slate-600">
                  B.Tech (CSE-AIML), Malla Reddy University (CGPA: 8.73)
                </div>
              </div>

              {/* Column 2: Direct Contact */}
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="font-bold tracking-wider text-slate-500 uppercase">
                  Direct Contact
                </div>
                <div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-[#3730A3]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#3730A3]" />
                    {PROFILE.email}
                  </a>
                </div>
                <div>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-[#0284C7]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0284C7]" />
                    {PROFILE.phone}
                  </a>
                </div>
                <div className="inline-flex items-center gap-1.5 text-slate-600">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {PROFILE.location}
                </div>
              </div>

              {/* Column 3: Links & Resume */}
              <div className="space-y-2 text-xs">
                <div className="font-bold tracking-wider text-slate-500 uppercase">
                  Links &amp; Resume
                </div>
                <div className="flex flex-col items-start gap-1.5">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#3730A3] hover:underline"
                  >
                    LinkedIn Profile
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={VTAG_COMPANY.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0284C7] hover:underline"
                  >
                    {VTAG_COMPANY.name}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={PROFILE.resumePath}
                    download="Pranav_Santosh_Rao_Resume.pdf"
                    className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 font-semibold text-[#3730A3] transition-colors hover:bg-indigo-100"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Resume (PDF)
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-200/80 pt-4 text-center text-[11px] text-slate-500 sm:text-left">
              GitHub Pages static portfolio · Interactive client-side presets · Confidential enterprise product names omitted
            </div>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
}

export default App;
