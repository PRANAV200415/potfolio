import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { CertificateCard } from '../components/CertificateCard';
import { CERTIFICATES, type CertificateCategory } from '../data/certificates';
import { PROFILE } from '../data/profile';

type CertFilter = 'All' | CertificateCategory;

const CERT_FILTERS: CertFilter[] = [
  'All',
  'AI & Data',
  'Backend & CS',
  'Web & Mobile',
  'Security & UX',
];

export function CertificationsPage() {
  const [activeFilter, setActiveFilter] = useState<CertFilter>('All');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const filtered =
    activeFilter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === activeFilter);

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4338CA] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home Hub
          </Link>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#111827]">
            Certifications &amp; Credentials
          </h1>
          <p className="mt-1.5 text-[15px] text-[#64748B]">
            {CERTIFICATES.length} verified courses &amp; trainings across AI, data science, backend systems, and web/mobile development.
          </p>
        </div>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#4338CA]/50 hover:text-[#4338CA]"
        >
          View on LinkedIn
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-8 flex flex-wrap gap-2">
        {CERT_FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          const count =
            filter === 'All'
              ? CERTIFICATES.length
              : CERTIFICATES.filter((c) => c.category === filter).length;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? 'border-[#4338CA] bg-[#4338CA] text-white'
                  : 'border-[#E5E7EB] bg-[#FFFFFF] text-[#64748B] hover:text-[#111827]'
              }`}
            >
              {filter} ({count})
            </button>
          );
        })}
      </div>

      {/* Certificates Grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((cert) => (
          <CertificateCard key={cert.id} certificate={cert} />
        ))}
      </div>
    </div>
  );
}
