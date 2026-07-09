'use client'

import { useSyncExternalStore } from 'react'

export type TrackerId = 'daily' | 'weekly' | 'monthly' | 'mock' | 'pyq' | 'revision'

export interface TrackerRow {
  id: string
  [key: string]: string
}

export interface StickyNote {
  id: string
  text: string
  updated: string
}

export interface StudyState {
  theme: 'light' | 'dark'
  highContrast: boolean
  /** key = `${subjectId}:${order}` -> 0 | 25 | 50 | 75 | 100 */
  chapterProgress: Record<string, number>
  /** chapter keys */
  bookmarks: string[]
  /** chapter key -> personal note */
  chapterNotes: Record<string, string>
  stickyNotes: StickyNote[]
  /** ISO dates (yyyy-mm-dd) on which the user marked study done */
  studyDays: string[]
  trackers: Record<TrackerId, TrackerRow[]>
}

const STORAGE_KEY = 'ssc-study-os-v1'

const defaultState: StudyState = {
  theme: 'light',
  highContrast: false,
  chapterProgress: {},
  bookmarks: [],
  chapterNotes: {},
  stickyNotes: [],
  studyDays: [],
  trackers: { daily: [], weekly: [], monthly: [], mock: [], pyq: [], revision: [] },
}

let state: StudyState = defaultState
let hydrated = false
const listeners = new Set<() => void>()

function hydrate() {
  if (hydrated || typeof window === 'undefined') return
  hydrated = true
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudyState>
      state = {
        ...defaultState,
        ...parsed,
        trackers: { ...defaultState.trackers, ...(parsed.trackers ?? {}) },
      }
    }
  } catch {
    state = defaultState
  }
}

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // storage full or unavailable — keep in-memory state
  }
}

function setState(updater: (prev: StudyState) => StudyState) {
  state = updater(state)
  persist()
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  hydrate()
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot(): StudyState {
  hydrate()
  return state
}

function getServerSnapshot(): StudyState {
  return defaultState
}

export function useStudyState(): StudyState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

/* ---------- actions ---------- */

export function setTheme(theme: 'light' | 'dark') {
  setState((s) => ({ ...s, theme }))
}

export function setHighContrast(on: boolean) {
  setState((s) => ({ ...s, highContrast: on }))
}

export function setChapterProgress(key: string, value: number) {
  setState((s) => ({ ...s, chapterProgress: { ...s.chapterProgress, [key]: value } }))
}

export function toggleBookmark(key: string) {
  setState((s) => ({
    ...s,
    bookmarks: s.bookmarks.includes(key)
      ? s.bookmarks.filter((b) => b !== key)
      : [...s.bookmarks, key],
  }))
}

export function setChapterNote(key: string, text: string) {
  setState((s) => {
    const next = { ...s.chapterNotes }
    if (text.trim()) next[key] = text
    else delete next[key]
    return { ...s, chapterNotes: next }
  })
}

export function addStickyNote() {
  const note: StickyNote = {
    id: `n${Date.now()}`,
    text: '',
    updated: new Date().toISOString(),
  }
  setState((s) => ({ ...s, stickyNotes: [note, ...s.stickyNotes] }))
  return note.id
}

export function updateStickyNote(id: string, text: string) {
  setState((s) => ({
    ...s,
    stickyNotes: s.stickyNotes.map((n) =>
      n.id === id ? { ...n, text, updated: new Date().toISOString() } : n,
    ),
  }))
}

export function deleteStickyNote(id: string) {
  setState((s) => ({ ...s, stickyNotes: s.stickyNotes.filter((n) => n.id !== id) }))
}

export function todayISO(): string {
  const d = new Date()
  const m = `${d.getMonth() + 1}`.padStart(2, '0')
  const day = `${d.getDate()}`.padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export function markTodayStudied() {
  const today = todayISO()
  setState((s) =>
    s.studyDays.includes(today) ? s : { ...s, studyDays: [...s.studyDays, today] },
  )
}

export function computeStreak(studyDays: string[]): number {
  const set = new Set(studyDays)
  let streak = 0
  const cursor = new Date()
  // streak may end today or yesterday
  if (!set.has(todayISO())) cursor.setDate(cursor.getDate() - 1)
  for (;;) {
    const m = `${cursor.getMonth() + 1}`.padStart(2, '0')
    const day = `${cursor.getDate()}`.padStart(2, '0')
    const iso = `${cursor.getFullYear()}-${m}-${day}`
    if (!set.has(iso)) break
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

/* ---------- tracker actions ---------- */

export function addTrackerRow(tracker: TrackerId, row: Omit<TrackerRow, 'id'>) {
  const withId: TrackerRow = { ...row, id: `r${Date.now()}${Math.floor(Math.random() * 1000)}` }
  setState((s) => ({
    ...s,
    trackers: { ...s.trackers, [tracker]: [withId, ...s.trackers[tracker]] },
  }))
}

export function updateTrackerCell(tracker: TrackerId, rowId: string, key: string, value: string) {
  setState((s) => ({
    ...s,
    trackers: {
      ...s.trackers,
      [tracker]: s.trackers[tracker].map((r) => (r.id === rowId ? { ...r, [key]: value } : r)),
    },
  }))
}

export function deleteTrackerRow(tracker: TrackerId, rowId: string) {
  setState((s) => ({
    ...s,
    trackers: { ...s.trackers, [tracker]: s.trackers[tracker].filter((r) => r.id !== rowId) },
  }))
}

/* ---------- derived helpers ---------- */

export function chapterKey(subjectId: string, order: number): string {
  return `${subjectId}:${order}`
}

/* ---------- cloud sync bridge (used by components/saas/cloud-sync.tsx) ---------- */

/** Read current state outside React (client only). */
export function getStudyStateSnapshot(): StudyState {
  hydrate()
  return state
}

/** Subscribe to changes outside React. Returns unsubscribe. */
export function subscribeStudyState(listener: () => void): () => void {
  hydrate()
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/**
 * Merge remote state into local. Union-based merge so neither device
 * loses data: higher progress wins, notes/trackers merge by key/id,
 * arrays union.
 */
export function mergeRemoteState(remote: Partial<StudyState>) {
  setState((local) => {
    const progress = { ...remote.chapterProgress, ...local.chapterProgress }
    for (const [k, v] of Object.entries(remote.chapterProgress ?? {})) {
      progress[k] = Math.max(v, local.chapterProgress[k] ?? 0)
    }
    const trackers = { ...defaultState.trackers }
    for (const id of Object.keys(trackers) as TrackerId[]) {
      const localRows = local.trackers[id] ?? []
      const remoteRows = remote.trackers?.[id] ?? []
      const seen = new Set(localRows.map((r) => r.id))
      trackers[id] = [...localRows, ...remoteRows.filter((r) => !seen.has(r.id))]
    }
    const seenNotes = new Set(local.stickyNotes.map((n) => n.id))
    return {
      ...local,
      chapterProgress: progress,
      bookmarks: Array.from(new Set([...(remote.bookmarks ?? []), ...local.bookmarks])),
      chapterNotes: { ...(remote.chapterNotes ?? {}), ...local.chapterNotes },
      stickyNotes: [
        ...local.stickyNotes,
        ...(remote.stickyNotes ?? []).filter((n) => !seenNotes.has(n.id)),
      ],
      studyDays: Array.from(new Set([...(remote.studyDays ?? []), ...local.studyDays])).sort(),
      trackers,
    }
  })
}
