'use client'

import { useStudyState, computeStreak, markTodayStudied, todayISO, chapterKey, type TrackerId } from '@/lib/study-store'
import { subjects, milestones } from '@/lib/roadmap-data'

function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className="h-2 w-full overflow-hidden rounded-full bg-muted"
    >
      <div
        className="h-full rounded-full bg-accent transition-[width] duration-500"
        style={{ width: `${value}%` }}
      />
    </div>
  )
}

export function Dashboard({
  onOpenTracker,
  onOpenChapters,
}: {
  onOpenTracker: (t: TrackerId) => void
  onOpenChapters: () => void
}) {
  const state = useStudyState()

  const totalChapters = subjects.reduce((n, s) => n + s.chapters.length, 0)
  const sum = subjects.reduce(
    (acc, s) =>
      acc + s.chapters.reduce((a, c) => a + (state.chapterProgress[chapterKey(s.id, c.order)] ?? 0), 0),
    0,
  )
  const overall = Math.round(sum / totalChapters)

  const subjectProgress = subjects.map((s) => {
    const p = Math.round(
      s.chapters.reduce((a, c) => a + (state.chapterProgress[chapterKey(s.id, c.order)] ?? 0), 0) /
        s.chapters.length,
    )
    return { id: s.id, name: s.name, value: p, chapters: s.chapters.length }
  })

  const mocks = state.trackers.mock
  const analysedMocks = mocks.filter((m) => m.analysed === 'yes').length
  const lastScores = mocks
    .map((m) => Number(m.score))
    .filter((n) => !Number.isNaN(n) && n > 0)
    .slice(0, 5)
  const bestScore = lastScores.length ? Math.max(...lastScores) : 0

  const revisions = state.trackers.revision
  const revStrong = revisions.filter((r) => r.quality === 'Strong').length

  const streak = computeStreak(state.studyDays)
  const todayDone = state.studyDays.includes(todayISO())

  const doneChapters = subjects.reduce(
    (n, s) =>
      n + s.chapters.filter((c) => (state.chapterProgress[chapterKey(s.id, c.order)] ?? 0) === 100).length,
    0,
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Study Dashboard</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-balance">Mission 2027 — Command Centre</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {doneChapters} of {totalChapters} chapters mastered · everything saved on this device
          </p>
        </div>
        <button
          type="button"
          onClick={markTodayStudied}
          disabled={todayDone}
          className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
            todayDone
              ? 'cursor-default bg-secondary text-muted-foreground'
              : 'bg-accent text-accent-foreground hover:opacity-90'
          }`}
        >
          {todayDone ? 'Today marked as studied' : 'Mark today as studied'}
        </button>
      </div>

      {/* stat cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Overall progress</p>
          <p className="mt-2 font-serif text-4xl font-semibold">{overall}%</p>
          <div className="mt-3">
            <ProgressBar value={overall} label="Overall syllabus progress" />
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Study streak</p>
          <p className="mt-2 font-serif text-4xl font-semibold">
            {streak}
            <span className="ml-1 text-base font-normal text-muted-foreground">{streak === 1 ? 'day' : 'days'}</span>
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            {todayDone ? 'Today counted. Keep the chain alive tomorrow.' : 'Mark today to extend the chain.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenTracker('mock')}
          className="rounded-lg border border-border bg-card p-5 text-left transition-colors hover:border-accent"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Mock progress</p>
          <p className="mt-2 font-serif text-4xl font-semibold">
            {mocks.length}
            <span className="ml-1 text-base font-normal text-muted-foreground">logged</span>
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            {analysedMocks} analysed · best score {bestScore || '—'}
          </p>
        </button>
        <button
          type="button"
          onClick={() => onOpenTracker('revision')}
          className="rounded-lg border border-border bg-card p-5 text-left transition-colors hover:border-accent"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Revision progress</p>
          <p className="mt-2 font-serif text-4xl font-semibold">
            {revisions.length}
            <span className="ml-1 text-base font-normal text-muted-foreground">cycles</span>
          </p>
          <p className="mt-3 text-xs text-muted-foreground">{revStrong} rated strong recall</p>
        </button>
      </div>

      {/* subject progress */}
      <section className="mt-8" aria-labelledby="subject-progress-heading">
        <div className="flex items-center justify-between">
          <h2 id="subject-progress-heading" className="font-serif text-xl font-semibold">
            Subject progress
          </h2>
          <button
            type="button"
            onClick={onOpenChapters}
            className="text-sm font-medium text-accent hover:underline"
          >
            Update chapters →
          </button>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {subjectProgress.map((s) => (
            <div key={s.id} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-semibold">{s.name}</p>
                <p className="text-sm font-semibold text-accent">{s.value}%</p>
              </div>
              <div className="mt-3">
                <ProgressBar value={s.value} label={`${s.name} progress`} />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{s.chapters} chapters</p>
            </div>
          ))}
        </div>
      </section>

      {/* milestones snapshot */}
      <section className="mt-8" aria-labelledby="milestone-heading">
        <h2 id="milestone-heading" className="font-serif text-xl font-semibold">
          Next checkpoints
        </h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {milestones.slice(0, 4).map((m) => (
            <li key={m.when} className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
              <span className="mt-0.5 shrink-0 rounded bg-secondary px-2 py-0.5 text-xs font-bold">{m.when}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{m.check}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
