'use client'

import {
  useStudyState,
  addTrackerRow,
  updateTrackerCell,
  deleteTrackerRow,
  todayISO,
  type TrackerId,
  type TrackerRow,
} from '@/lib/study-store'
import { trackerDefs, getTrackerDef, type TrackerColumn } from '@/lib/tracker-config'

function Cell({
  tracker,
  row,
  col,
}: {
  tracker: TrackerId
  row: TrackerRow
  col: TrackerColumn
}) {
  const value = row[col.key] ?? ''
  const base =
    'w-full rounded border border-transparent bg-transparent px-2 py-1.5 text-base outline-none transition-colors hover:border-border focus:border-accent focus:bg-background sm:text-sm'

  if (col.type === 'check') {
    return (
      <input
        type="checkbox"
        checked={value === 'yes'}
        onChange={(e) => updateTrackerCell(tracker, row.id, col.key, e.target.checked ? 'yes' : '')}
        aria-label={col.label}
        className="size-4 accent-[var(--accent)]"
      />
    )
  }
  if (col.type === 'select') {
    return (
      <select
        value={value}
        onChange={(e) => updateTrackerCell(tracker, row.id, col.key, e.target.value)}
        aria-label={col.label}
        className={base}
      >
        <option value="">—</option>
        {(col.options ?? []).map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    )
  }
  return (
    <input
      type={col.type}
      value={value}
      onChange={(e) => updateTrackerCell(tracker, row.id, col.key, e.target.value)}
      aria-label={col.label}
      className={base}
    />
  )
}

export function TrackersView({
  active,
  onChangeTab,
}: {
  active: TrackerId
  onChangeTab: (t: TrackerId) => void
}) {
  const state = useStudyState()
  const def = getTrackerDef(active)
  const rows = state.trackers[active]

  function addRow() {
    const row: Record<string, string> = {}
    for (const col of def.columns) {
      if (col.type === 'date') row[col.key] = todayISO()
    }
    addTrackerRow(active, row)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Editable Trackers</p>
      <h1 className="mt-1 font-serif text-3xl font-semibold text-balance">Your logs, fully editable</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Click any cell to edit. Rows save automatically on this device. These six trackers are the
        operating system of the roadmap — the mock and PYQ logs feed the dashboard.
      </p>

      <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Trackers">
        {trackerDefs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active === t.id}
            onClick={() => onChangeTab(t.id)}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              active === t.id
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-muted-foreground hover:text-foreground'
            }`}
          >
            {t.name}
            <span className="ml-1.5 opacity-70">{state.trackers[t.id].length}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-lg border border-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold">{def.name}</h2>
            <p className="text-xs text-muted-foreground">{def.description}</p>
          </div>
          <button
            type="button"
            onClick={addRow}
            className="rounded-md bg-accent px-3 py-1.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            + Add row
          </button>
        </div>

        {rows.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">
            No entries yet — add your first row to start tracking.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="border-b border-border">
                  {def.columns.map((c) => (
                    <th
                      key={c.key}
                      scope="col"
                      className={`px-3 py-2 text-xs font-bold uppercase tracking-wide text-muted-foreground ${c.width ?? ''}`}
                    >
                      {c.label}
                    </th>
                  ))}
                  <th scope="col" className="w-12 px-3 py-2">
                    <span className="sr-only">Delete row</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-b border-border/60 last:border-0">
                    {def.columns.map((c) => (
                      <td key={c.key} className={`px-1.5 py-1 ${c.width ?? ''}`}>
                        <Cell tracker={active} row={row} col={c} />
                      </td>
                    ))}
                    <td className="px-3 py-1 text-right">
                      <button
                        type="button"
                        onClick={() => deleteTrackerRow(active, row.id)}
                        className="rounded p-1 text-muted-foreground transition-colors hover:text-destructive"
                        aria-label="Delete row"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
