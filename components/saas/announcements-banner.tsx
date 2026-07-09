'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { useSaasFlags } from '@/components/saas/providers'

interface Announcement {
  id: string
  title: string
  body: string
  created_at: string
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())
const DISMISS_KEY = 'm2027-dismissed-announcements'

function dismissed(): string[] {
  try {
    return JSON.parse(localStorage.getItem(DISMISS_KEY) ?? '[]') as string[]
  } catch {
    return []
  }
}

export function AnnouncementsBanner() {
  const flags = useSaasFlags()
  if (!flags.sync) return null
  return <BannerInner />
}

function BannerInner() {
  const { data } = useSWR<{ announcements: Announcement[] }>('/api/announcements', fetcher, {
    revalidateOnFocus: false,
  })
  const [hidden, setHidden] = useState<string[]>(dismissed)

  const visible = (data?.announcements ?? []).filter((a) => !hidden.includes(a.id))
  if (visible.length === 0) return null
  const top = visible[0]

  function dismiss() {
    const next = [...hidden, top.id]
    setHidden(next)
    try {
      localStorage.setItem(DISMISS_KEY, JSON.stringify(next))
    } catch {
      /* storage full or unavailable — banner just reappears next visit */
    }
  }

  return (
    <div className="no-print border-b border-border bg-secondary">
      <div className="mx-auto flex max-w-6xl items-start justify-between gap-3 px-4 py-2.5">
        <p className="text-sm leading-relaxed">
          <span className="font-semibold">{top.title}</span>
          <span className="text-muted-foreground"> — {top.body}</span>
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="shrink-0 rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
