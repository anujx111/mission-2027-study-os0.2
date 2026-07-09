'use client'

import { subjects } from '@/lib/roadmap-data'
import {
  useStudyState,
  toggleBookmark,
  addStickyNote,
  updateStickyNote,
  deleteStickyNote,
  chapterKey,
} from '@/lib/study-store'

function findChapter(key: string) {
  const [subjectId, orderStr] = key.split(':')
  const subject = subjects.find((s) => s.id === subjectId)
  const chapter = subject?.chapters.find((c) => c.order === Number(orderStr))
  return subject && chapter ? { subject, chapter } : null
}

export function SavedView({ onOpenChapters }: { onOpenChapters: () => void }) {
  const state = useStudyState()

  const bookmarked = state.bookmarks
    .map((key) => ({ key, entry: findChapter(key) }))
    .filter((b) => b.entry !== null)

  const chapterNotes = Object.entries(state.chapterNotes)
    .map(([key, text]) => ({ key, text, entry: findChapter(key) }))
    .filter((n) => n.entry !== null)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Saved</p>
      <h1 className="mt-1 font-serif text-3xl font-semibold text-balance">Bookmarks & notes</h1>

      {/* bookmarks */}
      <section className="mt-6" aria-labelledby="bm-heading">
        <h2 id="bm-heading" className="font-serif text-xl font-semibold">
          Bookmarked chapters
        </h2>
        {bookmarked.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            No bookmarks yet — use the bookmark button on any chapter in the{' '}
            <button type="button" onClick={onOpenChapters} className="font-medium text-accent hover:underline">
              Chapters view
            </button>
            .
          </p>
        ) : (
          <ul className="mt-3 flex flex-col gap-2">
            {bookmarked.map(({ key, entry }) => (
              <li
                key={key}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">
                    {entry!.chapter.order}. {entry!.chapter.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {entry!.subject.name} · Grade {entry!.chapter.grade} ·{' '}
                    {state.chapterProgress[chapterKey(entry!.subject.id, entry!.chapter.order)] ?? 0}% done
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleBookmark(key)}
                  className="shrink-0 text-xs font-medium text-muted-foreground transition-colors hover:text-destructive"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* chapter notes */}
      <section className="mt-8" aria-labelledby="cn-heading">
        <h2 id="cn-heading" className="font-serif text-xl font-semibold">
          Chapter notes
        </h2>
        {chapterNotes.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            No chapter notes yet — open a chapter&apos;s Note field to jot weak areas or shortcuts.
          </p>
        ) : (
          <ul className="mt-3 flex flex-col gap-2">
            {chapterNotes.map(({ key, text, entry }) => (
              <li key={key} className="rounded-lg border border-border bg-card px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  {entry!.subject.name} · {entry!.chapter.name}
                </p>
                <p className="mt-1 text-sm leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* sticky notes */}
      <section className="mt-8" aria-labelledby="sn-heading">
        <div className="flex items-center justify-between">
          <h2 id="sn-heading" className="font-serif text-xl font-semibold">
            Sticky notes
          </h2>
          <button
            type="button"
            onClick={() => addStickyNote()}
            className="rounded-md bg-accent px-3 py-1.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            + New note
          </button>
        </div>
        {state.stickyNotes.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            Quick scratchpad for anything — formulas to re-check, CA follow-ups, reminders.
          </p>
        ) : (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {state.stickyNotes.map((n) => (
              <div key={n.id} className="flex flex-col rounded-lg border border-accent/40 bg-accent/5 p-3">
                <textarea
                  value={n.text}
                  onChange={(e) => updateStickyNote(n.id, e.target.value)}
                  placeholder="Write a note…"
                  rows={4}
                  className="w-full flex-1 resize-y bg-transparent text-sm leading-relaxed outline-none placeholder:text-muted-foreground"
                  aria-label="Sticky note"
                />
                <div className="mt-2 flex items-center justify-between">
                  <p className="text-[10px] text-muted-foreground">
                    {new Date(n.updated).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </p>
                  <button
                    type="button"
                    onClick={() => deleteStickyNote(n.id)}
                    className="text-xs font-medium text-muted-foreground transition-colors hover:text-destructive"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
