import {
  dailyRoutine,
  revisionSystem,
  mockTargets,
  sectionTiming,
  bookPlan,
  milestones,
  examDay,
} from '@/lib/roadmap-data'
import { SectionHeading } from './shared'

export function DailySystem() {
  return (
    <section aria-labelledby="daily" className="border-t border-border bg-muted/50">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <SectionHeading
          id="daily"
          kicker="Strategy · The daily operating system"
          title="A Standard Study Day"
          description="The same skeleton every day for 13 months. The morning recall slot and the two 15-minute parallels (vocab + current affairs) are non-negotiable — everything else flexes around your available hours."
        />
        <div className="mt-8 overflow-hidden rounded-lg border border-border bg-card">
          {dailyRoutine.map((row, i) => (
            <div
              key={row.slot}
              className={`flex flex-col gap-1 px-5 py-4 md:flex-row md:gap-6 ${i !== dailyRoutine.length - 1 ? 'border-b border-border' : ''}`}
            >
              <p className="w-full shrink-0 text-sm font-bold text-accent md:w-48">
                {row.slot}
              </p>
              <p className="text-sm leading-relaxed text-pretty">{row.activity}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function RevisionEngine() {
  return (
    <section aria-labelledby="revision" className="mx-auto max-w-6xl px-4 py-16 md:px-8">
      <SectionHeading
        id="revision"
        kicker="Strategy · Spaced retrieval (Ebbinghaus / testing effect)"
        title="The 1/7/30/90 Revision Engine"
        description="Over a 13-month plan, unstructured revision means roughly 70% of early content is forgotten by mock season. This rhythm is what keeps Phase-1 topics alive in June 2027."
      />
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {revisionSystem.map((row) => (
          <div key={row.interval} className="rounded-lg border border-border bg-card p-6">
            <p className="font-serif text-2xl font-semibold text-accent">{row.interval}</p>
            <p className="mt-2 text-sm leading-relaxed text-pretty">{row.action}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 rounded border border-border bg-muted px-4 py-3 text-sm leading-relaxed text-muted-foreground">
        Final-stretch overrides: last 30 days — revision + mocks only, no new
        topics · last 7 days — error notebook, formula sheets, and quick Lucent
        passes · last 24 hours — light scan of marked vocab and CA one-pagers,
        then sleep.
      </p>
    </section>
  )
}

export function MockStrategy() {
  return (
    <section aria-labelledby="mocks" className="border-t border-border bg-muted/50">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <SectionHeading
          id="mocks"
          kicker="Strategy · The mock feedback loop"
          title="Mock Test System"
          description="Sectional mocks start once a subject crosses ~60% of its syllabus (roughly Month 5). Full mocks start only after 2–3 subjects are sectional-ready (roughly Month 8) — starting earlier demoralises, it doesn't diagnose. The metric is analysis depth, never mock count."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="font-serif text-xl font-semibold">Per-Mock Targets</h3>
            <table className="mt-4 w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                  <th scope="col" className="py-2 pr-2 font-semibold">Parameter</th>
                  <th scope="col" className="py-2 pr-2 font-semibold">Beginner</th>
                  <th scope="col" className="py-2 font-semibold">Peak</th>
                </tr>
              </thead>
              <tbody>
                {mockTargets.map((row) => (
                  <tr key={row.param} className="border-b border-border last:border-0">
                    <td className="py-2.5 pr-2 font-medium">{row.param}</td>
                    <td className="py-2.5 pr-2 text-muted-foreground">{row.beginner}</td>
                    <td className="py-2.5 font-semibold text-accent">{row.peak}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Weekly peak rhythm: Mon full mock · Tue deep analysis · Wed full
              or 2 sectionals · Thu re-test weak questions · Fri full mock ·
              Sat weakness heatmap · Sun weekly revision. Week 4 of every
              month: one benchmark mock compared against last month, not
              yesterday.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="font-serif text-xl font-semibold">
              Per-Section Timing (15-min lock)
            </h3>
            <ul className="mt-4 flex flex-col gap-4">
              {sectionTiming.map((row) => (
                <li key={row.section}>
                  <p className="text-sm font-bold text-accent">{row.section}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                    {row.strategy}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 rounded border border-accent/30 bg-accent/5 px-4 py-3 text-sm leading-relaxed">
          <span className="font-bold text-accent">Error register rule: </span>
          every wrong or slow question is logged with a cause tag — concept ·
          silly · speed · didn&apos;t know. Each weak area gets a fix action and
          a re-test in the next mock. This loop is the entire engine of score
          improvement.
        </p>
      </div>
    </section>
  )
}

export function Books() {
  return (
    <section aria-labelledby="books" className="mx-auto max-w-6xl px-4 py-16 md:px-8">
      <SectionHeading
        id="books"
        kicker="Strategy · One book per role"
        title="The Complete Book List"
        description="Six roles, six resources — nothing more. Multiple books for the same role add confusion, not marks."
      />
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {bookPlan.map((row) => (
          <div key={row.role} className="rounded-lg border border-border bg-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {row.role}
            </p>
            <p className="mt-1 font-semibold text-pretty">{row.book}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
              {row.note}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Milestones() {
  return (
    <section aria-labelledby="milestones" className="border-t border-border bg-muted/50">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <SectionHeading
          id="milestones"
          kicker="Strategy · Honest self-audit"
          title="Milestone Checkpoints"
          description="Seven dated checkpoints across the journey. If a checkpoint fails, pause forward progress and repair before moving on — falling behind a milestone is recoverable; ignoring one is not."
        />
        <ol className="mt-8 flex flex-col gap-0 border-l-2 border-accent/40 pl-6">
          {milestones.map((m) => (
            <li key={m.when} className="relative pb-7 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full bg-accent"
              />
              <p className="text-sm font-bold text-accent">{m.when}</p>
              <p className="mt-1 text-sm leading-relaxed text-pretty">{m.check}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function ExamDayProtocol() {
  return (
    <section aria-labelledby="examday" className="mx-auto max-w-6xl px-4 py-16 md:px-8">
      <SectionHeading
        id="examday"
        kicker="Strategy · The final hours"
        title="Exam-Day Protocol"
        description="Rehearsed in every peak-phase mock so that on the real day nothing is new."
      />
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {examDay.map((item) => (
          <li
            key={item}
            className="flex gap-3 rounded-lg border border-border bg-card p-4 text-sm leading-relaxed"
          >
            <span aria-hidden="true" className="mt-0.5 font-bold text-accent">✓</span>
            <span className="text-pretty">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
