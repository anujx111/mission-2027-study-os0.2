'use client'

import { useEffect } from 'react'

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !('serviceWorker' in navigator) ||
      process.env.NODE_ENV !== 'production'
    ) {
      return
    }
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // registration failed (e.g. unsupported browser) — app still works online
    })
  }, [])

  return null
}
