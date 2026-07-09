import { Tag } from './shared'

const navItems = [
  { href: '#exam', label: 'Exam Pattern' },
  { href: '#syllabus', label: 'Syllabus & Grades' },
  { href: '#timeline', label: '13-Month Plan' },
  { href: '#daily', label: 'Daily System' },
  { href: '#revision', label: 'Revision' },
  { href: '#mocks', label: 'Mocks' },
  { href: '#books', label: 'Books' },
  { href: '#milestones', label: 'Milestones' },
  { href: '#examday', label: 'Exam Day' },
  { href: '#rules', label: 'Rules' },
]

export function Hero() {
  return (
    <header className="border-b border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
          Mission 2027 · SSC CGL Tier-1 · Version 2.0 — Complete Edition
        </p>
        <h1 className="mt-4 font-serif text-4xl font-semibold text-balance md:text-6xl">
          The Perfect Roadmap
        </h1>
        <p className="mt-5 max-w-2xl leading-relaxed text-primary-foreground/80 text-pretty">
          One self-contained document — the official exam pattern, all 42
          chapters graded with PYQ targets and mastery bars, the 13-month
          phase plan with exit criteria, the daily operating system, the
          1/7/30/90 revision engine, the full mock strategy, the exact book
          list, milestone checkpoints, and the exam-day protocol. Nothing else
          is needed.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Tag tone="official">Official pattern verified</Tag>
          <span className="inline-flex items-center rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground/90">
            PYQ-graded 2020–26
          </span>
          <span className="inline-flex items-center rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground/90">
            Learning-science sequenced
          </span>
        </div>
      </div>
      <nav
        aria-label="Roadmap sections"
        className="no-print border-t border-primary-foreground/15 bg-primary"
      >
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-3 md:px-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded px-3 py-1.5 text-sm text-primary-foreground/75 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
