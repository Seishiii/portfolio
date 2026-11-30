import { achievements } from "@/data/credentials";

export default function AchievementsSection() {
  return (
    <section id="achievements" className="scroll-mt-24">
      <div className="mb-8">
        <p className="mb-2 text-xs font-bold tracking-[2px] text-accent">
          RECOGNITION
        </p>

        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Achievements & Activities
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Academic recognitions and extracurricular activities throughout my
          educational journey.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {achievements.map((achievement) => (
          <article
            key={achievement.id}
            className="rounded-xl border border-border bg-surface p-5 transition-all hover:-translate-y-1 hover:border-accent sm:p-6"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="flex size-11 items-center justify-center rounded-lg bg-surface-hover text-xl">
                🏆
              </span>

              <span className="rounded-md bg-surface-hover px-3 py-1 text-xs font-semibold text-accent">
                {achievement.year}
              </span>
            </div>

            <h3 className="mb-3 text-lg font-bold">{achievement.title}</h3>

            {achievement.description && (
              <p className="mb-3 text-sm font-semibold text-accent">
                {achievement.description}
              </p>
            )}

            <p className="text-sm text-muted">{achievement.organization}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
