import { education } from "@/data/credentials";

export default function EducationSection() {
  return (
    <section id="education" className="scroll-mt-24">
      <div className="mb-8">
        <p className="mb-2 text-xs font-bold tracking-[2px] text-accent">
          ACADEMIC BACKGROUND
        </p>

        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Education
        </h2>
      </div>

      <div className="space-y-5">
        {education.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent sm:p-7"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="mb-2 text-sm font-semibold text-accent">
                  {item.institution}
                </p>

                <h3 className="mb-2 text-xl font-bold sm:text-2xl">
                  {item.degree}
                </h3>

                {item.specialization && (
                  <p className="text-sm text-muted sm:text-base">
                    Specialization: {item.specialization}
                  </p>
                )}

                {item.description && (
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                )}
              </div>

              {item.period && (
                <span className="shrink-0 rounded-md bg-surface-hover px-3 py-2 text-xs font-semibold text-accent">
                  {item.period}
                </span>
              )}
            </div>

            {item.achievements && item.achievements.length > 0 && (
              <div className="mt-6 border-t border-border pt-5">
                <h4 className="mb-3 text-sm font-bold">Academic Highlights</h4>

                <ul className="space-y-2">
                  {item.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="flex items-start gap-3 text-sm text-muted"
                    >
                      <span className="text-accent">✓</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
