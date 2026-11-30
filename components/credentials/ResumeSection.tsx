import { resume } from "@/data/credentials";

export default function ResumeSection() {
  return (
    <section id="resume" className="scroll-mt-24">
      <div className="mb-8">
        <p className="mb-2 text-xs font-bold tracking-[2px] text-accent">
          PROFESSIONAL PROFILE
        </p>

        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          My Resume
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          View my professional background, technical skills, work experience,
          and qualifications.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        {/* Resume Header */}
        <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h3 className="text-lg font-bold">Kent Clark Ogawa - Resume</h3>

            {resume.lastUpdated && (
              <p className="mt-1 text-xs text-muted">
                Last updated: {resume.lastUpdated}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-wrap">
            <a
              href={resume.file}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary flex-1 text-sm sm:flex-none"
            >
              Open PDF ↗
            </a>

            <a
              href={resume.file}
              download
              className="button button-primary flex-1 text-sm sm:flex-none"
            >
              Download Resume ↓
            </a>
          </div>
        </div>

        {/* PDF Preview */}
        <div className="bg-white">
          {/* Desktop PDF Preview */}
          <div className="hidden sm:block">
            <iframe
              src={`${resume.file}#toolbar=0&navpanes=0`}
              title="Resume PDF Preview"
              className="h-[800px] w-full"
            />
          </div>

          {/* Mobile PDF Fallback */}
          <div className="flex flex-col items-center gap-4 p-8 text-center sm:hidden">
            <div className="flex size-16 items-center justify-center rounded-xl bg-surface text-accent">
              <span className="text-3xl">PDF</span>
            </div>

            <div>
              <h4 className="font-bold text-gray-900">Resume Preview</h4>

              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                PDF previews may not be supported on your device. Open the
                document in your browser or download a copy to view my resume.
              </p>
            </div>

            <a
              href={resume.file}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary w-full"
            >
              Open Resume PDF ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
