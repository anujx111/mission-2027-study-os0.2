'use client'

import { useState } from 'react'
import { subjects, type Chapter, type SubjectPlan } from '@/lib/roadmap-data'
import {
  useStudyState,
  setChapterProgress,
  toggleBookmark,
  setChapterNote,
  chapterKey,
} from '@/lib/study-store'
import { getFormulaSheet } from '@/lib/formulas'

const steps = [0, 25, 50, 75, 100]

function gradeClass(grade: Chapter['grade']): string {
  switch (grade) {
    case 'S':
      return 'bg-grade-s text-accent-foreground'
    case 'A+':
      return 'bg-grade-aplus text-background'
    case 'A':
      return 'bg-grade-a text-background'
    case 'B':
      return 'bg-grade-b text-background'
    default:
      return 'bg-grade-c text-background'
  }
}

function ChapterCard({
  subject,
  chapter,
  onOpenFormula,
}: {
  subject: SubjectPlan
  chapter: Chapter
  onOpenFormula: (key: string) => void
}) {
  const state = useStudyState()
  const key = chapterKey(subject.id, chapter.order)
  const progress = state.chapterProgress[key] ?? 0
  const bookmarked = state.bookmarks.includes(key)
  const note = state.chapterNotes[key] ?? ''
  const [noteOpen, setNoteOpen] = useState(Boolean(note))
  const hasFormulas = Boolean(getFormulaSheet(key))
  const done = progress === 100

  return (
    <div
      id={`chapter-${subject.id}-${chapter.order}`}
      className={`scroll-mt-24 rounded-lg border bg-card p-4 transition-colors ${
        done ? 'border-accent/50' : 'border-border'
      }`}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={done}
          onChange={(e) => setChapterProgress(key, e.target.checked ? 100 : 0)}
          aria-label={`Mark ${chapter.name} as complete`}
          className="mt-1 size-4 shrink-0 accent-[var(--accent)]"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${gradeClass(chapter.grade)}`}>
              {chapter.grade}
            </span>
            <h3 className={`text-sm font-semibold ${done ? 'text-muted-foreground line-through' : ''}`}>
              {chapter.order}. {chapter.name}
            </h3>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {chapter.difficulty} · {chapter.trendQ} Q trend · {chapter.days} days · PYQ target {chapter.pyqTarget}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Mastery bar:</span> {chapter.masteryBar}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {hasFormulas ? (
            <button
              type="button"
              onClick={() => onOpenFormula(key)}
              className="rounded-md border border-accent/40 bg-accent/10 px-2 py-1 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
              aria-label={`Open formula sheet for ${chapter.name}`}
            >
              Formulas
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => toggleBookmark(key)}
            aria-label={bookmarked ? `Remove bookmark from ${chapter.name}` : `Bookmark ${chapter.name}`}
            aria-pressed={bookmarked}
            className={`rounded-md border p-1.5 transition-colors ${
              bookmarked
                ? 'border-accent bg-accent text-accent-foreground'
                : 'border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill={bookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
            </svg>
          </button>
        </div>
      </div>

      {/* progress steps */}
      <div className="mt-3 flex items-center gap-2 pl-7">
        <div className="flex overflow-hidden rounded-md border border-border" role="group" aria-label={`Progress for ${chapter.name}`}>
          {steps.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setChapterProgress(key, s)}
              aria-pressed={progress === s}
              className={`px-2.5 py-1 text-xs font-semibold transition-colors ${
                progress === s
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-muted-foreground hover:bg-secondary'
              }`}
            >
              {s}%
            </button>
          ))}
        </div>
        <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden="true">
          <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>
        <button
          type="button"
          onClick={() => setNoteOpen((o) => !o)}
          className="shrink-0 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          aria-expanded={noteOpen}
        >
          {note ? 'Note ●' : 'Note'}
        </button>
      </div>

      {noteOpen ? (
        <div className="mt-2 pl-7">
          <textarea
            value={note}
            onChange={(e) => setChapterNote(key, e.target.value)}
            placeholder="Personal note for this chapter — weak areas, shortcuts, page refs…"
            rows={2}
            className="w-full resize-y rounded-md border border-border bg-background px-3 py-2 text-base leading-relaxed outline-none placeholder:text-muted-foreground focus:border-accent sm:text-xs"
            aria-label={`Personal note for ${chapter.name}`}
          />
        </div>
      ) : null}
    </div>
  )
}

export function ChaptersView({ onOpenFormula }: { onOpenFormula: (key: string) => void }) {
  const state = useStudyState()
  const [filter, setFilter] = useState<string>('all')

  const visible = filter === 'all' ? subjects : subjects.filter((s) => s.id === filter)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Interactive Syllabus</p>
      <h1 className="mt-1 font-serif text-3xl font-semibold text-balance">All 42 chapters — tick as you master</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        A chapter is only &ldquo;done&rdquo; at 70%+ on its PYQ set. Use 25/50/75 for in-progress states, bookmark
        weak chapters, and open the formula sheet where available.
      </p>

      <div className="no-print mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by subject">
        {[{ id: 'all', name: 'All subjects' }, ...subjects.map((s) => ({ id: s.id, name: s.name }))].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              filter === f.id
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-muted-foreground hover:text-foreground'
            }`}
          >
            {f.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => window.print()}
          className="ml-auto rounded-md border border-border bg-card px-3 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
        >
          Export view as PDF
        </button>
      </div>

      {visible.map((s) => {
        const subjectDone = s.chapters.filter(
          (c) => (state.chapterProgress[chapterKey(s.id, c.order)] ?? 0) === 100,
        ).length
        return (
          <section key={s.id} className="mt-8" aria-labelledby={`subj-${s.id}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id={`subj-${s.id}`} className="font-serif text-xl font-semibold">
                {s.name}
              </h2>
              <p className="text-xs font-semibold text-muted-foreground">
                {subjectDone}/{s.chapters.length} complete
              </p>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{s.logic}</p>
            <div className="mt-3 flex flex-col gap-3">
              {s.chapters.map((c) => (
                <ChapterCard key={c.order} subject={s} chapter={c} onOpenFormula={onOpenFormula} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
