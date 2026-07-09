import { rules } from '@/lib/roadmap-data'
import { SectionHeading } from './shared'

export function Rules() {
  return (
    <section aria-labelledby="rules" className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <SectionHeading
          id="rules"
          kicker="Strategy · Non-negotiable"
          title="The 12 Rules of Mission 2027"
          description="These govern every day of the plan. When in doubt, the rules decide."
        />
        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rules.map((rule, i) => (
            <li key={rule.title} className="rounded-lg border border-primary-foreground/15 bg-primary-foreground/5 p-5">
              <p className="font-serif text-lg font-semibold">
                <span className="mr-2 text-accent">{String(i + 1).padStart(2, '0')}</span>
                {rule.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75 text-pretty">
                {rule.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-8">
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
          Mission 2027 — The Perfect Roadmap, Version 2.0 (Complete Edition).
          Compiled from the SSC CGL Tier-1 Bible v3.0: official pattern from
          Chapter 1, learning order from Chapter 3, grading and PYQ targets
          from Chapters 4 &amp; 6, revision engine from Chapter 7, mock system
          from Chapter 8, exam-day protocol from Chapter 10. Trend figures are
          PYQ-based (2020–26) and not published by the SSC. Always verify
          official rules against the latest SSC CGL notification at ssc.gov.in
          — the CGL 2027 notification is expected around June 2027.
        </p>
      </div>
    </footer>
  )
}
