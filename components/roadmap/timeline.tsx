import { phases } from '@/lib/roadmap-data'
import { SectionHeading } from './shared'

export function Timeline() {
  return (
    <section aria-labelledby="timeline" className="mx-auto max-w-6xl px-4 py-16 md:px-8">
      <SectionHeading
        id="timeline"
        kicker="Strategy · Master timeline"
        title="The 13-Month Plan — Five Phases"
        description="15 Jul 2026 → exam. Each phase now carries explicit exit criteria — you leave a phase when the criteria are met, not when the calendar says so."
      />
      <ol className="mt-10 flex flex-col gap-6">
        {phases.map((phase) => (
          <li key={phase.number} className="rounded-lg border border-border bg-card p-6 md:p-8">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-serif text-lg font-bold text-accent-foreground">
                {phase.number}
              </span>
              <h3 className="font-serif text-2xl font-semibold">{phase.name}</h3>
              <span className="text-sm font-medium text-accent">
                {phase.dates} · {phase.duration}
              </span>
            </div>
            <p className="mt-3 font-medium leading-relaxed text-pretty">{phase.goal}</p>
            <ul className="mt-4 flex flex-col gap-2">
              {phase.details.map((detail) => (
                <li key={detail} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span aria-hidden="true" className="mt-0.5 text-accent">•</span>
                  <span className="text-pretty">{detail}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded border border-accent/30 bg-accent/5 px-4 py-3 text-sm leading-relaxed">
              <span className="font-bold text-accent">Exit criteria: </span>
              {phase.exitCriteria}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
