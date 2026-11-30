import Image from "next/image";
import { certifications } from "@/data/credentials";

export default function CertificationsSection() {
  return (
    <section id="certifications" className="scroll-mt-24">
      <div className="mb-8">
        <p className="mb-2 text-xs font-bold tracking-[2px] text-accent">
          PROFESSIONAL DEVELOPMENT
        </p>

        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Certifications
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Professional certifications and technical credentials demonstrating my
          knowledge and skills.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {certifications.map((certification) => (
          <article
            key={certification.id}
            className="overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent"
          >
            {/* Certificate Preview */}
            {certification.image && (
              <div className="relative aspect-video border-b border-border bg-surface-hover">
                <Image
                  src={certification.image}
                  alt={`${certification.name} certificate`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-3"
                />
              </div>
            )}

            <div className="p-5 sm:p-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
                {certification.issuer}
              </p>

              <h3 className="mb-4 text-lg font-bold sm:text-xl">
                {certification.name}
              </h3>

              {certification.credentialId && (
                <div className="mb-3">
                  <p className="text-xs text-muted">Credential ID</p>

                  <p className="break-all text-sm font-medium">
                    {certification.credentialId}
                  </p>
                </div>
              )}

              {(certification.issueDate || certification.expirationDate) && (
                <div className="mb-4 flex flex-wrap gap-x-6 gap-y-2">
                  {certification.issueDate && (
                    <div>
                      <p className="text-xs text-muted">Issued</p>

                      <p className="text-sm">{certification.issueDate}</p>
                    </div>
                  )}

                  {certification.expirationDate && (
                    <div>
                      <p className="text-xs text-muted">Expires</p>

                      <p className="text-sm">{certification.expirationDate}</p>
                    </div>
                  )}
                </div>
              )}

              {(certification.file || certification.verificationUrl) && (
                <div className="mt-5 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row">
                  {certification.file && (
                    <a
                      href={certification.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button button-primary flex-1 text-sm"
                    >
                      View Certificate ↗
                    </a>
                  )}

                  {certification.verificationUrl && (
                    <a
                      href={certification.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button button-secondary flex-1 text-sm"
                    >
                      Verify ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
