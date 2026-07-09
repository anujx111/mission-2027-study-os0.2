'use client'

import { useEffect, useState, useCallback, type ReactNode } from 'react'
import { useStudyState, setTheme, setHighContrast } from '@/lib/study-store'
import { Dashboard } from '@/components/os/dashboard'
import { ChaptersView } from '@/components/os/chapters-view'
import { TrackersView } from '@/components/os/trackers-view'
import { SavedView } from '@/components/os/saved-view'
import Link from 'next/link'
import { SearchPalette, type SearchTarget } from '@/components/os/search-palette'
import { FormulaDialog } from '@/components/os/formula-dialog'
import { AccountMenu } from '@/components/saas/account-menu'
import { CloudSync } from '@/components/saas/cloud-sync'
import { AnnouncementsBanner } from '@/components/saas/announcements-banner'
import type { TrackerId } from '@/lib/study-store'

export type ViewId = 'dashboard' | 'roadmap' | 'chapters' | 'trackers' | 'saved'

const views: { id: ViewId; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'chapters', label: 'Chapters' },
  { id: 'trackers', label: 'Trackers' },
  { id: 'saved', label: 'Saved' },
]

export function StudyOS({ roadmap }: { roadmap: ReactNode }) {
  const state = useStudyState()
  const [view, setView] = useState<ViewId>('dashboard')
  const [searchOpen, setSearchOpen] = useState(false)
  const [formulaKey, setFormulaKey] = useState<string | null>(null)
  const [trackerTab, setTrackerTab] = useState<TrackerId>('daily')
  const [scrollTarget, setScrollTarget] = useState<string | null>(null)

  /* apply theme classes */
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', state.theme === 'dark')
    root.classList.toggle('high-contrast', state.highContrast)
  }, [state.theme, state.highContrast])

  /* keyboard navigation */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement
      const typing =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((o) => !o)
        return
      }
      if (typing || searchOpen || formulaKey) return
      if (e.key === '/') {
        e.preventDefault()
        setSearchOpen(true)
        return
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = views.findIndex((v) => v.id === view)
        const next =
          e.key === 'ArrowRight'
            ? views[(idx + 1) % views.length]
            : views[(idx - 1 + views.length) % views.length]
        setView(next.id)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [view, searchOpen, formulaKey])

  /* deferred scroll after view switches */
  useEffect(() => {
    if (!scrollTarget) return
    const t = window.setTimeout(() => {
      document.getElementById(scrollTarget)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setScrollTarget(null)
    }, 80)
    return () => window.clearTimeout(t)
  }, [scrollTarget, view])

  const navigate = useCallback((t: SearchTarget) => {
    setSearchOpen(false)
    if (t.kind === 'chapter') {
      setView('chapters')
      setScrollTarget(`chapter-${t.key.replace(':', '-')}`)
    } else if (t.kind === 'formula') {
      setFormulaKey(t.key)
    } else if (t.kind === 'section') {
      setView('roadmap')
      setScrollTarget(t.key)
    } else if (t.kind === 'tracker') {
      setView('trackers')
      setTrackerTab(t.key as TrackerId)
    }
  }, [])

  return (
    <div>
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <header className="no-print sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-2">
          <Link href="/" className="mr-auto shrink-0 font-serif text-sm font-semibold sm:mr-2">
            Mission 2027
          </Link>
          <nav aria-label="Main views" className="hidden min-w-0 flex-1 items-center gap-1 overflow-x-auto sm:flex">
            {views.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setView(v.id)}
                aria-current={view === v.id ? 'page' : undefined}
                className={`shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  view === v.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                {v.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex shrink-0 items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Open search (Ctrl+K)"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden rounded border border-border bg-muted px-1 text-[10px] md:inline">Ctrl K</kbd>
          </button>
          <button
            type="button"
            onClick={() => setTheme(state.theme === 'dark' ? 'light' : 'dark')}
            className="shrink-0 rounded-md border border-border bg-card p-2 text-muted-foreground transition-colors hover:text-foreground"
            aria-label={state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={state.theme === 'dark'}
          >
            {state.theme === 'dark' ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={() => setHighContrast(!state.highContrast)}
            className={`shrink-0 rounded-md border p-2 transition-colors ${
              state.highContrast
                ? 'border-foreground bg-foreground text-background'
                : 'border-border bg-card text-muted-foreground hover:text-foreground'
            }`}
            aria-label="Toggle high contrast"
            aria-pressed={state.highContrast}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 3v18" />
              <path d="M12 3a9 9 0 0 1 0 18" fill="currentColor" stroke="none" />
            </svg>
          </button>
          <AccountMenu />
        </div>
      </header>
      <AnnouncementsBanner />
      <CloudSync />

      {/* mobile bottom tab bar */}
      <nav
        aria-label="Main views (mobile)"
        className="no-print fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85 sm:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setView(v.id)}
            aria-current={view === v.id ? 'page' : undefined}
            className={`flex-1 py-3 text-xs font-semibold transition-colors ${
              view === v.id ? 'text-accent' : 'text-muted-foreground'
            }`}
          >
            {v.label}
          </button>
        ))}
      </nav>

      <main id="main-content" key={view} className="view-enter pb-16 sm:pb-0">
        {view === 'dashboard' && <Dashboard onOpenTracker={(t) => { setTrackerTab(t); setView('trackers') }} onOpenChapters={() => setView('chapters')} />}
        {view === 'roadmap' && <div>{roadmap}</div>}
        {view === 'chapters' && <ChaptersView onOpenFormula={setFormulaKey} />}
        {view === 'trackers' && <TrackersView active={trackerTab} onChangeTab={setTrackerTab} />}
        {view === 'saved' && <SavedView onOpenChapters={() => setView('chapters')} />}
      </main>

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigate} />
      <FormulaDialog formulaKey={formulaKey} onClose={() => setFormulaKey(null)} />

      <p className="sr-only" aria-live="polite">
        {`Current view: ${views.find((v) => v.id === view)?.label}`}
      </p>
    </div>
  )
}
