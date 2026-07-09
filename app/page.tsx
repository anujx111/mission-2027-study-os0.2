import Link from 'next/link'
import { SiteHeader } from '@/components/marketing/site-header'
import { SiteFooter } from '@/components/marketing/site-footer'
import { PLANS, FREE_FEATURES } from '@/lib/saas-config'

const features = [
  {
    title: '42-chapter graded roadmap',
    body: 'Every SSC CGL Tier-1 chapter graded S to C by PYQ weight, with prerequisites, mastery bars and common mistakes.',
  },
  {
    title: 'Interactive progress tracking',
    body: 'Checkboxes, 0-100% chapter progress, bookmarks and personal notes — your preparation state always in front of you.',
  },
  {
    title: 'Six editable trackers',
    body: 'Daily, weekly, monthly, mock, PYQ and revision trackers with add-a-row simplicity and automatic saving.',
  },
  {
    title: 'Formula sheets built in',
    body: 'Chapter-wise formulas with worked examples and mistake warnings, one tap away from any chapter.',
  },
  {
    title: '1/7/30/90 revision engine',
    body: 'A spaced-retrieval system that tells you exactly what to revise today so nothing you learn is ever lost.',
  },
  {
    title: 'Printable A4 sheets',
    body: 'The full roadmap and book list as clean A4 sheets — print them, stick them on the wall, tick them off.',
  },
]

const steps = [
  { n: '01', title: 'Open the roadmap', body: 'Start with the 13-month phase plan and the graded syllabus. Know exactly what to study and in what order.' },
  { n: '02', title: 'Track every session', body: 'Mark chapters, log mocks, fill trackers. Your streak and progress update live on the dashboard.' },
  { n: '03', title: 'Revise on schedule', body: 'Follow the 1/7/30/90 revision engine and watch retention — not just coverage — go up.' },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-primary text-primary-foreground">
          <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
              SSC CGL Tier-1 · 2027
            </p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight text-balance md:text-6xl">
              The last roadmap you will ever need for SSC CGL.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/80 md:text-lg">
              Mission 2027 Study OS turns a 5,000-line preparation bible into a
              living system: graded chapters, editable trackers, formula sheets,
              a spaced revision engine and printable A4 sheets — everything in
              one calm, focused workspace.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/app"
                className="rounded-md bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Start preparing — free
              </Link>
              <Link
                href="/pricing"
                className="rounded-md border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                See pricing
              </Link>
            </div>
            <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-6">
              {[
                ['42', 'graded chapters'],
                ['13', 'month phase plan'],
                ['6', 'editable trackers'],
              ].map(([num, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-serif text-3xl font-bold text-accent md:text-4xl">{num}</dd>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-primary-foreground/70">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Everything included
          </p>
          <h2 className="mt-2 max-w-xl font-serif text-3xl font-semibold text-balance md:text-4xl">
            A complete operating system for your preparation
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-serif text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">How it works</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-balance md:text-4xl">
              Three habits. One selection.
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {steps.map((s) => (
                <div key={s.n} className="flex gap-4">
                  <span className="font-serif text-3xl font-bold text-accent">{s.n}</span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing teaser */}
        <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Pricing</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-balance md:text-4xl">
                Free to study. Premium to go faster.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                The entire roadmap and every chapter is free forever. Premium adds
                cloud sync, unlimited trackers, analytics and the planner.
              </p>
            </div>
            <Link
              href="/pricing"
              className="shrink-0 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Compare plans
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {PLANS.map((p) => (
              <div
                key={p.id}
                className={`rounded-lg border p-6 ${
                  p.highlighted ? 'border-accent bg-card shadow-sm' : 'border-border bg-card'
                }`}
              >
                <p className="text-sm font-semibold">{p.name}</p>
                <p className="mt-2 font-serif text-3xl font-bold">
                  {'₹'}
                  {p.price}
                  <span className="text-sm font-normal text-muted-foreground">{p.period}</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{p.tagline}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Free plan includes: {FREE_FEATURES.join(' · ')}
          </p>
        </section>

        {/* Final CTA */}
        <section className="border-t border-border bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-balance md:text-4xl">
                Your seniors are already studying.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-primary-foreground/75">
                Open the app, mark today as studied, and let the streak begin.
              </p>
            </div>
            <Link
              href="/app"
              className="shrink-0 rounded-md bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90"
            >
              Open Mission 2027
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
