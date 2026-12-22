import { ExternalLink, FileText } from 'lucide-react';
import type { Certificate } from '../data/certificates';

interface CertificateCardProps {
  certificate: Certificate;
}

export function CertificateCard({ certificate }: CertificateCardProps) {
  const issuerLine = certificate.platform
    ? `${certificate.issuer} · ${certificate.platform}`
    : certificate.issuer;

  return (
    <div data-certificate-card className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-5 transition-colors hover:border-[#4338CA]/40">
      <div>
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E5E7EB] bg-white p-1">
            <img
              src={encodeURI(certificate.issuerIcon)}
              alt={certificate.issuer}
              className="h-full w-full object-contain"
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-[15px] leading-snug font-semibold text-[#111827]">
                {certificate.title}
              </h3>
              <span className="shrink-0 font-mono text-[11px] font-medium tabular-nums text-[#64748B]">
                {certificate.issuedDate}
              </span>
            </div>

            <p className="mt-1 text-[13px] font-medium text-[#64748B]">
              {issuerLine}
            </p>
          </div>
        </div>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {certificate.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="rounded border border-[#E5E7EB] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#111827]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-3.5 text-xs">
        <div className="flex items-center gap-3">
          {certificate.verifyUrl && (
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#4338CA] hover:underline"
            >
              Verify Credential
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
          <a
            href={encodeURI(certificate.pdfPath)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#64748B] hover:text-[#111827] hover:underline"
          >
            <FileText className="h-3.5 w-3.5" />
            View PDF
          </a>
        </div>

        {certificate.credentialId && (
          <span className="font-mono text-[10px] text-[#64748B]">
            ID: {certificate.credentialId}
          </span>
        )}
      </div>
    </div>
  );
}
