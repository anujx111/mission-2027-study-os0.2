import type { Grade } from '@/lib/roadmap-data'

const gradeStyles: Record<Grade, string> = {
  S: 'bg-grade-s text-accent-foreground',
  'A+': 'bg-grade-aplus text-primary-foreground',
  A: 'bg-grade-a text-primary-foreground',
  B: 'bg-grade-b text-primary-foreground',
  C: 'bg-grade-c text-primary-foreground',
}

export function GradeBadge({ grade }: { grade: Grade }) {
  return (
    <span
      className={`inline-flex h-6 min-w-6 items-center justify-center rounded px-1.5 text-xs font-bold ${gradeStyles[grade]}`}
      aria-label={`Priority grade ${grade}`}
    >
      {grade}
    </span>
  )
}

export function SectionHeading({
  kicker,
  title,
  description,
  id,
  inverted = false,
}: {
  kicker: string
  title: string
  description?: string
  id?: string
  inverted?: boolean
}) {
  return (
    <div id={id} className="scroll-mt-24">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
        {kicker}
      </p>
      <h2 className="mt-2 font-serif text-3xl font-semibold text-balance md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3 max-w-2xl leading-relaxed text-pretty ${inverted ? 'text-primary-foreground/75' : 'text-muted-foreground'}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}

export function Tag({
  children,
  tone = 'default',
}: {
  children: React.ReactNode
  tone?: 'default' | 'official' | 'strategy'
}) {
  const tones = {
    default: 'border-border bg-muted text-muted-foreground',
    official: 'border-accent/40 bg-accent/10 text-accent',
    strategy: 'border-primary/30 bg-primary/5 text-primary',
  }
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  )
}
