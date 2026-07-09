'use client'

import { useEffect, useRef } from 'react'
import { getFormulaSheet } from '@/lib/formulas'

export function FormulaDialog({
  formulaKey,
  onClose,
}: {
  formulaKey: string | null
  onClose: () => void
}) {
  const sheet = formulaKey ? getFormulaSheet(formulaKey) : undefined
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (sheet) {
      const t = window.setTimeout(() => closeRef.current?.focus(), 30)
      return () => window.clearTimeout(t)
    }
  }, [sheet])

  if (!sheet) return null

  return (
    <div
      className="overlay-enter no-print fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4"
      role="presentation"
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="formula-title"
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-border bg-popover text-popover-foreground shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-border bg-popover px-6 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Formula Sheet</p>
            <h2 id="formula-title" className="font-serif text-xl font-semibold">
              {sheet.chapter}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="rounded-md border border-border p-2 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Close formula sheet"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col gap-6 px-6 py-5">
          <section aria-labelledby="f-core">
            <h3 id="f-core" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              Core formulas
            </h3>
            <ul className="mt-2 flex flex-col gap-1.5">
              {sheet.formulas.map((f) => (
                <li key={f} className="rounded-md bg-muted px-3 py-2 font-mono text-sm leading-relaxed">
                  {f}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="f-ex">
            <h3 id="f-ex" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              Worked examples
            </h3>
            <ul className="mt-2 flex flex-col gap-2">
              {sheet.examples.map((ex) => (
                <li key={ex.q} className="rounded-md border border-border p-3">
                  <p className="text-sm font-medium">{ex.q}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{ex.a}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="f-mist">
            <h3 id="f-mist" className="text-xs font-bold uppercase tracking-wide text-destructive">
              Common mistakes
            </h3>
            <ul className="mt-2 flex flex-col gap-1.5">
              {sheet.mistakes.map((m) => (
                <li key={m} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                  <span aria-hidden="true" className="mt-0.5 text-destructive">
                    ✕
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="f-pyq">
            <h3 id="f-pyq" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              PYQ samples
            </h3>
            <ul className="mt-2 flex flex-col gap-2">
              {sheet.pyq.map((p) => (
                <li key={p.q} className="rounded-md border border-accent/30 bg-accent/5 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium">{p.q}</p>
                    <span className="shrink-0 rounded bg-accent px-1.5 py-0.5 text-[10px] font-bold text-accent-foreground">
                      {p.year}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Answer:</span> {p.a}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
