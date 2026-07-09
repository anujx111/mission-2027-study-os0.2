'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { subjects } from '@/lib/roadmap-data'
import { formulaSheets } from '@/lib/formulas'
import { trackerDefs } from '@/lib/tracker-config'

export interface SearchTarget {
  kind: 'chapter' | 'formula' | 'section' | 'tracker'
  key: string
}

interface Item {
  target: SearchTarget
  title: string
  subtitle: string
  haystack: string
}

const sections: { id: string; title: string }[] = [
  { id: 'pattern', title: 'Exam Pattern' },
  { id: 'syllabus', title: 'Syllabus & Chapter Plan' },
  { id: 'timeline', title: 'Phase Timeline' },
  { id: 'daily', title: 'Daily Operating System' },
  { id: 'revision', title: 'Revision Engine (1/7/30/90)' },
  { id: 'mocks', title: 'Mock Strategy' },
  { id: 'milestones', title: 'Milestone Checkpoints' },
  { id: 'examday', title: 'Exam-Day Protocol' },
  { id: 'rules', title: 'Non-Negotiable Rules' },
  { id: 'printables', title: 'Printable A4 Sheets' },
]

function buildIndex(): Item[] {
  const items: Item[] = []
  for (const s of subjects) {
    for (const c of s.chapters) {
      items.push({
        target: { kind: 'chapter', key: `${s.id}:${c.order}` },
        title: c.name,
        subtitle: `${s.name} · Grade ${c.grade} · ${c.difficulty}`,
        haystack: `${c.name} ${s.name} ${c.grade} ${c.difficulty} ${c.prerequisites}`.toLowerCase(),
      })
    }
  }
  for (const f of formulaSheets) {
    items.push({
      target: { kind: 'formula', key: f.key },
      title: `${f.chapter} — formulas`,
      subtitle: 'Formula sheet · examples · common mistakes · PYQ',
      haystack: `${f.chapter} formula ${f.formulas.join(' ')}`.toLowerCase(),
    })
  }
  for (const sec of sections) {
    items.push({
      target: { kind: 'section', key: sec.id },
      title: sec.title,
      subtitle: 'Roadmap section',
      haystack: `${sec.title} roadmap topic`.toLowerCase(),
    })
  }
  for (const t of trackerDefs) {
    items.push({
      target: { kind: 'tracker', key: t.id },
      title: t.name,
      subtitle: t.description,
      haystack: `${t.name} tracker ${t.description}`.toLowerCase(),
    })
  }
  return items
}

export function SearchPalette({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean
  onClose: () => void
  onNavigate: (t: SearchTarget) => void
}) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const index = useMemo(buildIndex, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return index.slice(0, 10)
    const terms = q.split(/\s+/)
    return index.filter((i) => terms.every((t) => i.haystack.includes(t))).slice(0, 12)
  }, [query, index])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelected(0)
      const t = window.setTimeout(() => inputRef.current?.focus(), 30)
      return () => window.clearTimeout(t)
    }
  }, [open])

  useEffect(() => setSelected(0), [query])

  /* keep the active option visible while arrowing through results */
  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: 'nearest' })
  }, [selected])

  if (!open) return null

  return (
    <div
      className="overlay-enter no-print fixed inset-0 z-50 flex items-start justify-center bg-foreground/40 p-4 pt-[12vh]"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Global search"
        className="w-full max-w-xl overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onClose()
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            setSelected((s) => Math.min(s + 1, results.length - 1))
          }
          if (e.key === 'ArrowUp') {
            e.preventDefault()
            setSelected((s) => Math.max(s - 1, 0))
          }
          if (e.key === 'Enter' && results[selected]) {
            onNavigate(results[selected].target)
          }
        }}
      >
        <div className="flex items-center gap-2 border-b border-border px-4">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters, formulas, topics, trackers…"
            className="w-full bg-transparent py-3 text-base outline-none placeholder:text-muted-foreground sm:text-sm"
            aria-label="Search chapters, formulas, topics and trackers"
          />
          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">Esc</kbd>
        </div>
        <ul ref={listRef} className="max-h-80 overflow-y-auto py-1" role="listbox" aria-label="Search results">
          {results.length === 0 ? (
            <li className="px-4 py-6 text-center text-sm text-muted-foreground">No results for &ldquo;{query}&rdquo;</li>
          ) : (
            results.map((r, i) => (
              <li key={`${r.target.kind}-${r.target.key}`} role="option" aria-selected={i === selected}>
                <button
                  type="button"
                  onClick={() => onNavigate(r.target)}
                  onMouseEnter={() => setSelected(i)}
                  className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                    i === selected ? 'bg-secondary' : ''
                  }`}
                >
                  <span
                    className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                      r.target.kind === 'formula'
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {r.target.kind}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium">{r.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">{r.subtitle}</span>
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  )
}
