import Link from 'next/link'
import { SectionHeading } from './shared'

export function PrintLinks() {
  return (
    <section aria-labelledby="printables" className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <SectionHeading
          id="printables"
          kicker="Printable · A4 sheets"
          title="Print Your Sheets"
          description="The roadmap and the book list are separate, print-ready A4 documents. Open a sheet, hit Print / Save as PDF, and pin it above your study desk."
          inverted
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Link
            href="/print/roadmap"
            className="group rounded-lg border border-primary-foreground/25 bg-primary-foreground/5 p-6 transition-colors hover:bg-primary-foreground/10"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-primary-foreground/60">
              4 × A4 sheets
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold">
              Roadmap Sheets
            </p>
            <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75 text-pretty">
              Exam pattern, the 5 phases, all 42 chapters with grades and
              mastery bars, daily system, mocks, milestones, rules, and the
              exam-day protocol — condensed for the wall.
            </p>
            <p className="mt-4 text-sm font-bold text-accent">
              Open printable sheets →
            </p>
          </Link>
          <Link
            href="/print/books"
            className="group rounded-lg border border-primary-foreground/25 bg-primary-foreground/5 p-6 transition-colors hover:bg-primary-foreground/10"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-primary-foreground/60">
              1 × A4 sheet
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold">
              Book List Sheet
            </p>
            <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75 text-pretty">
              The only 6 resources you need, subject-to-book mapping, how to
              use each one, and the do-not-buy list — one page to carry to the
              bookshop.
            </p>
            <p className="mt-4 text-sm font-bold text-accent">
              Open printable sheet →
            </p>
          </Link>
        </div>
      </div>
    </section>
  )
}
