'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'

export function PrintToolbar({
  title,
  otherHref,
  otherLabel,
}: {
  title: string
  otherHref: string
  otherLabel: string
}) {
  return (
    <div className="no-print sticky top-0 z-10 border-b border-border bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8">
        <p className="text-sm font-semibold">{title}</p>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="rounded border border-primary-foreground/30 px-3 py-1.5 text-xs font-semibold hover:bg-primary-foreground/10"
          >
            Full roadmap site
          </Link>
          <Link
            href={otherHref}
            className="rounded border border-primary-foreground/30 px-3 py-1.5 text-xs font-semibold hover:bg-primary-foreground/10"
          >
            {otherLabel}
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded bg-accent px-4 py-1.5 text-xs font-bold text-accent-foreground hover:opacity-90"
          >
            Print / Save as PDF
          </button>
        </div>
      </div>
    </div>
  )
}

export function Sheet({ children }: { children: ReactNode }) {
  return <div className="a4-sheet font-sans">{children}</div>
}

export function SheetHeader({
  doc,
  page,
  totalPages,
}: {
  doc: string
  page: number
  totalPages: number
}) {
  return (
    <header className="mb-4 flex items-end justify-between border-b-2 border-[#1d2531] pb-2">
      <div>
        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#b45309]">
          Mission SSC CGL 2027 · Tier-1
        </p>
        <h1 className="font-serif text-lg font-bold leading-tight">{doc}</h1>
      </div>
      <p className="text-[9px] font-semibold text-[#79818f]">
        Sheet {page} / {totalPages}
      </p>
    </header>
  )
}

export function SheetFooter() {
  return (
    <footer className="mt-4 border-t border-[#ddd6c7] pt-2 text-center text-[8px] text-[#79818f]">
      Mission 2027 · Perfect Roadmap v2.0 · Verified against official SSC CGL pattern · Print on A4, portrait, 100% scale
    </footer>
  )
}

export function MiniHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-1.5 border-l-4 border-[#b45309] pl-2 font-serif text-[13px] font-bold uppercase tracking-wide">
      {children}
    </h2>
  )
}
