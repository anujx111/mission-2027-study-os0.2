'use client'

import { useEffect, useRef, useState } from 'react'
import { useUser } from '@clerk/nextjs'
import { useSaasFlags } from '@/components/saas/providers'
import {
  getStudyStateSnapshot,
  subscribeStudyState,
  mergeRemoteState,
  type StudyState,
} from '@/lib/study-store'

/**
 * Invisible sync engine. Mounted inside the Study OS shell.
 * When the user is signed in and Supabase is configured:
 * 1. On mount: pulls remote state and merges it into local.
 * 2. Afterwards: debounces every local change and pushes it up.
 */
export function CloudSync() {
  const flags = useSaasFlags()
  if (!flags.auth || !flags.sync) return null
  return <CloudSyncInner />
}

function CloudSyncInner() {
  const { isSignedIn } = useUser()
  const [status, setStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle')
  const timer = useRef<number | null>(null)
  const pulled = useRef(false)

  useEffect(() => {
    if (!isSignedIn) return

    let cancelled = false

    async function push() {
      try {
        setStatus('syncing')
        const res = await fetch('/api/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ state: getStudyStateSnapshot() }),
        })
        if (!cancelled) setStatus(res.ok ? 'synced' : 'error')
      } catch {
        if (!cancelled) setStatus('error')
      }
    }

    async function pullThenSubscribe() {
      try {
        setStatus('syncing')
        const res = await fetch('/api/sync')
        if (res.ok) {
          const data = (await res.json()) as { state: Partial<StudyState> | null }
          if (data.state && !cancelled) mergeRemoteState(data.state)
        }
        if (!cancelled) {
          pulled.current = true
          setStatus('synced')
          // initial push so the merged result is stored
          void push()
        }
      } catch {
        if (!cancelled) setStatus('error')
      }
    }

    void pullThenSubscribe()

    const unsubscribe = subscribeStudyState(() => {
      if (!pulled.current) return
      if (timer.current) window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => void push(), 2500)
    })

    return () => {
      cancelled = true
      unsubscribe()
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [isSignedIn])

  if (!isSignedIn) return null

  return (
    <p aria-live="polite" className="sr-only">
      {status === 'syncing' && 'Syncing your progress to the cloud'}
      {status === 'synced' && 'Progress synced'}
      {status === 'error' && 'Cloud sync failed; your progress is still saved on this device'}
    </p>
  )
}
