import { subjects } from '@/lib/roadmap-data'
import { GradeBadge, SectionHeading } from './shared'

const gradeLegend = [
  { grade: 'S', meaning: 'Must-master, rank-decider' },
  { grade: 'A+', meaning: 'Heavy weight, high priority' },
  { grade: 'A', meaning: 'Solid coverage' },
  { grade: 'B', meaning: 'Basics, limited effort' },
  { grade: 'C', meaning: 'Minimal — do not over-invest' },
] as const

export function Syllabus() {
  return (
    <section aria-labelledby="syllabus" className="border-t border-border bg-muted/50">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <SectionHeading
          id="syllabus"
          kicker="Strategy · Editorial grading from 2020–26 PYQs"
          title="Full Syllabus — 42 Chapters in Learning Order"
          description="Every chapter in the exact dependency-optimised sequence, with priority grade, difficulty, trend questions per exam, study days, PYQ target, prerequisites, and the mastery bar that decides when you move on."
        />
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
          {gradeLegend.map((item) => (
            <span key={item.grade} className="flex items-center gap-2 text-sm text-muted-foreground">
              <GradeBadge grade={item.grade} /> {item.meaning}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-12">
          {subjects.map((subject) => (
            <div key={subject.id} id={subject.id} className="scroll-mt-24">
              <div className="flex flex-col gap-1">
                <h3 className="font-serif text-2xl font-semibold">
                  <span className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded bg-primary font-sans text-sm font-bold text-primary-foreground">
                    {subject.code}
                  </span>
                  {subject.name}{' '}
                  <span className="text-base font-normal text-muted-foreground">
                    · {subject.chapterCount}
                  </span>
                </h3>
                <p className="text-sm text-muted-foreground">{subject.logic}</p>
                <p className="text-sm font-medium text-accent">
                  Books: {subject.primaryBooks}
                </p>
              </div>

              <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-card">
                <table className="w-full min-w-[860px] text-left text-sm">
                  <caption className="sr-only">
                    {subject.name} chapters in learning order
                  </caption>
                  <thead>
                    <tr className="border-b border-border bg-muted/70 text-xs uppercase tracking-wide text-muted-foreground">
                      <th scope="col" className="px-3 py-3 font-semibold">#</th>
                      <th scope="col" className="px-3 py-3 font-semibold">Chapter</th>
                      <th scope="col" className="px-3 py-3 font-semibold">Grade</th>
                      <th scope="col" className="px-3 py-3 font-semibold">Difficulty</th>
                      <th scope="col" className="px-3 py-3 font-semibold">Trend Q</th>
                      <th scope="col" className="px-3 py-3 font-semibold">Days</th>
                      <th scope="col" className="px-3 py-3 font-semibold">PYQs</th>
                      <th scope="col" className="px-3 py-3 font-semibold">Prerequisites</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subject.chapters.map((ch) => (
                      <tr key={ch.name} className="border-b border-border last:border-0 align-top">
                        <td className="px-3 py-3 font-semibold text-muted-foreground">
                          {ch.order}
                        </td>
                        <td className="px-3 py-3">
                          <p className="font-semibold">{ch.name}</p>
                          <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted-foreground">
                            <span className="font-semibold text-foreground">Mastery:</span>{' '}
                            {ch.masteryBar}
                          </p>
                          <p className="mt-0.5 max-w-xs text-xs leading-relaxed text-muted-foreground">
                            <span className="font-semibold text-foreground">Watch out:</span>{' '}
                            {ch.commonMistake}
                          </p>
                        </td>
                        <td className="px-3 py-3">
                          <GradeBadge grade={ch.grade} />
                        </td>
                        <td className="px-3 py-3 text-muted-foreground">{ch.difficulty}</td>
                        <td className="px-3 py-3 text-muted-foreground">{ch.trendQ}</td>
                        <td className="px-3 py-3 text-muted-foreground">{ch.days}</td>
                        <td className="px-3 py-3 text-muted-foreground">{ch.pyqTarget}</td>
                        <td className="px-3 py-3 text-xs leading-relaxed text-muted-foreground">
                          {ch.prerequisites}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
