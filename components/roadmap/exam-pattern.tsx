import { SectionHeading, Tag } from './shared'

const snapshot = [
  { label: 'Sections', value: '4', sub: 'Reasoning · GA · Quant · English' },
  { label: 'Questions / Marks', value: '100 / 200', sub: '25 Q, 50 marks per section' },
  { label: 'Duration', value: '60 min', sub: '15-min lock per section — no carry-over' },
  { label: 'Negative Marking', value: '−0.50', sub: 'Per wrong answer (Tier-2: −1.00)' },
  { label: 'Quant Level', value: 'Class 10', sub: 'Other sections at graduation level' },
  { label: 'Qualifying Marks', value: 'UR 30%', sub: 'OBC/EWS 25% · Others 20%' },
]

const implications = [
  'The 15-minute sectional lock is the single biggest strategic constraint — every mock trains it from Day 1 of the mock phase.',
  'With −0.50 negative marking, blind guessing costs marks. Guess only when 2+ options are eliminated.',
  'Quant at 10th-standard level means the ceiling is reachable for a beginner — master school-level maths thoroughly.',
  'Tier-1 is a qualifier only; final merit is decided at Tier-2 — but ~80% of Tier-1 study feeds Tier-2 directly, so nothing is wasted.',
  'Tier-2 adds Computer (qualifying) and DEST typing — both low-effort, scheduled in Phase 3, never earlier.',
]

export function ExamPattern() {
  return (
    <section aria-labelledby="exam" className="mx-auto max-w-6xl px-4 py-16 md:px-8">
      <SectionHeading
        id="exam"
        kicker="Official Information · Notification Para 13.8"
        title="Exam Snapshot — Tier 1"
        description="Verified against the SSC CGL Notice of Examination on ssc.gov.in. Re-verify every rule when the 2027 notification releases (~Jun 2027)."
      />
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
        {snapshot.map((item) => (
          <div key={item.label} className="rounded-lg border border-border bg-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {item.label}
            </p>
            <p className="mt-1 font-serif text-3xl font-semibold text-accent">
              {item.value}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {item.sub}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-lg border border-border bg-card p-6">
        <Tag tone="strategy">Strategy · What the pattern means</Tag>
        <ul className="mt-4 flex flex-col gap-3">
          {implications.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-relaxed">
              <span aria-hidden="true" className="mt-0.5 font-bold text-accent">
                →
              </span>
              <span className="text-pretty">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
