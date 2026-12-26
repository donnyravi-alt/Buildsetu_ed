import { Award } from "lucide-react";
import { EmptyState, SectionHeader } from "../../../components/ui/workspace";
import type { CertificateRecord } from "../../../types/achievement";

export interface CertificatePanelProps {
  certificates: readonly CertificateRecord[];
}

/**
 * Certificate inspection area supporting honest empty state and preview records.
 * Strictly avoids fabricating download links or fake verification codes when fileUrl is null.
 */
export function CertificatePanel({ certificates }: CertificatePanelProps) {
  return (
    <section aria-label="Certificates" className="space-y-3.5">
      <SectionHeader
        title="Certificates"
        description="Official records generated strictly after verified milestone completion."
      />

      {certificates.length === 0 ? (
        <EmptyState
          icon={Award}
          title="No certificates issued yet"
          description="Downloadable certificates and backend verification identifiers appear here only when an actual certificate file has been generated for a verified accomplishment."
          note="Zero fabricated certificate records"
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {certificates.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between rounded-lg border border-border bg-white/85 p-5"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                    {cert.status === "issued" ? "Issued" : "File pending backend"}
                  </span>
                  {cert.isIllustrative && (
                    <span className="rounded border border-brass/35 bg-sand/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-forest-deep">
                      Illustrative preview
                    </span>
                  )}
                </div>
                <h3 className="font-display text-base font-semibold text-forest">
                  {cert.title}
                </h3>
                <p className="text-xs leading-relaxed text-graphite/85">
                  {cert.description}
                </p>
                <dl className="space-y-1 pt-2 font-mono text-[11px] text-muted">
                  <div>
                    <dt className="inline">Issued date: </dt>
                    <dd className="inline">{cert.issuedDate ?? "Not issued"}</dd>
                  </div>
                  <div>
                    <dt className="inline">Certificate ID: </dt>
                    <dd className="inline">
                      {cert.certificateIdentifier ?? "Not assigned"}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 border-t border-border/75 pt-3">
                {cert.fileUrl ? (
                  <a
                    href={cert.fileUrl}
                    download
                    className="inline-flex h-8 items-center rounded-md bg-forest px-3 text-xs font-medium text-ivory"
                  >
                    Download certificate
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex h-8 cursor-not-allowed items-center rounded-md border border-border bg-ivory px-3 text-xs font-medium text-muted"
                  >
                    Download unavailable (no generated file)
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
